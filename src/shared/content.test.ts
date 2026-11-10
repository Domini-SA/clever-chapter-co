import { readFileSync } from 'node:fs';

import { CARDS, faq, how, PRICE_VALUE, PRODUCT_SLUG, techniques, TECHNIQUES } from './content';

describe('conteúdo do kit', () => {
  it('tem as 12 técnicas do 09 e as cinco caixas de Leitner com 9, 6, 4, 2 e 1 fichas (07)', () => {
    expect(techniques.items).toHaveLength(TECHNIQUES);
    expect(new Set(techniques.items.map((t) => t.name)).size).toBe(TECHNIQUES);
    expect(how.boxes.map((b) => b.cards)).toEqual([9, 6, 4, 2, 1]);
    expect(CARDS).toBe(60);
  });

  it('não promete nota no FAQ (03: a marca não promete resultado)', () => {
    const grades = faq.items.find((i) => i.q.includes('grades'));
    expect(grades?.a).toMatch(/can’t promise/);
  });

  it('cobra no servidor o mesmo preço do site (PRICES)', () => {
    const src = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    const block = /const PRICES = \{([\s\S]*?)\};/.exec(src)?.[1] ?? '';
    const server = Object.fromEntries([...block.matchAll(/'?([a-z-]+)'?:\s*(\d+)/g)].map((m) => [m[1], Number(m[2])]));
    expect(server).toEqual({ [PRODUCT_SLUG]: PRICE_VALUE });
  });
});
