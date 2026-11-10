import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '../cn';

// Ícones: traço de 2 px, cor do contexto (currentColor).
function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="square"
      className={cn('size-5 shrink-0', className)}
    >
      {children}
    </svg>
  );
}

type P = { className?: string };

export const PlusIcon = ({ open, className }: P & { open: boolean }) => (
  <Svg className={className}>
    <path d="M5 12h14" />
    {!open && <path d="M12 5v14" />}
  </Svg>
);
export const MenuIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
export const CloseIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
export const LockIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M5.5 11h13v9.5h-13zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11" />
  </Svg>
);
export const AlertIcon = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5v.01" />
  </Svg>
);
export const CheckIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);
export const DownloadIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </Svg>
);
export const ArrowIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
);
export const BackIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </Svg>
);

/** "Processing payment…" (07, Button Loading): meia-volta girando; parado com reduced-motion. */
export function Spinner({ className }: P) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn('size-4 shrink-0', className)}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
    >
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
    </motion.svg>
  );
}
