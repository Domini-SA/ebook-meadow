import { cart, useCart } from '@/shared/cart';
import type { Title } from '@/shared/catalog';
import { shop } from '@/shared/content';
import { toast } from '@/shared/toast';

import { Button, ButtonLink, type Variant } from './Button';
import { CheckIcon } from './Icons';

/** Adiciona ao carrinho e avisa no topo; se o título já está lá, vira o link "In your cart". */
export function AddToCart({
  title,
  label = shop.add,
  variant = 'primary',
  inCartVariant = 'outline',
  size = 'md',
  className,
}: {
  title: Title;
  label?: string;
  variant?: Variant;
  inCartVariant?: Variant;
  size?: 'md' | 'sm';
  className?: string;
}) {
  const inCart = useCart().includes(title.slug);
  if (inCart) {
    return (
      <ButtonLink
        href="/cart"
        variant={inCartVariant}
        size={size}
        className={className}
        aria-label={shop.inCartA11y(title.title)}
      >
        <CheckIcon />
        {shop.inCart}
      </ButtonLink>
    );
  }
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-label={label === shop.add ? shop.addA11y(title.title) : undefined}
      onClick={() => {
        cart.add(title.slug);
        toast.show(shop.added(title.title));
      }}
    >
      {label}
    </Button>
  );
}
