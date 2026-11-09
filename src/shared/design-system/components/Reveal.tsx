import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { revealVariants, settleVariants } from '@/shared/motion/tokens';

const tags = { div: motion.div, p: motion.p, h2: motion.h2, h3: motion.h3, li: motion.li, ul: motion.ul } as const;

/**
 * Entrada de seção, uma vez: sobe 24 px e aparece (480 ms). `settle` = objeto da bancada assentando (720 ms,
 * leve sobrepasso). `i` escalona irmãos em 60 ms.
 */
export function Reveal({
  as = 'div',
  i = 0,
  settle = false,
  className,
  id,
  children,
}: {
  as?: keyof typeof tags;
  i?: number;
  settle?: boolean;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      variants={settle ? settleVariants : revealVariants}
      custom={i}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      {children}
    </Tag>
  );
}
