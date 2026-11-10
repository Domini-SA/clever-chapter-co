import type { Transition, Variants } from 'motion/react';

// Motion do 07 (motion/duration e motion/easing) em segundos.
export const duration = {
  fast: 0.15, // hover de botão e aba, troca de cor
  stack: 0.4, // seção sobe e cobre a anterior; entradas
  cardFlip: 0.45, // ficha vira em rotateY
  titleFlip: 0.6, // título do herói vira em rotateX
  draw: 1.2, // curva do esquecimento se desenha
} as const;

export const easing = {
  out: [0.2, 0.8, 0.2, 1],
  inOut: [0.65, 0, 0.35, 1],
  standard: [0.4, 0, 0.2, 1],
} as const satisfies Record<string, Transition['ease']>;

// Entrada de seção (07): a ficha sobe 24 px com fade, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.stack, ease: easing.out, delay: i * 0.08 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.24, ease: easing.out } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.standard } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.stack, ease: easing.out } },
};
