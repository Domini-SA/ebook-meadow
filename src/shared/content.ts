/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os marcadores HIPÓTESE / PROPOSTO /
 * A DEFINIR do Figma (01, 03, 09). Dados do calendário de amostra: src/shared/calendar.ts.
 */

/** FICTÍCIO: título proposto (09, item 2). */
export const PRODUCT = 'The Meadow Planting Almanac';
export const BRAND = 'Ebook Meadow';
export const DOMAIN = 'ebookmeadow.com';
/** FICTÍCIO: preço proposto (09, item 3). Manter em sincronia com PRICES em server/checkout.mjs. */
export const PRICE_NUMBER = 24;
export const PRICE = `$${PRICE_NUMBER}`;
export const PRICE_CENTS = `$${PRICE_NUMBER.toFixed(2)}`;
export const PRICE_A11Y = `${PRICE_NUMBER} US dollars`;
/** FICTÍCIO: reembolso proposto (09, item 5). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de contato (06, rodapé). */
export const CONTACT = 'hello@ebookmeadow.com';
/** FICTÍCIO: e-mail das telas de demonstração. */
export const DEMO_EMAIL = 'maria@example.com';
/** FICTÍCIO: volume do ebook (01: "volume de páginas A DEFINIR"). */
export const PAGES = 160;
export const ZONES_RANGE = '3 to 10';

export const ctaLabel = `Get the ebook · ${PRICE}`;
export const ctaMeta = `One payment by card. ${REFUND_DAYS}-day refund.`;

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  links: [
    { href: '#inside', label: "What's inside" },
    { href: '#calendar', label: 'Calendar' },
    { href: '#sample', label: 'Sample' },
    { href: '#faq', label: 'FAQ' },
  ],
  library: { href: '/access', label: 'My library' },
  buy: `Buy · ${PRICE}`,
  menu: 'Open menu',
  close: 'Close menu',
};

export const book = {
  eyebrow: 'Planting calendar + guide',
  title: ['The', 'Meadow', 'Planting', 'Almanac'],
  alt: `${PRODUCT}, ebook cover`,
};

export const tag = {
  sowThisMonth: 'Sow this month',
  sowIndoors: 'Sow indoors this month',
  nextUp: 'Next up',
  startThisWeek: 'Start this week',
  line: (crop: string, zone: number, month: string) => `${crop} · Zone ${zone} · ${month}`,
};

export const hero = {
  title: ['Sow', 'on time.'],
  body: 'Know what to sow this month, in your zone. A plain-spoken ebook with a printable planting calendar.',
  benchAlt: '',
};

export const inside = {
  eyebrow: "What's inside",
  title: 'What comes in the box',
  body: 'Four things on the bench: one guide to read in an evening, three pages to print and pin by the back door.',
  items: [
    { meta: `PDF + EPUB · ${PAGES} pages`, name: PRODUCT },
    { meta: `PDF · 8 pages · Zones 3–10`, name: 'Printable planting calendar' },
    { meta: 'PDF · 6 pages', name: 'Bed planner worksheets' },
    { meta: 'PDF · 1 page', name: 'Frost-date finder' },
  ],
  calendarSheet: { eyebrow: 'Zone 7 · Planting calendar', title: 'Your year', initials: 'JFMAMJJASOND' },
  bedSheet: { title: 'Bed plan · 4 × 8 ft', sub: 'Spring · rotation year 1' },
  frostCard: {
    eyebrow: 'Frost-date finder',
    last: 'Last frost',
    lastDate: 'Apr 15',
    first: 'First frost',
    firstDate: 'Oct 25',
    note: 'Zone 7 example',
  },
};

export const calendar = {
  eyebrow: 'Sample page',
  title: 'Peek at the calendar',
  body: `This is the Zone 7 page. Your download has every zone from ${ZONES_RANGE}, plus the guide that explains each window.`,
  bodyZone: (z: number) =>
    `This is the Zone ${z} page. Your download has every zone from ${ZONES_RANGE}, plus the guide that explains each window.`,
  cardEyebrow: (z: number, last: string, first: string) => `Zone ${z} · Last frost ${last} · First frost ${first}`,
  cardEyebrowShort: (z: number, last: string, first: string) => `Zone ${z} · Frost ${last} – ${first}`,
  cardTitle: 'Your year, at a glance',
  photoAlt: 'Young cabbage transplants set out in mulched raised beds in spring',
  zoneGroup: 'Growing zone',
  zone: (z: number) => `Zone ${z}`,
  caption: (z: number) => `Planting calendar for zone ${z}: sowing, transplant and harvest windows by month`,
  cropHeader: 'Crop',
  thisMonth: 'this month',
  legend: { indoors: 'Sow indoors', direct: 'Direct sow', transplant: 'Transplant', harvest: 'Harvest' },
  swipe: 'Swipe for more months →',
  note: 'Planting windows are typical ranges for each zone. Local weather moves them by a week or two; the guide shows how to adjust.',
};

export const forYou = {
  eyebrow: "Who it's for",
  title: 'Made for small plots',
  body: "You don't need acres or experience. You need to know what goes in the ground this month.",
  stakes: [
    { eyebrow: 'First-year growers', line: 'Seeds to harvest, in order' },
    { eyebrow: 'Raised beds & balconies', line: 'Plans for one 4 × 8 ft bed' },
    { eyebrow: 'Always a month late?', line: 'The date goes on your wall' },
  ],
  stakesLabel: 'Three plant tags in a garden bed',
  photoAlt: 'A small wooden raised bed with young plants, pine-straw mulch and orange plant tags',
  notFor: 'Not for: commercial growers, greenhouse operations, or gardens outside a frost-based climate.',
};

export const pricing = {
  eyebrow: 'Price',
  title: ['One price.', 'Everything in the box.'],
  items: [
    `${PRODUCT}, PDF + EPUB`,
    `Printable planting calendar, zones ${ZONES_RANGE}`,
    'Bed planner worksheets and rotation log',
    'Frost-date finder',
    'Free updates to this edition',
  ],
  tagLabel: 'One-time price',
  photoAlt: 'Raised beds full of curly kale and cabbage ready to harvest in the fall',
  tagMeta: `USD · card via 2thx · ${REFUND_DAYS}-day refund`,
  compactMeta: 'one-time · USD',
  secure: 'Secure card payment by 2thx. Instant download.',
};

export const refund = {
  title: `${REFUND_DAYS}-day refund. No forms.`,
  body: `If the guide isn't useful, email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund the full ${PRICE} to your card. Nothing to send back.`,
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions before you sow',
  photoAlt: 'A garden trowel standing in fresh soil inside a wooden raised bed',
  items: [
    {
      q: 'Which growing zones does the calendar cover?',
      a: `USDA zones ${ZONES_RANGE}, one page per zone. If you garden outside the US, the guide shows how to match your last-frost date to the nearest zone.`,
    },
    {
      q: 'What format are the files?',
      a: 'The guide comes as a PDF and an EPUB. The calendar, bed planner and frost-date finder are print-ready PDFs sized for US Letter and A4.',
    },
    {
      q: 'Do I need a big garden?',
      a: 'No. The plans are built around one 4 × 8 ft raised bed, and the calendar works just as well for pots on a balcony.',
    },
    {
      q: 'How do I get the files after paying?',
      a: 'You land on a page with your downloads, and we email a link to your library. Come back any time at ebookmeadow.com/access with the same email.',
    },
    {
      q: 'Can I get a refund?',
      a: `Yes. Email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund the full ${PRICE}. Nothing to send back.`,
    },
  ],
};

export const stickyBar = {
  meta: 'one-time · USD',
  refund: `${REFUND_DAYS}-day refund`,
  cta: 'Get the ebook',
};

export const footer = {
  tagline: 'A planting calendar and a plain-spoken guide for home gardens.',
  shop: {
    title: 'Shop',
    links: [
      { href: '/access', label: 'My library' },
      { href: '/refund', label: 'Refund policy' },
    ],
  },
  help: {
    title: 'Help',
    links: [
      { href: `mailto:${CONTACT}`, label: CONTACT },
      { href: '/terms', label: 'Terms' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
  copyright: `© 2026 ${BRAND} · Prices in USD · Payments processed by 2thx. Card only.`,
};

export const checkout = {
  back: `← Back to ${BRAND}`,
  summaryToggle: 'Show order',
  itemSub: 'Ebook + printable planting calendar',
  itemMeta: 'Instant download · PDF + EPUB',
  subtotal: 'Subtotal',
  total: 'Total due today',
  title: 'Pay with card',
  secureBadge: 'Secure checkout · 2thx',
  body: 'You enter your card on the next page, a secure checkout hosted by 2thx. Your receipt and library link go to the email you type there.',
  pay: `Pay ${PRICE_CENTS}`,
  processing: 'Processing…',
  retry: `Try again · Pay ${PRICE_CENTS}`,
  charge: `You'll be charged ${PRICE_CENTS} USD once. Powered by 2thx · `,
  terms: 'Terms',
  privacy: 'Privacy',
  footnote: `One-time payment. ${REFUND_DAYS}-day refund by email. Prices in USD.`,
  declined: {
    title: 'Your card was declined.',
    body: 'Nothing was charged. Try another card, or ask your bank why the payment was blocked.',
  },
  network: {
    title: 'We could not reach the payment network.',
    body: 'Nothing was charged. Check your connection and try again.',
  },
};

export const thanks = {
  eyebrow: `Order confirmed · ${PRICE_CENTS} USD`,
  title: ["You're", 'all set.'],
  body: 'Your receipt is on its way to the email you used at checkout. Your files are ready in your library, and the same link is in the email.',
  cta: 'Open my library',
  download: 'Download the PDF',
  note: `Come back any time at ${DOMAIN}/access with this email.`,
  order: (id: string) => `Order ${id}`,
  none: {
    eyebrow: 'Order',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, your receipt email has a link to your library. Nothing here means you were charged twice.',
    cta: 'Back to home',
  },
};

export type LibraryFile = { name: string; meta: string; id: string };

export const access = {
  eyebrow: 'Your library',
  signIn: {
    title: 'Get back to your files',
    body: 'Enter the email you used at checkout. We’ll send a sign-in link that works for 30 minutes.',
    label: 'Purchase email',
    placeholder: 'you@example.com',
    hint: 'Use the same email as your receipt.',
    error: 'Enter a full email address, like name@example.com.',
    submit: 'Email me a sign-in link',
    sending: 'Sending…',
    help: `Bought with a different email? Write to ${CONTACT} and we’ll find your order.`,
    notYet: 'Haven’t bought it yet? See the ebook →',
    asideNote: 'Your garden files, any time. Downloads never expire.',
  },
  sent: {
    title: 'Check your email',
    body: 'If that email has an order, a sign-in link is on its way. It works once, for 30 minutes.',
    demo: 'Open the demo link',
    other: 'Use another email',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links work once, for 30 minutes. Ask for a new one and you’re back in.',
    cta: 'Send a new link',
  },
  pending: {
    title: 'Your payment is being confirmed.',
    body: 'This usually takes under a minute. Your files will appear here on their own.',
    checking: 'Checking with 2thx…',
  },
  library: {
    order: `Order · Nov 9, 2026 · ${PRICE_CENTS} USD`, // FICTÍCIO: data da compra de demonstração
    title: 'Your library',
    body: 'Everything from your order. Downloads never expire, and updates to this edition land here.',
    preparingBody:
      'We’re adding your name to the PDF. This page updates by itself; you can also leave and come back from the email link.',
    preparingNote: 'Preparing 2 files · usually under a minute',
    signOut: 'Sign out',
    download: 'Download',
    downloadA11y: (name: string, meta: string) => `Download ${name}, ${meta}`,
    starting: 'Starting…',
    done: 'Downloaded',
    retry: 'Try again',
    preparing: 'Preparing',
    preparingMeta: 'Adding your name to the PDF… usually under a minute',
    failNote: `The download didn’t start. Check your connection and try again, or write to ${CONTACT}.`,
    files: [
      { id: 'almanac-pdf', name: PRODUCT, meta: `PDF · ${PAGES} pages · 18 MB` },
      { id: 'almanac-epub', name: PRODUCT, meta: 'EPUB · for e-readers · 6 MB' },
      { id: 'calendar', name: `Planting calendar, zones ${ZONES_RANGE}`, meta: 'PDF · 8 pages · 4 MB' },
      { id: 'worksheets', name: 'Bed planner worksheets', meta: 'PDF · 6 pages · 2 MB' },
      { id: 'frost', name: 'Frost-date finder', meta: 'PDF · 1 page · 1 MB' },
    ] satisfies LibraryFile[],
    asideEyebrow: 'This month in your zone',
    asideBody: `Your calendar has a page for every zone from ${ZONES_RANGE}. Not sure of yours? Start with the frost-date finder.`,
    asideCta: 'Open the Zone 7 page',
  },
};

export const notFound = {
  eyebrow: 'Error 404',
  title: ['This bed', 'is empty.'],
  body: "The page you're looking for isn't here. It may have moved, or the link has a typo.",
  home: 'Back to home',
  library: 'My library',
  tagEyebrow: 'Nothing planted here',
  tagLine: 'Try the home page',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 9, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide (PDF and EPUB), a printable planting calendar, bed planner worksheets and a frost-date finder, delivered through your online library for a one-time ${PRICE} (USD).`,
      },
      {
        h: 'Your license',
        p: 'Read, print and keep the files for personal use on any of your devices. Please don’t resell or share them publicly.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      {
        h: 'Planting advice',
        p: 'Planting windows are typical ranges, not guarantees. Weather, soil and seed variety change results; the guide explains how to adjust.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and your order, to deliver the files and send your receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Cookies and analytics',
        p: 'We use only what is needed to keep you signed in to your library. No advertising cookies.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund policy`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase, from the email you used at checkout. No forms.`,
      },
      {
        h: 'What happens next',
        p: `We refund the full ${PRICE} to the same card. Banks usually show it within 5 to 10 business days. Nothing to send back.`,
      },
    ],
  },
};
