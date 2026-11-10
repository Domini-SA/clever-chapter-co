import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { BRAND, legal, nav, PRODUCT } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const TITLES: Record<string, string> = {
  '/': `Stop rereading. Start recalling. · ${PRODUCT}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Receipt · ${BRAND}`,
  '/access': `Access my kit · ${BRAND}`,
};

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();
  // O checkout é a página hospedada da 2thx (06): só a faixa "Secure checkout by 2thx", sem nav nem rodapé.
  const focus = path === '/checkout';

  useEffect(() => {
    const known = TITLES[path] ?? (legal[path] ? `${legal[path].tab} · ${BRAND}` : null);
    document.title = known ?? `Not in the binder · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!known) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora vinda de outra página (/#buy): rola até a seção depois que a página entra.
    if (window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
