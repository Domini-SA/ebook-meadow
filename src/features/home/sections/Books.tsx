import { useState } from 'react';

import { shelves, titles, titlesIn } from '@/shared/catalog';
import { shop } from '@/shared/content';
import { cn, container, Eyebrow, ProductCard, Reveal } from '@/shared/design-system';

/** A estante: todos os títulos, com filtro por assunto. */
export function Books() {
  const [shelf, setShelf] = useState<string | null>(null);
  const list = shelf ? titlesIn(shelf) : titles;
  const chips = [{ slug: null, name: shop.all }, ...shelves];
  return (
    <section
      id="books"
      aria-labelledby="books-title"
      className="on-light scroll-mt-16 bg-bg-light py-20 md:scroll-mt-20 md:py-28"
    >
      <div className={container}>
        <Reveal>
          <Eyebrow light>{shop.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal as="h2" i={1} id="books-title" className="mt-3 display text-h1 text-bg">
          {shop.title}
        </Reveal>
        <Reveal as="p" i={2} className="mt-5 max-w-[40rem] text-body-l text-muted">
          {shop.body}
        </Reveal>
        <div role="group" aria-label={shop.filter} className="mt-8 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={shelf === c.slug}
              onClick={() => setShelf(c.slug)}
              className={cn(
                'min-h-11 rounded-pill border-2 border-bg px-4 text-button-s font-bold',
                shelf === c.slug ? 'bg-bg text-ink-inverse' : 'text-bg hover:bg-border',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {shop.count(list.length)}
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <li key={t.slug}>
              <ProductCard title={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
