import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path} className="on-light">
      <ShortPage.Item>
        <Eyebrow light>{doc.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 max-w-[56rem] display text-h1 text-bg">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-s text-muted">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[46rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t border-border-strong py-6">
            <h2 className="text-h3 font-bold">{s.h}</h2>
            <p className="mt-2 text-body-m text-muted">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="flex max-w-[46rem] flex-wrap gap-x-8 gap-y-1 border-t border-border-strong pt-5">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-11 items-center text-body-m font-bold text-bg underline-offset-4 hover:underline"
          >
            {d.eyebrow} →
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
