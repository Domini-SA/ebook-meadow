import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState, type ReactNode } from 'react';

import { cartTotal, useCart } from '@/shared/cart';
import { getTitle, money, type Title } from '@/shared/catalog';
import { checkout } from '@/shared/content';
import { Book, Button, ButtonLink, cn, ErrorIcon, LockIcon, OfflineIcon } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { CheckoutError, newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'unavailable' | 'invalid' | 'declined';

/*
 * Checkout 2thx (06): à esquerda, no verde, o pedido; à direita, no claro, o pagamento. O cartão é digitado na
 * página segura do provedor (Stripe), então aqui ficam:
 * inicial · processando (sem clique duplo) · erro de rede · pagamento indisponível · recusado
 * (o provedor devolve para /checkout?payment=declined). Sucesso = /thanks?ref=…
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';
  const items = useCart();
  const list = items.map(getTitle).filter((t): t is Title => Boolean(t));
  const total = money(cartTotal(items));

  const pay = async () => {
    if (busy || !items.length) return;
    setState('processing');
    saveOrder({ id: ref, items, total: cartTotal(items) });
    try {
      window.location.href = await startCheckout(ref, items);
    } catch (e) {
      setState(e instanceof CheckoutError ? e.reason : 'network');
    }
  };

  if (!list.length) {
    return (
      <main id="content" className="flex min-h-svh flex-col justify-center bg-bg px-5 py-16 text-ink-inverse">
        <div className="mx-auto w-full max-w-[36rem]">
          <h1 className="display text-h1">{checkout.empty.title}</h1>
          <p className="mt-4 text-body-l">{checkout.empty.body}</p>
          <ButtonLink href="/#books" className="mt-8">
            {checkout.empty.cta}
          </ButtonLink>
        </div>
      </main>
    );
  }

  const AlertIcon = state === 'network' ? OfflineIcon : ErrorIcon;
  const alert = state === 'idle' || state === 'processing' ? null : checkout[state];

  return (
    <main
      id="content"
      className="grid min-h-svh grid-rows-[auto_1fr] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:grid-rows-1"
    >
      {/* Pedido */}
      <div className="flex flex-col bg-bg px-5 pt-5 pb-6 text-ink-inverse md:px-10 md:pt-10 md:pb-10 lg:pl-[max(3rem,calc(50vw-40rem))]">
        <Link
          href="/cart"
          className="inline-flex min-h-11 items-center self-start text-body-s underline-offset-4 hover:underline"
        >
          {checkout.back}
        </Link>

        <button
          type="button"
          className="mt-3 flex min-h-14 w-full items-center justify-between border-y border-border-inverse text-body-m font-semibold md:hidden"
          aria-expanded={summaryOpen}
          aria-controls="order-summary"
          onClick={() => setSummaryOpen((o) => !o)}
        >
          <span>{checkout.summaryToggle}</span>
          <span className="flex items-center gap-3 tabular-nums">
            {total}
            <span aria-hidden className={cn('transition-transform', summaryOpen && 'rotate-180')}>
              ▾
            </span>
          </span>
        </button>

        <div id="order-summary" className={cn('mt-6 md:mt-10 md:block', !summaryOpen && 'hidden')}>
          <ul className="flex max-w-[28rem] flex-col gap-5">
            {list.map((t) => (
              <li key={t.slug} className="flex items-center gap-4">
                <Book title={t} decorative className="w-14 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="display text-h4 leading-tight">{t.title}</p>
                  <p className="mt-1 text-body-s text-muted-inverse">{checkout.itemMeta}</p>
                </div>
                <p className="text-body-m tabular-nums">{money(t.price)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-10 max-w-[28rem] border-t border-border-inverse pt-5 text-body-m">
            <Row label={checkout.subtotal}>{total}</Row>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <dt className="font-bold">{checkout.total}</dt>
              <dd className="font-bold tabular-nums">{total} USD</dd>
            </div>
          </dl>
        </div>
        <p className="mt-auto hidden pt-10 text-body-s text-muted-inverse md:block">{checkout.footnote}</p>
      </div>

      {/* Pagamento */}
      <div className="on-light bg-bg-light px-5 pt-8 pb-16 md:px-10 md:pt-16 lg:pr-[max(3rem,calc(50vw-40rem))] lg:pl-20">
        <div className="max-w-[28rem]">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-h3 font-bold">{checkout.title}</h1>
            <p className="flex items-center gap-1.5 text-body-s text-muted">
              <LockIcon className="size-4" />
              {checkout.secureBadge}
            </p>
          </div>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.standard }}
              >
                <div className="mt-6 flex gap-3 rounded-md border border-error bg-surface-light p-4">
                  <AlertIcon className="mt-0.5 text-error" />
                  <div>
                    <p className="text-body-m font-bold text-error">{alert.title}</p>
                    <p className="mt-1 text-body-s">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 text-body-m text-muted">{checkout.body}</p>

          <Button onClick={pay} loading={busy} className="mt-8 w-full">
            <span role={busy ? 'status' : undefined}>
              {busy ? checkout.processing : state === 'idle' ? checkout.pay(total) : checkout.retry(total)}
            </span>
          </Button>

          <p className="mt-4 text-center text-body-s text-muted">
            {checkout.charge(total)}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms}
            </Link>
            {' · '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
              {checkout.privacy}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted-inverse">{label}</dt>
      <dd className="tabular-nums">{children}</dd>
    </div>
  );
}
