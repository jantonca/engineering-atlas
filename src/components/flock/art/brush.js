const f=n=>+n.toFixed(2), pt=v=>v.map(f).join(','), pts=a=>a.map(pt).join(' ')
  const g=(attr,s)=>'<g '+attr+'>'+s+'</g>', layer=(id,s)=>g('id="'+id+'"',s)
  const path=(d,c,a='')=>'<path fill="'+c+'" d="'+d+'" '+a+'/>'
  const line=(d,c,w,a='')=>path(d,'none','stroke="'+c+'" stroke-width="'+w+'" '+a)
  const oval=(x,y,r,h,c,a='')=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(r)+'" ry="'+f(h)+'" fill="'+c+'" '+a+'/>'
  const trans=(x,y,s=1,t=s)=>'transform="translate('+f(x)+' '+f(y)+') scale('+s+' '+t+')"'

const shadeInk='#112c32'
export {pt,pts,g,layer,path,line,oval,trans,shadeInk,f}
