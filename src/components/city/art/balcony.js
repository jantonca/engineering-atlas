// The lamp on the high terrace is the first one we see come back.
function balcony(lit,portrait){
  const brush=foreground(lit?'ready':'early',portrait)
  const { W, place, end, path, line, oval, poly, grad, pick, r, ink, iron, wash, air, standard }=brush
  const x=portrait?389:1456
  const edge=lit?'#ffb458':'#6879ad'
  const stone=grad('marble',[[0,lit?'#8f4841':'#252c50'],[1,ink]])
  const wall=grad('wall',[[0,lit?'#78343b':'#181e3a'],[.8,ink],[1,'#030718']])
  // The low parapet beyond the lamp catches the light along its upper lip.
  const span=portrait?83:151
  const rail=portrait?781:726
  const y=u=>rail+(x-u)*(portrait?.21:.167)
  for(let i=0;i<(portrait?6:14);i++){
    const u=W-i*span, v=y(u)
    place(u,v,span/150,portrait?.77:1)
    for(let j=0;j<5;j++){
      const a=-30*j, b=-a*.17
      line('M'+a+' '+b+'v165',iron,7)
      line('M'+(a+3)+' '+b+'v126',lit?'#d0774a':'#313b63',1.6)
      oval(a,b+48,5,8,ink)
      line('M'+a+' '+(b+37)+'c-36 -21 -32 55 -8 32c9 -12 -7 -16 -8 -6',iron,3)
    }
    for(let b of [0,35,126])line('M0 '+b+'l-151 25.5',iron,b?6:14)
    line('M0 -6L-151 19.5',edge,3)
    if(i%2===0){
      path('M-23 158V10L-29 5V-9L-13 -17 30 -19 32 -4 24 4V158Z',ink)
      path('M-19 13L8 8V151H-19Z',stone)
      path('M-30 -10L9 -17 32 -15 -9 -5Z',edge)
      for(let j=0;j<4;j++)line('M-19 '+(j*32+29)+'l26 -5',ink,2,.68)
    }
    end()
  }
  const top=portrait?880:865
  poly([0,y(0)+108,W,y(W)+108,W,1030,0,1030],wall)
  poly([0,y(0)+98,W,y(W)+98,W,y(W)+129,0,y(0)+129],lit?'#a55843':'#404166')
  line('M0 '+(y(0)+100)+'L'+W+' '+(y(W)+100),edge,4)
  place(x,top,portrait?.56:1,portrait?.85:1)
  path('M-330 200L-330 112 -137 -25 158 -74 402 -52V205Z',stone)
  path('M-330 112L-140 50 362 -14V193H-332Z',wall)
  if(lit){
    oval(0,-61,528,282,air,.73)
    oval(18,-8,298,104,wash,.88)
    line('M-333 110L-136 49 359 -11','#f7964a',6)
  }
  for(let j=0;j<5;j++)line('M'+(-274+j*139)+' '+(92-j*24)+'l98 -14',ink,2,.69)
  path('M-99 144V25L-111 17V-4L-77 -33H79L111 -10V14L98 24V154Z',ink)
  path('M-96 31L50 36V151H-96Z',stone)
  path('M-105 -5L-73 -31H77L110 -9 58 6Z',lit?'#ffd580':'#4b5277')
  path('M50 39L94 24V151H50Z','#101329')
  line('M-109 -3L59 7 109 -7M-96 23L47 31 98 19',edge,3)
  line('M-99 96L50 101 94 87',ink,5)
  end()
  if(portrait)place(x-120*.79,-11,.79,.982)
  else place(x*.22,0,.78,1)
  standard(portrait?120:x,lit)
  end()
  // Cypress and a shaded hedge behind the stone return of the balcony.
  const {cypress}=houses(brush)
  for(const [u,h] of [[110,342],[44,557],[-4,809],[182,201]])cypress(W-u*(portrait?.49:1),933,h*(portrait?.57:1),ink,.16)
  place(W,0,portrait?.34:1,1)
  const coping=grad('coping',[[0,lit?'#85534c':'#303657'],[.56,'#28223b'],[1,ink]],false,'x2="1" y2="0"')
  for(const [u,v,w,h] of [[-6,723,84,118],[-100,754,83,104],[-171,795,68,77],[-224,818,51,59]]){
    oval(u,v,w,h,ink)
    for(let j=0;j<64;j++){
      const a=r(2.5,5.5),size=r(6,19)
      const dx=u+Math.cos(a)*(w-7),dy=v+Math.sin(a)*(h-8)
      const colour=pick([ink,'#10182b','#142036','#0d1729'])
      oval(dx,dy,size,size*.92,colour)
      if(j%4===0&&dx<u){
        place(dx-size,dy-size*.55,size/12)
        path('M-3 -3Q5 -4 10 4Q1 4 -3 -3M0 2Q3 9 10 10Q8 4 0 2',lit?'#b28758':'#374363',.56)
        end()
      }
    }
  }
  path('M-267 867L12 777V1020H-252Z',wall)
  path('M-225 884L16 794V1020H-215Z',ink,.8)
  line('M-260 947L10 870M-227 992L10 924M-125 902V963M-52 833V889',iron,5)
  path('M-281 867L8 775V808L-226 895L-279 884Z',stone)
  path('M-281 867L8 775V793L-226 879Z',coping)
  line('M-279 868L-227 880M-262 863L-178 837',edge,2.7,.82)
  line('M-265 888L-256 1007M-223 897L-218 1004',edge,1.7,.36)
  end()
  return brush.svg()
}
