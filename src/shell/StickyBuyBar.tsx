import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { money, type Title } from '@/shared/catalog';
import { stickyBar } from '@/shared/content';
import { AddToCart } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07): 80 px + área segura. Aparece quando nenhum dos alvos de `watch` (CTA principal, preço, rodapé)
 * está na tela. Entra subindo 80 px em 240 ms; com reduced motion aparece no lugar. `watch` separado por vírgula na
 * dependência: o array é recriado a cada render.
 */
export function StickyBuyBar({ title, watch }: { title: Title; watch: string[] }) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const targets = watch.join(',');

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    document.querySelectorAll(targets).forEach((el) => {
      visible.set(el, true);
      io.observe(el);
    });
    return () => io.disconnect();
  }, [targets]);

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
            <p className="min-w-0 leading-tight">
              <span className="display text-price-s text-primary">{money(title.price)}</span>{' '}
              <span className="text-body-s text-muted-inverse">{stickyBar.meta}</span>
              <span className="block truncate text-body-s text-muted-inverse">{title.title}</span>
            </p>
            <AddToCart title={title} inCartVariant="secondary" className="min-h-12 shrink-0 px-5" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
