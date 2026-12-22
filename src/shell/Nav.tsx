import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { useCart } from '@/shared/cart';
import { nav } from '@/shared/content';
import { ButtonLink, CloseIcon, cn, container, MenuIcon } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

/*
 * Nav (07): logo em Gloock, âncoras, "My library" e "Cart (n)" em contorno. Links com 44 px de altura.
 * Mobile: carrinho e botão de menu; a gaveta desliza da direita, o foco vai para o "fechar" ao abrir e volta ao botão.
 */
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const count = useCart().length;
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const href = (h: string) => (onHome ? h : `/${h}`);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const link =
    'inline-flex min-h-11 items-center text-body-m font-medium text-ink-inverse underline-offset-[6px] hover:underline';

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-6 md:min-h-20')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-logo text-ink-inverse"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden flex-1 lg:block">
          <ul className="flex items-center gap-8 pl-4">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={href(l.href)} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-7 lg:flex">
          <Link href={nav.library.href} className={link} aria-current={path === '/access' ? 'page' : undefined}>
            {nav.library.label}
          </Link>
          <ButtonLink
            href="/cart"
            variant="secondary"
            size="sm"
            className="min-h-12 px-7"
            aria-label={nav.cartA11y(count)}
          >
            {nav.cart(count)}
          </ButtonLink>
        </div>

        <Link
          href="/cart"
          aria-label={nav.cartA11y(count)}
          className="ml-auto inline-flex min-h-11 items-center text-body-m font-bold text-primary lg:hidden"
        >
          {nav.cart(count)}
        </Link>
        <button
          ref={toggle}
          type="button"
          className="-ml-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border-inverse text-ink-inverse lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={nav.menu}
          onClick={() => setOpenOn(path)}
        >
          <MenuIcon />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden
              className="fixed inset-0 z-40 bg-ink/60 lg:hidden"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : duration.base }}
            />
            <motion.nav
              id="mobile-menu"
              aria-label="Main"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-bg px-5 pt-3 pb-8 text-ink-inverse shadow-book lg:hidden"
              initial={reduce ? { opacity: 0 } : { x: '100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
            >
              <div className="flex min-h-14 items-center justify-between">
                <span className="display text-logo">{nav.brand}</span>
                <button
                  ref={closeBtn}
                  type="button"
                  onClick={close}
                  aria-label={nav.close}
                  className="inline-flex size-11 items-center justify-center rounded-md border border-border-inverse"
                >
                  <CloseIcon />
                </button>
              </div>
              <ul className="mt-4">
                {nav.links.map((l) => (
                  <li key={l.href} className="border-b border-border-inverse">
                    <a href={href(l.href)} onClick={close} className="flex min-h-14 items-center display text-[2rem]">
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="border-b border-border-inverse">
                  <Link
                    href={nav.library.href}
                    onClick={close}
                    className="flex min-h-14 items-center display text-[2rem]"
                  >
                    {nav.library.label}
                  </Link>
                </li>
              </ul>
              <div className="mt-auto pt-10">
                <ButtonLink href="/#books" className="w-full" onClick={close}>
                  {nav.browse}
                </ButtonLink>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
