import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type KeyboardEvent } from 'react';

import { cropsFor, MONTHS, MONTHS_LONG, ZONES, type SowType } from '@/shared/calendar';
import { calendar as copy } from '@/shared/content';

import { cn } from '../cn';

/** Sow bar (07): sempre com legenda; a colheita é tracejada para não depender só da cor. */
const BAR: Record<SowType, string> = {
  indoors: 'bg-primary',
  direct: 'bg-ink-inverse',
  transplant: 'bg-accent',
  harvest: 'border-2 border-dashed border-ink-inverse/80',
};

export function SowSwatch({ type, className }: { type: SowType; className?: string }) {
  return <span aria-hidden className={cn('inline-block h-3 w-5 rounded-sm', BAR[type], className)} />;
}

/** "mid-April", "late September"… para o leitor de tela. */
function when(n: number, end = false) {
  const v = end ? n - 0.01 : n;
  const m = Math.min(11, Math.max(0, Math.floor(v)));
  const f = v - m;
  const name = MONTHS_LONG[m];
  if (end) return f < 0.4 ? `early ${name}` : f < 0.75 ? `mid-${name}` : name;
  return f < 0.25 ? name : f < 0.6 ? `mid-${name}` : `late ${name}`;
}

/**
 * Zone chip (07): role="radio" dentro de um radiogroup, 44 px de altura. Setas trocam a zona.
 */
export function ZoneChips({
  value,
  onChange,
  zones = ZONES.map((z) => z.id),
  className,
}: {
  value: number;
  onChange: (z: number) => void;
  zones?: number[];
  className?: string;
}) {
  const refs = useRef(new Map<number, HTMLButtonElement>());
  const onKey = (e: KeyboardEvent) => {
    const i = zones.indexOf(value);
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? i + 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? i - 1
          : null;
    if (next === null) return;
    e.preventDefault();
    const z = zones[(next + zones.length) % zones.length]!;
    onChange(z);
    refs.current.get(z)?.focus();
  };
  return (
    <div role="radiogroup" aria-label={copy.zoneGroup} className={cn('flex flex-wrap gap-2', className)}>
      {zones.map((z) => {
        const on = z === value;
        return (
          <button
            key={z}
            ref={(el) => {
              if (el) refs.current.set(z, el);
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(z)}
            onKeyDown={onKey}
            className={cn(
              'min-h-11 rounded-pill border px-4 text-body-m font-semibold transition-colors duration-(--motion-duration-fast)',
              on
                ? 'border-primary bg-primary text-on-primary'
                : 'border-border-inverse text-ink-inverse hover:border-muted-inverse hover:bg-bg',
            )}
          >
            {copy.zone(z)}
          </button>
        );
      })}
    </div>
  );
}

/*
 * Planting calendar — assinatura (07): tabela semântica (cultura × mês) montada com Sow bars e Zone chips.
 * O mês atual tem faixa e rótulo em calêndula e "pulsa" uma vez ao entrar; com reduced motion, faixa estática.
 * No celular a tabela rola na horizontal e já abre no mês atual.
 */
export function PlantingCalendar({
  zone,
  onZone,
  month,
  className,
}: {
  zone: number;
  onZone: (z: number) => void;
  /** Mês atual (0–11). */
  month: number;
  className?: string;
}) {
  const z = ZONES.find((x) => x.id === zone)!;
  const crops = cropsFor(zone);
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);

  // No celular, abre a tabela já com o mês atual à vista.
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    // 112 px = coluna das culturas; deixa dois meses antes do atual à vista.
    el.scrollLeft = Math.max(0, ((el.scrollWidth - 112) / 12) * (month - 2));
  }, [month]);

  const band = { left: `${(month / 12) * 100}%`, width: `${100 / 12}%` };

  return (
    <div
      className={cn(
        'rounded-lg border border-border-inverse bg-surface p-5 text-ink-inverse md:p-8 lg:p-10',
        className,
      )}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label text-muted-inverse">
            <span className="hidden sm:inline">{copy.cardEyebrow(z.id, z.lastFrost, z.firstFrost)}</span>
            <span className="sm:hidden">{copy.cardEyebrowShort(z.id, z.lastFrost, z.firstFrost)}</span>
          </p>
          <h3 className="mt-1.5 text-h3 font-bold">{copy.cardTitle}</h3>
        </div>
        <ZoneChips value={zone} onChange={onZone} />
      </div>

      <div ref={scroller} className="relative -mx-5 mt-6 overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="w-full min-w-[44rem] table-fixed border-collapse text-left">
          <caption className="sr-only">{copy.caption(z.id)}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-28 pb-3">
                <span className="sr-only">{copy.cropHeader}</span>
              </th>
              {MONTHS.map((m, i) => (
                <th
                  key={m}
                  scope="col"
                  className={cn('pb-3 text-center label', i === month ? 'text-primary' : 'text-muted-inverse')}
                >
                  <abbr title={MONTHS_LONG[i]} className="no-underline">
                    {m}
                  </abbr>
                  {i === month && <span className="sr-only"> ({copy.thisMonth})</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {crops.map((c, row) => (
              <tr key={c.name} className="border-t border-border-inverse">
                <th scope="row" className="py-3.5 pr-3 text-body-s font-semibold">
                  {c.name}
                </th>
                <td colSpan={12} className="relative py-3.5">
                  {/* faixa do mês atual (desenhada célula a célula para formar a coluna) */}
                  <motion.span
                    aria-hidden
                    className={cn(
                      'absolute inset-y-0 border-x border-primary/45 bg-primary/12',
                      row === 0 && 'border-t',
                      row === crops.length - 1 && 'border-b',
                    )}
                    style={band}
                    initial={reduce ? false : { opacity: 0.35 }}
                    whileInView={{ opacity: [0.35, 1, 0.75, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.2 }}
                  />
                  <span className="relative block h-3.5">
                    {c.windows.map((w) => (
                      <span
                        key={`${w.type}-${w.from}`}
                        className={cn('absolute inset-y-0 rounded-sm', BAR[w.type])}
                        style={{
                          left: `calc(${(w.from / 12) * 100}% + 3px)`,
                          width: `calc(${((w.to - w.from) / 12) * 100}% - 6px)`,
                        }}
                      >
                        <span className="sr-only">
                          {copy.legend[w.type]}: {when(w.from)} to {when(w.to, true)}.{' '}
                        </span>
                      </span>
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body-s text-muted-inverse">
        {(Object.keys(copy.legend) as SowType[]).map((t) => (
          <li key={t} className="flex items-center gap-2">
            <SowSwatch type={t} />
            {copy.legend[t]}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-body-s text-muted-inverse md:hidden">{copy.swipe}</p>
    </div>
  );
}
