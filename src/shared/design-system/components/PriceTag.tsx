import { PRICE, pricing } from '@/shared/content';

import { cn } from '../cn';

/** Price tag (07): o preço nunca aparece sem "USD" e sem o reembolso de 14 dias na mesma vista. */
export function PriceTag({ size = 'large', className }: { size?: 'large' | 'compact'; className?: string }) {
  if (size === 'compact') {
    return (
      <p className={cn('flex items-baseline gap-2 text-ink-inverse', className)}>
        <span className="display text-price-s text-primary">{PRICE}</span>
        <span className="text-body-s text-muted-inverse">{pricing.compactMeta}</span>
      </p>
    );
  }
  return (
    <div className={cn('rounded-lg border border-border-inverse bg-surface p-6 text-ink-inverse md:p-8', className)}>
      <p className="label text-muted-inverse">{pricing.tagLabel}</p>
      <p className="mt-2 display text-price-l text-primary">{PRICE}</p>
      <p className="mt-2 text-body-s text-muted-inverse">{pricing.tagMeta}</p>
    </div>
  );
}
