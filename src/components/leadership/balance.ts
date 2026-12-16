export const build = 30,
  support = 6,
  pilot = 12;
export const columns = ['Web', 'Trade', 'Kiosk', 'Kiosk'];
export const low = 6,
  high = 20;
export const breakEven = (build + support) / (columns.length - 1);
export const copiesCost = (changes: number) => columns.length * changes;
export const feedCost = (changes: number) => build + support + changes;
export const forecastChanges = `${low}–${high}`;
export const copiesRange = `${copiesCost(low)}–${copiesCost(high)}`;
export const feedRange = `${feedCost(low)}–${feedCost(high)}`;

// The knife edges on the rotating beam support two horizontal platforms.
export function balance(small: boolean) {
  return small
    ? {
        cx: 190,
        cy: 385,
        arm: 96,
        rod: 133,
        pan: 174,
        depth: 68,
        swing: 25,
        disc: 5.6,
        upperScale: 0.62,
        foot: 50,
        crateX: 77,
        floor: 523,
        tagX: 43,
        calendarY: 53,
      }
    : {
        cx: 540,
        cy: 352,
        arm: 293,
        rod: 112,
        pan: 396,
        depth: 86,
        swing: 43,
        disc: 8.3,
        upperScale: 0.82,
        foot: 42,
        crateX: 167,
        floor: 495,
        tagX: 251,
        calendarY: 89,
      };
}
