/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os marcadores HIPÓTESE / PROPOSTO /
 * A DEFINIR do Figma (01, 03, 09). Dados do calendário de amostra: src/shared/calendar.ts.
 */
import { ALMANAC, money } from './catalog';

/** O livro de destaque da home. Títulos, preços e capítulos de toda a loja: src/content/catalog.json. */
export const PRODUCT = ALMANAC.title;
export const BRAND = 'Ebook Meadow';
export const DOMAIN = 'ebookmeadow.com';
/** Preço do Almanac (o servidor cobra pelo mesmo catalog.json). */
export const PRICE = money(ALMANAC.price);
/** FICTÍCIO: reembolso proposto (09, item 5). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de contato (06, rodapé). */
export const CONTACT = 'hello@ebookmeadow.com';
/** FICTÍCIO: e-mail das telas de demonstração. */
export const DEMO_EMAIL = 'maria@example.com';
export const PAGES = ALMANAC.pages;
export const ZONES_RANGE = '3 to 10';

export const ctaLabel = `Add the Almanac · ${PRICE}`;
export const ctaMeta = `One payment by card. ${REFUND_DAYS}-day refund.`;

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  links: [
    { href: '#books', label: 'Books' },
    { href: '#inside', label: 'The Almanac' },
    { href: '#calendar', label: 'Calendar' },
    { href: '#faq', label: 'FAQ' },
  ],
  library: { href: '/access', label: 'My library' },
  cart: (n: number) => `Cart (${n})`,
  cartA11y: (n: number) => `Cart, ${n} ${n === 1 ? 'book' : 'books'}`,
  browse: 'Browse the books',
  menu: 'Open menu',
  close: 'Close menu',
};

export const shop = {
  eyebrow: 'The shelf',
  title: 'Pick your next season',
  body: 'Short, practical gardening ebooks. Buy one or several, pay once, and keep every file.',
  filter: 'Filter by subject',
  all: 'All books',
  count: (n: number) => `${n} ${n === 1 ? 'book' : 'books'} shown`,
  pages: (n: number) => `${n} pages`,
  add: 'Add to cart',
  addA11y: (title: string) => `Add to cart: ${title}`,
  inCart: 'In your cart',
  inCartA11y: (title: string) => `${title} is in your cart. View cart`,
  added: (title: string) => `${title} added.`,
  viewCart: (n: number) => `View cart (${n})`,
};

export const product = {
  back: '← All books',
  meta: (pages: number) => `USD, one-time · ${pages} pages · PDF + EPUB`,
  sample: 'Free sample page',
  note: `Instant download after payment. ${REFUND_DAYS}-day refund by email.`,
  chapters: "What's inside",
  files: 'Files you get',
  updated: (when: string) => `This edition: ${when}. Updates to it are free.`,
  fitLabel: 'Who this book is for',
  fit: 'Good for you if',
  skip: 'Skip it if',
  more: 'More from the shelf',
};

export const cartPage = {
  title: 'Your cart',
  empty: 'Nothing here yet. Pick a book and it will wait in this cart for 30 days.',
  browse: 'Browse the books',
  format: 'Ebook · PDF + EPUB',
  remove: 'Remove',
  removeA11y: (title: string) => `Remove ${title}`,
  removed: (title: string) => `${title} removed.`,
  undo: 'Undo',
  keep: '← Keep browsing',
  summary: 'Order summary',
  count: (n: number) => `${n} ${n === 1 ? 'book' : 'books'}`,
  checkout: 'Go to checkout',
  note: `Prices in USD. One payment by card, ${REFUND_DAYS}-day refund.`,
  also: 'Goes well with these',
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
  body: 'Know what to sow this month, in your zone. The Almanac pairs a plain-spoken guide with a printable planting calendar, and there is a whole shelf of garden books beside it.',
  browse: 'Browse all books',
  benchAlt: '',
};

export const inside = {
  eyebrow: 'Our main guide',
  title: 'What comes with the Almanac',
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
  title: ['The Almanac.', 'Everything in the box.'],
  items: [
    `${PRODUCT}, PDF + EPUB`,
    `Printable planting calendar, zones ${ZONES_RANGE}`,
    'Bed planner worksheets and rotation log',
    'Frost-date finder',
    'Free updates to this edition',
  ],
  tagLabel: 'One-time price',
  photoAlt: 'Raised beds full of curly kale and cabbage ready to harvest in the fall',
  tagMeta: `USD · card via Stripe · ${REFUND_DAYS}-day refund`,
  compactMeta: 'one-time · USD',
  secure: 'Secure card payment by Stripe. Instant download.',
};

export const refund = {
  title: `${REFUND_DAYS}-day refund. No forms.`,
  body: `If a book isn't useful, email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund what you paid for it to your card. Nothing to send back.`,
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions before you sow',
  photoAlt: 'A garden trowel standing in fresh soil inside a wooden raised bed',
  items: [
    {
      q: 'Which growing zones does the calendar cover?',
      a: `The Almanac covers USDA zones ${ZONES_RANGE}, one page per zone. If you garden outside the US, the guide shows how to match your last-frost date to the nearest zone.`,
    },
    {
      q: 'What format are the files?',
      a: 'Every book comes as a PDF and an EPUB. The extras, such as calendars, plans and charts, are print-ready PDFs sized for US Letter and A4.',
    },
    {
      q: 'Do I need a big garden?',
      a: 'No. Most plans are built around one 4 × 8 ft raised bed, and The Balcony Harvest and The Windowsill Herb Book need no ground at all.',
    },
    {
      q: 'Can I buy more than one book at once?',
      a: 'Yes. Add as many as you like to the cart and pay for them together in one card payment.',
    },
    {
      q: 'How do I get the files after paying?',
      a: 'You land on a page with your downloads, and we email a link to your library. Come back any time at ebookmeadow.com/access with the same email.',
    },
    {
      q: 'Can I get a refund?',
      a: `Yes. Email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund what you paid. You can return one book from an order and keep the others.`,
    },
  ],
};

export const stickyBar = {
  meta: 'USD',
};

export const footer = {
  tagline: 'Plain-spoken ebooks for home gardens.',
  shop: {
    title: 'Shop',
    links: [
      { href: '/#books', label: 'All books' },
      { href: '/cart', label: 'Cart' },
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
  copyright: `© 2026 ${BRAND} · Prices in USD · Payments processed by Stripe. Card only.`,
};

export const checkout = {
  back: '← Back to cart',
  summaryToggle: 'Show order',
  itemMeta: 'Ebook · PDF + EPUB',
  empty: {
    title: 'Your cart is empty.',
    body: 'Add a book first, then come back here to pay.',
    cta: 'Browse the books',
  },
  subtotal: 'Subtotal',
  total: 'Total due today',
  title: 'Pay with card',
  secureBadge: 'Secure checkout · Stripe',
  body: 'You enter your card on the next page, a secure checkout with payments processed by Stripe. Your receipt and library link go to the email you type there.',
  pay: (total: string) => `Pay ${total}`,
  processing: 'Processing…',
  retry: (total: string) => `Try again · Pay ${total}`,
  charge: (total: string) => `You'll be charged ${total} USD once. Powered by Stripe · `,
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
  unavailable: {
    title: 'Card payments are paused right now.',
    body: `Nothing was charged and your cart is saved. Try again in a few minutes, or write to ${CONTACT}.`,
  },
  invalid: {
    title: 'Something in your cart has changed.',
    body: 'Nothing was charged. Go back to the cart, check your books and try again.',
  },
};

export const thanks = {
  eyebrow: (total?: string) => (total ? `Order confirmed · ${total} USD` : 'Order confirmed'),
  title: ["You're", 'all set.'],
  body: 'Your receipt is on its way to the email you used at checkout. Your files are ready in your library, and the same link is in the email.',
  cta: 'Open my library',
  yours: 'Your files',
  note: `Come back any time at ${DOMAIN}/access with this email.`,
  order: (id: string) => `Order ${id}`,
  none: {
    eyebrow: 'Order',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, your receipt email has a link to your library. Nothing here means you were charged twice.',
    cta: 'Back to home',
  },
};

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
    notYet: 'Haven’t bought one yet? See the books →',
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
    checking: 'Checking with Stripe…',
  },
  library: {
    eyebrow: 'Your books',
    title: 'Your library',
    body: 'Everything from your orders. Downloads never expire, and updates to each edition land here.',
    preparingBody:
      'We’re adding your name to the PDF. This page updates by itself; you can also leave and come back from the email link.',
    preparingNote: 'Preparing your PDFs · usually under a minute',
    signOut: 'Sign out',
    download: 'Download',
    downloadA11y: (name: string, meta: string) => `Download ${name}, ${meta}`,
    starting: 'Starting…',
    done: 'Downloaded',
    retry: 'Try again',
    preparing: 'Preparing',
    preparingMeta: 'Adding your name to the PDF… usually under a minute',
    failNote: `The download didn’t start. Check your connection and try again, or write to ${CONTACT}.`,
    asideEyebrow: 'This month in your zone',
    asideBody: `The Almanac calendar has a page for every zone from ${ZONES_RANGE}. Not sure of yours? Start with the frost-date finder.`,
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
        p: 'Our books are digital products: each one is a PDF and an EPUB, plus the printable extras listed on its page, delivered through your online library. You pay once, in USD, the price shown for each book at checkout.',
      },
      {
        h: 'Your license',
        p: 'Read, print and keep the files for personal use on any of your devices. Please don’t resell or share them publicly.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by Stripe in US dollars, by card only. We never receive or store your card number.',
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
        p: 'Your email and your order, to deliver the files and send your receipt. Card details stay with our payment processor, Stripe.',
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
        p: `We refund what you paid for the book to the same card. Banks usually show it within 5 to 10 business days. Nothing to send back.`,
      },
    ],
  },
};
