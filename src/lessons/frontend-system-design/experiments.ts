export const runs = [
  {
    id: 'split', label: 'Check, then reserve', consumedAt: 3,
    steps: [
      ['POST A', 'Checks stock', '1 left'],
      ['POST B', 'Checks stock', '1 left'],
      ['POST A', 'Commits using its earlier read', 'Order accepted'],
      ['POST B', 'Commits using its earlier read', 'Order accepted'],
    ],
    outcome: 'Two orders accepted against one unit. Both writes used the same stale read.',
  },
  {
    id: 'atomic', label: 'Check and reserve together', consumedAt: 1,
    steps: [
      ['POST A', 'Checks and reserves', '1 left → 0'],
      ['POST B', 'Tries to reserve', '0 left'],
      ['POST A', 'Receives confirmation', 'Order accepted'],
      ['POST B', 'Receives rejection', 'Sold out'],
    ],
    outcome: 'One reservation commits. The second request finds zero available and is rejected.',
  },
];

export const order = { product: 'Product 084', series: 'Catalog', market: 'United States', sku: 'SKU-084', currency: 'USD', unitPrice: 84, quantity: 2 };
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
    quantity: '2 units',
    unit: 'Unit price',
    subtotal: 'Subtotal',
  },
  {
    locale: 'ar-EG',
    dir: 'rtl' as const,
    heading: 'ملخص الطلب',
    item: 'المنتج ٠٨٤',
    code: 'رمز المنتج',
    quantity: 'وحدتان',
    unit: 'سعر الوحدة',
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
    responses: [{ modes: 'healthy price stock', shown: order.product, reason: 'Cached product metadata', tone: 'good' }],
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
  { mode: 'healthy', title: 'Ready for checkout', text: 'Enable submit. Checkout checks the offer and stock again before accepting the order.' },
  { mode: 'price', title: 'Wait for a price', text: 'Keep the description visible. Hold checkout until the pricing service confirms the amount.' },
  { mode: 'stock', title: 'Hold checkout', text: 'Keep the quoted price visible. Resume checkout when stock can be confirmed.' },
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
  'The shopper sees a description, a price and a stock count.',
  'The catalog can serve the same saved description to many shoppers.',
  'Price and stock can change while the description stays the same.',
  'Checkout checks the current offer and reserves the unit.',
];

export const traceDuration = Math.max(...reads.map(({ end }) => end));
export const traces = [
  { name: 'Wait for every service', short: 'Wait for all', ready: traceDuration, summary: 'Hold the HTML until the slowest service replies.' },
  { name: 'Send the catalog first', short: 'Catalog first', ready: reads[0].end, summary: 'Send the description first. Stream the offer when it is ready.' },
];

export const traceCaption = `Both designs ask for the catalog, stock and price at the same time. The server must wait for the catalog. The example leaves out the time to send the response and draw the page. In both designs the offer is ready at ${traceDuration} ms.`;

export const receiptNote = {
  before: 'Both receipts charge in US dollars. In Arabic, the labels start on the right and the item code reads left to right. The single word',
  term: 'وحدتان',
  after: 'means “two units”.',
};
