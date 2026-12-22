import { AnimatePresence, motion } from 'motion/react';

import { useCart } from '@/shared/cart';
import { shop } from '@/shared/content';
import { CheckIcon, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';
import { toast, useToast } from '@/shared/toast';

// "… added. View cart (n)" logo abaixo da nav: confirma sem tirar a pessoa da página. Some em 5 s.
export function Toast() {
  const current = useToast();
  const items = useCart();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[4.75rem] z-[45] md:top-[5.75rem]">
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.id}
            className={cn(container, 'flex justify-end')}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: duration.fast, ease: easing.exit } }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <div className="on-light pointer-events-auto flex w-full items-center justify-between gap-4 rounded-md bg-primary py-2 pr-2 pl-4 text-ink shadow-book sm:w-auto">
              <p className="flex items-center gap-2 text-body-m font-bold">
                <CheckIcon />
                {current.title}
              </p>
              <Link
                href="/cart"
                onClick={toast.hide}
                className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-bg px-4 text-button-s font-bold text-ink-inverse hover:bg-surface"
              >
                {shop.viewCart(items.length)}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
