import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { AlertIcon, PlusIcon } from './Icons';

// 07: 1440 margem 72 (conteúdo máx. 1296) · 1024 margem 48 · 768 margem 32 · 390 margem 24.
export const container = 'mx-auto w-full max-w-[90rem] px-6 md:px-8 lg:px-12 xl:px-[4.5rem]';

/** Título em linhas (o Figma quebra o título de propósito); uma frase só para leitor de tela. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </>
  );
}

/** Nota escrita à mão (Shantell Sans, 07 Hand/Note): legenda dos objetos e dicas. */
export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('hand text-note text-primary', className)}>{children}</p>;
}

/*
 * FAQ item (07): Closed, Hover, Focus, Open. Caixa branca com contorno azul-gelo e canto de ficha; aberta, ganha a
 * linha orquídea sob a pergunta. Botão real com aria-expanded; abre em 400 ms, sem transição com reduced-motion.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="on-light rounded-card border-2 border-rule bg-surface transition-colors duration-(--motion-duration-fast) hover:bg-surface-alt">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 rounded-card px-6 py-4 text-left text-body-l font-semibold text-ink"
        >
          {q}
          <PlusIcon open={open} className="size-5 text-primary" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.stack, ease: easing.out }}
          >
            <div className="mx-6 border-t-[3px] border-topline pt-4 pb-5">
              <p className="max-w-[44rem] text-body text-ink">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ (06): um item aberto por vez, o primeiro já aberto. */
export function FaqList({ items, className }: { items: readonly { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

/*
 * Field (07): Default, Hover, Focus, Filled, Error, Disabled. Rótulo sempre visível, caixa branca com contorno
 * verde-tinta; foco com anel de tinta. Erro em texto ligado ao campo (aria-describedby), com ícone; nunca só a cor.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn('on-light text-ink', className)}>
      <label htmlFor={id} className="block text-body font-semibold">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-12 w-full rounded-sm border bg-surface px-3.5 text-body text-ink placeholder:text-text-soft read-only:border-disabled read-only:bg-surface-alt read-only:text-disabled-text',
          error ? 'border-2 border-error' : 'border-border',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-body text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body text-text-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
