import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-xl',
            'h1',
            'h2',
            'h3',
            'h4',
            'tag',
            'logo',
            'price-l',
            'price-s',
            'button',
            'button-s',
            'body-l',
            'body-m',
            'body-s',
            'field',
            'label',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
