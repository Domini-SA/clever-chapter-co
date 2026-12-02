import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';

import notebookOnGrass from '@/assets/photos/notebook-on-grass.jpg';
import writingAtDesk from '@/assets/photos/writing-at-desk.jpg';
import { how, inside, techniques } from '@/shared/content';
import { ArrowIcon, BackIcon, cn, HandNote, Lines, Reveal, TabSection } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/** Ficha pequena com linha orquídea e, se `lines`, pauta (folha de fichas; nas pilhas de Leitner vai lisa). */
function MiniCard({ className, dashed, lines = true }: { className?: string; dashed?: boolean; lines?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden bg-surface',
        lines && 'ruled [--rule-gap:0.6rem]',
        dashed ? 'border border-dashed border-text-soft' : 'rounded-sm border border-rule',
        className,
      )}
    >
      <div className="mt-[0.9rem] h-0.5 bg-topline" />
    </div>
  );
}

/*
 * What's inside (06): o kit é PDF impresso em casa. À direita, os três arquivos como objetos: página do ebook,
 * folha de 6 fichas com linhas de corte tracejadas e o plano semanal; legendas escritas à mão. Os objetos sobem
 * em sequência ao entrar na tela.
 */
export function Inside() {
  return (
    <TabSection id="inside" tab={inside.tab} labelledBy="inside-title" tone="white">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 id="inside-title" className="display text-h1">
            {inside.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-body-l max-md:hidden">{inside.body}</p>
          <p className="mt-5 text-body md:hidden">{inside.bodyMobile}</p>
          <p className="mt-8 text-body-l font-semibold">{inside.noShip}</p>
          <p className="mt-6 inline-block rounded-sm bg-surface-alt px-3 py-2 label">{inside.paper}</p>
          <img
            src={writingAtDesk}
            alt={inside.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 block aspect-[4/3] w-full max-w-[34rem] rounded-sm object-cover object-[70%_50%] shadow-card max-md:aspect-[3/2]"
          />
        </Reveal>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-4 gap-y-6 md:gap-x-0">
          <Reveal i={1} className="relative z-10">
            <div className="rounded-sm border border-text-soft bg-surface shadow-card">
              <p className="px-4 pt-4 pb-3 label uppercase">{inside.page.kicker}</p>
              <div className="h-[3px] bg-topline" />
              <div className="ruled px-4 pt-3 pb-8 [--rule-gap:1.5rem]">
                <p className="display text-[clamp(1.25rem,1rem+1.2vw,2.25rem)] leading-tight">
                  <Lines lines={inside.page.title} />
                </p>
                {inside.page.lines.map((l) => (
                  <p key={l} className="hand text-body leading-6 max-md:hidden">
                    {l}
                  </p>
                ))}
              </div>
            </div>
            <HandNote className="mt-3 max-md:text-body">{inside.ebookNote}</HandNote>
          </Reveal>
          <Reveal i={2} className="md:-ml-4 md:pt-12">
            <div className="grid grid-cols-2 gap-2 rounded-sm border border-text-soft bg-surface p-3 shadow-card md:gap-3 md:p-4">
              {Array.from({ length: 6 }, (_, k) => (
                <MiniCard key={k} dashed className="h-10 md:h-14" />
              ))}
            </div>
            <HandNote className="mt-3 max-md:text-body">{inside.cardsNote}</HandNote>
          </Reveal>
          <Reveal i={3} className="col-span-2 md:ml-[4%]">
            <div className="rounded-sm border border-border bg-surface-alt p-4 shadow-card">
              <p className="label uppercase">{inside.plan.title}</p>
              <ol className="mt-3 grid grid-cols-7">
                {inside.plan.days.map((d, i) => (
                  <li key={d.d} className={cn('min-h-20 px-1.5 md:px-2', i > 0 && 'border-l-2 border-rule')}>
                    <span className="block label font-normal">
                      <span className="max-md:hidden">{d.d}</span>
                      <span className="md:hidden">{d.m}</span>
                    </span>
                    <span className="mt-2 block text-body leading-snug max-md:hidden">{d.t}</span>
                    {i === 0 && <span className="mt-2 block text-body md:hidden">{d.t.split(':')[0]}</span>}
                  </li>
                ))}
              </ol>
            </div>
            <HandNote className="mt-3 max-md:text-body">
              <span className="max-md:hidden">{inside.planNote}</span>
              <span className="md:hidden">{inside.planNoteMobile}</span>
            </HandNote>
          </Reveal>
        </div>
      </div>
    </TabSection>
  );
}

/*
 * How it works (06): caixa de Leitner com cinco divisórias e pilhas de 9, 6, 4, 2 e 1 fichas. As pilhas descem
 * na caixa em sequência ao entrar na tela (com reduced-motion, já no lugar). No celular, vista de cima: uma linha
 * por caixa.
 */
export function How() {
  const reduce = useReducedMotion();
  const tabPos = ['justify-start', 'justify-end', 'justify-center', 'justify-end', 'justify-end'];
  return (
    <TabSection id="how" tab={how.tab} tabAt="center" labelledBy="how-title" tone="deep">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
        <Reveal>
          <h2 id="how-title" className="display text-h1">
            {how.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-body-l max-md:hidden">{how.body}</p>
          <p className="mt-5 text-body md:hidden">{how.bodyMobile}</p>
        </Reveal>
        <Reveal i={1} className="flex flex-col gap-4 lg:pb-3 lg:pl-16">
          <p className="flex items-center gap-2 hand text-[1.25rem] font-semibold text-cta-hover">
            <span className="max-md:hidden">{how.right}</span>
            <span className="md:hidden">{how.rightMobile}</span>
            <ArrowIcon className="size-4" />
          </p>
          <p className="flex items-center gap-2 hand text-[1.25rem] font-semibold">
            {how.wrong}
            <BackIcon className="size-4" />
          </p>
        </Reveal>
      </div>

      <figure className="mt-14 md:mt-20">
        <ol aria-label={how.boxesLabel} className="grid gap-4 md:grid-cols-5 md:gap-4">
          {how.boxes.map((b, i) => (
            <li key={b.label} className="flex flex-col">
              <div className={cn('flex', tabPos[i])}>
                <span className="flex min-h-9 items-center rounded-t-tab bg-surface-alt px-3.5 label text-ink">
                  {b.label}
                </span>
              </div>
              <div className="relative flex h-24 items-end rounded-b-card bg-surface-alt px-3 pb-2 md:h-64 md:rounded-tr-card md:px-3.5 md:pb-0">
                <motion.div
                  className="relative w-full"
                  initial={reduce ? false : { y: -40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: duration.stack, ease: easing.out, delay: 0.1 + i * 0.12 }}
                >
                  {/* Pilha: fichas de trás aparecem como bordas acima da ficha da frente. */}
                  <div className="relative max-md:hidden" style={{ height: `${7.5 + (b.cards - 1) * 0.7}rem` }}>
                    {Array.from({ length: b.cards }, (_, k) => (
                      <div
                        key={k}
                        className="absolute inset-x-0"
                        style={{ bottom: `${k * 0.7}rem`, left: `${(k % 2) * 0.35}rem`, zIndex: b.cards - k }}
                      >
                        <MiniCard lines={false} className="h-[7.5rem] shadow-card" />
                      </div>
                    ))}
                  </div>
                  <p className="hand text-body text-ink md:hidden">{how.count(b.cards)}</p>
                  <div aria-hidden className="mb-1 h-8 ruled [--rule-gap:0.35rem] md:hidden" />
                </motion.div>
                <span className="sr-only">{how.count(b.cards)}</span>
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden className="h-5 rounded-sm bg-rule max-md:hidden" />
        <figcaption className="mt-5 max-w-[34rem] text-body text-text-soft-on-green">{how.caption}</figcaption>
      </figure>
    </TabSection>
  );
}

// Deslocamento de cada aba no fichário (06: abas desencontradas), em % da largura.
const TAB_OFFSET = [0, 20, 42, 62, 75, 4, 26, 47, 66, 76, 6, 64];

/*
 * The 12 techniques (06): fichário com 12 abas desencontradas. Cada aba é uma aba de verdade (tablist vertical,
 * setas ↑ ↓, Home, End); a técnica escolhida sai do fichário como ficha puxada, com o que ela é e quantas fichas
 * tem no kit. Começa em Active recall, que a ficha de amostra logo abaixo põe em prática.
 */
export function Techniques() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(techniques.items.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = techniques.items[active]!;

  const onKey = (e: KeyboardEvent) => {
    const last = techniques.items.length - 1;
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? active === last
          ? 0
          : active + 1
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? active === 0
            ? last
            : active - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <TabSection id="techniques" tab={techniques.tab} tabAt="end" labelledBy="tech-title" tone="alt">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 id="tech-title" className="display text-h1">
            <Lines lines={techniques.title} />
          </h2>
          <p className="mt-6 max-w-[30rem] text-body-l max-md:hidden">{techniques.body}</p>
          <p className="mt-5 text-body md:hidden">{techniques.bodyMobile}</p>
          <HandNote className="mt-8 text-[1.25rem] font-semibold max-md:hidden">{techniques.pull}</HandNote>
          <img
            src={notebookOnGrass}
            alt={techniques.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-8 block aspect-[4/3] w-full max-w-[30rem] rounded-sm object-cover object-[75%_50%] shadow-card max-md:aspect-[3/2]"
          />
        </Reveal>

        <Reveal i={1}>
          <div role="tablist" aria-label={techniques.listLabel} aria-orientation="vertical">
            {techniques.items.map((it, i) => {
              const on = i === active;
              return (
                <div key={it.name} className="-mt-px rounded-t-sm border border-rule bg-surface first:mt-0">
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tech-tab-${i}`}
                    aria-selected={on}
                    aria-controls="tech-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={onKey}
                    className={cn(
                      '-mt-px flex min-h-11 items-center rounded-t-tab px-3.5 label transition-colors duration-(--motion-duration-fast) hover:bg-rule max-md:ml-[calc(var(--p)*0.55%)] md:ml-[calc(var(--p)*1%)]',
                      on ? 'bg-rule' : 'bg-surface',
                    )}
                    style={{ ['--p' as string]: TAB_OFFSET[i] }}
                  >
                    {it.name}
                  </button>
                </div>
              );
            })}
          </div>
          <motion.div
            key={active}
            id="tech-panel"
            role="tabpanel"
            aria-labelledby={`tech-tab-${active}`}
            className="relative -mt-3 rounded-sm border border-rule bg-surface shadow-card md:mx-3"
            initial={reduce ? false : { y: 24, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: duration.stack, ease: easing.out }}
          >
            <p className="px-5 pt-4 pb-3 label uppercase">{techniques.cardsLabel(t.name)}</p>
            <div className="h-[3px] bg-topline" />
            <div className="px-5 pt-4 pb-6">
              <p className="text-body-l">{t.what}</p>
              {active === techniques.items.length - 1 && (
                <HandNote className="mt-5 font-semibold">{techniques.tryIt}</HandNote>
              )}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </TabSection>
  );
}
