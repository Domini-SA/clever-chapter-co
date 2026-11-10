import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { Spinner } from './Icons';

/*
 * Button (07): On green = branco sobre o verde, hover azul-gelo (o CTA do site) · On card = verde sobre a ficha
 * branca, hover verde-800 · Quiet = texto sublinhado. Be Vietnam Pro 600, alvo ≥ 44 px, raio pequeno. Troca de cor
 * em 150 ms, sem escala. Loading: "Processing payment…" com a meia-volta e o clique travado.
 */
export type Variant = 'cta' | 'primary' | 'quiet' | 'ghost';
type Size = 'l' | 's';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-sm text-center font-sans font-semibold select-none transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-standard) aria-disabled:pointer-events-none disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  l: 'min-h-12 px-6 text-button',
  s: 'min-h-11 px-4 text-body',
};

const variants: Record<Variant, string> = {
  cta: 'bg-cta text-on-cta hover:bg-cta-hover disabled:bg-disabled disabled:text-disabled-text',
  primary:
    'on-light bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled disabled:text-disabled-text aria-disabled:bg-primary-hover',
  quiet: 'px-0 underline decoration-1 underline-offset-4 hover:decoration-2',
  // Contorno branco sobre o verde (ação secundária no verde-900).
  ghost: 'border-2 border-surface text-surface hover:bg-bg-deep',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'l',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'cta',
  size = 'l',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
