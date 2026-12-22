import kaleImg from '@/assets/photos/kale-harvest.jpg';
import raisedBedImg from '@/assets/photos/raised-bed.jpg';
import trowelImg from '@/assets/photos/trowel-bed.jpg';
import { ALMANAC } from '@/shared/catalog';
import { ctaLabel, faq, forYou, pricing, refund } from '@/shared/content';
import {
  AddToCart,
  CheckIcon,
  cn,
  container,
  Eyebrow,
  FaqList,
  PlantTag,
  PriceTag,
  RefundIcon,
  Reveal,
} from '@/shared/design-system';

// Posição das três etiquetas sobre a foto do canteiro (06).
const STAKES = [{ tag: 'left-[4%] top-[5%]' }, { tag: 'left-[40%] top-[22%]' }, { tag: 'left-[10%] top-[40%]' }];

/** "Made for small plots": três etiquetas sobre a foto de um canteiro elevado. */
export function ForYou() {
  return (
    <section aria-labelledby="for-you-title" className="on-light bg-bg-light py-20 md:py-28">
      <div className={cn(container, 'grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16')}>
        <div className="flex flex-col">
          <Reveal>
            <Eyebrow light>{forYou.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="for-you-title" className="mt-3 display text-h1 text-bg">
            {forYou.title}
          </Reveal>
          <Reveal as="p" i={2} className="mt-5 max-w-[26rem] text-body-l text-muted">
            {forYou.body}
          </Reveal>
          <Reveal as="p" i={3} className="mt-10 max-w-[26rem] text-body-s text-muted lg:mt-auto">
            {forYou.notFor}
          </Reveal>
        </div>

        {/* Desktop: foto do canteiro com as etiquetas por cima. Mobile: foto e etiquetas empilhadas, estaca à esquerda. */}
        <Reveal i={1}>
          <img
            src={raisedBedImg}
            alt={forYou.photoAlt}
            width={1024}
            height={724}
            loading="lazy"
            decoding="async"
            className="mb-8 aspect-[4/3] w-full rounded-lg object-cover object-[50%_70%] lg:hidden"
          />
          <div className="relative hidden aspect-[660/500] overflow-hidden rounded-lg lg:block">
            <img
              src={raisedBedImg}
              alt={forYou.photoAlt}
              width={1024}
              height={724}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-[50%_70%]"
            />
            <ul aria-label={forYou.stakesLabel} className="absolute inset-0">
              {forYou.stakes.map((s, i) => (
                <li key={s.line}>
                  <PlantTag
                    tone="marigold"
                    eyebrow={s.eyebrow}
                    line={s.line}
                    className={cn('absolute', STAKES[i]!.tag)}
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="relative pb-16 lg:hidden">
            <span aria-hidden className="absolute top-8 bottom-6 left-3 w-1.5 bg-accent" />
            <span aria-hidden className="absolute top-20 bottom-6 left-7 w-1.5 bg-accent" />
            <ul aria-label={forYou.stakesLabel} className="relative flex flex-col gap-6">
              {forYou.stakes.map((s, i) => (
                <li key={s.line} className={cn(i === 1 && 'ml-6')}>
                  <PlantTag tone="marigold" eyebrow={s.eyebrow} line={s.line} />
                </li>
              ))}
            </ul>
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-12 rounded-lg bg-footer" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Preço e o que inclui. Card com o preço (Price tag large) + CTA. */
export function Pricing() {
  return (
    <section id="price" aria-labelledby="price-title" className="bg-bg py-20 text-ink-inverse md:py-28">
      <div className={cn(container, 'grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]')}>
        <div>
          <Reveal>
            <Eyebrow>{pricing.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="price-title" className="mt-3 display text-h1">
            {pricing.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </Reveal>
          <Reveal as="ul" i={2} className="mt-8 flex flex-col gap-3.5">
            {pricing.items.map((it) => (
              <li key={it} className="flex items-start gap-3 text-body-l">
                <CheckIcon className="mt-1 text-primary" />
                {it}
              </li>
            ))}
          </Reveal>
        </div>
        <Reveal i={2}>
          <img
            src={kaleImg}
            alt={pricing.photoAlt}
            width={1024}
            height={682}
            loading="lazy"
            decoding="async"
            className="mb-5 aspect-[3/2] w-full rounded-lg object-cover"
          />
          <PriceTag />
          <AddToCart title={ALMANAC} label={ctaLabel} inCartVariant="secondary" className="mt-5 w-full" />
          <p className="mt-3 text-center text-body-s text-muted-inverse">{pricing.secure}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Refund() {
  return (
    <section aria-labelledby="refund-title" className="on-light bg-surface-light py-16 md:py-20">
      <div className={cn(container, 'flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10')}>
        <span
          aria-hidden
          className="inline-flex size-20 shrink-0 items-center justify-center rounded-lg bg-bg text-primary"
        >
          <RefundIcon className="size-8" />
        </span>
        <div>
          <h2 id="refund-title" className="display text-h2 text-bg">
            {refund.title}
          </h2>
          <p className="mt-3 max-w-[50rem] text-body-l text-muted">{refund.body}</p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light scroll-mt-16 bg-bg-light py-20 md:py-28">
      <div className={cn(container, 'grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20')}>
        <div>
          <Reveal>
            <Eyebrow light>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="mt-3 display text-h1 text-bg">
            {faq.title}
          </Reveal>
          <Reveal i={2} className="mt-8 hidden md:block lg:mt-10">
            <img
              src={trowelImg}
              alt={faq.photoAlt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-lg object-cover lg:aspect-[4/5]"
            />
          </Reveal>
        </div>
        <Reveal i={1}>
          <FaqList items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}
