import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform.
export const duration = {
  instant: 0.1,
  fast: 0.16,
  base: 0.24,
  slow: 0.48,
  settle: 0.72, // objetos da bancada assentando
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  settle: [0.34, 1.32, 0.64, 1], // leve sobrepasso
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre objetos da bancada (60 ms no 07). */
export const SETTLE_STAGGER = 0.06;

// Entrada de seção: sobe 24 px e aparece em 480 ms, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.standard, delay: i * 0.06 },
  }),
};

// Objetos da bancada: assentam (escala 0.96 → 1, sobe 12 px) com sobrepasso suave.
export const settleVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: duration.settle, ease: easing.settle, delay: 0.1 + i * SETTLE_STAGGER },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.standard } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.standard } },
};
