export const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const g=(id,data,t='',a='')=>'<g '+(id?'id="'+id+'" ':'')+(t?'transform="'+t+'" ':'')+a+'>'+data+'</g>'
export const at=(x,y,s=1,rot=0)=>'translate('+x+' '+y+') rotate('+rot+') scale('+s+')'
export const path=(d,f,a="")=>'<path fill="'+f+'" d="'+d+'" '+a+'/>'
export const oval=(x,y,w,h,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" '+a+'/>'
export const line=(d,f,w,a='')=>path(d,"none",'stroke="'+f+'" stroke-width="'+w+'" '+a)
export const box=(x,y,w,h,f)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',f)
export const cream='#fff6d4',ink='#24202d'
export const round='stroke-linejoin="round" stroke-linecap="round"'
