/*
 * Dados da amostra do calendário (06, "Peek at the calendar"). FICTÍCIO: as culturas e janelas são exemplos de
 * layout plausíveis (09, "Dados de plantio"); o calendário final precisa de revisão hortícola por zona.
 * Meses em fração: 0 = início de janeiro, 12 = fim de dezembro.
 */
export type SowType = 'indoors' | 'direct' | 'transplant' | 'harvest';
export type Window = { type: SowType; from: number; to: number };
export type Crop = { name: string; windows: Window[] };
export type Zone = { id: number; lastFrost: string; firstFrost: string; spring: number; fall: number };

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
export const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Zonas da amostra. A da página de exemplo é a 7 (06); o download cobre 3 a 10. `spring`/`fall` deslocam as janelas. */
export const ZONES: Zone[] = [
  { id: 5, lastFrost: 'May 15', firstFrost: 'Oct 1', spring: 1, fall: -0.75 },
  { id: 6, lastFrost: 'Apr 30', firstFrost: 'Oct 15', spring: 0.5, fall: -0.35 },
  { id: 7, lastFrost: 'Apr 15', firstFrost: 'Oct 25', spring: 0, fall: 0 },
  { id: 8, lastFrost: 'Mar 30', firstFrost: 'Nov 10', spring: -0.5, fall: 0.5 },
];
export const DEFAULT_ZONE = 7;

// Zona 7, lida do 06.
const ZONE7: Crop[] = [
  {
    name: 'Tomatoes',
    windows: [
      { type: 'indoors', from: 1, to: 3 },
      { type: 'transplant', from: 3.5, to: 5 },
      { type: 'harvest', from: 6, to: 9 },
    ],
  },
  {
    name: 'Peppers',
    windows: [
      { type: 'indoors', from: 1, to: 2 },
      { type: 'transplant', from: 4, to: 5 },
      { type: 'harvest', from: 6.5, to: 9.5 },
    ],
  },
  {
    name: 'Lettuce',
    windows: [
      { type: 'direct', from: 2, to: 3.4 },
      { type: 'harvest', from: 3.6, to: 5.5 },
      { type: 'direct', from: 7, to: 8.1 },
      { type: 'harvest', from: 8.4, to: 10.5 },
    ],
  },
  {
    name: 'Peas',
    windows: [
      { type: 'direct', from: 1.5, to: 3 },
      { type: 'harvest', from: 4, to: 5.5 },
    ],
  },
  {
    name: 'Carrots',
    windows: [
      { type: 'direct', from: 2, to: 3.4 },
      { type: 'harvest', from: 5, to: 6 },
      { type: 'direct', from: 6.2, to: 7.5 },
      { type: 'harvest', from: 9, to: 11 },
    ],
  },
  {
    name: 'Garlic',
    windows: [
      { type: 'harvest', from: 5, to: 6.5 },
      { type: 'direct', from: 9, to: 11 },
    ],
  },
];

const clamp = (n: number) => Math.min(12, Math.max(0, n));

/** Janelas de uma zona: primavera (antes de julho) desloca com a última geada, outono com a primeira. */
export function cropsFor(zoneId: number): Crop[] {
  const z = ZONES.find((x) => x.id === zoneId) ?? ZONES.find((x) => x.id === DEFAULT_ZONE)!;
  return ZONE7.map((c) => ({
    ...c,
    windows: c.windows.map((w) => {
      const shift = (w.from + w.to) / 2 < 6 ? z.spring : z.fall;
      return { ...w, from: clamp(w.from + shift), to: clamp(w.to + shift) };
    }),
  }));
}

const SOWING: SowType[] = ['indoors', 'direct'];

/** Culturas para semear no mês (0–11) de uma zona: alguma janela de semeadura cruza o mês. */
export function sowIn(month: number, zoneId = DEFAULT_ZONE) {
  return cropsFor(zoneId)
    .map((c) => ({
      crop: c.name,
      window: c.windows.find((w) => SOWING.includes(w.type) && w.from < month + 1 && w.to > month),
    }))
    .filter((x): x is { crop: string; window: Window } => Boolean(x.window));
}

/** O próximo mês (a partir de `month`, inclusive) com algo para semear. Nunca fica sem resposta. */
export function nextSowing(month: number, zoneId = DEFAULT_ZONE) {
  for (let i = 0; i < 12; i++) {
    const m = (month + i) % 12;
    const list = sowIn(m, zoneId);
    if (list.length) return { month: m, crop: list[0]!.crop, indoors: list[0]!.window.type === 'indoors' };
  }
  return { month, crop: 'Garlic', indoors: false };
}
