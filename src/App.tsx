import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { BRAND, legal, nav, PRODUCT } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const TITLES: Record<string, string> = {
  '/': `${PRODUCT}: what to sow, month by month · ${BRAND}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Thank you · ${BRAND}`,
  '/access': `Your library · ${BRAND}`,
};

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();
  // O checkout é uma tela de foco: sem nav nem rodapé, só o "← Back to Ebook Meadow" (06).
  const focus = path === '/checkout';

  useEffect(() => {
    document.title = TITLES[path] ?? (legal[path] ? `${legal[path].eyebrow} · ${BRAND}` : `Page not found · ${BRAND}`);
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    const known = Boolean(TITLES[path] || legal[path]);
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!known) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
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
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
