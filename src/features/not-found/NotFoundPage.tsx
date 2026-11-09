import { motion } from 'motion/react';

import { Bench } from '@/features/home/sections/Hero';
import { notFound } from '@/shared/content';
import { ButtonLink, Eyebrow, PlantTag } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

// 404 (06): "This bed is empty." ao lado da bancada, com a etiqueta "Nothing planted here". Sem erro técnico.
// A bancada vem com o ebook: a foto PROVISÓRIA teve o livro original apagado e não fica bem vazia.
export function NotFoundPage() {
  return (
    <main
      id="content"
      className="grid bg-bg text-ink-inverse lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <motion.div
        className="flex flex-col justify-center px-5 py-14 md:px-8 lg:pr-12 lg:pl-[max(3rem,calc(50vw-40rem))]"
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <motion.div variants={cascadeItem}>
          <Eyebrow>{notFound.eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-4 display text-display-xl">
          {notFound.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-6 max-w-[30rem] text-body-l text-muted-inverse">
          {notFound.body}
        </motion.p>
        <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">{notFound.home}</ButtonLink>
          <ButtonLink href="/access" variant="secondary">
            {notFound.library}
          </ButtonLink>
        </motion.div>
      </motion.div>
      <div className="relative flex items-center overflow-hidden pb-10 lg:pb-0">
        <Bench />
        <PlantTag
          tone="marigold"
          eyebrow={notFound.tagEyebrow}
          line={notFound.tagLine}
          className="absolute top-[58%] left-5 z-10 md:left-[8%]"
        />
      </div>
    </main>
  );
}
