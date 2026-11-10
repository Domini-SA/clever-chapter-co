import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Páginas legais (sitemap 04: /privacy, /terms, /refund): ficha branca com aba sobre o verde. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage tab={doc.tab} stateKey={path}>
      <ShortPage.Item as="h1" className="max-w-[48rem] display text-h1">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body text-text-soft">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[44rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t-2 border-rule py-6">
            <h2 className="display text-h3">{s.h}</h2>
            <p className="mt-2 text-body-l">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="flex max-w-[44rem] flex-wrap gap-x-8 gap-y-1 border-t-2 border-rule pt-5">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
          >
            {d.tab}
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
