import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOpenAIGenerator, selectExactWhy } from './provider.mjs';
import { contracts } from './contracts.mjs';
import { generateTemplate } from './templates.mjs';

const input = { company_url: 'https://example.com', target_market: 'Retailers', main_problem: 'Inventory gaps', solution: 'Weekly planning' };
const draft = generateTemplate('framework', input, 'test');
const args = { module: 'framework', schema: contracts.framework.json, input, draft, comment: 'Keep the purpose focused on clarity.' };
const response = output => new Response(JSON.stringify({ status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify(output) }] }] }));

test('AI composes exact Our Why from complete sentence alternatives and preserves context', async () => {
  let calls = 0;
  const groups = [['A'.repeat(82) + '.'], ['B'.repeat(82) + '.'], ['C'.repeat(81) + '.']];
  const generate = createOpenAIGenerator({ apiKey: 'test', model: 'test', fetchImpl: async (_url, options) => {
    const sent = JSON.parse(JSON.parse(options.body).input);
    calls++;
    assert.equal(sent.refinement_comment, args.comment);
    assert.deepEqual(sent.business_input, input);
    return response(sent.module === 'why-variants' ? { groups } : { ...draft, why_statement: 'x'.repeat(249) });
  } });
  const result = await generate(args);
  assert.equal(result.why_statement.length, 250);
  assert.equal(result.why_statement, groups.map(group => group[0]).join(' '));
  assert.equal(calls, 2);
});

test('AI correction stops after three framework attempts without padding invalid output', async () => {
  let calls = 0;
  const generate = createOpenAIGenerator({ apiKey: 'test', model: 'test', fetchImpl: async (_url, options) => {
    calls++;
    const sent = JSON.parse(JSON.parse(options.body).input);
    return response(sent.module === 'why-variants' ? { groups: [['Too short.'], ['Still short.'], ['No padding.']] } : { ...draft, why_statement: 'Too short.' });
  } });
  await assert.rejects(generate(args), /could not meet/);
  assert.equal(calls, 6);
});

test('exact selector keeps complete sentences and rejects impossible combinations', () => {
  assert.equal(selectExactWhy([['First.'], ['Second.'], ['Third.']], 21), 'First. Second. Third.');
  assert.equal(selectExactWhy([['First.'], ['Second.'], ['Third.']], 20), undefined);
  assert.equal(selectExactWhy([['Unfinished'], ['Second.'], ['Third.']], 26), undefined);
});
