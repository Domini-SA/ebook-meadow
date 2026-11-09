import { newOrderRef, startCheckout } from './api';

const reply = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe('checkout hospedado', () => {
  it('gera a referência do pedido', () => {
    expect(newOrderRef(0, 0)).toBe('MW-0-100');
    expect(newOrderRef(1_000_000, 0.999)).toMatch(/^MW-LFLS-999$/);
  });

  it('manda só produto e referência e devolve a checkout_url', async () => {
    let sent: RequestInit | undefined;
    const fetcher = (async (_url: string, init?: RequestInit) => {
      sent = init;
      return new Response(JSON.stringify({ status: 'ok', checkout_url: 'https://pay.example/x' }), { status: 200 });
    }) as unknown as typeof fetch;
    await expect(startCheckout('MW-1', fetcher)).resolves.toBe('https://pay.example/x');
    expect(JSON.parse(String(sent?.body))).toEqual({ product: 'almanac', ref: 'MW-1' });
  });

  it('falha sem credenciais (503) ou sem checkout_url', async () => {
    await expect(startCheckout('MW-1', reply(503, { code: 'not_configured', message: 'x' }))).rejects.toThrow();
    await expect(startCheckout('MW-1', reply(200, { status: 'ok' }))).rejects.toThrow();
  });
});
