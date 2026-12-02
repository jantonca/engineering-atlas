export const runs = [
  {
    id: 'split', label: 'Check, then reserve', consumedAt: 3,
    steps: [
      ['Mira', 'Checks stock', '1 left'],
      ['Leo', 'Checks stock', '1 left'],
      ['Mira', 'Reserves the lamp', 'Order accepted'],
      ['Leo', 'Uses his earlier check', 'Order accepted'],
    ],
    outcome: 'Two orders for one lamp. Both shoppers saw the same stock count.',
  },
  {
    id: 'atomic', label: 'Check and reserve together', consumedAt: 1,
    steps: [
      ['Mira', 'Checks and reserves', '1 left → 0'],
      ['Leo', 'Tries to reserve', '0 left'],
      ['Mira', 'Sees her order', 'Order accepted'],
      ['Leo', 'Keeps his selection', 'Sold out'],
    ],
    outcome: 'One lamp, one order. Mira gets the lamp. Leo sees “Sold out”.',
  },
];

export const order = { product: 'Fold lamp', series: 'Fold series', market: 'United States', sku: 'FL-084', currency: 'USD', unitPrice: 84, quantity: 2 };
export const displayPrice = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: order.currency, minimumFractionDigits: 0,
}).format(order.unitPrice);

export const editions = [
  {
    locale: 'en-US',
    dir: 'ltr' as const,
    heading: 'Order summary',
    item: order.product,
    code: 'Item code',
    quantity: '2 lamps',
    unit: 'Price per lamp',
    subtotal: 'Subtotal',
  },
  {
    locale: 'ar-EG',
    dir: 'rtl' as const,
    heading: 'ملخص الطلب',
    item: 'مصباح فولد',
    code: 'رمز المنتج',
    quantity: 'مصباحان',
    unit: 'سعر المصباح الواحد',
    subtotal: 'المجموع الفرعي',
  },
];

export const conditions = [
  { id: 'healthy', label: 'Healthy' },
  { id: 'price', label: 'Price pending' },
  { id: 'stock', label: 'Stock offline' },
];

export const fields = [
  {
    read: 'catalog', name: 'Product',
    source: 'Catalog cache',
    responses: [{ modes: 'healthy price stock', shown: order.product, reason: 'Saved title and image', tone: 'good' }],
  },
  {
    read: 'price', name: 'Price',
    source: 'Pricing service',
    responses: [
      { modes: 'healthy stock', shown: `${displayPrice} ${order.currency}`, reason: 'Current offer received', tone: 'good' },
      { modes: 'price', shown: 'Checking price…', reason: 'Still waiting for the offer', tone: 'warn' },
    ],
  },
  {
    read: 'stock', name: 'Availability',
    source: 'Stock service',
    responses: [
      { modes: 'healthy price', shown: 'In stock', reason: 'Availability confirmed', tone: 'good' },
      { modes: 'stock', shown: 'Stock unknown', reason: 'No answer from inventory', tone: 'bad' },
    ],
  },
];

export const decisions = [
  { mode: 'healthy', title: 'Ready for checkout', text: 'The shopper can continue. Checkout checks the offer and stock again before accepting the order.' },
  { mode: 'price', title: 'Wait for a price', text: 'The shopper can browse. Hold checkout until the pricing service confirms the amount.' },
  { mode: 'stock', title: 'Hold checkout', text: 'The shopper can browse at the quoted price. Resume checkout when stock can be confirmed.' },
];

export const layers = [
  { id: 'shared-catalog', name: 'Catalog', detail: 'Share a saved description.' },
  { id: 'live-offer', name: 'Offer', detail: 'Read price and stock separately.' },
  { id: 'checkout-check', name: 'Checkout', detail: 'Check the order before accepting it.' },
];

export const reads = [
  { id:'catalog', name: 'Catalog', end: 150 },
  { id:'stock', name: 'Stock', end: 300 },
  { id:'price', name: 'Price', end: 900 },
];

export const versions = [
  { label: 'Original checkout', failed: 990, attempts: 99_000 },
  { label: 'New checkout', failed: 60, attempts: 1_000 },
];

export const tracingNotes = [
  'The storefront shows what the shopper sees.',
  'The catalog can serve the same saved description to many shoppers.',
  'Price and stock can change while the description stays the same.',
  'Checkout checks the current offer and reserves the unit.',
];

export const traceDuration = Math.max(...reads.map(({ end }) => end));
export const traces = [
  { name: 'Wait for every service', short: 'Wait for all', ready: traceDuration, summary: 'Hold the HTML until the slowest service replies.' },
  { name: 'Send the catalog first', short: 'Catalog first', ready: reads[0].end, summary: 'Send the description first. Stream the offer when it is ready.' },
];

export const traceCaption = `Both designs start the same three reads together. The origin needs to read the catalog. This example leaves out transfer and paint time. Both offers become usable at ${traceDuration} ms.`;

export const receiptNote = {
  before: 'Both receipts charge in US dollars. In Arabic, the labels start on the right and the item code reads left to right. The single word',
  term: 'مصباحان',
  after: 'means “two lamps”.',
};
