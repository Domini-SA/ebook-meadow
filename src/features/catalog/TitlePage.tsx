import { motion } from 'motion/react';

import { filesOf, getTitle, money, shelfName, suggest } from '@/shared/catalog';
import { product, shop } from '@/shared/content';
import {
  AddToCart,
  Book,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  Eyebrow,
  FileIcon,
  ProductCard,
} from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

/** Página do livro: capa, promessa, preço, amostra, sumário, arquivos incluídos, para quem é e outros títulos. */
export function TitlePage({ slug }: { slug: string }) {
  const t = getTitle(slug)!;
  const more = suggest([t.slug], t.shelf, 3);
  return (
    <>
      <main id="content">
        <section aria-labelledby="title-name" className="bg-bg text-ink-inverse">
          <div
            className={cn(
              container,
              'grid items-center gap-10 pt-8 pb-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-14 md:py-20',
            )}
          >
            <Book title={t} className="mx-auto w-[56%] max-w-[20rem] -rotate-2 md:w-[86%]" />
            <motion.div variants={cascade} initial="hidden" animate="shown">
              <motion.div variants={cascadeItem}>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center text-body-s text-muted-inverse underline-offset-4 hover:underline"
                >
                  {product.back}
                </Link>
                <Eyebrow className="mt-3">{shelfName(t)}</Eyebrow>
              </motion.div>
              <motion.h1 variants={cascadeItem} id="title-name" className="mt-3 display text-h1">
                {t.title}
              </motion.h1>
              <motion.p variants={cascadeItem} className="mt-5 max-w-[38rem] text-body-l">
                {t.promise}
              </motion.p>
              <motion.p variants={cascadeItem} className="mt-6 flex flex-wrap items-baseline gap-x-4">
                <span className="display text-price-l text-primary tabular-nums">{money(t.price)}</span>
                <span className="text-body-s text-muted-inverse">{product.meta(t.pages)}</span>
              </motion.p>
              <motion.div variants={cascadeItem} id="title-cta" className="mt-6 flex flex-col gap-3 sm:flex-row">
                <AddToCart title={t} inCartVariant="secondary" />
                <ButtonLink href={`/samples/${t.slug}.pdf`} download variant="secondary">
                  {product.sample}
                </ButtonLink>
              </motion.div>
              <motion.p variants={cascadeItem} className="mt-4 text-body-s text-muted-inverse">
                {product.note}
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section aria-labelledby="chapters-title" className="on-light bg-bg-light py-16 md:py-24">
          <div className={cn(container, 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16')}>
            <div>
              <h2 id="chapters-title" className="display text-h2 text-bg">
                {product.chapters}
              </h2>
              <ol className="mt-6 border-t border-border-strong">
                {t.chapters.map((c) => (
                  <li
                    key={c.n}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] gap-x-3 border-b border-border-strong py-4"
                  >
                    <span aria-hidden className="display text-h3 text-accent-text">
                      {c.n}
                    </span>
                    <div>
                      <h3 className="text-h4 font-bold">{c.title}</h3>
                      <p className="mt-1 text-body-m text-muted">{c.summary}</p>
                    </div>
                    <span className="pt-1 text-body-s text-muted tabular-nums">{shop.pages(c.pages)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="self-start rounded-lg border border-border bg-surface-light p-6 md:p-8">
              <h2 className="text-h3 font-bold">{product.files}</h2>
              <ul className="mt-4 flex flex-col gap-4">
                {filesOf(t).map((f) => (
                  <li key={f.id} className="flex gap-3">
                    <FileIcon className="mt-0.5 text-bg" />
                    <div>
                      <p className="text-body-m font-semibold">{f.name}</p>
                      <p className="text-body-s text-muted">{f.meta}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-body-s text-muted">{product.updated(t.updated)}</p>
            </div>
          </div>
        </section>

        <section aria-label={product.fitLabel} className="on-light bg-surface-light py-16 md:py-20">
          <div className={cn(container, 'grid gap-10 md:grid-cols-2 md:gap-16')}>
            <div>
              <h2 className="display text-h2 text-bg">{product.fit}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {t.fit.map((x) => (
                  <li key={x} className="flex gap-3 text-body-l">
                    <CheckIcon className="mt-1 text-success" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="display text-h2 text-bg">{product.skip}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {t.skip.map((x) => (
                  <li key={x} className="flex gap-3 text-body-l text-muted">
                    <span aria-hidden>–</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="more-title" className="on-light bg-bg-light py-16 md:py-24">
          <div className={container}>
            <h2 id="more-title" className="display text-h2 text-bg">
              {product.more}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => (
                <li key={m.slug}>
                  <ProductCard title={m} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <StickyBuyBar title={t} watch={['#title-cta', 'footer']} />
    </>
  );
}
