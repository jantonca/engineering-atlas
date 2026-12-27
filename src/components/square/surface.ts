import plan from './plates/plan.json';
import sprites from './plates/sprites.webp?url';
import rain from './plates/rain.webp?url';
import wet from './plates/wet.webp?url';
import dry from './plates/dry.webp?url';
export { plan };

export async function image(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw Error('Missing illustration');
  return createImageBitmap(await response.blob());
}

let layers: Promise<ImageBitmap[]>;

export async function surface(canvas: HTMLCanvasElement, detail?: ImageBitmap, extra?: ImageBitmap) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw Error('Canvas unavailable');
  const [stone, puddles, ...sheets] = await (layers ??= Promise.all([dry, wet, sprites, rain].map(image)));
  if (detail) sheets.push(detail);
  if (extra) sheets.push(extra);
  const bounds: Record<string, number[]> = plan.bounds;
  const draw = (key: string, x: number, y: number, s = 1, alpha = 1, flip = 1, height = 1) => {
    ctx.globalAlpha = alpha;
    if (key === 'dry' || key === 'wet') {
      ctx.drawImage(key === 'dry' ? stone : puddles, 0, -150);
      return;
    }
    const [u, v, w, h, dx, dy, resolution, index] = bounds[key];
    const scale = s / resolution;
    if (flip === -1) ctx.scale(-1, 1);
    ctx.drawImage(sheets[index], u, v, w, h, flip * x + dx * s, y + dy * s * height, w * scale, h * scale * height);
    if (flip === -1) ctx.scale(-1, 1);
  };
  return { ctx, draw };
}
