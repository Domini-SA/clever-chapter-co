import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';

import { access, PRODUCT_SLUG } from '@/shared/content';
import {
  AlertIcon,
  Button,
  ButtonLink,
  cn,
  DownloadIcon,
  Field,
  HandNote,
  ShortPage,
  Spinner,
} from '@/shared/design-system';
import { cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, type Session, writeSession } from './session';

/*
 * /access (06): link mágico, sem senha.
 *  - "Access my kit" (ficha verde-clara): e-mail + "Email me a link"; o envio mostra sempre a mesma confirmação,
 *    para não revelar quem comprou; erro de formato no campo; aviso de link expirado (?token=expired);
 *  - "Your kit" (ficha branca, ?token=demo): três linhas de arquivo (Content row) com Download e a dica de
 *    impressão; arquivos sendo preparados (?files=preparing) com Download desabilitado e troca sozinha em 2 s;
 *    download que falha (?download=fail).
 * FICTÍCIO: e-mail de demonstração. Os downloads apontam para PDFs-modelo (scripts/make-sample.py) até o servidor
 * entregar links assinados de 10 minutos.
 */
const DEMO_EMAIL = 'parent@example.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AccessPage() {
  const { search } = useLocation();
  const token = search.get('token');
  const [session, setSession] = useState<Session | null>(() => {
    if (token === 'demo') {
      writeSession(DEMO_EMAIL, [PRODUCT_SLUG]);
      return readSession() ?? { email: DEMO_EMAIL, since: new Date().toISOString(), products: [PRODUCT_SLUG] };
    }
    return token === 'expired' ? null : readSession();
  });

  if (session) {
    return (
      <Library
        email={session.email}
        preparing={search.get('files') === 'preparing'}
        failDownload={search.get('download') === 'fail'}
        onSignOut={() => {
          clearSession();
          setSession(null);
          navigate('/access', { replace: true });
        }}
      />
    );
  }
  return <SignIn expired={token === 'expired'} />;
}

function SignIn({ expired }: { expired: boolean }) {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(access.invalid);
      return;
    }
    setError(undefined);
    setSent(true);
  };

  if (sent) {
    return (
      <ShortPage tab={access.tab} tone="alt" stateKey="sent">
        <ShortPage.Item as="h1" className="display text-h1">
          {access.sent.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 max-w-[34rem] text-body-l">
          <span role="status">{access.sent.body(email.trim())}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/access?token=demo" variant="primary">
            {access.sent.demo}
          </ButtonLink>
          <Button variant="quiet" className="text-ink" onClick={() => setSent(false)}>
            {access.sent.again}
          </Button>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  return (
    <ShortPage tab={access.tab} tone="alt" stateKey={expired ? 'expired' : 'form'}>
      <ShortPage.Item as="h1" className="display text-h1">
        {expired ? access.expired.title : access.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[34rem] text-body-l">
        {expired ? access.expired.body : access.body}
      </ShortPage.Item>
      <motion.form variants={cascadeItem} noValidate onSubmit={submit} className="mt-7 max-w-[25rem]">
        <Field
          label={access.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.placeholder}
          hint={access.hint}
          error={error}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" className="mt-6 max-md:w-full">
          {access.send}
        </Button>
      </motion.form>
      <ShortPage.Item as="p" className="mt-6 max-w-[30rem] text-body text-text-soft">
        {access.expiredNote}
      </ShortPage.Item>
    </ShortPage>
  );
}

function Library({
  email,
  preparing: startPreparing,
  failDownload,
  onSignOut,
}: {
  email: string;
  preparing: boolean;
  failDownload: boolean;
  onSignOut: () => void;
}) {
  const [preparing, setPreparing] = useState(startPreparing);
  const [failed, setFailed] = useState(false);

  // "Preparando" troca sozinho para o estado normal (06: a página consulta o estado; no protótipo, 2 s).
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 2000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  const onDownload = (e: MouseEvent) => {
    if (!failDownload) return;
    e.preventDefault();
    setFailed(true);
  };

  return (
    <ShortPage tab={access.libTab} stateKey="library">
      <ShortPage.Item as="h1" className="display text-h1">
        {access.libTitle}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[36rem] text-body-l">
        <span role="status">{preparing ? access.preparing : access.signedIn(email)}</span>
      </ShortPage.Item>

      <AnimatePresence initial={false}>
        {failed && (
          <motion.div
            role="alert"
            className="overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: duration.stack, ease: easing.out }}
          >
            <div className="mt-6 flex max-w-[34rem] gap-3 rounded-sm border border-error bg-error-surface p-4">
              <AlertIcon className="mt-0.5 text-error" />
              <div>
                <p className="text-body font-semibold text-error">{access.failed.title}</p>
                <p className="mt-1 text-body">{access.failed.body}</p>
                <Button variant="quiet" size="s" className="text-ink" onClick={() => setFailed(false)}>
                  {access.failed.retry}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.ul variants={cascadeItem} className="mt-6 flex max-w-[34rem] flex-col gap-3">
        {access.files.map((f) => (
          <li
            key={f.name}
            className="flex flex-col gap-3 rounded-card border-2 border-rule bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-fit rounded-sm bg-bg-deep px-2 py-1 label text-surface">{access.badge}</span>
              <div>
                <p className="text-body font-semibold">{f.name}</p>
                <p className="text-body text-text-soft">{preparing ? access.preparingRow : f.detail}</p>
              </div>
            </div>
            {preparing ? (
              <span className="flex min-h-11 items-center gap-2 px-1 text-body font-semibold text-disabled-text">
                <Spinner />
                {access.download}
              </span>
            ) : (
              <ButtonLink
                href={f.href}
                download
                variant="quiet"
                size="s"
                aria-label={access.downloadLabel(f.name)}
                onClick={onDownload}
                className={cn('w-fit px-1 text-ink no-underline hover:underline')}
              >
                <DownloadIcon className="size-4" />
                {access.download}
              </ButtonLink>
            )}
          </li>
        ))}
      </motion.ul>

      <ShortPage.Item>
        <HandNote className="mt-6 max-w-[34rem]">{access.tip}</HandNote>
      </ShortPage.Item>
      <ShortPage.Item>
        <Button variant="quiet" size="s" className="mt-4 text-ink" onClick={onSignOut}>
          {access.signOut}
        </Button>
      </ShortPage.Item>
    </ShortPage>
  );
}
