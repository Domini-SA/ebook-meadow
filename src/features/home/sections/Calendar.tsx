import { useState } from 'react';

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
        <div id="sample" className="scroll-mt-24">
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
        <Reveal i={2} className="mt-10">
          <PlantingCalendar zone={zone} onZone={setZone} month={month} />
        </Reveal>
        <p className="mt-6 max-w-[50rem] text-body-s text-muted-inverse">{calendar.note}</p>
      </div>
    </section>
  );
}
