import type { ReactNode } from 'react';

import { cropsFor, DEFAULT_ZONE } from '@/shared/calendar';
import { inside } from '@/shared/content';
import { Book, cn, container, Eyebrow, PlantTag, Reveal } from '@/shared/design-system';

// Folha impressa (papel, levemente girada): é o próprio arquivo que vem no pacote, desenhado em vetor/HTML.
function Sheet({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-sm bg-page p-[7%] text-ink shadow-book', className)}>{children}</div>;
}

function CalendarSheet() {
  const crops = cropsFor(DEFAULT_ZONE);
  return (
    <Sheet className="-rotate-2">
      <p className="label text-[0.625rem] text-accent-text">{inside.calendarSheet.eyebrow}</p>
      <p className="mt-1 display text-[1.5rem] leading-none">{inside.calendarSheet.title}</p>
      <div className="mt-3 grid grid-cols-[3.75rem_repeat(12,minmax(0,1fr))] items-center gap-y-2 text-[0.6875rem]">
        <span />
        {[...inside.calendarSheet.initials].map((m, i) => (
          <span key={i} className="text-center font-bold">
            {m}
          </span>
        ))}
        {crops.map((c) => (
          <div key={c.name} className="contents">
            <span className="truncate">{c.name}</span>
            <span className="relative col-span-12 h-2">
              {c.windows
                .filter((w) => w.type !== 'harvest')
                .map((w) => (
                  <span
                    key={w.from}
                    className={cn(
                      'absolute inset-y-0 rounded-pill',
                      w.type === 'indoors' ? 'bg-primary' : w.type === 'transplant' ? 'bg-accent' : 'bg-bg',
                    )}
                    style={{ left: `${(w.from / 12) * 100}%`, width: `${((w.to - w.from) / 12) * 100}%` }}
                  />
                ))}
            </span>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

// Plano do canteiro 4 × 8: células preenchidas = culturas da primeira rotação.
const BED = 'yy..y.......ra......bb..b.......'.split('');

function BedSheet() {
  return (
    <Sheet className="rotate-1">
      <p className="text-body-m font-bold">{inside.bedSheet.title}</p>
      <p className="text-body-s text-muted">{inside.bedSheet.sub}</p>
      <div className="mt-3 grid grid-cols-4 gap-1">
        {BED.map((c, i) => (
          <span
            key={i}
            className={cn(
              'aspect-[1.7] border border-border-strong',
              c === 'y' && 'bg-primary',
              c === 'r' && 'bg-accent',
              c === 'b' && 'bg-bg',
            )}
          />
        ))}
      </div>
    </Sheet>
  );
}

function FrostCard() {
  const f = inside.frostCard;
  return (
    <div className="rotate-3 rounded-md bg-primary p-[9%] text-ink shadow-book">
      <p className="label text-[0.6875rem]">{f.eyebrow}</p>
      <p className="mt-4 text-body-s">{f.last}</p>
      <p className="display text-[2rem] leading-none">{f.lastDate}</p>
      <p className="mt-3 text-body-s">{f.first}</p>
      <p className="display text-[2rem] leading-none">{f.firstDate}</p>
      <p className="mt-4 text-body-s">{f.note}</p>
    </div>
  );
}

/*
 * "What comes in the box" (06) como a própria bancada: ebook, página do calendário, folha do canteiro e cartão
 * de geada, cada um com sua etiqueta de vaso. 1024: 2 × 2, etiquetas abaixo de cada um.
 */
export function Inside() {
  const objects = [
    <Book key="book" className="mx-auto w-[82%] -rotate-3" />,
    <CalendarSheet key="cal" />,
    <BedSheet key="bed" />,
    <div key="frost" className="mx-auto w-[82%]">
      <FrostCard />
    </div>,
  ];
  return (
    <section
      id="inside"
      aria-labelledby="inside-title"
      className="relative overflow-hidden bg-bg py-20 text-ink-inverse md:py-28"
    >
      {/* a bancada ao fundo, apagada */}
      <img
        src="/img/bench-560.webp"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute top-0 right-0 h-full w-auto max-w-none bench-fade opacity-20"
      />
      <div className={cn(container, 'relative')}>
        <Reveal>
          <Eyebrow>{inside.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal as="h2" i={1} id="inside-title" className="mt-3 max-w-[40rem] display text-h1">
          {inside.title}
        </Reveal>
        <Reveal as="p" i={2} className="mt-5 max-w-[36rem] text-body-l text-muted-inverse">
          {inside.body}
        </Reveal>
        <ul className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {inside.items.map((it, i) => (
            <Reveal as="li" settle i={i} key={it.name} className="flex flex-col">
              <div aria-hidden className="flex min-h-48 flex-1 items-center sm:min-h-64 lg:min-h-80">
                <div className="mx-auto w-full max-w-[17rem] sm:max-w-none">{objects[i]}</div>
              </div>
              <PlantTag eyebrow={it.meta} line={it.name} className={cn('mt-6 self-start', i % 2 === 1 && 'lg:mt-12')} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
