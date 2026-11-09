import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 80 (conteúdo máx. 1280) · 1024 margem 48 · 768 margem 32 · 390 margem 20.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 lg:px-12 xl:px-20';

export function Section({
  id,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-20 md:py-28', className)}>
      <div className={cn(container, inner)}>{children}</div>
    </section>
  );
}

/** Rótulo de seção (Label/Caps): calêndula no verde, terracota no claro. */
export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return <p className={cn('label', light ? 'text-accent-text' : 'text-primary', className)}>{children}</p>;
}
