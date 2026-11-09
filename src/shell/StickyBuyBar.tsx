import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { PRICE, stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07): 80 px + área segura. Aparece quando o CTA do herói sai da tela e some sobre o bloco de
 * preço e o rodapé. Entra subindo 80 px em 240 ms; com reduced motion aparece no lugar.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    ['#hero-cta', '#price', 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border-inverse bg-bg text-ink-inverse md:hidden"
          initial={reduce ? false : { y: 80 }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: 80 }}
          transition={{ duration: duration.base, ease: easing.standard }}
        >
          <div className="flex min-h-20 items-center justify-between gap-4 px-5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <p className="leading-tight">
              <span className="display text-price-s text-primary">{PRICE}</span>{' '}
              <span className="text-body-s text-muted-inverse">{stickyBar.meta}</span>
              <span className="block text-body-s text-muted-inverse">{stickyBar.refund}</span>
            </p>
            <ButtonLink href="/checkout" className="min-h-12 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
