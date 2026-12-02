import { useState } from 'react';

import seedlingsImg from '@/assets/photos/young-brassicas.jpg';
import { DEFAULT_ZONE } from '@/shared/calendar';
import { calendar } from '@/shared/content';
import { container, Eyebrow, PlantingCalendar, Reveal } from '@/shared/design-system';

/*
 * "Peek at the calendar" (06): a página da zona 7 com chips de zona. Zona não informada mostra o exemplo e nunca
 * bloqueia a compra (04). O mês atual vem da data de hoje.
 */
export function Calendar() {
  const [zone, setZone] = useState(DEFAULT_ZONE);
  const month = new Date().getMonth();
  return (
    <section
      id="calendar"
      aria-labelledby="calendar-title"
      className="scroll-mt-16 bg-bg py-20 text-ink-inverse md:py-28"
    >
      <div className={container}>
        <div
          id="sample"
          className="grid scroll-mt-24 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16"
        >
          <div>
            <Reveal>
              <Eyebrow>{calendar.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal as="h2" i={1} id="calendar-title" className="mt-3 display text-h1">
              {calendar.title}
            </Reveal>
            <Reveal as="p" i={2} className="mt-5 max-w-[46rem] text-body-l text-muted-inverse">
              <span aria-live="polite">{calendar.bodyZone(zone)}</span>
            </Reveal>
          </div>
          <Reveal i={2}>
            <img
              src={seedlingsImg}
              alt={calendar.photoAlt}
              width={1024}
              height={705}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-lg object-cover object-[50%_60%] lg:aspect-[4/3]"
            />
          </Reveal>
        </div>
        <Reveal i={2} className="mt-10">
          <PlantingCalendar zone={zone} onZone={setZone} month={month} />
        </Reveal>
        <p className="mt-6 max-w-[50rem] text-body-s text-muted-inverse">{calendar.note}</p>
      </div>
    </section>
  );
}
