import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { BRAND, checkout, PRICE_CENTS, PRODUCT, PRODUCT_SLUG } from '@/shared/content';
import { AlertIcon, BackIcon, Button, cn, container, LockIcon, PlusIcon, Spinner } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06, 7 estados): faixa branca com a marca e "Secure checkout by 2thx", resumo do pedido no verde à
 * esquerda (produto digital, total, dica para quem paga por um aluno), pagamento no fundo neutro à direita. Os
 * campos de cartão do 06 (estados 02 preenchendo e 03 erro de validação) ficam na página hospedada da 2thx (Stripe
 * Connect via Dominipay); aqui: inicial · processando (sem clique duplo) · recusado (?payment=declined) · erro de
 * rede ("Retry payment") · aprovado = /thanks?ref=…  Erros em role="alert". Mobile: resumo vira faixa recolhível.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, PRODUCT_SLUG);
    try {
      window.location.assign(await startCheckout(PRODUCT_SLUG, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="flex min-h-svh flex-col bg-page">
      <header className="on-light bg-surface text-ink">
        <div className={cn(container, 'flex min-h-14 items-center justify-between gap-4')}>
          <Link href="/" className="display text-[0.875rem] whitespace-nowrap sm:text-body">
            {BRAND}
          </Link>
          <p className="flex items-center gap-2 text-body text-text-soft">
            <LockIcon className="size-4" />
            {checkout.secure}
          </p>
        </div>
      </header>

      <div className="grid flex-1 md:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)]">
        {/* Pedido */}
        <div className="bg-bg px-6 py-6 md:px-12 md:py-12 lg:pl-[max(4.5rem,calc(50vw-40rem))]">
          <button
            type="button"
            className="flex min-h-12 w-full items-center justify-between gap-4 text-left text-body font-semibold md:hidden"
            aria-expanded={summaryOpen}
            aria-controls="order-summary"
            onClick={() => setSummaryOpen((o) => !o)}
          >
            {checkout.summaryToggle}
            <PlusIcon open={summaryOpen} />
          </button>
          <div id="order-summary" className={cn('max-w-[24rem] md:block', !summaryOpen && 'hidden')}>
            <p className="label uppercase max-md:mt-4">{checkout.order}</p>
            <h1 className="mt-3 display text-h3">{PRODUCT}</h1>
            <p className="mt-3 text-body">{checkout.summary}</p>
            <dl className="mt-6 flex items-baseline justify-between border-t border-surface pt-6">
              <dt className="text-body font-semibold">{checkout.total}</dt>
              <dd className="display text-h3">{PRICE_CENTS}</dd>
            </dl>
            <p className="mt-6 hand text-note">{checkout.forStudent}</p>
          </div>
        </div>

        {/* Pagamento */}
        <div className="on-light px-6 pt-8 pb-16 text-ink md:px-12 md:pt-12 lg:px-24">
          <motion.div className="max-w-[38rem]" variants={cascade} initial="hidden" animate="shown">
            <motion.h2 variants={cascadeItem} className="display text-h3">
              {checkout.title}
            </motion.h2>

            <AnimatePresence initial={false}>
              {alert && (
                <motion.div
                  role="alert"
                  className="overflow-hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: duration.stack, ease: easing.out }}
                >
                  <div className="mt-5 flex gap-3 rounded-sm border border-error bg-error-surface p-4 text-ink">
                    <AlertIcon className="mt-0.5 text-error" />
                    <div>
                      <p className="text-body font-semibold text-error">{alert.title}</p>
                      <p className="mt-1 text-body">{alert.body}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.p variants={cascadeItem} className="mt-5 text-body-l text-text-soft">
              {checkout.body}
            </motion.p>

            <motion.ol variants={cascadeItem} className="mt-6 overflow-hidden rounded-card bg-surface shadow-card">
              {checkout.steps.map((s, i) => (
                <li key={s} className="flex gap-4 border-b-2 border-rule px-5 py-3 text-body last:border-b-0">
                  <span className="label text-primary">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </motion.ol>

            <motion.div variants={cascadeItem}>
              <Button onClick={pay} loading={busy} className="mt-8 w-full">
                <span role={busy ? 'status' : undefined}>
                  {busy
                    ? checkout.processing
                    : state === 'network'
                      ? checkout.retryNetwork
                      : state === 'declined'
                        ? checkout.retry
                        : checkout.pay}
                </span>
              </Button>
            </motion.div>

            {busy && (
              <p className="mt-4 flex items-center gap-2 text-body text-text-soft">
                <Spinner />
                {checkout.processingNote}
              </p>
            )}
            <motion.p variants={cascadeItem} className="mt-4 text-body text-text-soft">
              {checkout.note}
            </motion.p>
            {state === 'network' && (
              <Link
                href="/access"
                className="mt-3 flex min-h-11 w-fit items-center text-body font-semibold text-primary underline"
              >
                {checkout.checkAccess}
              </Link>
            )}
            <Link
              href="/"
              className="mt-4 flex min-h-11 w-fit items-center gap-2 text-body text-text-soft hover:underline"
            >
              <BackIcon className="size-4" />
              {checkout.back}
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
