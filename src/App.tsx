import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CartPage } from '@/features/cart/CartPage';
import { TitlePage } from '@/features/catalog/TitlePage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { getTitle } from '@/shared/catalog';
import { BRAND, DOMAIN, legal, nav } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';
import { Toast } from '@/shell/Toast';

const TITLES: Record<string, string> = {
  '/': `${BRAND} · Plain-spoken gardening ebooks`,
  '/cart': `Your cart · ${BRAND}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Thank you · ${BRAND}`,
  '/access': `Your library · ${BRAND}`,
};

const bookAt = (path: string) => getTitle(/^\/title\/([a-z0-9-]+)$/.exec(path)?.[1] ?? '');

/** Título da aba; undefined = rota desconhecida (404). */
function titleFor(path: string): string | undefined {
  if (TITLES[path]) return TITLES[path];
  if (legal[path]) return `${legal[path].eyebrow} · ${BRAND}`;
  const t = bookAt(path);
  return t && `${t.title} · ${BRAND}`;
}

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/cart') return <CartPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  const t = bookAt(path);
  if (t) return <TitlePage slug={t.slug} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();
  // O checkout é uma tela de foco: sem nav nem rodapé, só o "← Back to cart" (06).
  const focus = path === '/checkout';

  useEffect(() => {
    const title = titleFor(path);
    document.title = title ?? `Page not found · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Dados estruturados de cada livro, sem avaliação (não há avaliações reais).
    document.getElementById('ld-title')?.remove();
    const book = bookAt(path);
    if (book) {
      const ld = Object.assign(document.createElement('script'), { id: 'ld-title', type: 'application/ld+json' });
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['Book', 'Product'],
        name: book.title,
        description: book.promise,
        numberOfPages: book.pages,
        bookFormat: 'https://schema.org/EBook',
        inLanguage: 'en-US',
        brand: { '@type': 'Brand', name: BRAND },
        offers: {
          '@type': 'Offer',
          price: book.price.toFixed(2),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `https://${DOMAIN}/title/${book.slug}`,
        },
      });
      document.head.append(ld);
    }
    // Âncora vinda de outra página (/#faq): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-bold focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      {!focus && <Toast />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
