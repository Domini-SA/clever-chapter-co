import { readOrder } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { ButtonLink, HandNote, ShortPage } from '@/shared/design-system';
import { Link, useLocation } from '@/shared/router';

/*
 * /thanks (06): ficha "Receipt" sobre o verde. Confirmação, para onde foi o link, o pedido e o valor, botão para a
 * biblioteca, ajuda se o e-mail não chegar e a dica à mão. Sem ?ref= não confirma nada (o 06 manda para /access;
 * aqui a ficha diz o que houve e leva para lá, sem redirecionar sozinha). Só os 4 últimos dígitos do cartão viriam
 * da 2thx; o site não tem esse dado, então o recibo mostra só "card".
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref')?.slice(0, 40);
  const order = readOrder();
  const id = order && order.id === ref ? order.id : ref;

  if (!id) {
    return (
      <ShortPage tab={thanks.none.tab} stateKey="none">
        <ShortPage.Item as="h1" className="display text-h1">
          {thanks.none.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 max-w-[36rem] text-body-l">
          {thanks.none.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/access" variant="primary">
            {thanks.none.cta}
          </ButtonLink>
          <ButtonLink href="/" variant="quiet" className="text-ink">
            {thanks.none.alt}
          </ButtonLink>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  return (
    <ShortPage tab={thanks.tab} stateKey="ok">
      <ShortPage.Item as="h1" className="display text-h1">
        {thanks.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[34rem] text-body-l">
        {thanks.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-6 inline-flex flex-wrap gap-x-3 gap-y-1 rounded-sm bg-surface-alt px-3 py-2.5">
        <span className="label">{thanks.order(id)}</span>
        <span className="text-body text-text-soft">{thanks.paid}</span>
      </ShortPage.Item>
      <ShortPage.Item>
        <ButtonLink href="/access?token=demo&files=preparing" variant="primary" className="mt-6 max-md:w-full">
          {thanks.cta}
        </ButtonLink>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-6 text-body text-text-soft">
        {thanks.help}{' '}
        <Link href="/access" className="font-semibold text-primary underline">
          {thanks.helpLink}
        </Link>{' '}
        {thanks.helpEnd}
      </ShortPage.Item>
      <ShortPage.Item>
        <HandNote className="mt-6 text-[1.25rem] font-semibold">{thanks.tip}</HandNote>
      </ShortPage.Item>
    </ShortPage>
  );
}
