import { budget } from './counts.ts';

export function frame(phone: boolean) {
  return phone ? {x:0,y:0,w:780,h:1320} : {x:0,y:0,w:1600,h:670};
}

// Horizontal courses converge towards the back of the square. Rotate the
// plan on narrow screens so the longer edge runs away from the window.
export function paving(phone: boolean) {
  const cols = phone ? 20 : 30;
  const rows = budget / cols;
  function point(u: number, v: number) {
    const a = u / cols - .5, b = v / rows;
    const z = b / (1.32 - .32*b);
    const x = phone ? 390 + a*(532+138*z) - 21 + 38*z : 532 + a*(810+290*z) + 83*z;
    const y = phone ? 265 + z*947 - a*(57+24*z) : 100 + z*489 - a*(98+43*z);
    return {x,y};
  }
  const stones = Array.from({length:budget},(_,i)=>{
    const col = i % cols, row = Math.floor(i / cols);
    return { ...point(col+.5,row+.62), col,row, scale:(phone?.47:.45)*(.76+.34*row/rows) };
  });
  return {point,stones,cols,rows};
}

// Limit the higher-resolution tile to the area under the two close views.
export const crop = (phone: boolean) => phone
  ? {x:340,y:342,w:380,h:535,density:1.6}
  : {x:400,y:108,w:940,h:438,density:2};
