let seed=901
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),
r=(a,b)=>a+(b-a)*rnd(), n=a=>+a.toFixed(2), many=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join(''),
p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>',
l=(d,c,w,a='')=>p(d,'none','stroke="'+c+'" stroke-width="'+w+'" '+a),
e=(x,y,a,b,f,z='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+z+'/>',
rect=(x,y,w,h,f,z='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+z+'/>',
g=(s,t='',a='')=>'<g transform="'+t+'" '+a+'>'+s+'</g>',
at=(x,y,s=1,rot=0)=>'translate('+x+' '+y+') rotate('+rot+') scale('+s+')',
o=v=>'opacity="'+v+'"',layer=(name,s,t='')=>g(s,t,'id="'+name+'"'), url=id=>'url(#'+id+')',
clip=(id,s)=>g(s,'','clip-path="'+url(id)+'"')
export let defs=''
export function define(s){ defs+=s }
const mask=(id,d)=>{defs+='<clipPath id="'+id+'">'+p(d,'white')+'</clipPath>'}
const ink='#0d2547',milk='#fff7de',red='#f84a39'
// Paint
const stops=colors=>colors.split(' ').map((v,i,a)=>{
 const [c,k=i/(a.length-1),alpha=1]=v.split('/')
 return '<stop offset="'+k+'" stop-color="#'+c+'" stop-opacity="'+alpha+'"/>'
}).join('')
function grad(id,colors,x=0,y=1,u=0,v=0){
 defs+='<linearGradient id="'+id+'" x1="'+u+'" y1="'+v+'" x2="'+x+'" y2="'+y+'">'+stops(colors)+'</linearGradient>'
 return url(id)
}
function radial(id,colors,x=.5,y=.5,radius=.5){
 defs+='<radialGradient id="'+id+'" cx="'+x+'" cy="'+y+'" r="'+radius+'">'+stops(colors)+'</radialGradient>'
 return url(id)
}
const sky=grad('sky','4da7e8 96ddf8 b4ecfa fffce5')
const chalk=grad('chalk','ffebc2 fff6dc fffdf3 fffdf2',1,.34)
const navy='#122543',deep='#101937',hair='#341e30',leather='#723224',brass='#fab545',ochre='#cf7420',sun='#fff5d4'
const gold=grad('brass','fffcd3 eaa848 915128 ffc96c fff7c2',1,.16)
const peach='#ffb16a',skinLit='#ffda94',bronze='#cb5934',plum='#822f30',sienna='#a94627'
const pants=grad('trousers','3b617b 1b3657 142546',1,.6)
const wood=grad('teak','ffdb83 bd7034 7e3725',.4,1)
const coral=grad('coral','ff9970 fe4b34/.24 f13725/.58 c31827/.82 8d162a',.76,.67)
const hi='#ff7750',cherry='#b31929'
const faceRed=grad('flush','ffbe68 f26b3a d83828 b22922',.66,.86)
export {p,l,e,r,n,many,rect,g,at,o,layer,url,clip,mask,grad,radial,rnd,ink,milk,red,navy,deep,hair,leather,brass,ochre,sun,gold,sky,chalk,peach,skinLit,bronze,plum,sienna,pants,wood,coral,hi,cherry,faceRed}
