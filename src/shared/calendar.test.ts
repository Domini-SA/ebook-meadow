import { describe, expect, it } from 'vitest';

import { cropsFor, nextSowing, sowIn, ZONES } from './calendar';

describe('calendário de amostra', () => {
  it('zona 7, novembro: alho para semear (etiqueta do 06)', () => {
    expect(sowIn(10, 7).map((x) => x.crop)).toEqual(['Garlic']);
    expect(nextSowing(10, 7)).toMatchObject({ month: 10, crop: 'Garlic', indoors: false });
  });

  it('mês sem semeadura aponta o próximo mês que tem', () => {
    const n = nextSowing(11, 7); // dezembro
    expect(n.month).toBe(1); // fevereiro: tomate e pimentão dentro de casa
    expect(n.indoors).toBe(true);
  });

  it('zonas frias atrasam a primavera; quentes adiantam', () => {
    const tomato = (z: number) => cropsFor(z).find((c) => c.name === 'Tomatoes')!.windows[0]!.from;
    expect(tomato(5)).toBeGreaterThan(tomato(7));
    expect(tomato(8)).toBeLessThan(tomato(7));
  });

  it('nenhuma janela sai do ano e toda zona tem as 6 culturas', () => {
    for (const z of ZONES) {
      const crops = cropsFor(z.id);
      expect(crops).toHaveLength(6);
      for (const w of crops.flatMap((c) => c.windows)) {
        expect(w.from).toBeGreaterThanOrEqual(0);
        expect(w.to).toBeLessThanOrEqual(12);
        expect(w.to).toBeGreaterThan(w.from);
      }
    }
  });
});
