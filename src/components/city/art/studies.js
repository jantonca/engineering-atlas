// The team's drawings use the same ink, plaster and morning light as the window.
function study(part){
  return plate(224,132,()=>{
    const sea='#427995',shade='#224661',sky='#98cadd',tile='#ba766a',light='#ffc9aa',paper='#fff9ec'
    const wash=grad('wash',[[0,'#89bdd9'],[1,'#e2f1ed']])
    function lantern(x,y,k,pane){
      place(x,y,k)
      path('M-6 68L-3 34H3L6 68Z M-24 -23L-14 27 0 36 14 27 24 -23Z',ink)
      path('M-19 -18H19L11 24H-11Z',pane)
      path('M-19 -18H-7L-5 24H-11Z',sea)
      path('M-5 -18H15L-4 4Z',paper,.69)
      path('M8 -16H16L10 23H6Z',paper,.4)
      path('M-28 -23L-12 -34 -2 -38 0 -51 3 -38 15 -33 28 -23V-18H-28Z',ink)
      path('M-14 -24L-1 -36 12 -24Z M3 -35L18 -29 23 -24H16Z',sea)
      line('M-6 -19L-3 25M8 -19L6 24M-17 26H17M-9 36H9M-7 41H7',ink,3)
      line('M-27 -22H26M-10 27H10M1 43V64',sky,1.5)
      dot(0,-47,3,ink)
      end()
    }
    function view(x,y,w,h){
      place(x,y,w/200,h/105)
      rect(0,0,200,105,wash)
      path('M0 62L48 39 76 67 112 62 149 78 200 43V105H0Z',sea,.52)
      rect(0,85,200,20,sea)
      path('M0 83L33 50 56 40 87 56 115 86 133 92 0 98Z',shade)
      path('M29 48V36H26L32 12 39 36H36V47ZM45 43V29Q57 6 70 29V47Z',ink)
      path('M57 20Q64 21 68 30H60Z M53 34H68V46H53Z',tile)
      for(let i=0;i<40;i++){
        const u=r(0,110),v=r(50+Math.abs(51-u)*.65,88)
        rect(u,v,9,10,ink);rect(u+7,v-1,4,10,pick([tile,light,paper]))
      }
      for(let i=0;i<3;i++)line('M'+(102+i*33)+' 97q11 -32 32 0',ink,6)
      line('M98 76H201',ink,4)
      end()
    }
    function monitor(x,y,w,h){
      place(x,y,w/200,h/114)
      path('M88 110L83 126H57V132H146V126H119L113 110Z',shade)
      rect(0,0,200,114,ink,1,6)
      view(7,7,186,94)
      dot(99,107,2,sky)
      end()
    }
    // Ragged edges where the brush leaves the paper.
    clip('paper','M2 37L31 18 23 17 88 6 133 10 173 4 168 12 213 20 195 25 221 42 214 47 221 90 188 116 193 120 133 125 112 119 48 128 12 104 20 93 5 79 9 64Z')
    rect(0,0,224,132,wash)
    path('M0 86L34 55 106 92 131 86 190 58 224 71V132H0Z',sea,.45)
    if(part==='clock'){
      const {basilica}=houses({day:true,rand,r,pick,f,start,end,path,poly,line,rect,oval,ink})
      place(-440,-188,1.325,1.27)
      basilica()
      end()
      body=body.replace(/#[0-9a-f]{6}/g,c=>morning[c]??c)
      dot(112,83,37,ink);dot(112,83,32,paper)
      for(let i=0;i<12;i++){
        place(112,83,1,1,i*30)
        rect(-1.4,-29,2.8,i%3?4:7,ink)
        end()
      }
      line('M94 80L112 83 134 96',shade,5)
      dot(112,83,4,tile)
    }else if(part==='map'||part==='repair'){
      // A plan of the upper town and the quay, with the dome at the centre.
      place(0,0,1,1,-7)
      rect(0,-8,255,180,paper)
      path('M-4 95Q57 136 103 112T262 95V186H-5Z',sea)
      for(let ring=0;ring<3;ring++){
        for(let j=0;j<9;j++){
          place(92,66,1.45,1,40*j)
          rect(-6-ring*3,-28-ring*19,12+ring*6,13,pick([shade,tile,light,sea]),.8)
          end()
        }
      }
      path('M107 81L44 90 -4 62 -1 48 54 72 98 63 151 107 227 118 226 131 144 117Z',paper)
      line('M12 60L53 81 95 69 148 112 215 124',shade,5)
      dot(92,66,17,ink);dot(92,66,13,tile)
      path('M92 53Q105 56 104 70L93 65Z',light)
      end()
    }else if(part==='fade'){
      for(let i=0;i<3;i++)lantern(45+i*66,64,.94,[shade,sky,paper][i])
      path('M0 105Q74 94 223 104V132H0Z',paper,.96)
      line('M24 117Q99 85 202 108',ink,2.5)
    }else if(part==='software'){
      view(0,10,224,110)
      lantern(114,63,1.25,sky)
    }
    end()
    if(part==='reader'){
      view(65,6,114,62)
      path('M30 60L111 14 194 58V121H30Z',ink)
      path('M57 18L171 5 179 87H63Z',paper)
      for(let i=0;i<4;i++)line('M73 '+(30+i*10)+'l81 -9',sea,3)
      path('M33 60L111 102 191 58V118H33Z',sea)
      path('M32 117L110 75 192 117Z',sky)
      line('M33 118L110 75 192 118',ink,3)
      lantern(112,98,.39,light)
    }else if(part==='simulator'){
      monitor(24,3,176,103)
      lantern(118,53,.84,paper)
      path('M162 27L181 37 162 48Z',shade)
    }else if(part==='control'){
      monitor(10,10,98,71);monitor(113,8,98,71)
      lantern(156,42,.49,sky)
      path('M13 86H207L221 112V124H3V112Z',ink)
      path('M17 90H203L215 109H9Z',sea)
      for(let i=0;i<7;i++)line('M'+(31+i*15)+' 94l-3 10',paper,4)
      for(let x of [154,175,196])dot(x,100,6,x===175?light:sky)
    }else if(part==='repair'){
      place(136,67,1,1,12)
      rect(-39,-61,78,123,ink,1,10)
      view(-33,-52,66,74)
      lantern(1,-18,.62,sky)
      rect(-33,24,66,27,paper)
      line('M-13 36l9 9 19 -17',shade,5)
      rect(-8,55,16,2,sky)
      end()
    }
  })
}
