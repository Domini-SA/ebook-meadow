import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Calendar } from './sections/Calendar';
import { Hero } from './sections/Hero';
import { Inside } from './sections/Inside';
import { Faq, ForYou, Pricing, Refund } from './sections/Offer';

// Home (06): herói, o que vem na caixa, amostra do calendário, para quem é, preço, reembolso e FAQ.
// Sem depoimento, logo ou número de resultado (03). Seção de autor fica de fora até o 09 definir quem é.
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <Inside />
        <Calendar />
        <ForYou />
        <Pricing />
        <Refund />
        <Faq />
      </main>
      <StickyBuyBar />
    </>
  );
}
