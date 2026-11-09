import { motion, useReducedMotion } from 'motion/react';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

/*
 * Button (07): Primary (calêndula) · Secondary (contorno, no verde) · Outline (contorno, no claro) · Dark (verde,
 * no claro). Mín. 56 px de altura, padding 32 × 16, raio md. Loading mantém a largura e mostra o giro.
 */
export type Variant = 'primary' | 'secondary' | 'outline' | 'dark';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-md text-center font-sans font-extrabold whitespace-nowrap select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) disabled:pointer-events-none disabled:border-disabled disabled:bg-disabled disabled:text-disabled-ink aria-disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-8 text-button',
  sm: 'min-h-11 px-5 text-button-s font-bold',
};

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed',
  secondary: 'border-2 border-ink-inverse/80 text-ink-inverse hover:border-ink-inverse hover:bg-surface active:bg-bg',
  outline: 'on-light border-2 border-bg text-bg hover:bg-bg hover:text-ink-inverse active:bg-surface',
  dark: 'on-light bg-bg text-ink-inverse hover:bg-surface active:bg-ink',
};

/** Giro de carregamento; com "reduzir movimento" vira um ícone parado (07: ícone + texto "Processing…"). */
export function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn(
        'inline-block size-4 shrink-0 rounded-pill border-2 border-current border-t-transparent',
        className,
      )}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
