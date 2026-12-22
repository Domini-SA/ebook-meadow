import { motion } from 'motion/react';
import { useEffect } from 'react';

import { TitleFiles } from '@/features/access/Files';
import { rememberOwned } from '@/features/access/session';
import { useMonthTag, Bench } from '@/features/home/sections/Hero';
import { readOrder } from '@/features/checkout/api';
import { cart } from '@/shared/cart';
import { money } from '@/shared/catalog';
import { tag, thanks } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, PlantTag, ShortPage } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): a mesma bancada do herói, "You're all set.", abrir a biblioteca, a etiqueta
 * "Start this week" e os arquivos dos títulos comprados. Só afirma pagamento quando o provedor devolve a referência (?ref=).
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const month = useMonthTag(0);
  const saved = readOrder();
  const order = saved && saved.id === ref ? saved : null;

  // Pedido pago: o carrinho esvazia e os títulos vão para a biblioteca deste navegador (simulação).
  const paidItems = order?.items.join(',') ?? '';
  useEffect(() => {
    if (!paidItems) return;
    cart.clear();
    rememberOwned(paidItems.split(','));
  }, [paidItems]);

  if (!ref) {
    return (
      <ShortPage>
        <div className="on-light max-w-[44rem]">
          <ShortPage.Item>
            <Eyebrow light>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-3 display text-h1 text-bg">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l text-muted">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access" variant="dark">
              {thanks.cta}
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <main id="content" className="overflow-hidden bg-bg text-ink-inverse">
      <div
        className={cn(
          container,
          'grid items-center gap-y-8 pt-10 pb-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-10',
        )}
      >
        <motion.div variants={cascade} initial="hidden" animate="shown">
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.eyebrow(order ? money(order.total) : undefined)}</Eyebrow>
            <p className="mt-1 text-body-s text-muted-inverse tabular-nums">{thanks.order(ref)}</p>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-5 display text-display-xl">
            {thanks.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[28rem] text-body-l">
            <span role="status">{thanks.body}</span>
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-4 text-body-s text-muted-inverse">
            {thanks.note}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-10">
            <PlantTag tone="marigold" eyebrow={tag.startThisWeek} line={month.line} />
          </motion.div>
        </motion.div>
        <div className="relative -mx-5 md:mx-auto md:w-[70%] lg:mx-0 lg:-mr-20 lg:w-auto">
          <Bench />
        </div>
      </div>
      {order && (
        <section aria-label={thanks.yours} className="on-light bg-bg-light py-14 text-ink md:py-20">
          <div className={container}>
            <div className="max-w-[52rem]">
              <TitleFiles slugs={order.items} />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
