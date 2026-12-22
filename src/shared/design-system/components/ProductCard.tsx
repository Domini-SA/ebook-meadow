import { money, type Title } from '@/shared/catalog';
import { shop } from '@/shared/content';
import { Link } from '@/shared/router';

import { cn } from '../cn';
import { AddToCart } from './AddToCart';
import { Book } from './Book';

/** Card da estante, no claro: capa sobre o verde, título, páginas, preço e "Add to cart". */
export function ProductCard({ title: t, className }: { title: Title; className?: string }) {
  return (
    <article
      className={cn(
        'on-light flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface-light text-ink',
        className,
      )}
    >
      <Link href={`/title/${t.slug}`} tabIndex={-1} aria-hidden className="group flex justify-center bg-bg px-6 py-8">
        <Book
          title={t}
          decorative
          className="w-[58%] max-w-[11rem] transition-transform duration-(--motion-duration-base) group-hover:-translate-y-1"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="display text-h3 leading-tight text-bg">
          <Link href={`/title/${t.slug}`} className="underline-offset-4 hover:underline">
            {t.title}
          </Link>
        </h3>
        <p className="mt-2 text-body-s text-muted">{t.promise}</p>
        <div className="mt-auto pt-5">
          <p className="flex items-baseline justify-between gap-3">
            <span className="display text-price-s text-bg tabular-nums">{money(t.price)}</span>
            <span className="text-body-s text-muted">{shop.pages(t.pages)}</span>
          </p>
          <AddToCart title={t} variant="dark" size="sm" className="mt-3 w-full" />
        </div>
      </div>
    </article>
  );
}
