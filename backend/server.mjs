import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { contracts, validateInput, refinementSchema } from './contracts.mjs';
import { generateTemplate } from './templates.mjs';
import { createOpenAIGenerator, HttpError } from './provider.mjs';
import { validateFrameworkClaims } from './framework-guard.mjs';
import { createStore } from './store.mjs';

const bodyLimit = 256 * 1024;
async function readJson(request) {
  if (!request.headers['content-type']?.includes('application/json')) throw new HttpError(415, 'Send a JSON request body.');
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > bodyLimit) throw new HttpError(413, 'Request body is too large.');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new HttpError(400, 'Request body must be valid JSON.'); }
}

export function createBackend(options = {}) {
  const apiKey = options.apiKey ?? process.env.OPENAI_API_KEY;
  const mode = options.mode || process.env.GENERATION_MODE || (apiKey ? 'openai' : 'template');
  if (!['template', 'openai'].includes(mode)) throw new Error('GENERATION_MODE must be template or openai');
  if (mode === 'openai' && !apiKey && !options.generate) throw new Error('OPENAI_API_KEY is required for OpenAI mode');
  const model = options.model || process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const generate = options.generate || createOpenAIGenerator({ apiKey, model });
  const store = options.store || createStore(options.dataDir || process.env.DATA_DIR || fileURLToPath(new URL('./data/', import.meta.url)));
  const origins = new Set(options.origins || (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173').split(',').map(value => value.trim()));
  let active = 0;
  return http.createServer(async (request, response) => {
    const reply = (status, data) => {
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Generation-Mode': mode });
      response.end(JSON.stringify(data));
    };
    const origin = request.headers.origin;
    if (origin) {
      if (!origins.has(origin)) { reply(403, { error: { message: 'This origin is not allowed.' } }); return; }
      response.setHeader('Access-Control-Allow-Origin', origin);
      response.setHeader('Vary', 'Origin');
      response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      response.setHeader('Access-Control-Expose-Headers', 'X-Generation-Mode');
    }
    if (request.method === 'OPTIONS') { response.writeHead(204); response.end(); return; }
    let counted = false;
    try {
      const url = new URL(request.url, 'http://localhost');
      const route = url.pathname.replace(/^\/api(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
      if (route === 'health' && request.method === 'GET') { reply(200, { status: 'ok', generation_mode: mode, ...(mode === 'openai' ? { model } : {}), refinement_available: mode === 'openai' }); return; }
      const isRefine = route.endsWith('/refine');
      const module = isRefine ? route.slice(0, -7) : route;
      if (!Object.hasOwn(contracts, module) || (isRefine && module === 'client-journey/draft')) throw new HttpError(404, 'Endpoint not found.');
      if (request.method !== 'POST') { response.setHeader('Allow', 'POST'); throw new HttpError(405, 'Use POST for this endpoint.'); }
      if (active >= 4) throw new HttpError(429, 'The service is busy. Please try again shortly.');
      active++; counted = true;
      const body = await readJson(request);
      let input, draft, comment, projectId;
      if (isRefine) {
        const parsed = refinementSchema.parse(body);
        draft = contracts[module].parse.parse(parsed.current_output);
        comment = parsed.user_comment;
        if (mode !== 'openai') throw new HttpError(503, 'AI refinement requires OpenAI mode. Configure OPENAI_API_KEY on the backend and restart it.');
        projectId = module === 'framework' ? z.string().uuid().parse(draft.project_id) : undefined;
        input = projectId ? (await store.load(projectId))?.input || {} : {};
      } else {
        input = validateInput(module, body);
        projectId = module === 'framework' ? randomUUID() : input.project_id;
        if (input.project_id && module !== 'framework') {
          const project = await store.load(input.project_id);
          if (!project) throw new HttpError(404, 'Project not found. Generate a framework first.');
          input = { ...project.input, ...input };
        }
        draft = generateTemplate(module, input, projectId);
      }
      let output = mode === 'openai' ? await generate({ module, schema: contracts[module].json, input, draft, comment }) : draft;
      // A project identifier is owned by the server, never by a model.
      if (module === 'framework' && output && typeof output === 'object') output.project_id = projectId;
      const parsed = contracts[module].parse.safeParse(output);
      if (!parsed.success) throw new HttpError(502, 'Generated output did not match the required format. Please try again.');
      output = parsed.data;
      validateBusinessRules(module, output, draft);
      if (module === 'framework') validateFrameworkClaims(output, input);
      if (projectId) await store.save(projectId, input, module, output, mode);
      reply(200, output);
    } catch (error) {
      if (error instanceof z.ZodError) {
        reply(422, { error: { message: 'Please check the required fields.', details: error.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message })) } });
      } else {
        if (!(error instanceof HttpError)) console.error('Backend request failed:', error.code || error.name);
        reply(error.status || 500, { error: { message: error instanceof HttpError ? error.message : 'The backend could not complete this request.' } });
      }
    } finally { if (counted) active--; }
  });
}

function validateBusinessRules(module, output, draft) {
  const fail = () => { throw new HttpError(502, 'Generated output changed required numbering or identity. Please try again.'); };
  const numbered = (items, key) => items.every((item, index) => item[key] === index + 1);
  if (module === 'impact-areas' && !numbered(output.impact_areas, 'area_number')) fail();
  if (module === 'client-journey/draft' && !numbered(output.steps, 'step_number')) fail();
  if (module === 'client-journey') {
    if (output.steps.length !== draft.steps.length || !numbered(output.steps, 'step_number')) fail();
    if (output.bio_page.advisor_name !== draft.bio_page.advisor_name || output.goals_and_promises.advisor_name !== draft.goals_and_promises.advisor_name) fail();
  }
  if (module === 'wheel-of-reality' && !output.categories.every((category, i) => category.category_letter === String.fromCharCode(65 + i) && category.is_impact_area === (i < 4) && category.grades.every((grade, g) => grade.grade === g + 1 && grade.tier === (g < 4 ? 'red' : g < 7 ? 'orange' : 'green')))) fail();
  if (module === 'value-stack' && !numbered(output.items, 'item_number')) fail();
  if (module === 'audit' && (!numbered(output.categories, 'category_number') || !output.categories.every(category => numbered(category.questions, 'question_number') && new Set(category.mini_audit_questions.map(q => q.question_number)).size === 3 && category.mini_audit_questions.every(q => category.questions.some(full => full.question_number === q.question_number && full.question === q.question))))) fail();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // Uses the project's existing dotenv parser without adding a dependency.
  const { loadEnv } = await import('vite');
  const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
  for (const key of ['OPENAI_API_KEY', 'OPENAI_MODEL', 'GENERATION_MODE', 'API_PORT', 'API_HOST', 'DATA_DIR', 'ALLOWED_ORIGINS']) {
    if (process.env[key] === undefined && env[key] !== undefined) process.env[key] = env[key];
  }
  const port = Number(process.env.API_PORT || 9908);
  const host = process.env.API_HOST || '127.0.0.1';
  const server = createBackend();
  server.listen(port, host, () => console.log(`Backend listening at http://${host}:${port} (${process.env.GENERATION_MODE || (process.env.OPENAI_API_KEY ? 'openai' : 'template')} mode)`));
  server.on('error', error => { console.error(`Backend startup failed: ${error.code || error.message}`); process.exit(1); });
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); });
}
