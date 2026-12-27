// The dome, bell tower and shuttered houses, seen from the hill and the waterfront.
function houses(brush) {
  const { day, rand, r, pick, f, start, end, path, poly, line, rect, oval, ink, inside } = brush
  const arch=(x,y,w,h)=>'M'+x+' '+(y+h)+'v-'+(h-w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0V'+(y+h)+'Z'
  function cypress(x,y,h,c,w=.18){
    const lean=r(-.07,.07)
    start('transform="translate('+x+' '+y+') scale('+h+')"')
    rect(-.012,-.54,.024,.54,c)
    let points=[]
    for(let side of [-1,1]){
      let half=[]
      for(let i=0;i<=30;i++){
        let t=i/30
        half.push([f((lean*t+side*w*Math.sqrt(t*(1-t))*(1.36-.76*t)*r(.78,1.11))),f(-.12-t*.88)])
      }
      points.push(...(side<0?half:half.reverse()))
    }
    poly(points,c)
    end()
  }
  // The old church above the upper gardens
  function basilica(slope=[[567,324,39],[605,324,43],[613,328,30]]){
    const stone='#272953',tile='#191f46',shadow='#141d44'
    path('M292 307V272L323 250 398 249 419 239 458 250H493L517 271V312Z',stone)
    path('M300 271L322 251H494L516 270Z',tile)
    rect(352,260,123,38,stone)
    rect(455,260,20,38,'#49406e')
    path('M354 257L372 239H455L475 257Z',tile)
    path('M373 245V225H461V245L441 251H389Z',stone)
    rect(433,225,17,21,'#48416d')
    rect(450,225,11,19,'#775a80')
    rect(373,225,9,18,tile)
    rect(371,247,87,3,tile)
    for(let x of [376,386,399,412,425,439,451]){
      path(arch(x,231,5,11),shadow)
      if(x===439||x===399) {
        start('data-layer="windows"')
        path(arch(x+2,232,2,9),'#cdd6f0',.72)
        end()
      }
    }
    path('M369 228L369 224Q373 221 374 215C376 192 388 181 410 171V165H423V171Q455 183 459 215L464 224V228Z',tile)
    path('M415 172C391 186 385 206 385 222H458Q453 186 421 172Z','#303262')
    path('M421 172Q448 190 449 222H458Q454 184 421 172Z','#795577')
    path('M417 172Q435 190 434 222H447Q444 186 417 172Z','#52416a')
    path('M414 172Q402 187 400 222H387Q390 189 414 172Z',stone)
    line('M426 174Q455 188 459 217L463 223H444', '#e29586',1.5)
    rect(408,165,17,3,tile)
    rect(410,154,13,12,stone)
    rect(419,154,4,11,'#795577')
    path('M407 155Q412 152 413 148L416 141 420 149Q421 153 426 155Z',tile)
    rect(416,133,1,13,stone)
    line('M369 226H465M379 246H457M364 258H472','#866181',1.2)
    for(let x of [378,391,404,417,431,446,457]){
      rect(x,229,1.5,14,'#87637f',.68)
      rect(x-1,228,4,2,'#835f7e')
    }
    line('M410 170Q377 188 374 221M412 171Q396 188 392 222M416 172L418 222','#6d5680',1,.81)
    oval(416.5,140,2,2,tile)
    for(const x of [365,379,394,410,427,443,458,488,500]) path(arch(x,265,6,16),shadow)
    // Bell tower, open belfry
    path('M304 292V212H330V292M301 210L307 204 310 194 317 163 324 194 327 204 333 210V213H301Z',tile)
    path('M317 163L325 196 328 205 332 209H322Z','#885e7a')
    rect(317,156,.9,12,tile)
    rect(318,213,12,77,'#50446c')
    rect(302,234,30,3,tile)
    rect(301,237,30,1,'#886385')
    for(let x of [306,312,320,325])path(arch(x,218,3.8,13),x===312?'#cf9091':shadow)
    for(let x of [308,321])rect(x,244,3,11,shadow)
    for(let [x,y,h] of [[270,314,40],[280,318,60],[289,314,29],[340,290,20],[348,303,31],[493,298,26],[521,305,51],[534,316,47],[542,310,27],...slope])cypress(x,y,h,stone)
  }
  // The roof pitch and wall colours change as the slope comes closer.
  const palettes=day?[
    ['#9b5964','#ba685b','#f5b473','#663e52','#ffe195'],
    ['#714459','#a7564e','#ed9561','#4e3851','#ffce7a'],
    ['#493655','#844255','#d77a52','#322846','#ffa45c'],
    ['#30203d','#583249','#b75847','#211f35','#fc8e4e']
  ]:[
    ['#353667','#4b4579','#766090','#242b57','#ae7693'],
    ['#202750','#363765','#575381','#171f47','#8a6688'],
    ['#151e42','#252c53','#474774','#0e1636','#63537c'],
    ['#101633','#182347','#373c67','#090f29','#494471']
  ]
  function row(depth,points,span,height){
    const [shade,base,light,night,rim]=palettes[depth]
    const unit=[4.2,6.3,9,13][depth]
    for(let i=2;i<points.length;i+=2){
      let x0=points[i-2],y0=points[i-1],x1=points[i],y1=points[i+1]
      const n=Math.max(1,Math.round((x1-x0)/span))
      let x=x0
      for(let j=1;j<=n;j++){
        let next=j===n?x1:x0+(j+r(-.24,.24))*(x1-x0)/n
        let w=next-x+.8,y=y0+(y1-y0)*(x+w*.5-x0)/(x1-x0)
        let h=r(.62,1.22)*height
        if(rand()<.12)h*=1.32
        let s=w*r(.14,.38),b=w-s,k=r(.09,.24)*w,t=rand()<.21?0:Math.min(w*r(.14,.36),h*.43)
        let slope=Math.max(-.3,Math.min(.3,(y1-y0)/(x1-x0)))*.64
        start('transform="matrix(1 '+slope.toFixed(3)+' 0 1 '+f(x)+' '+f(y-h-w*.5*slope)+')"')
        let wall=pick([shade,base,base,shade,night])
        rect(0,0,w,h,wall)
        rect(b,0,s,h,rand()>.57?night:shade)
        poly([b,0,w,-k,w,h-k,b,h],rand()<.48?base:light)
        if(day){
          poly([b,0,w,-k,w,h*.38-k,b,h*.73],rim,.89)
          poly([0,0,b,0,b,h*.09,0,h*.24],night,.5)
        }
        if(t){
          let p=b*r(.15,.44)
          poly([-1,0,p,-t-k*.6,b+p*.38,-t-k*.8,w+1,-k,b,0],pick([night,shade,night]))
          poly([b,0,b+p*.38,-t-k*.8,w+1,-k],pick([rim,light,base]))
          line('M'+p+' '+(-t-k*.6)+'L'+(b+p*.38)+' '+(-t-k*.8),light,unit*.13)
        } else {
          poly([-1,0,s,-k,w,-k,b,0],light)
          rect(-.6,-1,b+1,1.6,night)
        }
        if(rand()<.6){
          let cx=r(.15,.69)*b
          rect(cx,-t-k-unit*.74,unit*.49,unit*1.3+k,shade)
          rect(cx-.35,-t-k-unit*.73,unit*.64,unit*.21,night)
        }
        rect(0,0,b,unit*.26,night,.7)
        let count=Math.max(1,Math.floor(b/unit)),levels=Math.max(1,Math.floor(h/(unit*1.22)))
        const type=(j+Math.floor(x0))%5
        if(depth>=2){
          line('M-1 0H'+b+'L'+w+' '+(-k),night,unit*.2)
          line('M1 1V'+h,light,1,.38)
          if(type===2||type===0){
            rect(-1,h*.63,b+2,1.7,light,.74)
            rect(0,h*.63+2,b,2,night)
          }
          if(type===1||type===4){
            let px=b*.64
            poly([px-7,-t*.36,px,-t*.36-8,px+7,-t*.36,px+6,-1,px-6,-1],base)
            poly([px-9,-t*.36,px,-t*.36-9,px+8,-t*.36,px,-t*.36-5],night)
            rect(px-1.6,-t*.36-2,3.2,4,night)
          }
        }
        for(let a=0;a<levels;a++){
          let floor=rand()
          for(let m=0;m<count;m++){
            let xx=b*(m+.36)/count, yy=h*(a+.29)/levels
            let on=(rand()<.16&&floor>.44)||floor>.93
            let tone=on?pick(['#eef1fa','#c3d0ef','#dce4f7','#a5b6e0','#f0e4e2']):night
            const opacity=on?r(.75,1):.72
            const tall=depth>=2&&type===3
            const last=a===levels-1
            const ww=unit*(tall?.43:.36),hh=unit*(tall?.74:.55)
            if(depth>=2){
              if((type===0||type===1)&&!last){
                rect(xx-ww*.61,yy,ww*.49,hh,night)
                rect(xx+ww*1.15,yy,ww*.45,hh,night)
              }
              if(last&&m===1)path(arch(xx-1,yy-2,ww+2,h-yy+1),night)
              if(tall)path(arch(xx-1,yy-2,ww+2,hh+3),night)
              rect(xx-unit*.07,yy+hh,unit*.5,1,light,.66)
            }
            if(on){
              start('data-layer="windows"')
              oval(xx+ww/2,yy+hh*.58,ww*3.4,hh*2.35,inside,.79)
              rect(xx,yy,ww,hh,tone,opacity)
              if(depth>=2){
                rect(xx+ww*.4,yy,.74,hh,shade,.62)
                rect(xx,yy+hh*.3,ww,.63,shade,.57)
              }
              end()
            }else if(depth>0)rect(xx,yy,ww,hh,night,.73)
            if(depth===3&&!last&&type%2===0){
              rect(xx-2,yy+hh*.55,ww+4,.96,ink)
              rect(xx-3,yy+hh,ww+6,1.5,ink)
              for(let t=xx-2;t<xx+ww+3;t+=2.6)rect(t,yy+hh*.55,.8,hh*.45,ink)
            }
          }
          if(s>unit*.65){
            const lit=rand()<.14
            if(lit)start('data-layer="windows"')
            rect(b+s*.32,h*(a+.29)/levels-k*.45,unit*.23,unit*.51,lit?'#cdd8f2':night,.8)
            if(lit)end()
          }
        }
        end()
        x=next
      }
    }
  }
  return { arch, cypress, basilica, row }
}
