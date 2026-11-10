import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { container } from './Bits';

/*
 * Página curta como ficha sobre o verde (06: Receipt, Access my kit, Your kit, legais): aba no topo, linha orquídea,
 * ficha branca (ou verde-claro) com 120 px de margem no desktop e largura toda no celular. Entra em cascata.
 */
export function ShortPage({
  tab,
  tone = 'white',
  stateKey,
  className,
  children,
}: {
  tab: string;
  tone?: 'white' | 'alt';
  stateKey?: string;
  className?: string;
  children: ReactNode;
}) {
  const bg = tone === 'alt' ? 'bg-surface-alt' : 'bg-surface';
  return (
    <main id="content" className="min-h-[calc(100svh-4rem)] bg-bg pt-6 md:pt-10">
      <div className="mx-auto w-full max-w-[90rem] md:px-8 lg:px-[7.5rem]">
        <div className="px-6 md:px-11">
          <p className={cn('inline-flex min-h-[2.625rem] items-center rounded-t-tab px-5 label text-ink', bg)}>{tab}</p>
        </div>
        <div className={cn('on-light min-h-[calc(100svh-12rem)] rounded-t-card text-ink md:rounded-card', bg)}>
          <div aria-hidden className="h-[3px] translate-y-6 bg-topline" />
          <motion.div
            key={stateKey}
            variants={cascade}
            initial="hidden"
            animate="shown"
            className={cn(container, 'max-w-none pt-14 pb-16 md:px-11 md:pt-16 md:pb-20', className)}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </main>
  );
}

const items = { div: motion.div, p: motion.p, h1: motion.h1, h2: motion.h2, ul: motion.ul } as const;

ShortPage.Item = function Item({
  as = 'div',
  className,
  children,
}: {
  as?: keyof typeof items;
  className?: string;
  children: ReactNode;
}) {
  const Tag = items[as];
  return (
    <Tag variants={cascadeItem} className={className}>
      {children}
    </Tag>
  );
};
