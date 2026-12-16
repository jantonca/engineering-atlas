export const stations = ['Web', 'Trade', 'Kiosks'] as const;
export const matches = [120, 34, 54];
export const midnight = 3;
export const savedCount = 40;
// The drawer distributes saved tickets across four stacks.
export const savedStacks = Array.from({ length: 4 }, (_, i) => Math.ceil((savedCount - i) / 4));
export const replayTotal = `Replay · ${savedCount} ✓`;
export const devices = 6;
export const legacy = 2;
export const checkedOrders = (station: number) => matches[station] + (station === 2 ? midnight : 0);
