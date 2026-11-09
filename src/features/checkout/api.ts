// O browser só manda o produto e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'ebookmeadow:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };

export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `MW-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

export async function startCheckout(ref: string, fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ product: 'almanac', ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(ref: string) {
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify({ id: ref, product: 'almanac' }));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}
