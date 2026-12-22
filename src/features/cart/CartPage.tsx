import { useEffect, useRef, useState } from 'react';

import { cart, cartTotal, useCart } from '@/shared/cart';
import { getTitle, money, suggest, type Title } from '@/shared/catalog';
import { cartPage } from '@/shared/content';
import { Book, ButtonLink, cn, container, ProductCard } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Quanto tempo o "Removed. Undo" fica na tela. */
const UNDO_MS = 8_000;

/** Carrinho: um exemplar por título (arquivo digital), remover com desfazer, resumo fixo e sugestões. */
export function CartPage() {
  const items = useCart();
  const list = items.map(getTitle).filter((t): t is Title => Boolean(t));
  const [removed, setRemoved] = useState<{ title: Title; at: number } | null>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const total = money(cartTotal(items));

  // O foco vai para o "Undo" (desfazer funciona pelo teclado), que some sozinho.
  useEffect(() => {
    if (!removed) return;
    undo.current?.focus();
    const t = window.setTimeout(() => setRemoved(null), UNDO_MS);
    return () => window.clearTimeout(t);
  }, [removed]);

  return (
    <main id="content" className="on-light bg-bg-light">
      <section aria-labelledby="cart-title" className={cn(container, 'min-h-[60svh] pt-10 pb-16 md:pt-16 md:pb-24')}>
        <h1 id="cart-title" className="display text-h1 text-bg">
          {cartPage.title}
        </h1>

        {removed && !items.includes(removed.title.slug) && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 rounded-md border border-border-strong bg-surface-light py-1 pr-2 pl-4 text-body-m"
          >
            <span>{cartPage.removed(removed.title.title)}</span>
            <button
              ref={undo}
              type="button"
              className="min-h-11 px-3 font-bold text-bg underline underline-offset-4"
              onClick={() => {
                cart.restore(removed.title.slug, removed.at);
                setRemoved(null);
              }}
            >
              {cartPage.undo}
            </button>
          </div>
        )}

        {list.length === 0 ? (
          <div className="mt-6">
            <p className="max-w-[34rem] text-body-l text-muted">{cartPage.empty}</p>
            <ButtonLink href="/#books" variant="dark" className="mt-6">
              {cartPage.browse}
            </ButtonLink>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
            <div>
              <ul className="border-t border-border-strong">
                {list.map((t) => (
                  <li
                    key={t.slug}
                    className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-5 border-b border-border-strong py-5"
                  >
                    <Book title={t} decorative className="w-16" />
                    <div>
                      <h2 className="display text-h3 leading-tight text-bg">
                        <Link href={`/title/${t.slug}`} className="underline-offset-4 hover:underline">
                          {t.title}
                        </Link>
                      </h2>
                      <p className="mt-1 text-body-s text-muted">{cartPage.format}</p>
                      <button
                        type="button"
                        aria-label={cartPage.removeA11y(t.title)}
                        onClick={() => setRemoved({ title: t, at: cart.remove(t.slug) })}
                        className="inline-flex min-h-11 items-center text-body-s underline underline-offset-4"
                      >
                        {cartPage.remove}
                      </button>
                    </div>
                    <p className="text-h4 font-bold tabular-nums">{money(t.price)}</p>
                  </li>
                ))}
              </ul>
              <a
                href="/#books"
                className="mt-4 inline-flex min-h-11 items-center text-body-m font-bold text-bg underline underline-offset-4"
              >
                {cartPage.keep}
              </a>
            </div>
            <aside
              aria-labelledby="sum-title"
              className="rounded-lg bg-bg p-6 text-ink-inverse md:p-8 lg:sticky lg:top-28"
            >
              <h2 id="sum-title" className="label text-primary">
                {cartPage.summary}
              </h2>
              <p className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-body-l">{cartPage.count(list.length)}</span>
                <span className="display text-h2 text-primary tabular-nums">{total}</span>
              </p>
              <ButtonLink href="/checkout" className="mt-6 w-full">
                {cartPage.checkout}
              </ButtonLink>
              <p className="mt-4 text-body-s text-muted-inverse">{cartPage.note}</p>
            </aside>
          </div>
        )}
      </section>

      {suggest(items).length > 0 && (
        <section aria-labelledby="also-title" className="bg-surface-light py-16 md:py-20">
          <div className={container}>
            <h2 id="also-title" className="display text-h2 text-bg">
              {cartPage.also}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {suggest(items, list[0]?.shelf, 3).map((t) => (
                <li key={t.slug}>
                  <ProductCard title={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
