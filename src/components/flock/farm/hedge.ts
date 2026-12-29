import {project,breach} from './map.ts'
import {randomStream} from '../math.ts'
import type {Point} from '../field.ts'

const [x,y]=project(...breach)
let plate:ImageBitmap
export function hedge(c:CanvasRenderingContext2D){
  plate??=draw()
  c.drawImage(plate,x-3.7,y-2.4,7.4,5.6)
}

// A transparent detail plate also used when the camera revisits the hole in fog.
function draw(){
  const surface=new OffscreenCanvas(1332,1008),c=surface.getContext('2d')!
  c.scale(180,180);c.translate(3.7,2.4);c.lineCap='round'
  const r=randomStream(579)
  function line(a:Point,b:Point,w:number,color:string){
    c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
  function leaf(a:number,b:number,w:number,h:number,angle:number,color:string){
    c.fillStyle=color;c.beginPath();c.ellipse(a,b,w,h,angle,0,Math.PI*2);c.fill()
  }
  // The path narrows to single file at the break, then turns towards the net.
  const path=(d:number)=>.27*d+.14*d*d
  for(let i=0;i<5900;i++){
    const d=r()*3.73-1.55,offset=r()+r()-1
    const u=path(d)+offset*(.28+.51*Math.abs(d)+.055*Math.sin(d*13))
    const wear=Math.max(0,1-Math.abs(d+.24)/1.39)
    c.globalAlpha=wear**1.5*(1-Math.abs(offset))*.66
    leaf(u,d,.022+r()*.038,.014+r()*.023,d*4,['#bf934a','#926b36','#eabc77','#493d2699'][i%4])
  }
  c.globalAlpha=1
  for(const [i,d] of [-1.03,-.66,-.49,.11,.53,1.14,1.52].entries()){
    const u=path(d)+(i%2?.12:-.12),a=-.06-d*.34+r()*.25
    for(const side of [-1,1]){
      leaf(u+side*.042,d+.021,.041,.084,a+side*.2,'#fadc9eae')
      leaf(u+side*.042,d,.04,.074,a+side*.2,'#503826c4')
      leaf(u+side*.043,d+.011,.03,.058,a+side*.2,'#805136bf')
    }
  }
  for(const s of [-1,1]){
    for(let j=0;j<20;j++){
      const a=s*(.99+j*.099),b=-.11*a-.21+.11*Math.sin(j*.54)
      c.globalAlpha=Math.min(1,(20-j)/5)
      leaf(a+.25,b+.58,.64,.37,-.23,'#132f3584')
      leaf(a,b,.49,.46,.24,'#183d2e')
    }
    for(let j=0;j<850;j++){
      const d=r()*2.51,u=s*(.66+d),v=r(),b=-u*.115-.85+v*1.23+.21*Math.sin(d*6)+r()*.17
      c.globalAlpha=Math.min(1,(2.51-d)*2)
      const tint=['#afc14b','#759531','#517e30','#345c24','#12392c'][Math.floor(3.65*v+r()*1.2)]
      leaf(u,b,.04+r()*.126,.036+r()*.053,r()*3,tint)
      if(v<.57)leaf(u-.04,b-.05,.048,.019,r()*3,'#ffe58299')
    }
    c.globalAlpha=1
    for(let j=0;j<12;j++){
      const a=s*(.72+r()*.4),b=r()*.89-.88
      const root:Point=[a,b],joint:Point=[a-s*.27,b+.12],tip:Point=[a-s*(.34+r()*.26),b+.28+r()*.23]
      line(root,joint,.074,'#453121');line(joint,tip,.038,'#3a281c')
      line([joint[0],joint[1]-.014],tip,.015,'#e2ac62')
      line(joint,[joint[0]-s*.22,joint[1]-.061],.019,'#5b4125')
      if(j!==8&&j!==11)continue
      for(let f=0;f<35;f++){
        const h=r()*.25,u=tip[0]+r()*.155-.082
        c.beginPath();c.moveTo(joint[0],joint[1])
        c.bezierCurveTo(u-s*.12,b+.2,u+s*.06,tip[1]-.03,u,tip[1]+h)
        c.strokeStyle=f%4?'#fff9e4cc':'#baab8dab';c.lineWidth=.006+r()*.012;c.stroke()
      }
    }
  }
  line([-.77,-.36],[-.49,.32],.136,'#48342a')
  line([-.78,-.36],[-.51,.29],.094,'#b48547')
  leaf(-.753,-.321,.025,.025,0,'#342d29')
  return surface.transferToImageBitmap()
}
