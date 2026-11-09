import { BRAND, footer } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

const linkCls =
  'inline-flex min-h-11 items-center text-body-m font-semibold text-ink-inverse underline-offset-4 hover:underline';

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="label text-muted-inverse">{title}</h2>
      <ul className="mt-2">
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith('mailto:') ? (
              <a href={l.href} className={linkCls}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className={linkCls}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Rodapé (07). No mobile o padding de baixo reserva espaço para a barra fixa de compra.
export function Footer() {
  return (
    <footer className="bg-footer text-ink-inverse">
      <div className={cn(container, 'pt-14 pb-28 md:pt-16 md:pb-14')}>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center display text-logo">
              {BRAND}
            </Link>
            <p className="mt-2 max-w-[22rem] text-body-m text-muted-inverse">{footer.tagline}</p>
          </div>
          <div className="flex gap-10 md:gap-16">
            <Column title={footer.shop.title} links={footer.shop.links} />
            <Column title={footer.help.title} links={footer.help.links} />
          </div>
        </div>
        <p className="mt-12 text-body-s text-muted-inverse">{footer.copyright}</p>
      </div>
    </footer>
  );
}
