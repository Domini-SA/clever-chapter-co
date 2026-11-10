import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, só abaixo de 768): ficha branca com linha orquídea, "US$19 / Digital PDF kit" e "Get the
 * kit" em verde. Sobe 80 px em 400 ms (ease-out) quando o CTA do herói sai por cima da tela e some quando a seção
 * Buy (ou o rodapé) entra. Com reduced-motion aparece sem deslocamento. A home reserva 80 px no fim.
 */
export function StickyBuyBar() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const cta = document.querySelector('#hero-cta');
    const hiders = [...document.querySelectorAll('[data-section="buy"], footer')];
    let passed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === cta) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(passed && covering.size === 0);
    });
    [cta, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const hidden = reduce ? { opacity: 0 } : { y: 80 };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="on-light fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-topline bg-surface text-ink shadow-card md:hidden"
          initial={hidden}
          animate={{ y: 0, opacity: 1 }}
          exit={hidden}
          transition={{ duration: duration.stack, ease: easing.out }}
        >
          <div className="flex min-h-20 items-center justify-between gap-4 px-6 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <p>
              <span className="block display text-[1.5rem] leading-tight">{stickyBar.price}</span>
              <span className="block text-body text-text-soft">{stickyBar.meta}</span>
            </p>
            <ButtonLink href="/checkout" variant="primary" className="shrink-0 px-8">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
