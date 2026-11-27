import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/services/api';

export const GenerationNotice = () => {
  const [mode, setMode] = useState<'template' | 'openai' | 'offline' | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE_URL}/health`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Backend unavailable');
        const health = await response.json();
        if (!['template', 'openai'].includes(health.generation_mode)) throw new Error('Unknown generation mode');
        if (!controller.signal.aborted) setMode(health.generation_mode);
      })
      .catch(() => { if (!controller.signal.aborted) setMode('offline'); });
    return () => controller.abort();
  }, []);

  if (!mode) return null;
  return (
    <p role="status" className="mb-6 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
      {mode === 'template' && 'Template draft mode. Results use your inputs without AI or website research. AI refinement is unavailable in this mode. Review all drafts before use.'}
      {mode === 'openai' && 'AI draft mode. Review generated content before use. Case studies and testimonial placeholders are illustrative until verified.'}
      {mode === 'offline' && 'The generation service is unavailable. Please try again shortly.'}
    </p>
  );
};
