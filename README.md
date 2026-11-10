# Clever Chapter Co. — site (Clever Chapter Study Kit)

Site de venda do **Clever Chapter Study Kit** (cleverchapterco.com): ebook em PDF com 12 técnicas de estudo, 60 fichas
para imprimir e 1 plano semanal, para adolescentes de 13 a 18 anos e o adulto que paga. US$19, pagamento único no
cartão. Produto só digital: o fichário das fotos é ilustrativo e nada é enviado. Direção visual **A — Fichário
Aberto** (aprovada em 2026-11-09 no 05/09): verde-fichário chapado, cada seção é uma ficha com aba, ficha pautada que
vira. Mesmo molde e stack do `bright-chapter-store` / `motor-page`. Fonte do design: `figma/` (capa, 01–05,
**06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5220
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5221)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera os três PDFs-modelo do kit (precisa de fpdf2)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Martian Mono** 700/800 em títulos, preço e rótulos de ficha; **Be Vietnam Pro** 400/600 no corpo e na
interface, nunca abaixo de 16 px; **Shantell Sans** 400/600 só nas respostas e notas à mão, a partir de 18 px).
Importar o CSS das fontes sem `.css` (`@fontsource/martian-mono/latin-700`).

## Telas

| Rota                          | Tela do Figma (06)                         | Estados                                                                                                                                                                                                                                                                         |
| ----------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Home desktop 1440 / mobile 390 / rolando / Motion do herói | herói (título que vira + foto do kit com a ficha que vira) · What's inside (ebook, folha de fichas, plano semanal) · How it works (caixa de Leitner, pilhas de 9/6/4/2/1) · The 12 techniques (fichário com abas) · Sample (ficha que vira + curva do esquecimento) · For the adult paying · Buy · Questions. Mobile: menu por abas, barra fixa |
| `/checkout`                   | Checkout 2thx — 7 estados                  | inicial · processando · recusado (`?payment=declined`) · erro de rede ("Retry payment") · aprovado = `/thanks`                                                                                                                                                                  |
| `/thanks`                     | /thanks desktop e mobile                   | `?ref=` → ficha "Receipt": "Thanks. Your kit is ready." + pedido + biblioteca · sem `ref` → "No order on this page."                                                                                                                                                             |
| `/access`                     | /access + Biblioteca (pronta, preparando)  | "Open your kit." (e-mail, link de 30 min) · link enviado (mesma mensagem para todos) · link expirado (`?token=expired`) · "Your kit" (`?token=demo`) · arquivos sendo preparados (`?files=preparing`, troca sozinho em 2 s) · download falhou (`?download=fail`)                 |
| `/privacy` `/terms` `/refund` | sitemap 04                                 | ficha branca com aba                                                                                                                                                                                                                                                           |
| qualquer outra                | 404                                        | "This page isn't in the binder." + ficha "Where did this page go?" que vira, sugestão de endereço, `noindex`                                                                                                                                                                    |

URLs de demonstração: `/access?token=demo`, `?token=demo&files=preparing`, `?download=fail`, `?token=expired`,
`/thanks?ref=CL-DEMO`, `/checkout?payment=declined`, `/refunds` (404 com sugestão).

## Onde mexer

- Texto, técnicas, caixas de Leitner, FAQ e arquivos da biblioteca: `src/shared/content.ts`.
- Tokens: `src/styles.css` (`@theme` do 07; utilitários `display`, `label`, `hand`, `ruled` = pauta azul-gelo).
- Assinaturas: `IndexCard.tsx` (ficha pautada e `FlipCard`), `TabSection.tsx` (divisória com aba + pilha sticky);
  seções em `src/features/home/sections/` (`Hero`, `Kit` = inside/how/techniques, `Offer` = sample/adult/buy/FAQ).

## Motion (07)

- Título do herói vira em rotateX de 600 ms (ease-out) de "Stop rereading." para "Start recalling." quando a página
  começa a rolar, e volta no topo.
- Ficha vira em rotateY de 450 ms ao clicar, Enter ou Espaço (botão real; a face escondida fica `inert`). Herói,
  amostra e 404.
- Pilha de fichas: cada seção é sticky e para quando o fim dela chega ao fim da tela; a seguinte sobe por cima com a
  aba à mostra (seções curtas param com a aba sob a nav).
- Entradas de seção: a ficha sobe 24 px em 400 ms. Pilhas de Leitner descem na caixa em sequência. Curva do
  esquecimento se desenha e as mini fichas aparecem nos pontos de revisão. Ficha de técnica "puxada" sobe 24 px.
- Abas da nav: ativa = ficha branca, conforme a seção na tela. Barra fixa sobe 80 px em 400 ms.
- Reduced-motion: sem sticky (fichas em fluxo normal), os dois títulos visíveis, frente e verso das fichas lado a
  lado, curva desenhada, barra aparece sem deslocamento.

## Conteúdo fictício e provisório

- **Foto do kit PROVISÓRIA** (gerada por IA no Figma, 09): `public/img/kit-provisional*.webp`, recortada da capa
  (fichário vazio; a ficha do herói é HTML por cima). Trocar pela foto real da sessão.
- `FICTÍCIO` em `content.ts`: e-mail `help@cleverchapterco.com`, 84 páginas e 10 folhas, tamanhos dos PDFs, descrições
  das 12 técnicas (a lista é proposta do 09), semana de exemplo do plano, respostas do FAQ além da primeira e textos
  legais. Autor fica fora do site até existir (09).
- PDFs da biblioteca (`public/samples/study-kit-*.pdf`) gerados por script, como modelo.

## Pagamento

Dominipay / Stripe Connect, copiado do gta-vi: `POST /api/checkout` com `{ product: 'study-kit', ref }` (ref
`CL-AAMM-NNNN`), preço em `PRICES` de `server/checkout.mjs` (o teste `content.test.ts` confere com `PRICE_VALUE`).
Testado contra API falsa local: redirect com US$19, preço adulterado ignorado, produto inválido recusado, 503 sem
credenciais, `return_url` e `postback` certos.

## Diferenças conscientes em relação ao Figma

- O 08 fala em Astro e Cloudflare Pages; o site segue o molde React com nginx + endpoint Node.
- Checkout: os campos de cartão do 06 (estados 02 e 03) são da página hospedada da 2thx; aqui ficam o resumo e o Pay.
- Pedido com prefixo `CL-` (o 06 mostra `CC-`, que já é do cozy-chapter-co).
- `/thanks` sem pedido mostra a ficha "No order on this page." com link para /access, em vez de redirecionar sozinho.
- O recibo não mostra os 4 últimos dígitos do cartão (o site não recebe esse dado da 2thx).
