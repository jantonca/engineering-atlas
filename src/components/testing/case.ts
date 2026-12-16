export const versions = [
  { name: 'v41', share: 12, reads: ['orderId', 'status'] },
  { name: 'v42', share: 30, reads: ['orderId', 'status', 'eta'] },
  { name: 'v43', share: 58, reads: ['id', 'status', 'eta'] },
] as const;

export const olderShare = versions[0].share + versions[1].share;
