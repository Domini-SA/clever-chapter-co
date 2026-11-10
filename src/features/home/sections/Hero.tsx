import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { useState } from 'react';

import { ctaLabel, hero } from '@/shared/content';
import { ButtonLink, container, FlipCard, Lines } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';

/** Distância de rolagem que vira o título (07: "o título do herói vira como ficha ao rolar"). */
const FLIP_AT = 80;

/*
 * Título que vira (07, motion/duration/title-flip): rotateX de 600 ms, ease-out, de "Stop rereading." para
 * "Start recalling." quando a página começa a rolar, e de volta no topo. As duas frases ficam no DOM; o leitor de
 * tela ouve a da frente. Com prefers-reduced-motion os dois títulos ficam visíveis, um sob o outro.
 */
function FlipTitle() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [back, setBack] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setBack(y > FLIP_AT));

  if (reduce) {
    return (
      <h1 id="hero-title" className="display text-display">
        <Lines lines={hero.front} />
        <span className="mt-2 block text-cta-hover">
          <Lines lines={hero.back} />
        </span>
      </h1>
    );
  }

  return (
    <h1 id="hero-title" className="display text-display [perspective:1200px]">
      <motion.span
        className="grid [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateX: back ? -180 : 0 }}
        transition={{ duration: duration.titleFlip, ease: easing.out }}
        style={{ transformOrigin: '50% 50%' }}
      >
        <span className="col-start-1 row-start-1 [backface-visibility:hidden]">
          <Lines lines={hero.front} />
        </span>
        <span aria-hidden className="col-start-1 row-start-1 [transform:rotateX(180deg)] [backface-visibility:hidden]">
          <Lines lines={hero.back} />
        </span>
      </motion.span>
    </h1>
  );
}

/*
 * Herói (05/06): verde-fichário de borda a borda. Título que vira à esquerda, texto, CTA branco e o aviso de que
 * nada é enviado. À direita, a foto frontal do fichário, da pilha de fichas e do tablet (PROVISÓRIA, 09) com a
 * ficha de verdade por cima: pergunta na frente, resposta à mão no verso. No celular a ficha sai e só o título
 * vira; o fichário fica sob o texto com "Recall it." escrito à mão.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-bg">
      <motion.div
        className={`${container} grid gap-8 pt-8 pb-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-center md:gap-6 md:pt-20 md:pb-32`}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div>
          <motion.div variants={cascadeItem}>
            <FlipTitle />
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[36rem] text-body-l max-md:hidden">
            {hero.intro}
          </motion.p>
          <motion.p variants={cascadeItem} className="mt-4 text-body md:hidden">
            {hero.introMobile}
          </motion.p>
          <motion.div variants={cascadeItem}>
            <ButtonLink id="hero-cta" href="/checkout" className="mt-6 max-md:w-full md:mt-9">
              {ctaLabel}
            </ButtonLink>
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-4 text-body text-text-soft-on-green">
            {hero.note}
          </motion.p>
        </div>

        <motion.div variants={cascadeItem} className="relative mx-auto w-full max-w-[22rem] md:max-w-[37rem]">
          <img
            src="/img/kit-provisional.webp"
            srcSet="/img/kit-provisional-560.webp 560w, /img/kit-provisional.webp 880w"
            sizes="(min-width: 48rem) 37rem, 22rem"
            width={880}
            height={680}
            alt={hero.photoAlt}
            fetchPriority="high"
            className="block h-auto w-full"
          />
          <p aria-hidden className="absolute top-[38%] left-[52%] hand text-[1.5rem] font-semibold text-ink md:hidden">
            {hero.binderNote}
          </p>
          <div className="absolute top-[20%] left-[37%] w-[60%] max-md:hidden">
            <FlipCard card={hero.card} size="s" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
