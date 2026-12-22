import type { ReactNode } from 'react';

import { ALMANAC, type Art, type Title, type Tone } from '@/shared/catalog';

import { cn } from '../cn';

/*
 * Cores da capa. `ink` = título e desenho; o `spine` é a lombada. Só tokens do 07: calêndula, verde, terracota, papel.
 */
const tones: Record<Tone, { cover: string; ink: string; spine: string }> = {
  marigold: { cover: 'bg-primary', ink: 'text-bg', spine: 'bg-primary-pressed/60' },
  green: { cover: 'bg-surface', ink: 'text-ink-inverse', spine: 'bg-footer/40' },
  terracotta: { cover: 'bg-accent-text', ink: 'text-page', spine: 'bg-ink/25' },
  cream: { cover: 'bg-page', ink: 'text-bg', spine: 'bg-page-edge' },
};

// Desenhos das capas (vetor próprio, 80 × 90). Cor única: herda o `ink` da capa.
const arts: Record<Art, ReactNode> = {
  sprout: (
    <>
      <path d="M38 88V44" strokeWidth="5" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M38 46C22 46 6 36 2 12c22 0 36 12 36 34Z" />
      <path d="M40 54c0-20 14-32 38-32-2 22-18 32-38 32Z" />
    </>
  ),
  bed: (
    <>
      <path d="M2 56h76v26H2z" />
      <path d="M16 52V34M40 52V26M64 52V34" strokeWidth="4" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M16 38c-8 0-12-6-12-14 8 0 12 6 12 14Zm0-4c0-8 5-12 12-12 0 8-5 12-12 12Z" />
      <path d="M40 30c-8 0-12-6-12-14 8 0 12 6 12 14Zm0-4c0-8 5-12 12-12 0 8-5 12-12 12Z" />
      <path d="M64 38c-8 0-12-6-12-14 8 0 12 6 12 14Zm0-4c0-8 5-12 12-12 0 8-5 12-12 12Z" />
    </>
  ),
  lamp: (
    <>
      <path d="M8 6h64v10H8z" />
      <path
        d="M18 26v8M33 26v8M48 26v8M63 26v8"
        strokeWidth="4"
        stroke="currentColor"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M40 84V60" strokeWidth="4" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M40 64c-12 0-18-6-20-18 12 0 20 6 20 18Zm0 0c0-12 8-18 20-18-2 12-8 18-20 18Z" />
      <path d="M22 82h36v6H22z" />
    </>
  ),
  tomato: (
    <>
      <path d="M40 28c24-8 38 8 36 28-2 20-18 32-36 32S6 76 4 56C2 36 16 20 40 28Z" />
      <path d="M40 28V8" strokeWidth="5" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M40 22C32 10 20 10 14 14c4 8 14 12 26 8Zm0 0c8-12 20-12 26-8-4 8-14 12-26 8Z" />
    </>
  ),
  jar: (
    <>
      <path d="M20 4h40v12H20z" />
      <path d="M16 20h48c6 4 8 10 8 16v42c0 6-4 10-10 10H18c-6 0-10-4-10-10V36c0-6 2-12 8-16Zm4 26v24h40V46Z" />
      <circle cx="32" cy="62" r="6" />
      <circle cx="48" cy="60" r="6" />
    </>
  ),
  pot: (
    <>
      <path d="M12 50h56v10H12zM18 64h44l-6 24H24z" />
      <path d="M40 48V26" strokeWidth="4" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M40 34C28 34 18 26 16 10c16 0 24 10 24 24Zm0 4c0-14 8-22 24-22-2 14-12 22-24 22Z" />
    </>
  ),
  heap: (
    <>
      <path d="M2 86c6-22 20-38 38-38s32 16 38 38Z" />
      <path d="M40 44V26" strokeWidth="4" stroke="currentColor" strokeLinecap="round" fill="none" />
      <path d="M40 32c-12 0-20-8-22-20 14 0 22 8 22 20Zm0-2c0-10 6-18 20-18-2 12-8 18-20 18Z" />
    </>
  ),
  flower: (
    <>
      <path d="M40 88V44" strokeWidth="4" stroke="currentColor" strokeLinecap="round" fill="none" />
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse key={r} cx="40" cy="14" rx="8" ry="13" transform={`rotate(${r} 40 30)`} />
      ))}
      <path d="M40 78c0-12 8-18 22-18-2 12-10 18-22 18Z" />
    </>
  ),
};

/*
 * O ebook (05/06): capa com o título em Gloock, um desenho e o miolo de páginas à direita. Sem `title` é o Almanac.
 * HTML + vetor, sem imagem: o texto da capa escala com a largura (container query). Sombra só aqui (07).
 */
export function Book({
  title = ALMANAC,
  className,
  decorative = false,
}: {
  title?: Title;
  className?: string;
  decorative?: boolean;
}) {
  const tone = tones[title.tone];
  // Linha mais longa define o corpo do título, para "Windowsill" caber tão bem quanto "Tomato".
  const longest = Math.max(...title.cover.map((l) => l.length));
  const size = Math.min(15.5, 132 / longest);
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `${title.title}, ebook cover`}
      aria-hidden={decorative || undefined}
      className={cn('@container relative aspect-[0.72]', className)}
    >
      {/* miolo de páginas */}
      <div aria-hidden className="absolute inset-y-[1%] right-[-3%] left-[4%] rounded-r-sm bg-page-edge shadow-book">
        <div className="absolute inset-y-[1.5%] right-[1%] w-[3%] bg-[repeating-linear-gradient(90deg,var(--color-page)_0_1px,var(--color-page-edge)_1px_3px)]" />
      </div>
      <div aria-hidden className={cn('absolute inset-0 overflow-hidden rounded-r-sm', tone.cover, tone.ink)}>
        {/* lombada */}
        <div className={cn('absolute inset-y-0 left-0 w-[4%]', tone.spine)} />
        <div className="relative px-[12%] pt-[11%]">
          <p className="font-sans text-[length:3.6cqw] leading-none font-extrabold tracking-[0.12em] whitespace-nowrap uppercase">
            {title.eyebrow}
          </p>
          <p
            className="mt-[7cqw] display leading-[0.95] tracking-[-0.025em] whitespace-nowrap"
            style={{ fontSize: `${size}cqw` }}
          >
            {title.cover.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </div>
        <svg aria-hidden viewBox="0 0 80 90" className="absolute right-[13%] bottom-[9%] w-[30%]">
          <g fill="currentColor" fillRule="evenodd">
            {arts[title.art]}
          </g>
        </svg>
      </div>
    </div>
  );
}
