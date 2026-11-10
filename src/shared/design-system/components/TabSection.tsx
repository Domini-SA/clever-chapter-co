import { useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '../cn';
import { container } from './Bits';

/** Tons da ficha de cada seção (06): branca, verde-claro, verde-fichário e verde-900. */
export type Tone = 'white' | 'alt' | 'green' | 'deep';

const TONE: Record<Tone, { bg: string; fg: string; light: boolean }> = {
  white: { bg: 'bg-surface', fg: 'text-ink', light: true },
  alt: { bg: 'bg-surface-alt', fg: 'text-ink', light: true },
  green: { bg: 'bg-bg', fg: 'text-surface', light: false },
  deep: { bg: 'bg-bg-deep', fg: 'text-surface', light: false },
};

/** Altura da nav fixa e da aba em px: a ficha curta para com a aba escondida sob a nav e o corpo logo abaixo. */
const NAV = 64;
const TAB_PX = 42;
/** Altura da aba: a seção sobe esse tanto e a aba fica por cima da ficha anterior. */
export const TAB_H = '2.625rem';

/*
 * Pilha de fichas (07, "Divisória com aba"): cada seção é sticky e para quando o fim dela chega ao fim da tela;
 * a seguinte sobe por cima e cobre a anterior, deixando a aba à mostra enquanto sobe. `top` = mín(nav − aba,
 * altura da tela − altura da seção), medido com ResizeObserver: seção alta rola inteira antes de parar, e a curta
 * para com o corpo colado na nav (nada da ficha de baixo aparece pela fresta da aba).
 * Com prefers-reduced-motion as fichas ficam em fluxo normal (07, Acessibilidade).
 * O `id` vai numa âncora de altura zero antes da seção; a própria seção leva `data-section`.
 */
function useStackTop() {
  const ref = useRef<HTMLElement>(null);
  const [top, setTop] = useState<number>();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setTop(Math.min(NAV - TAB_PX, window.innerHeight - el.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);
  return { ref, top };
}

export function TabSection({
  id,
  tab,
  tabAt = 'start',
  tone = 'white',
  topline,
  labelledBy,
  className,
  inner,
  children,
}: {
  id?: string;
  tab: string;
  tabAt?: 'start' | 'center' | 'end';
  tone?: Tone;
  /** Linha orquídea de topo (só nas fichas claras). Padrão: liga nas claras. */
  topline?: boolean;
  labelledBy?: string;
  className?: string;
  inner?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const { ref, top } = useStackTop();
  const t = TONE[tone];
  const line = topline ?? t.light;

  return (
    <>
      {/* Âncora fora da ficha sticky: o pulo para #id e a aba ativa usam a posição real da seção, não a empilhada. */}
      {id && <div id={id} aria-hidden className="h-0" />}
      <section
        ref={ref}
        data-section={id}
        aria-labelledby={labelledBy}
        className={cn('relative', !reduce && 'sticky', className)}
        style={{ marginTop: `-${TAB_H}`, top: reduce ? undefined : top }}
      >
        <div
          className={cn(
            container,
            'flex',
            { start: 'justify-start', center: 'justify-center', end: 'justify-end' }[tabAt],
          )}
        >
          <p
            aria-hidden
            className={cn('flex items-center rounded-t-tab px-5 label', t.bg, t.fg)}
            style={{ height: TAB_H }}
          >
            {tab}
          </p>
        </div>
        <div className={cn('rounded-t-card', t.bg, t.fg, t.light && 'on-light')}>
          {line && <div aria-hidden className="h-[3px] translate-y-7 bg-topline" />}
          <div className={cn(container, 'pt-16 pb-20 md:pt-20 md:pb-24', inner)}>{children}</div>
        </div>
      </section>
    </>
  );
}
