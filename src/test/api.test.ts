import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiService } from '@/services/api';
import type { FrameworkInput } from '@/types/framework';

const input: FrameworkInput = {
  company_name: '', company_url: 'https://example.com', industry: '',
  target_market: 'Business owners', main_problem: 'Tax planning',
  solution: 'Planning services', key_benefits: '',
};

afterEach(() => vi.unstubAllGlobals());

describe('framework API integration', () => {
  it('uses the same-origin API prefix and preserves the request contract', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ project_id: 'test' }), {
      headers: { 'Content-Type': 'application/json' },
    }));
    vi.stubGlobal('fetch', fetch);
    await expect(apiService.generateFramework(input)).resolves.toEqual({ project_id: 'test' });
    expect(fetch).toHaveBeenCalledWith('/api/framework/', expect.objectContaining({
      method: 'POST', body: JSON.stringify({ company_url: input.company_url,
        target_market: input.target_market, main_problem: input.main_problem, solution: input.solution }),
    }));
  });

  it('explains an unavailable backend', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 502 })));
    await expect(apiService.generateFramework(input)).rejects.toThrow('backend or AI provider is unavailable');
  });

  it('rejects an HTML fallback rather than parsing it as framework data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html></html>', {
      headers: { 'Content-Type': 'text/html' },
    })));
    await expect(apiService.generateFramework(input)).rejects.toThrow('API routing configuration');
  });

  it('explains a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(apiService.generateFramework(input)).rejects.toThrow('Cannot connect');
  });
});
