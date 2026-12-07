import { z } from 'zod';

// Each descriptor supplies both runtime validation and the OpenAI JSON schema.
const text = { parse: z.string(), json: { type: 'string' } };
export const frameworkLimits = { circumstance: 12, circumstance_description: 23, false_belief: 83, why_statement: 250, tfar_section: 70 };
const limitedText = (max) => ({ parse: z.string().trim().min(1).max(max), json: { type: 'string', minLength: 1, maxLength: max } });
const exactText = (length) => ({ parse: z.string().trim().length(length).regex(/[.!?]$/, 'Our Why must end with a complete sentence'), json: { type: 'string', minLength: length, maxLength: length } });
const number = { parse: z.number().int(), json: { type: 'integer' } };
const bool = { parse: z.boolean(), json: { type: 'boolean' } };
const nullable = (x) => ({ parse: x.parse.nullable(), json: { anyOf: [x.json, { type: 'null' }] } });
const array = (x, count) => ({
  parse: count ? z.array(x.parse).length(count) : z.array(x.parse).min(1).max(30),
  json: { type: 'array', items: x.json, ...(count ? { minItems: count, maxItems: count } : { minItems: 1, maxItems: 30 }) },
});
const object = (shape) => ({
  parse: z.object(Object.fromEntries(Object.entries(shape).map(([key, value]) => [key, value.parse]))).strict(),
  json: { type: 'object', properties: Object.fromEntries(Object.entries(shape).map(([key, value]) => [key, value.json])), required: Object.keys(shape), additionalProperties: false },
});
// Count the two display lines as one block, separated by a single space.
const pair = object({ line1: limitedText(frameworkLimits.tfar_section - 2), line2: limitedText(frameworkLimits.tfar_section - 2) });
pair.parse = pair.parse.refine(value => `${value.line1} ${value.line2}`.length <= frameworkLimits.tfar_section, {
  message: 'Both lines together must be at most 70 characters, including spaces and punctuation',
});
const tfar = object({ thoughts: pair, feelings: pair, actions: pair, results: pair });
const qa = object({ question: text, answer: text, icon_type: text });
const path = object({ label: text, statement_1: text, statement_2: text });
const question = object({ question_number: number, question: text });
const tier = { parse: z.enum(['red', 'orange', 'green']), json: { type: 'string', enum: ['red', 'orange', 'green'] } };

export const contracts = {
  framework: object({ project_id: text, circumstance: limitedText(12), circumstance_description: limitedText(23), false_belief: limitedText(83), why_statement: exactText(250), negative_tfar: tfar, positive_tfar: tfar }),
  'impact-areas': object({
    cover_page: object({ main_title: text, subtitle: text, keyword_left: text, keyword_right: text }),
    impact_areas: array(object({ area_number: number, title: text, tagline: text, keyword_left: text, keyword_right: text, main_statement: text, bullets: array(text), testimonial: text, diagnostic_question: text }), 4),
  }),
  'case-study': object({
    client_profile: object({ name: text, title_role: text, photo_url: text }),
    before_after: object({ before_headline: text, before_quote: text, after_headline: text, after_quote: text }),
    current_challenge: qa, why_choose_company: qa, why_not_competitor: qa, results_achieved: qa,
    message_to_prospects: object({ headline: text, message: text }), closing_statement: object({ statement: text }),
  }),
  'client-journey/draft': object({
    company_info: object({ company_name: text, company_url: text, industry: text, value_proposition: text, why_statement: text, company_summary: text, target_market: nullable(text), main_problem: nullable(text) }),
    steps: array(object({ step_number: number, title: text, subtitle: nullable(text), timeline: nullable(text), description: text })),
  }),
  'client-journey': object({
    cover_mission_statement: text, cover_left_keyword: text, cover_right_keyword: text, cover_center_tagline: text,
    steps: array(object({ step_number: number, step_title: text, step_subtitle: nullable(text), timeline: nullable(text), we_section: text, testimonial_client_names: text, testimonial_quote: text, message_to_prospect: text })),
    bio_page: object({ advisor_name: text, advisor_title: text, advisor_photo_url: nullable(text), bio_sections: object({ claim_to_fame: array(text), fun_fact: text, favorite_quote: text, why_work_with_me: text }) }),
    goals_and_promises: object({ advisor_name: text, advisor_title: text, advisor_quote: text, goal_statement: text, promises: array(object({ title: text, description: text })) }),
  }),
  'wheel-of-reality': object({ categories: array(object({ category_letter: text, title: text, is_impact_area: bool, grades: array(object({ grade: number, tier, message: text }), 10) }), 8) }),
  'value-stack': object({ items: array(object({ item_number: number, title: text, bullets: array(text), image_keyword: text })) }),
  'objection-maze': object({ bullseye: path, objection_1: path, objection_2: path }),
  'friction-thoughts': object({ fears: array(object({ title: text, sub_fears: array(text), resolutions: array(text) })) }),
  audit: object({ categories: array(object({ category_number: number, category_name: text, questions: array(question, 10), mini_audit_questions: array(question, 3), score_band_low: text, score_band_mid: text, score_band_high: text }), 7) }),
};

const optionalText = z.string().trim().max(10000).nullish();
const requiredText = z.string().trim().min(1, 'Required').max(10000);
const companyUrl = z.string().trim().url('Enter a valid company URL').refine(v => { try { return ['http:', 'https:'].includes(new URL(v).protocol); } catch { return false; } }, 'Use an HTTP or HTTPS URL');
export const inputSchema = z.object({
  company_url: companyUrl,
  company_name: optionalText, industry: optionalText, target_market: optionalText, target_audience: optionalText,
  main_problem: optionalText, solution: optionalText, solution_description: optionalText,
  key_benefits: optionalText, value_proposition: optionalText, advisor_name: optionalText,
  advisor_title: optionalText, advisor_description: optionalText, circumstance: optionalText, circumstance_description: optionalText,
  false_belief: optionalText, why_statement: optionalText, company_summary: optionalText,
  project_id: z.string().uuid().optional(),
  impact_area_titles: z.union([z.array(requiredText).max(20), optionalText]).optional(),
  step_titles: z.array(requiredText).min(1).max(20).optional(),
  step_subtitles: z.array(optionalText).max(20).optional(),
  step_timelines: z.array(optionalText).max(20).optional(),
  step_descriptions: z.array(optionalText).max(20).optional(),
  ...Object.fromEntries(['negative', 'positive'].flatMap(polarity => ['thoughts', 'feelings', 'actions', 'results'].flatMap(section => [1, 2].map(line => [`${polarity}_${section}_line${line}`, optionalText])))),
});

export function validateInput(module, value) {
  const input = inputSchema.parse(value);
  if (module === 'framework') {
    z.object({ target_market: requiredText, main_problem: requiredText, solution: requiredText }).parse(input);
  }
  if (module === 'client-journey') {
    z.object({ step_titles: z.array(requiredText).min(1).max(20), advisor_name: requiredText, advisor_title: requiredText }).parse(input);
    for (const key of ['step_subtitles', 'step_timelines', 'step_descriptions']) {
      if (input[key] && input[key].length !== input.step_titles.length) {
        throw new z.ZodError([{ code: 'custom', path: [key], message: 'Must match the number of step titles' }]);
      }
    }
  }
  return input;
}

export const refinementSchema = z.object({ current_output: z.unknown(), user_comment: requiredText });
