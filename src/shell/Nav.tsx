import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { ctaLabel, nav } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

const SECTIONS = nav.tabs.flatMap((t) => t.sections);

/** Seção da home que está na tela: a última cujo topo passou de 40% da altura (as fichas empilham). */
function useActiveTab(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      // A seção atual é a de topo mais baixo entre as que já passaram de 40% da tela.
      let current: string | null = null;
      let best = -Infinity;
      for (const id of SECTIONS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight * 0.4 && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(nav.tabs.find((t) => current && t.sections.includes(current))?.href ?? null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return enabled ? active : null;
}

const tabBase =
  'label inline-flex min-h-11 items-center rounded-b-tab px-5 font-sans text-body font-semibold tracking-normal transition-colors duration-(--motion-duration-fast)';

/*
 * Nav (04/07): marca à esquerda, abas de fichário no centro (The kit, How it works, Sample, Questions) e "Buy US$19"
 * à direita. Aba ativa = ficha branca; inativa = verde-900; hover = azul-gelo. Cada aba rola até a seção e fica
 * ativa enquanto ela está na tela. Mobile: marca, "Buy" e "Menu", que abre a navegação por abas em tela cheia;
 * foco vai para "Close" e volta ao "Menu"; Esc fecha.
 */
export function Nav() {
  const path = usePathname();
  const active = useActiveTab(path === '/');
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-16 items-start justify-between gap-4')}>
        <Link
          href="/"
          className="mt-2.5 inline-flex min-h-11 items-center display text-body"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Sections" className="max-lg:hidden">
          <ul className="flex gap-2">
            {nav.tabs.map((t) => {
              const on = active === t.href;
              return (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    aria-current={on ? 'true' : undefined}
                    className={cn(
                      tabBase,
                      'min-h-[3.25rem]',
                      on ? 'bg-surface text-ink' : 'bg-tab-inactive text-surface hover:bg-cta-hover hover:text-ink',
                    )}
                  >
                    {t.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex gap-2">
          <ButtonLink
            href="/checkout"
            className={cn(tabBase, 'min-h-[3.25rem] rounded-t-none bg-surface text-on-cta hover:bg-cta-hover')}
          >
            <span className="max-lg:hidden">{nav.buy}</span>
            <span className="lg:hidden">{nav.buyShort}</span>
          </ButtonLink>
          <button
            ref={toggle}
            type="button"
            className={cn(
              tabBase,
              'min-h-[3.25rem] bg-tab-inactive text-surface hover:bg-cta-hover hover:text-ink lg:hidden',
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(path)}
          >
            {nav.menu}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg-deep px-6 pb-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.fast, ease: easing.standard }}
          >
            <div className="flex min-h-16 items-start justify-between">
              <span className="mt-2.5 inline-flex min-h-11 items-center display text-[0.875rem] whitespace-nowrap sm:text-body">
                {nav.brand}
              </span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className={cn(tabBase, 'min-h-[3.25rem] bg-surface text-ink hover:bg-cta-hover')}
              >
                {nav.close}
              </button>
            </div>
            <motion.ul className="mt-6 flex flex-col gap-2" variants={cascade} initial="hidden" animate="shown">
              {[...nav.tabs, nav.menuExtra, nav.access].map((l) => (
                <motion.li key={l.href} variants={cascadeItem}>
                  <Link
                    href={l.href}
                    onClick={(e) => {
                      close();
                      // Na home, rola depois de fechar o menu (o overflow do body volta antes).
                      if (path === '/' && l.href.startsWith('/#')) {
                        e.preventDefault();
                        window.history.replaceState(null, '', l.href);
                        window.setTimeout(() => document.getElementById(l.href.slice(2))?.scrollIntoView(), 60);
                      }
                    }}
                    className="flex min-h-12 items-center rounded-tab bg-bg px-4 text-body-l font-semibold hover:bg-cta-hover hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <ButtonLink href="/checkout" onClick={close} className="mt-8 w-full">
              {ctaLabel}
            </ButtonLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
