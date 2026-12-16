export const stations = ['Web', 'Trade', 'Kiosks'] as const;
export const matches = [120, 34, 54];
export const midnight = 3;
export const savedCount = 40;
export const devices = 6;
export const legacy = 2;
export const checkedOrders = (station: number) => matches[station] + (station === 2 ? midnight : 0);
