import { motion } from 'motion/react';

import { KNOWN_PATHS, notFound } from '@/shared/content';
import { ButtonLink, cn, container, FlipCard, Lines } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

import { nearest } from './nearest';

/*
 * 404 (06): "This page isn't in the binder." sobre o verde, botão para a home, link para /access e uma ficha com a
 * pergunta "Where did this page go?" que vira como a da home ("Back on the home page."). Se o endereço parece erro
 * de digitação, sugere o mais próximo. O status 404 real vem do nginx; aqui a página ganha noindex (App).
 */
export function NotFoundPage() {
  const path = usePathname();
  const near = nearest(path, KNOWN_PATHS);
  return (
    <main id="content" className="min-h-[calc(100svh-4rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-10 pt-10 pb-20 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:gap-16 md:py-24',
        )}
      >
        <div>
          <motion.h1 variants={cascadeItem} className="display text-h1">
            <Lines lines={notFound.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[30rem] text-body-l">
            {notFound.body}
          </motion.p>
          {near && near !== '/' && (
            <motion.p variants={cascadeItem} className="mt-3 text-body">
              {notFound.suggest}{' '}
              <Link href={near} className="font-semibold underline underline-offset-4">
                {near}
              </Link>
              ?
            </motion.p>
          )}
          <motion.div variants={cascadeItem} className="mt-7">
            <ButtonLink href="/" className="max-md:w-full">
              {notFound.cta}
            </ButtonLink>
          </motion.div>
          <motion.div variants={cascadeItem} className="mt-3">
            <Link
              href="/access"
              className="inline-flex min-h-11 items-center text-body font-semibold underline underline-offset-4"
            >
              {notFound.alt}
            </Link>
          </motion.div>
        </div>
        <motion.div variants={cascadeItem} className="max-w-[26rem]">
          <FlipCard card={notFound.card} size="s" />
        </motion.div>
      </motion.div>
    </main>
  );
}
