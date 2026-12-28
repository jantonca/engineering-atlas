// SVG drawing primitives shared by the valley and the actors.
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
export const sharp = require(require.resolve('sharp',{paths:[require.resolve('astro')]}))
let defs = ''
export function render(body,x,y,w,h,scale=1){
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w*scale)}" height="${Math.round(h*scale)}" viewBox="${x} ${y} ${w} ${h}"><defs>${defs}</defs>${body}</svg>`
 return sharp(Buffer.from(svg))
}
export function define(markup){defs+=markup}
export function reseed(n){seed=n}
const g=(id,inner,tr='',extra='')=>'<g id="'+id+'" transform="'+tr+'" '+extra+'>'+inner+'</g>'
const path=(d,c,o=1,x='')=>'<path fill="'+c+'" opacity="'+o+'" d="'+d+'" '+x+'/>'
const line=(d,c,w,o=1,x='')=>path(d,'none',o,'stroke="'+c+'" stroke-width="'+w+'" '+x)
const oval=(x,y,rx,ry,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+o+'"/>'
const rect=(x,y,w,h,c,o=1,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" opacity="'+o+'"/>'
const at=(x,y,s=1)=>'translate('+x+' '+y+') scale('+s+')'
const ref=id=>'url(#'+id+')'
function grad(id,stops,coords='x2="0" y2="1"',type='linearGradient'){
  defs+='<'+type+' id="'+id+'" '+coords+'>'+stops.map(([p,c,o=1])=>'<stop offset="'+p+'" stop-color="'+c+'" stop-opacity="'+o+'"/>').join('')+'</'+type+'>'
  return ref(id)
}
function clip(id,d){defs+='<clipPath id="'+id+'">'+path(d,'white')+'</clipPath>';return 'clip-path="'+ref(id)+'"'}
let seed=122
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const range=(l,r)=>l+rand()*(r-l)
const pick=a=>a[Math.floor(a.length*rand())]
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const blur=n=>'filter="url(#soft'+n+')"'
for(const k of [1,3,8])
 defs+='<filter id="soft'+k+'" x="-60%" y="-300%" width="220%" height="700%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+k+'"/></filter>'
const rad=(id,c,stops)=>grad(id,stops,'cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'"','radialGradient')
function wash(id,stops){return rad(id,[.5,.5,.5],stops)}
const pt=(x,y)=>+x.toFixed(2)+','+(+y.toFixed(2))
const horizontal='x2="1" y2="0"'
const lamp=wash('lamp',[[0,'#fff2ab'],[.18,'#ffb238',.97],[.47,'#ff6021',.6],[1,'#ed2d28',0]])

export { g, path, line, oval, rect, at, ref, grad, clip, rand, range, pick, many, blur, rad, wash, pt, horizontal, lamp }
