import type { ValueStackResponse } from '@/types/framework';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]!));

export function buildImplementationGuide(data: ValueStackResponse): string {
  const sections = data.items.map((item, index) => `<section>
    <h2>${index + 1}. ${escapeHtml(item.title)}</h2>
    <ul>${item.bullets.map(bullet => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>
    <p><strong>Agreed next action:</strong> ________________________________</p>
    <p><strong>Owner:</strong> __________________ <strong>Review date:</strong> __________________</p>
  </section>`).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Implementation Guide</title>
    <style>body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;padding:0 24px;color:#172342;line-height:1.6}h1{font-size:32px}h2{font-size:22px}section{border-top:1px solid #ccd2dc;margin-top:28px;padding-top:12px;break-inside:avoid}li{margin:8px 0}@media print{body{margin:0;max-width:none}}</style>
    </head><body><h1>Implementation Guide</h1>
    <p>Your value stack and space to agree on actions, responsibilities and review dates.</p>
    <p>Draft for review. Confirm the scope and supporting evidence before making commitments.</p>
    ${sections}</body></html>`;
}

export function downloadImplementationGuide(data: ValueStackResponse): void {
  const url = URL.createObjectURL(new Blob([buildImplementationGuide(data)], { type: 'text/html;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'implementation-guide.html';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
