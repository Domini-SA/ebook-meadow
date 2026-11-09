import type { ReactNode } from 'react';

import { cn } from '../cn';

/*
 * Plant tag (07): a etiqueta de vaso, com a ponta em seta e o furo. Tons Light e Marigold.
 * Não é botão; é informação. Texto ≤ 30 caracteres para caber na estaca.
 */
export function PlantTag({
  eyebrow,
  line,
  tone = 'light',
  className,
  children,
}: {
  eyebrow: string;
  line: ReactNode;
  tone?: 'light' | 'marigold';
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative inline-flex min-h-[4.25rem] items-center py-3 pr-16 pl-5 text-ink [clip-path:polygon(0_0,calc(100%-3rem)_0,100%_50%,calc(100%-3rem)_100%,0_100%)]',
        tone === 'light' ? 'bg-bg-light' : 'bg-primary',
        className,
      )}
    >
      <div>
        <p className="label text-[0.6875rem]">{eyebrow}</p>
        <p className="mt-1 text-tag font-bold">{line}</p>
      </div>
      <span aria-hidden className="absolute top-1/2 right-[1.6rem] size-2.5 -translate-y-1/2 rounded-pill bg-bg" />
      {children}
    </div>
  );
}
