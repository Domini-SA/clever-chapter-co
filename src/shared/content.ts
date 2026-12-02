/*
 * Todo o texto do site (en-US). Componentes não têm string solta.
 * Copy do 03/05/06/07. O que o Figma deixa em aberto (09) recebe valor final de trabalho marcado FICTÍCIO.
 */

export const BRAND = 'Clever Chapter Co.';
export const DOMAIN = 'cleverchapterco.com';
export const PRODUCT = 'Clever Chapter Study Kit';
export const PRODUCT_SLUG = 'study-kit';
/** US$19, pagamento único no cartão (01, 09). Manter em sincronia com PRICES em server/checkout.mjs. */
export const PRICE_VALUE = 19;
export const PRICE = `US$${PRICE_VALUE}`;
export const PRICE_CENTS = `US$${PRICE_VALUE.toFixed(2)}`;
/** Reembolso de 14 dias (09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de atendimento (o 06 usa este endereço; a caixa ainda não existe). */
export const CONTACT = 'help@cleverchapterco.com';
/** FICTÍCIO: contagens do kit (01: 12 técnicas, 60 fichas, 1 plano; 84 páginas e 10 folhas vêm do 06). */
export const TECHNIQUES = 12;
export const CARDS = 60;
export const EBOOK_PAGES = 84;
/** Validade do link de acesso (06, /access). */
export const LINK_MINUTES = 30;

export const ctaLabel = `Get the kit, ${PRICE}`;

export const nav = {
  brand: BRAND,
  skip: 'Skip to content',
  // Abas do fichário (04): cada uma rola até a seção e fica ativa enquanto ela está na tela.
  tabs: [
    { label: 'The kit', href: '/#inside', sections: ['inside', 'techniques'] },
    { label: 'How it works', href: '/#how', sections: ['how'] },
    { label: 'Sample', href: '/#sample', sections: ['sample'] },
    { label: 'Questions', href: '/#questions', sections: ['adult', 'buy', 'questions'] },
  ],
  buy: `Buy ${PRICE}`,
  buyShort: 'Buy',
  menu: 'Menu',
  close: 'Close',
  menuExtra: { label: 'For parents', href: '/#adult' },
  access: { label: 'Access my kit', href: '/access' },
};

/** Ficha de índice: pergunta impressa na frente, resposta à mão no verso (07, "Ficha"). */
export type Card = { n: string; q: string; a: string; qLabel?: string; aLabel?: string };

export const hero = {
  front: ['Stop', 'rereading.'],
  back: ['Start', 'recalling.'],
  intro:
    'The Clever Chapter Study Kit: 12 study techniques and 60 printable cards. Quiz yourself, flip the card, and find out what you really know before the test does.',
  introMobile:
    '12 study techniques and 60 printable cards. Quiz yourself, flip the card, find out what you really know.',
  note: 'One card payment. PDF + printable cards, download right after. Nothing is shipped.',
  noteMobile: 'One card payment. PDF + printable cards, download right after. Nothing is shipped.',
  // PROVISÓRIA (09): foto gerada por IA. O fichário é ilustrativo e não é enviado.
  photoAlt:
    'A white ring binder with tab dividers, a tablet open on the Active recall page and a stack of ruled index cards held with a black elastic. Illustrative: nothing is shipped.',
  binderNote: 'Recall it.',
  card: {
    n: '01',
    q: 'Why does rereading feel like studying?',
    a: 'Because it feels familiar. That is not the same as knowing it.',
  } satisfies Card,
  nextTab: 'What’s inside',
};

export const flip = {
  q: (n: string) => `Q · Technique ${n}`,
  a: (n: string) => `A · Technique ${n}`,
  toAnswer: 'Flip for the answer',
  toQuestion: 'Flip back',
  status: (back: boolean) => (back ? 'Showing the answer.' : 'Showing the question.'),
};

export const inside = {
  tab: 'What’s inside',
  title: 'It’s a PDF you print at home.',
  body: 'The kit is digital. Right after paying you download the ebook, the cards and the weekly plan as PDF files. Print the cards on plain paper, cut them out and keep them in any binder or rubber band you already have.',
  bodyMobile:
    'The kit is digital. Right after paying you download the ebook, the cards and the weekly plan as PDF files. Print the cards, cut them out, keep them in any binder you already have.',
  noShip: 'We don’t ship a binder, a box or anything else.',
  paper: 'US Letter or A4 · black and white is fine',
  photoAlt: 'A hand writing with a pen on a small notepad at a wooden desk by a window.',
  page: { kicker: 'Study kit · Ch. 5', title: ['Active', 'recall.'], lines: ['Close the book.', 'Say it out loud.'] },
  sheetLabel: 'Q · Recall',
  ebookNote: `The ebook: ${TECHNIQUES} techniques, ${EBOOK_PAGES} pages`,
  cardsNote: `${CARDS} cards, 6 per sheet. Cut on the dashed lines.`,
  planNote: '1 weekly plan for test week, plus a blank copy',
  planNoteMobile: '1 weekly plan for test week, plus a blank copy. Print on US Letter or A4.',
  plan: {
    title: 'Test week plan',
    // FICTÍCIO: exemplo de semana preenchida (o modelo vem em branco também).
    days: [
      { d: 'Mon', m: 'M', t: 'Bio: 10 cards' },
      { d: 'Tue', m: 'T', t: 'History' },
      { d: 'Wed', m: 'W', t: 'Bio again' },
      { d: 'Thu', m: 'T', t: 'Mix both' },
      { d: 'Fri', m: 'F', t: 'Quick quiz' },
      { d: 'Sat', m: 'S', t: 'Rest' },
      { d: 'Sun', m: 'S', t: 'Test day' },
    ],
  },
};

export const how = {
  tab: 'How it works',
  title: 'Recall, then check.',
  body: 'Read the question on the front. Say the answer out loud. Flip and check. Cards you get right move one box to the right and come back less often. Cards you miss go back to the first box. That’s the Leitner system, and the kit sets it up for you.',
  bodyMobile:
    'Read the question. Say the answer out loud. Flip and check. Right? The card moves one box on and comes back less often. Missed? Back to the first box.',
  right: 'Got it? It moves one box right',
  rightMobile: 'Got it? It moves one box on',
  wrong: 'Missed it? Back to the first box',
  // Caixas de Leitner (07: 5 gavetas, pilhas de 9, 6, 4, 2 e 1 fichas).
  boxes: [
    { label: 'Every day', cards: 9 },
    { label: 'Every 2 days', cards: 6 },
    { label: 'Every 4 days', cards: 4 },
    { label: 'Once a week', cards: 2 },
    { label: 'Every 2 weeks', cards: 1 },
  ],
  count: (n: number) => `${n} ${n === 1 ? 'card' : 'cards'}`,
  boxesLabel: 'Five Leitner boxes, from every day to every two weeks',
  caption: 'Five boxes, from every day to every two weeks. The weekly plan tells you which box to open today.',
};

/*
 * As 12 técnicas, na ordem do fichário do 06. A lista é proposta do 09 (a fechar com o cliente).
 * FICTÍCIO: descrições curtas de cada técnica.
 */
export const techniques = {
  tab: 'The 12 techniques',
  title: ['Twelve', 'techniques,', 'filed by tab.'],
  body: 'Each technique gets a short chapter in the ebook and five cards to practice it. Start with the tab that matches the problem: forgetting, losing focus or running out of time.',
  bodyMobile: 'Each technique gets a short chapter in the ebook and five cards to practice it.',
  pull: 'Pull a tab, try one tonight.',
  photoAlt: 'Someone sitting on the grass, writing in an open notebook resting on their knees.',
  listLabel: 'The 12 techniques',
  cardsLabel: (name: string) => `${name} · 5 cards`,
  tryIt: 'Try it with the sample card below.',
  items: [
    {
      name: 'Spaced repetition',
      what: 'Review right before you would forget, then wait longer each time. Five short reviews beat one long night.',
    },
    {
      name: 'Leitner boxes',
      what: 'Sort cards into five boxes by how well you know them. Right answers move on; misses go back to box one.',
    },
    {
      name: 'Feynman method',
      what: 'Explain the topic in plain words to someone younger. Where you get stuck is what you don’t know yet.',
    },
    {
      name: 'Memory palace',
      what: 'Put each fact in a room of a place you know well, then walk through it to bring the list back.',
    },
    {
      name: 'Interleaving',
      what: 'Mix two or three kinds of problems in one session instead of doing all of one kind in a row.',
    },
    {
      name: 'Cornell notes',
      what: 'Split the page into notes, cue questions and a summary. The cue column becomes your quiz.',
    },
    {
      name: 'Mind maps',
      what: 'Draw the topic from the middle out, from memory first. Then open the book and fill the gaps in color.',
    },
    {
      name: 'Practice tests',
      what: 'Answer old questions under test conditions before the test does it to you. Mark what you guessed.',
    },
    {
      name: 'Chunking',
      what: 'Group long lists into chunks of three or four. Remember the groups, and the details come with them.',
    },
    {
      name: 'Pomodoro',
      what: 'Twenty-five minutes on one thing, five minutes off, phone in another room. Four rounds, then a long break.',
    },
    {
      name: 'Sleep review',
      what: 'Look over the day’s cards before bed and again at breakfast. Sleep does part of the filing for you.',
    },
    {
      name: 'Active recall',
      what: 'Close the book and write down everything you remember. Then open it and check what you missed. The gaps are what you study next.',
    },
  ],
};

export const sample = {
  tab: 'Sample',
  title: 'Try one card.',
  body: 'Read the question. Answer out loud before you flip. That pause is the whole technique.',
  bodyMobile: 'Answer out loud before you flip. That pause is the whole technique.',
  button: 'Flip the card',
  buttonBack: 'Flip it back',
  keyboard: 'Keyboard: Enter or Space flips it.',
  card: {
    n: '12',
    q: 'What do you do right after closing the book?',
    a: 'Write down everything you remember. Then open the book and check.',
  } satisfies Card,
  curve: {
    title: 'The forgetting curve',
    body: 'Memory fades fast after reading. Each review pulls it back up, and it fades more slowly the next time. The cards tell you when to review.',
    bodyMobile:
      'Memory fades fast after reading. Each review pulls it back up, and it fades more slowly the next time.',
    days: ['Day 1', 'Day 3', 'Day 7', 'Day 14'],
    // Sem percentuais (02): a curva é uma aproximação, dita em texto.
    alt: 'A line that drops fast after reading, then jumps back up at each review on day 1, 3, 7 and 14, dropping more slowly every time. An approximation, not measured data.',
  },
};

export const adult = {
  tab: 'For the adult paying',
  student: {
    title: 'For the student',
    body: 'Short techniques you can try tonight, on paper. No app, no account, no streaks to keep. Ages 13 to 18.',
  },
  share: 'Send this page to the adult paying',
  shared: 'Link copied. Paste it in a message.',
  shareTitle: `${PRODUCT} · for the adult paying`,
  photoAlt:
    'A student at a classroom table, face hidden behind an open blue book, with a stack of textbooks and a tablet beside them.',
  label: 'For the adult paying',
  title: 'What you are paying for',
  paras: [
    `A one-time ${PRICE} card payment, not a subscription. You get a PDF ebook, ${CARDS} printable cards and a weekly plan by email right after paying. Nothing is shipped; you print the cards at home.`,
    `We don’t promise grades. The kit teaches how to study; your student does the studying. We only ask for your email at checkout, and nothing about your child is collected. Not a fit? Ask for a refund within ${REFUND_DAYS} days.`,
  ],
};

export const buy = {
  tab: 'Buy',
  title: ['One payment.', 'Print tonight.'],
  body: `${PRICE} gets you the Study Kit ebook (PDF, ${TECHNIQUES} techniques), ${CARDS} printable cards and the weekly plan, as files you download and print at home.`,
  note: 'Card only, processed by 2thx. Charged in US dollars.',
  priceKicker: PRODUCT,
  priceNote: 'One payment by card. No subscription.',
  refundLabel: `${REFUND_DAYS}-day refund`,
  photoAlt: 'A dark desk at night with a closed notebook, a pen, a pink sticky note and a cup of coffee.',
  refund: `Not a fit? Email us within ${REFUND_DAYS} days and we refund the full ${PRICE}. No forms.`,
};

export const faq = {
  tab: 'Questions',
  title: ['Questions', 'adults ask'],
  photoAlt: 'Hands holding a pen over an open notebook, resting on a folder.',
  aside: `Still unsure? Write to ${CONTACT}. A person answers within two business days.`,
  items: [
    {
      q: 'Is anything shipped to our house?',
      a: 'No. The kit is a PDF you download right after paying. You print the cards at home on US Letter or A4 paper. The binder in our photos is just how we keep ours.',
    },
    {
      // FICTÍCIO: respostas abaixo da primeira (o 06 só mostra a primeira aberta).
      q: 'What do we need to print the cards?',
      a: 'Any home printer, plain paper and scissors. Print at 100% scale and cut on the dashed lines: 10 sheets, 6 cards each. Black and white is fine; cardstock lasts longer.',
    },
    {
      q: 'Will this raise my kid’s grades?',
      a: 'We can’t promise that, and we don’t. The kit shows how to study with less rereading and more recall. Whether it changes a grade depends on the studying your kid does with it.',
    },
    {
      q: 'Is it a subscription?',
      a: `No. It is one ${PRICE} card payment. There is no account to keep, no renewal and nothing to cancel.`,
    },
    {
      q: 'What do you collect about my child?',
      a: 'Nothing. Checkout asks only for the paying adult’s email and card, and the card goes to 2thx, not to us. No name, age or school of the student is ever asked.',
    },
    {
      q: 'How do refunds work?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days of buying, from the address on the receipt. We refund the full ${PRICE} to the same card; banks usually show it in 5 to 10 days.`,
    },
    {
      q: 'Who is it for?',
      a: 'Students from 13 to 18 who study a lot and still blank on the test, and the adult who pays and wants to see what it is first. Everything is in plain US English.',
    },
  ],
};

export const footer = {
  tagline: 'Digital product: a PDF ebook and printable cards. Nothing is shipped.',
  links: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Refund policy', href: '/refund' },
    { label: 'Access my kit', href: '/access' },
  ],
  bottom: `© 2026 ${BRAND} · Card payments processed by 2thx. · ${REFUND_DAYS}-day refund.`,
};

export const stickyBar = { price: PRICE, meta: 'Digital PDF kit', cta: 'Get the kit' };

export const checkout = {
  secure: 'Secure checkout by 2thx',
  order: 'Order',
  summary: `Digital download: PDF ebook with ${TECHNIQUES} techniques, ${CARDS} printable cards and the weekly plan. Nothing is shipped.`,
  total: 'Total',
  forStudent: 'Paying for a student? Use your own email. The download link goes there.',
  summaryToggle: `${PRODUCT} · ${PRICE_CENTS}`,
  title: 'Pay with card',
  body: 'You type the card on the secure 2thx page and come straight back here. Use the paying adult’s email there: the download link goes to it.',
  steps: ['Card details on the 2thx page', 'Download link by email', 'Your kit opens at Access my kit'],
  pay: `Pay ${PRICE_CENTS}`,
  processing: 'Processing payment…',
  processingNote: 'Don’t close this page. It usually takes a few seconds.',
  retry: `Try again, ${PRICE_CENTS}`,
  retryNetwork: 'Retry payment',
  note: `Card only. Charged in US dollars. ${REFUND_DAYS}-day refund. Your card details go to 2thx, not to ${BRAND}`,
  declined: {
    title: 'Your card was declined.',
    body: 'No money was taken. Try another card, or ask your bank why it was declined.',
  },
  network: {
    title: 'We couldn’t reach the payment server.',
    body: 'Your card was not charged. Check your connection and try again.',
  },
  checkAccess: 'Already paid? Check Access my kit',
  back: 'Back to the kit',
};

export const thanks = {
  tab: 'Receipt',
  title: 'Thanks. Your kit is ready.',
  body: 'We sent the download link to the email you used at checkout. Open it on the computer you print from.',
  order: (ref: string) => `Order ${ref}`,
  paid: `${PRICE_CENTS} · card`,
  cta: 'Open my library',
  help: 'No email after 5 minutes? Check spam, or go to',
  helpLink: 'Access my kit',
  helpEnd: 'and type the same email.',
  tip: 'Start with Active recall tonight. It takes ten minutes.',
  none: {
    tab: 'Receipt',
    title: 'No order on this page.',
    body: 'This page opens after a payment. If you paid, the link in your email opens your kit, or ask for a new one.',
    cta: 'Access my kit',
    alt: 'Back to the kit',
  },
};

export const access = {
  tab: 'Access my kit',
  title: 'Open your kit.',
  body: `Type the email used at checkout. We send a sign-in link that works for ${LINK_MINUTES} minutes. No password.`,
  label: 'Email used at checkout',
  placeholder: 'you@example.com',
  hint: 'Usually the adult’s email.',
  invalid: 'Add the full email, like name@example.com.',
  send: 'Email me a link',
  expiredNote: 'Link expired? Ask for a new one here. Old links stop working when a new one is sent.',
  sent: {
    title: 'Check your email.',
    // Mesma mensagem para quem comprou e quem não comprou (06).
    body: (email: string) =>
      `If there is a purchase with ${email}, the link arrives in a moment. It works for ${LINK_MINUTES} minutes; check spam too.`,
    again: 'Use another email',
    demo: 'Open the demo library',
  },
  expired: {
    title: 'That link has expired.',
    body: `Sign-in links work for ${LINK_MINUTES} minutes. Type the email again and we send a fresh one.`,
  },
  libTab: 'Your kit',
  libTitle: 'Your kit',
  signedIn: (email: string) => `Signed in as ${email}. Download the files, then print the cards on US Letter or A4.`,
  preparing:
    'Your files are being prepared. This usually takes under a minute; we will also email you when they are ready.',
  preparingRow: 'Preparing…',
  download: 'Download',
  badge: 'PDF',
  downloadLabel: (name: string) => `Download ${name} (PDF)`,
  failed: {
    title: 'That download didn’t start.',
    body: 'The file is fine and your link still works. Try again; if it keeps failing, write to us and we send it by email.',
    retry: 'Try the download again',
  },
  tip: 'Print tip: set scale to 100% and cut on the dashed lines. Cardstock is nicer, plain paper works.',
  signOut: 'Sign out',
  // FICTÍCIO: tamanhos e páginas dos PDFs (06); batem com os arquivos reais na entrega.
  files: [
    {
      name: 'Study Kit ebook',
      detail: `${TECHNIQUES} techniques · ${EBOOK_PAGES} pages · 6.2 MB`,
      href: '/samples/study-kit-ebook-sample.pdf',
    },
    {
      name: 'Printable cards',
      detail: `${CARDS} cards on 10 sheets · 3.1 MB`,
      href: '/samples/study-kit-cards-sample.pdf',
    },
    { name: 'Weekly plan', detail: 'Test week plan + blank copy · 0.4 MB', href: '/samples/study-kit-weekly-plan.pdf' },
  ],
};

export const notFound = {
  title: ['This page', 'isn’t in the', 'binder.'],
  body: 'The link may be old or mistyped. The kit, the sample card and the questions are all on the home page.',
  suggest: 'Did you mean',
  cta: 'Back to the kit',
  alt: 'Bought already? Access my kit',
  card: {
    n: '404',
    q: 'Where did this page go?',
    a: 'Back on the home page.',
    qLabel: 'Q · Error 404',
    aLabel: 'A · Error 404',
  } satisfies Card,
};

/* FICTÍCIO: textos legais de trabalho, a revisar com o jurídico do cliente antes de publicar (09). */
type Legal = { tab: string; title: string; updated: string; sections: { h: string; p: string }[] };

export const legal: Record<string, Legal> = {
  '/refund': {
    tab: 'Refund policy',
    title: 'Not a fit? Full refund.',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: `${REFUND_DAYS} days, full price`,
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of buying, from the address on your receipt, and we refund the full ${PRICE} to the card you paid with. No form and no reason needed.`,
      },
      {
        h: 'What happens to the files',
        p: 'After the refund, the download links stop working. Please delete the files you downloaded.',
      },
      {
        h: 'When the money arrives',
        p: 'We send the refund the same business day. Banks usually show it in 5 to 10 days, as a credit from 2thx.',
      },
    ],
  },
  '/privacy': {
    tab: 'Privacy',
    title: 'What we keep, and why.',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: 'Only the paying adult',
        p: 'We keep the email used at checkout, what was bought and when, to send the download link and answer refund requests. We never ask for the student’s name, age or school.',
      },
      {
        h: 'Card details',
        p: 'Never on this site. The card is typed on the page hosted by 2thx, our payment provider, which handles it under its own policy.',
      },
      {
        h: 'Cookies and analytics',
        p: 'Only what the sign-in link needs. Our page statistics count clicks without cookies and without following you to other sites.',
      },
      {
        h: 'Your choices',
        p: `Write to ${CONTACT} to see, correct or delete what we hold. Deleting it also ends access to the downloads, so save the files first.`,
      },
    ],
  },
  '/terms': {
    tab: 'Terms',
    title: 'The short version.',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: 'What you buy',
        p: `A digital kit: the ${PRODUCT} ebook, ${CARDS} printable cards and a weekly plan, as PDF files for your household to use and print. Nothing physical is shipped.`,
      },
      {
        h: 'What you can’t do',
        p: 'Resell the files, share them publicly or hand them out to a class. A teacher who wants copies for students can write to us.',
      },
      {
        h: 'No promised results',
        p: 'The kit explains study techniques. It does not promise grades or test scores.',
      },
      {
        h: 'Payment',
        p: `One payment of ${PRICE} by card, through 2thx, in US dollars. Refunds follow the ${REFUND_DAYS}-day policy.`,
      },
    ],
  },
};

export const KNOWN_PATHS = ['/', '/checkout', '/thanks', '/access', ...Object.keys(legal)];
