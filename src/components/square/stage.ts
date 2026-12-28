import { beats, motion, rise, scrollScene } from '../../scripts/scenes';
import { gather, time } from './gather';
import { starts } from './routes';
import { promiseScene, type Paint } from './target';
import { onCall } from './oncall';
import { arrival, wait, alertStarts, budgetStarts } from './sequence';
import { frame, crop } from './paving';
import { surface, plan, image } from './surface';
import details from './plates/details.webp?url';
import ground from './plates/square.webp?url';
import court from './plates/court.webp?url';
import tallCourt from './plates/phone-court.webp?url';
import windowArt from './plates/window.webp?url';
import closeCourt from './plates/close.webp?url';
import tallClose from './plates/phone-close.webp?url';

const sheets = new Map<string,Promise<ImageBitmap>>();
function layer(url: string) {
  if (!sheets.has(url)) sheets.set(url,image(url));
  return sheets.get(url)!;
}

const phone = matchMedia('(max-width: 760px), (max-aspect-ratio: 6/5)');
// Leave room for a picture above the caption, including at high browser zoom.
const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height: 500px)');

const detailKeys = new Map(Object.keys(plan.bounds)
  .filter(key => key.startsWith('detail-')).map(key => [key.slice(7),key]));

function stage(track: HTMLElement) {
  const kind = track.dataset.squareScene;
  const budget = kind === 'budget', alert = kind === 'alert';
  const timing = budget ? budgetStarts : alert ? alertStarts : starts;
  const compose = budget ? promiseScene : alert ? onCall : gather;
  const canvas = track.querySelector('canvas')!;
  // Plan the walks once while the opening decodes.
  let layout = phone.matches;
  let paint: Paint = compose(plan,layout);
  return async function mount() {
    const [detail,extra] = await Promise.all([
      layer(details),
      budget || alert ? layer(windowArt) : undefined,
      layout && !alert ? layer(ground) : undefined,
    ]);
    const { ctx, draw } = await surface(canvas,detail,extra);
    const labels = [...track.querySelectorAll<HTMLElement>('.label')];
    const select = beats(track.querySelector('.beats'), timing);
    let stone: ImageBitmap | undefined, square: ImageBitmap | undefined, inset: ImageBitmap | undefined;
    let previous = 0;
    let ready = false;
    let held = -1;
    const first = [...track.querySelectorAll<HTMLElement>('li .label:first-child')];

    const render = (progress: number) => {
      if (reduced.matches) return;
      const { beat, t } = time(progress,timing);
      const reverse = progress < previous;
      previous = progress;
      // A still needs no further uploads while scrolling through its caption.
      const resting = !alert && ((budget && t > .69) ||
        (!budget && (beat === 0 || t > (beat === 4 ? .87 : .74))));
      if (resting && beat === held) return;
      held = resting ? beat : -1;
      paint((key, x, y, scale, alpha, flip, height) => {
        if (key === 'square') {
          ctx.globalAlpha = 1;
          ctx.drawImage(square!, x, y, 1600, 2420);
        } else if (key === 'detailCourt') {
          const region = crop(layout);
          ctx.globalAlpha = alpha ?? 1;
          ctx.drawImage(inset!,region.x,region.y,region.w,region.h);
        } else if (key === 'court') {
          const {w,h} = frame(phone.matches);
          ctx.globalAlpha = alpha ?? 1;
          ctx.drawImage(stone!,x,y,w,h);
        } else {
          if (key === 'glass' || key === 'ledge') key += phone.matches;
          draw(detailKeys.get(key) ?? key,x,y,scale,alpha,flip,height);
        }
      }, ({ x, y, w, h }) => {
        const a = canvas.width/w, b = canvas.height/h;
        ctx.setTransform(a, 0, 0, b, -x*a, -y*b);
      }, progress, reverse);
      select(progress);
      const state = alert ? arrival(beat,t) : null;
      for (const el of labels) {
        if (Number(el.dataset.beat)!==beat) continue;
        const start = Number(el.dataset.at);
        const show = el.classList.contains('ring') ? state?.ringing : t>=start;
        el.style.setProperty('--shown',show?'1':'0');
        if (Number(el.dataset.result)!==start) el.style.setProperty('--outcome',t>=Number(el.dataset.result)?'1':'0');
      }
      const change = (selector: string, value: string) => {
        const el = first[beat].querySelector(selector)!;
        if (el.textContent !== value) el.textContent=value;
      };
      if (budget && beat < 2) {
        const {elapsed,result} = wait(beat,t);
        change('span',result);
        change('b',elapsed+(elapsed===1?' second':' seconds'));
      }
      if (state && !beat) change('span',t<.56?'Day '+state.day:'3 days');
    };

    async function resize() {
      const mobile = phone.matches;
      const loaded = await Promise.all([
        budget||alert ? layer(mobile?tallCourt:court) : undefined,
        mobile&&!alert ? layer(ground) : undefined,
        alert ? layer(mobile?tallClose:closeCourt) : undefined,
      ]);
      if (phone.matches!==mobile) return;
      [stone,square,inset]=loaded;
      if (mobile !== layout) {
        layout = mobile;
        paint = compose(plan,mobile);
      }
      canvas.width=mobile?900:alert?1760:3024;
      canvas.height=mobile?1520:alert?780:1340;
      held = -1;
      if (!ready && motion()) {
        ready=true;
        scrollScene(track,render);
      }
      render(previous);
      track.classList.add('ready');
    }

    reduced.addEventListener('change',()=>{
      if (reduced.matches) {
        for (const el of first) {
          el.querySelector('span')!.textContent=el.dataset.title!;
          el.querySelector('b')!.textContent=el.dataset.value!;
        }
      } else resize();
    });
    phone.addEventListener('change',resize);
    await resize();
  };
}

export function scenes() {
  if (reduced.matches) document.documentElement.classList.remove('motion');
  reduced.addEventListener('change',()=>{
    document.documentElement.classList.toggle('motion',!reduced.matches);
    if (!reduced.matches) rise();
    dispatchEvent(new Event('resize'));
  });
  // Keep the last two scenes and their artwork off the opening's request path.
  document.querySelectorAll<HTMLElement>('[data-square-scene]').forEach(track=>{
    const prepare = track.hasAttribute('data-story')
      ? () => import('./playback').then(({ playback }) => playback(track,reduced))
      : stage(track);
    // A reader who starts with static plates needs no animation textures.
    const mount = () => {
      if (reduced.matches) {
        reduced.addEventListener('change',mount,{once:true});
        return;
      }
      prepare().catch(()=>document.documentElement.classList.remove('motion'));
    };
    // The two views of the original crowd share the first texture upload.
    if (track.hasAttribute('data-audience')) {
      mount();
      return;
    }
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      observer.disconnect();
      mount();
    },{rootMargin:'120% 0px'});
    observer.observe(track);
  });
}
