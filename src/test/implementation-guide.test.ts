import { expect, it } from 'vitest';
import { buildImplementationGuide } from '@/lib/implementation-guide';

it('exports all value stack sections and safely renders untrusted text', () => {
  const html = buildImplementationGuide({ items: [
    { item_number: 1, title: 'First priority', bullets: ['Agree an owner', '<script>alert("test")</script>'], image_keyword: '' },
    { item_number: 2, title: 'Last priority', bullets: ['Review progress'], image_keyword: '' },
  ] });
  const document = new DOMParser().parseFromString(html, 'text/html');
  expect(document.querySelectorAll('section')).toHaveLength(2);
  expect(document.querySelectorAll('li')).toHaveLength(3);
  expect(document.querySelector('script')).toBeNull();
  expect(document.body.textContent).toContain('<script>alert("test")</script>');
  expect(document.body.textContent).toContain('Last priority');
});
