export const build = 30,
  support = 6,
  pilot = 12;
export const columns = ['Web', 'Trade', 'Kiosk', 'Kiosk'];

// The knife edges on the rotating beam support two horizontal platforms.
export function balance(small: boolean) {
  return small
    ? {
        cx: 190,
        cy: 364,
        arm: 96,
        rod: 98,
        pan: 174,
        depth: 73,
        swing: 29,
        disc: 6.8,
        foot: 38,
        crateX: 93,
        floor: 523,
        tagX: 61,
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
        foot: 42,
        crateX: 167,
        floor: 495,
        tagX: 141,
        calendarY: 89,
      };
}
