import { existsSync } from 'node:fs';

import { ALMANAC, filesOf, getTitle, shelves, suggest, sumPrices, titles, titlesIn } from './catalog';

describe('catálogo', () => {
  it('cada título tem slug único, estante existente e preço válido em centavos', () => {
    expect(new Set(titles.map((t) => t.slug)).size).toBe(titles.length);
    for (const t of titles) {
      expect(shelves.some((s) => s.slug === t.shelf)).toBe(true);
      expect(t.price).toBeGreaterThan(0);
      expect(Math.abs(t.price * 100 - Math.round(t.price * 100))).toBeLessThan(1e-6);
      expect(t.cover.join(' ')).toBe(t.title);
    }
  });

  it('nenhuma estante fica vazia', () => {
    for (const s of shelves) expect(titlesIn(s.slug).length).toBeGreaterThan(0);
  });

  it('o Almanac mantém 160 páginas e US$ 24', () => {
    expect(ALMANAC.pages).toBe(160);
    expect(ALMANAC.price).toBe(24);
  });

  it('soma preços sem erro de ponto flutuante', () => {
    expect(sumPrices([12.9, 11.9, 9.9])).toBe(34.7);
    expect(sumPrices([])).toBe(0);
  });

  it('sugestões: mesma estante primeiro, nunca o que já está no carrinho', () => {
    const s = suggest(['the-patient-tomato'], 'grow');
    expect(s[0]?.shelf).toBe('grow');
    expect(s.map((t) => t.slug)).not.toContain('the-patient-tomato');
    expect(suggest(titles.map((t) => t.slug))).toEqual([]);
  });

  it('todo título tem PDF, EPUB e amostra gerada', () => {
    for (const t of titles) {
      const ids = filesOf(t).map((f) => f.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(existsSync(`public/samples/${t.slug}.pdf`)).toBe(true);
    }
    expect(getTitle('nao-existe')).toBeUndefined();
  });
});
