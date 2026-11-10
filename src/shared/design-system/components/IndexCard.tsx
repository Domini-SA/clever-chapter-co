import { motion, useReducedMotion } from 'motion/react';
import { useState, type ReactNode } from 'react';

import { type Card, flip } from '@/shared/content';
import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Ficha (index card) pautada 5 × 3 (07, componente assinatura): rótulo em mono, linha de topo orquídea e pauta
 * azul-gelo. Frente: só a pergunta impressa (Martian Mono). Verso: a resposta escrita à mão (Shantell Sans).
 */
export function CardFace({
  label,
  children,
  footer,
  className,
  size = 'l',
}: {
  label: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  size?: 'l' | 's';
}) {
  return (
    <div
      className={cn(
        'on-light flex flex-col overflow-hidden rounded-card bg-surface text-ink shadow-card',
        size === 'l' ? 'min-h-[13.5rem]' : 'min-h-[10rem]',
        className,
      )}
    >
      <p className={cn('px-5 label text-text-soft', size === 'l' ? 'pt-4 pb-3' : 'pt-3 pb-2')}>{label}</p>
      <div className="h-[3px] bg-topline" />
      <div className="flex flex-1 flex-col ruled px-5 pt-2 pb-2 [--rule-gap:1.875rem]">
        <div className="flex-1">{children}</div>
        {footer && <div className="mt-2 flex justify-end">{footer}</div>}
      </div>
    </div>
  );
}

export const Question = ({ children }: { children: ReactNode }) => (
  <p className="display text-card-q tracking-normal">{children}</p>
);
export const Answer = ({ children }: { children: ReactNode }) => <p className="hand text-card-a">{children}</p>;

/*
 * Ficha que vira (07): rotateY de 450 ms (ease-out) ao clicar, Enter ou Espaço — o gatilho é um botão real dentro
 * da ficha. `flipped`/`onFlip` deixam outro botão controlar (amostra: "Flip the card"). A face escondida fica inert.
 * Com prefers-reduced-motion, frente e verso aparecem lado a lado, sem giro.
 */
export function FlipCard({
  card,
  flipped: controlled,
  onFlip,
  className,
  size = 'l',
}: {
  card: Card;
  flipped?: boolean;
  onFlip?: (next: boolean) => void;
  className?: string;
  size?: 'l' | 's';
}) {
  const reduce = useReducedMotion();
  const [own, setOwn] = useState(false);
  const flipped = controlled ?? own;
  const toggle = () => {
    const next = !flipped;
    if (controlled === undefined) setOwn(next);
    onFlip?.(next);
  };

  const flipButton = (label: string) => (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={flipped}
      className="-mx-2 inline-flex min-h-11 items-center rounded-sm px-2 text-body font-semibold text-primary hover:underline"
    >
      {label}
    </button>
  );

  const front = (
    <CardFace label={card.qLabel ?? flip.q(card.n)} size={size} footer={reduce ? undefined : flipButton(flip.toAnswer)}>
      <Question>{card.q}</Question>
    </CardFace>
  );
  const back = (
    <CardFace
      label={card.aLabel ?? flip.a(card.n)}
      size={size}
      footer={reduce ? undefined : flipButton(flip.toQuestion)}
    >
      <Answer>{card.a}</Answer>
    </CardFace>
  );

  if (reduce) {
    return (
      <div className={cn('grid gap-4 sm:grid-cols-2', className)}>
        {front}
        {back}
      </div>
    );
  }

  return (
    <div className={cn('[perspective:1400px]', className)}>
      <p className="sr-only" aria-live="polite">
        {flip.status(flipped)}
      </p>
      <motion.div
        className="grid [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: duration.cardFlip, ease: easing.out }}
      >
        <div className="col-start-1 row-start-1 [backface-visibility:hidden]" inert={flipped} aria-hidden={flipped}>
          {front}
        </div>
        <div
          className="col-start-1 row-start-1 [transform:rotateY(180deg)] [backface-visibility:hidden]"
          inert={!flipped}
          aria-hidden={!flipped}
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
}
