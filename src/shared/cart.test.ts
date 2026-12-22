import { CART_TTL_MS, cartTotal, parseCart } from './cart';

const now = 1_800_000_000_000;
const raw = (items: unknown, savedAt = now) => JSON.stringify({ items, savedAt });

describe('carrinho', () => {
  it('lê os títulos salvos, sem duplicados e sem os que saíram do catálogo', () => {
    expect(parseCart(raw(['one-bed-all-year', 'nao-existe', 'planting-almanac', 'one-bed-all-year']), now)).toEqual([
      'one-bed-all-year',
      'planting-almanac',
    ]);
  });

  it('expira depois de 30 dias', () => {
    expect(parseCart(raw(['planting-almanac'], now - CART_TTL_MS + 1000), now)).toEqual(['planting-almanac']);
    expect(parseCart(raw(['planting-almanac'], now - CART_TTL_MS - 1000), now)).toEqual([]);
  });

  it('dado corrompido vira carrinho vazio', () => {
    expect(parseCart('{oops', now)).toEqual([]);
    expect(parseCart(raw('planting-almanac'), now)).toEqual([]);
    expect(parseCart(null, now)).toEqual([]);
  });

  it('total soma o preço de cada título, com centavos', () => {
    expect(cartTotal(['planting-almanac', 'one-bed-all-year', 'compost-without-the-fuss'])).toBe(46.8);
    expect(cartTotal([])).toBe(0);
  });
});
