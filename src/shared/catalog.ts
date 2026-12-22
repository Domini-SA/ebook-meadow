/*
 * Catálogo da loja. Os dados ficam em src/content/catalog.json: o site lê daqui, o servidor de checkout lê o mesmo
 * arquivo para cobrar o preço certo, e scripts/make-samples.py gera os PDFs de amostra a partir dele.
 * FICTÍCIO: todos os títulos, capítulos, páginas, datas e preços são exemplos inventados.
 */
import data from '@/content/catalog.json';

export type Tone = 'marigold' | 'green' | 'terracotta' | 'cream';
export type Art = 'sprout' | 'bed' | 'lamp' | 'tomato' | 'jar' | 'pot' | 'heap' | 'flower';
export type Shelf = { slug: string; name: string };
export type Chapter = { n: number; title: string; summary: string; pages: number };
export type LibraryFile = { id: string; name: string; meta: string };

export type Title = {
  slug: string;
  shelf: string;
  title: string;
  /** Título quebrado em linhas, como aparece na capa. */
  cover: string[];
  eyebrow: string;
  tone: Tone;
  art: Art;
  /** Em dólares, com centavos. */
  price: number;
  promise: string;
  updated: string;
  chapters: Chapter[];
  pages: number;
  fit: string[];
  skip: string[];
  extras: LibraryFile[];
};

type RawTitle = Omit<Title, 'chapters' | 'pages'> & { chapters: [string, string, number][] };

export const shelves: Shelf[] = data.shelves;

export const titles: Title[] = (data.titles as unknown as RawTitle[]).map((t) => {
  const chapters = t.chapters.map(([title, summary, pages], i) => ({ n: i + 1, title, summary, pages }));
  return { ...t, chapters, pages: chapters.reduce((sum, c) => sum + c.pages, 0) };
});

const bySlug = new Map(titles.map((t) => [t.slug, t]));

export const getTitle = (slug: string) => bySlug.get(slug);
export const shelfName = (t: Title) => shelves.find((s) => s.slug === t.shelf)?.name ?? '';
export const titlesIn = (shelf: string) => titles.filter((t) => t.shelf === shelf);

/** O livro de destaque da home. */
export const ALMANAC = getTitle('planting-almanac')!;

/** Soma em centavos: 12.90 + 11.90 em ponto flutuante não dá exatamente 24.80. */
export const sumPrices = (prices: number[]) => prices.reduce((sum, p) => sum + Math.round(p * 100), 0) / 100;

export const money = (n: number) => `$${n.toFixed(2)}`;

/** Outros títulos para sugerir: primeiro os da mesma estante, depois o resto, sem os que já estão em `exclude`. */
export function suggest(exclude: string[], shelf?: string, max = 4): Title[] {
  const rest = titles.filter((t) => !exclude.includes(t.slug));
  return [...rest.filter((t) => t.shelf === shelf), ...rest.filter((t) => t.shelf !== shelf)].slice(0, max);
}

/** Tudo o que o comprador baixa de um título: PDF, EPUB e os extras. */
export const filesOf = (t: Title): LibraryFile[] => [
  { id: `${t.slug}-pdf`, name: t.title, meta: `PDF · ${t.pages} pages` },
  { id: `${t.slug}-epub`, name: t.title, meta: 'EPUB · for e-readers' },
  ...t.extras.map((e) => ({ ...e, id: `${t.slug}-${e.id}` })),
];
