import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import deskStickyNote from '@/assets/photos/desk-sticky-note.jpg';
import notebookAndPen from '@/assets/photos/notebook-and-pen.jpg';
import studentBehindBook from '@/assets/photos/student-behind-book.jpg';
import { adult, buy, ctaLabel, faq, PRICE, sample } from '@/shared/content';
import {
  Answer,
  ArrowIcon,
  Button,
  ButtonLink,
  CardFace,
  FaqList,
  FlipCard,
  HandNote,
  Lines,
  Reveal,
  TabSection,
} from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

// Curva do esquecimento (viewBox 1080 × 300): cai rápido, sobe em cada revisão e cai mais devagar depois.
const CURVE =
  'M0 30 C 60 140, 120 210, 180 240 L180 50 C 260 140, 350 180, 430 190 L430 55 C 540 120, 640 150, 730 155 L730 55 C 860 90, 980 108, 1080 112';
const REVIEWS = [180, 430, 730, 1080];

/*
 * Sample (06): a ficha de amostra que vira (Technique 12, Active recall). O botão "Flip the card" e o botão
 * dentro da ficha fazem a mesma coisa; Enter e Espaço funcionam nos dois. Embaixo, a curva do esquecimento sem
 * percentuais (02): linha branca que se desenha ao entrar na tela, com mini fichas nos pontos de revisão.
 */
export function Sample() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  return (
    <TabSection id="sample" tab={sample.tab} labelledBy="sample-title" tone="green">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 id="sample-title" className="display text-h1">
            {sample.title}
          </h2>
          <p className="mt-5 max-w-[30rem] text-body-l max-md:hidden">{sample.body}</p>
          <p className="mt-4 text-body md:hidden">{sample.bodyMobile}</p>
          {!reduce && (
            <div className="mt-8 max-lg:hidden">
              <Button variant="cta" aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>
                {flipped ? sample.buttonBack : sample.button}
              </Button>
              <p className="mt-3 text-body text-text-soft-on-green">{sample.keyboard}</p>
            </div>
          )}
        </Reveal>
        <Reveal i={1}>
          <FlipCard card={sample.card} flipped={flipped} onFlip={setFlipped} className="max-w-[34rem]" />
          {!reduce && (
            <Button
              variant="cta"
              className="mt-6 w-full lg:hidden"
              aria-pressed={flipped}
              onClick={() => setFlipped((f) => !f)}
            >
              {flipped ? sample.buttonBack : sample.button}
            </Button>
          )}
        </Reveal>
      </div>

      <figure className="mt-20 md:mt-28">
        <h3 className="display text-h3">{sample.curve.title}</h3>
        <figcaption className="mt-2 max-w-[34rem] text-body text-text-soft-on-green">
          <span className="max-md:hidden">{sample.curve.body}</span>
          <span className="md:hidden">{sample.curve.bodyMobile}</span>
        </figcaption>
        <svg
          viewBox="-20 -70 1140 400"
          role="img"
          aria-label={sample.curve.alt}
          className="mt-6 block h-auto w-full overflow-visible"
        >
          <motion.path
            d={CURVE}
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
            className="text-surface"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: duration.draw, ease: easing.inOut }}
          />
          {REVIEWS.map((x, i) => (
            <motion.g
              key={x}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: duration.stack, ease: easing.out, delay: 0.25 + (i + 1) * (duration.draw / 4.5) }}
            >
              {/* Mini ficha no ponto de revisão. */}
              <rect x={x - 30} y={-62} width="60" height="38" rx="3" className="fill-surface" />
              <rect x={x - 30} y={-52} width="60" height="2.5" className="fill-topline" />
              <rect x={x - 30} y={-40} width="60" height="1.5" className="fill-rule" />
              <rect x={x - 30} y={-31} width="60" height="1.5" className="fill-rule" />
              <text x={x} y={300} textAnchor="middle" className="fill-surface hand text-[28px] font-semibold">
                {sample.curve.days[i]}
              </text>
            </motion.g>
          ))}
        </svg>
      </figure>
    </TabSection>
  );
}

/*
 * For the adult paying (06): o aluno à esquerda; à direita o bilhete ao adulto que paga. "Send this page to the
 * adult paying" usa o compartilhar do aparelho e, sem ele, copia o link direto para este bloco (#adult).
 */
export function Adult() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}/#adult`;
    try {
      if (navigator.share) {
        await navigator.share({ title: adult.shareTitle, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // compartilhar cancelado ou clipboard bloqueado: nada a fazer
    }
  };
  return (
    <TabSection id="adult" tab={adult.tab} tabAt="center" labelledBy="adult-title" tone="white">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 className="display text-h2">{adult.student.title}</h2>
          <p className="mt-5 max-w-[30rem] text-body-l">{adult.student.body}</p>
          <img
            src={studentBehindBook}
            alt={adult.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-8 block aspect-[3/2] w-full max-w-[30rem] rounded-sm object-cover shadow-card"
          />
          <button
            type="button"
            onClick={share}
            className="mt-10 inline-flex min-h-11 items-center gap-2 hand text-note font-semibold text-primary hover:underline"
          >
            {adult.share}
            <ArrowIcon className="size-4" />
          </button>
          <p role="status" className="mt-1 text-body text-text-soft">
            {copied ? adult.shared : ''}
          </p>
        </Reveal>
        <Reveal i={1}>
          <article aria-labelledby="adult-title" className="overflow-hidden rounded-card bg-surface-alt shadow-card">
            <p className="px-6 pt-5 pb-3 label text-text-soft uppercase md:px-8">{adult.label}</p>
            <div className="h-[3px] bg-topline" />
            <div className="px-6 pt-5 pb-8 md:px-8">
              <h3 id="adult-title" className="display text-h3">
                {adult.title}
              </h3>
              {adult.paras.map((p) => (
                <p key={p.slice(0, 20)} className="mt-4 text-body-l">
                  {p}
                </p>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </TabSection>
  );
}

/** Buy (06): preço na ficha de etiqueta e o reembolso na ficha pautada. */
export function Buy() {
  return (
    <TabSection id="buy" tab={buy.tab} tabAt="end" labelledBy="buy-title" tone="deep">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <Reveal>
          <h2 id="buy-title" className="display text-h1">
            <Lines lines={buy.title} />
          </h2>
          <p className="mt-6 max-w-[30rem] text-body-l">{buy.body}</p>
          <ButtonLink href="/checkout" className="mt-8 max-md:w-full">
            {ctaLabel}
          </ButtonLink>
          <p className="mt-4 text-body text-text-soft-on-green">{buy.note}</p>
          <img
            src={deskStickyNote}
            alt={buy.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 block aspect-[16/9] w-full max-w-[30rem] rounded-sm object-cover shadow-card"
          />
        </Reveal>
        <div className="relative lg:pb-6">
          <Reveal i={1}>
            <div className="on-light w-full max-w-[19rem] rounded-card border-t-[6px] border-topline bg-surface px-6 pt-5 pb-6 text-ink shadow-card max-md:max-w-none">
              <p className="label">{buy.priceKicker}</p>
              <p className="mt-1 display text-price font-extrabold">{PRICE}</p>
              <p className="mt-1 text-body text-text-soft">{buy.priceNote}</p>
            </div>
          </Reveal>
          <Reveal i={2} className="mt-6 lg:-mt-2 lg:ml-[40%]">
            <CardFace label={buy.refundLabel.toUpperCase()} size="s">
              <Answer>{buy.refund}</Answer>
            </CardFace>
          </Reveal>
        </div>
      </div>
    </TabSection>
  );
}

/** Questions (06): perguntas dos pais, a primeira aberta. */
export function Questions() {
  return (
    <TabSection id="questions" tab={faq.tab} labelledBy="faq-title" tone="white">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h2 id="faq-title" className="display text-h1">
            <Lines lines={faq.title} />
          </h2>
          <p className="mt-6 max-w-[20rem] text-body text-text-soft max-lg:hidden">{faq.aside}</p>
          <img
            src={notebookAndPen}
            alt={faq.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-8 block aspect-[4/5] w-full max-w-[20rem] rounded-sm object-cover object-[55%_50%] shadow-card max-lg:hidden"
          />
        </Reveal>
        <Reveal i={1}>
          <FaqList items={faq.items} />
          <HandNote className="mt-6 text-body lg:hidden">{faq.aside}</HandNote>
        </Reveal>
      </div>
    </TabSection>
  );
}
