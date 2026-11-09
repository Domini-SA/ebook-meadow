import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { PlusIcon } from './Icons';

// FAQ item (07): botão com aria-expanded, linha de baixo, "+" vira "−". Abre em 240 ms; com reduced motion, sem transição.
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-border-strong">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-[4.5rem] w-full items-center justify-between gap-6 py-5 text-left text-h4 font-bold transition-colors duration-(--motion-duration-fast) hover:text-surface"
        >
          {q}
          <PlusIcon open={open} className="size-5" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[48rem] pb-6 text-body-m text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ com o primeiro item aberto (06). */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className={cn('on-light', className)}>
      {items.map((it, i) => (
        <FaqItem
          key={it.q}
          q={it.q}
          a={it.a}
          open={open.has(i)}
          onToggle={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
    </div>
  );
}
