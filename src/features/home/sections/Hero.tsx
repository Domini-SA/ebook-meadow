import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef, useState } from 'react';

import { DEFAULT_ZONE, MONTHS_LONG, nextSowing } from '@/shared/calendar';
import { ALMANAC } from '@/shared/catalog';
import { ctaLabel, ctaMeta, hero, tag } from '@/shared/content';
import { AddToCart, Book, ButtonLink, cn, container, PlantTag } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing, settleVariants } from '@/shared/motion/tokens';

/** Etiqueta "Sow this month" a partir da data de hoje (zona 7 quando a pessoa não informou a sua — 04). */
export function useMonthTag(offset = 0) {
  const now = new Date().getMonth();
  const s = nextSowing((now + offset) % 12, DEFAULT_ZONE);
  const eyebrow =
    offset > 0 ? tag.nextUp : s.month === now ? (s.indoors ? tag.sowIndoors : tag.sowThisMonth) : tag.nextUp;
  return { eyebrow, line: tag.line(s.crop, DEFAULT_ZONE, MONTHS_LONG[s.month]!), key: `${s.crop}-${s.month}` };
}

/** A bancada (foto PROVISÓRIA) com o ebook por cima. O livro original da imagem foi apagado; o daqui é HTML. */
export function Bench({
  rotate,
  y,
  className,
}: {
  rotate?: MotionValue<number>;
  y?: MotionValue<number>;
  className?: string;
}) {
  return (
    <motion.div
      className={cn('relative aspect-[840/900] w-full', className)}
      variants={cascade}
      initial="hidden"
      animate="shown"
    >
      <motion.picture variants={settleVariants} custom={0} className="absolute inset-0 lg:bench-fade">
        <source type="image/avif" srcSet="/img/bench.avif" />
        <img
          src="/img/bench.webp"
          srcSet="/img/bench-560.webp 560w, /img/bench.webp 840w"
          sizes="(min-width: 64rem) 50vw, 100vw"
          alt={hero.benchAlt}
          width={840}
          height={900}
          fetchPriority="high"
          className="size-full object-cover"
        />
      </motion.picture>
      <motion.div
        variants={settleVariants}
        custom={2}
        className="absolute top-[20.5%] left-[21%] w-[43%]"
        style={{ rotate, y }}
      >
        <Book />
      </motion.div>
    </motion.div>
  );
}

/*
 * Herói (06): "Sow on time." em Display/XL (é o LCP, texto HTML), CTA com o preço e a etiqueta do mês.
 * Motion: objetos da bancada assentam (720 ms, settle, 60 ms entre eles); no scroll o ebook gira até 4° e sobe
 * 12 px, e a etiqueta troca para o próximo mês com crossfade de 240 ms. Reduced motion: tudo no estado final.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const [later, setLater] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setLater(v > 0.35));
  const now = useMonthTag(0);
  const next = useMonthTag(1);
  const shown = later && !reduce && next.key !== now.key ? next : now;

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden bg-bg text-ink-inverse">
      <div
        className={cn(
          container,
          'grid items-center gap-y-6 pt-8 pb-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-10',
        )}
      >
        <motion.div className="relative z-10" variants={cascade} initial="hidden" animate="shown">
          <h1 id="hero-title" className="display text-display-xl">
            {hero.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[27rem] text-body-l">
            {hero.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8">
            <div id="hero-cta" className="flex flex-col gap-3 sm:flex-row">
              <AddToCart title={ALMANAC} label={ctaLabel} inCartVariant="secondary" />
              <ButtonLink href="/#books" variant="secondary">
                {hero.browse}
              </ButtonLink>
            </div>
            <p className="mt-3 text-body-s text-muted-inverse">{ctaMeta}</p>
          </motion.div>
          <motion.div variants={cascadeItem} className="mt-10 hidden lg:block" aria-live="polite">
            <MonthTag eyebrow={shown.eyebrow} line={shown.line} k={shown.key} />
          </motion.div>
        </motion.div>

        <div className="relative -mx-5 md:mx-auto md:w-[80%] lg:mx-0 lg:-mr-20 lg:w-auto">
          <Bench rotate={reduce ? undefined : rotate} y={reduce ? undefined : y} />
        </div>

        <div className="lg:hidden">
          <MonthTag eyebrow={now.eyebrow} line={now.line} k={now.key} />
        </div>
      </div>
    </section>
  );
}

function MonthTag({ eyebrow, line, k }: { eyebrow: string; line: string; k: string }) {
  return (
    <div className="relative inline-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={k}
          className="[grid-area:1/1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.base, ease: easing.standard }}
        >
          <PlantTag eyebrow={eyebrow} line={line} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
