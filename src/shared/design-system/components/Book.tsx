import { book } from '@/shared/content';

import { cn } from '../cn';

/** O broto da capa (vetor próprio). */
export function Sprout({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 90" className={className}>
      <path d="M38 88V44" className="stroke-bg" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M38 46C22 46 6 36 2 12c22 0 36 12 36 34Z" className="fill-bg" />
      <path d="M40 54c0-20 14-32 38-32-2 22-18 32-38 32Z" className="fill-bg" />
    </svg>
  );
}

/*
 * O ebook (05/06): capa calêndula com o título em Gloock, o broto e o miolo de páginas à direita.
 * HTML + vetor, sem imagem: o texto da capa escala com a largura (container query). Sombra só aqui (07).
 */
export function Book({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : book.alt}
      aria-hidden={decorative || undefined}
      className={cn('@container relative aspect-[0.72]', className)}
    >
      {/* miolo de páginas */}
      <div aria-hidden className="absolute inset-y-[1%] right-[-3%] left-[4%] rounded-r-sm bg-page-edge shadow-book">
        <div className="absolute inset-y-[1.5%] right-[1%] w-[3%] bg-[repeating-linear-gradient(90deg,var(--color-page)_0_1px,var(--color-page-edge)_1px_3px)]" />
      </div>
      <div aria-hidden className="absolute inset-0 overflow-hidden rounded-r-sm bg-primary">
        {/* lombada */}
        <div className="absolute inset-y-0 left-0 w-[4%] bg-primary-pressed/60" />
        <div className="relative px-[12%] pt-[11%] text-bg">
          <p className="font-sans text-[length:max(6px,3.6cqw)] leading-none font-extrabold tracking-[0.12em] uppercase">
            {book.eyebrow}
          </p>
          <p className="mt-[7cqw] display text-[length:max(9px,15.5cqw)] leading-[0.92] tracking-[-0.025em]">
            {book.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </div>
        <Sprout className="absolute right-[13%] bottom-[11%] w-[30%]" />
      </div>
    </div>
  );
}
