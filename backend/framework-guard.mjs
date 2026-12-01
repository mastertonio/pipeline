import { HttpError } from './provider.mjs';

// Deterministic checks supplement the prompt; they cannot establish factual truth.
export function validateFrameworkClaims(output, input) {
  const strings = value => typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.entries(value).filter(([key]) => key !== 'project_id').flatMap(([, item]) => strings(item)) : [];
  const tokens = text => text.match(/https?:\/\/[^\s]+|\b\d+(?:[.,]\d+)*(?:%|\b)/gi) || [];
  const sourceClaims = new Set(strings(input).flatMap(tokens).map(value => value.toLowerCase()));
  for (const text of strings(output)) {
    const claims = tokens(text);
    if (claims.some(claim => !sourceClaims.has(claim.toLowerCase())) ||
        /\b(?:guaranteed?|proven|verified|certified)\b|\b(?:we|i)\s+(?:visited|researched|browsed)\b/i.test(text)) {
      throw new HttpError(502, 'Generated framework contains an unsupported claim. Please revise the inputs and try again.');
    }
  }
}
