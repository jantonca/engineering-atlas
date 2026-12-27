// The foreground, from the junction to the ridge tiles.
function corner(brush, { arch, cypress, pine, lantern, stones }) {
  const { day, rand, r, pick, start, end, light, grad, path, poly, line, rect, oval, ink, inside, ember, air, wash, cut } = brush
  // The turn below the gardens. Its two approaches share a paved junction.
  const junction='M-60 1042Q104 900 316 817L415 828Q731 776 1045 1030H-60Z'
  path(junction,'#10172f')
  const stonework=grad('stonework',[[0,'#0e142b'],[.54,'#090f20'],[1,'#030612']])
  const paving='M-30 1062Q77 941 309 837L425 836Q736 798 991 1045H828Q563 803 278 1023Z'
  path(paving,day?'#df8050':stonework)
  if(day)path('M103 1000Q300 814 530 836L637 875 392 884 271 930 215 989Z','#ffb25c')
  const curve='M143 1098C374 844 581 846 796 1032V1100Z'
  path(curve,ink)
  path('M201 1026C337 885 517 858 662 948Q481 875 284 1026Z','#212845')
  line('M270 978Q442 855 629 933','#454665',2)
  light('climb')
  line('M278 973Q365 907 467 903','#ffa449',3,.75)
  end()
  line('M142 1088C393 821 596 852 814 1038','#343559',3)
  light('climb')
  oval(274,863,235,86,air,.71)
  oval(280,854,178,79,wash,.93)
  oval(216,917,268,97,air,.68)
  oval(87,1012,208,151,wash,.98)
  end()
  light('lower')
  for(let [x,y,w,h] of [[519,867,167,63],[744,900,160,71],[922,1002,198,97]]){
    oval(x,y-17,w*1.34,h*1.87,air,.86)
    oval(x,y,w,h,wash,.84)
    oval(x+16,y+9,w*.71,h*.49,ember,.55)
  }
  end()
  stones('street',paving,0,810,990,205,560,24)
  stones('turn',paving,0,823,385,197,278,27,'climb')
  stones('walk',paving,431,813,540,197,236,21,'lower')
  line('M3 1050Q206 868 431 854T949 1067 M100 1042Q308 857 514 869T939 1105','#080e27',2,.42)
  light('climb')
  line('M22 1034Q185 894 346 867 M162 993Q264 914 360 889','#ffda84',2,.77)
  end()
  light('lower')
  line('M456 853Q635 841 799 951 M435 872Q617 847 806 977','#ffbc66',1.7,.61)
  end()
  function pavement(id,shape,border,spots){
    path(shape,day?'#c66e50':'#1a2141')
    line(border,ink,7)
    line(border,'#535271',1.5)
    light(id)
    for(let [x,y,s] of spots){
      oval(x,y,s,s*.51,air,.77)
      oval(x,y,s*.72,s*.24,wash,.9)
    }
    line(border,'#ffcc79',2.5,.84)
    end()
  }
  pavement('lower','M470 836L561 791Q802 813 1035 1026H968Q745 824 470 836','M475 835Q745 823 968 1026',[[551,838,114],[748,865,138],[928,970,140]])
  for(let i=0;i<15;i++){
    const x=511+i*29,y=835+.00081*(x-475)**2
    line('M'+x+' '+y+'l29 -19',ink,1.3,.56)
  }
  // The low garden wall recedes along the unlit side of the junction
  path('M566 798L674 750 744 771 799 857 690 826Z','#090f2d')
  path('M563 801L646 762 794 795 793 853 632 812Z','#181b39')
  line('M562 801L642 762 794 795','#48496a',4)
  for(let x of [659,673,688,714,726,735,762])cypress(x,778-(x-631)*.09,r(44,75),pick(['#0a1129','#101632','#080d22']))
  pine(693,790,86,ink,'lower')
  path('M648 769L793 799V804L648 775Z M559 804L645 764V770Z','#0d142b')
  for(let x of [645,710,780]){
    const y=764+(x-645)*.22
    poly([x-6,y-8,x+5,y-6,x+5,y+49,x-6,y+46],ink)
    rect(x-8,y-10,15,4,'#20213b')
    oval(x-.5,y-15,5.4,5.4,'#131632')
  }
  path('M643 764L644 811 592 801 591 787Z',ink)
  for(let i=0;i<8;i++)rect(597+i*6,767+(7-i)*2.7,2,43-(7-i)*3.9,'#343459')
  line('M590 788L644 765',ink,3)
  light('lower')
  line('M645 758L651 759V807M714 773V821M780 785L785 786V835M645 767L786 799','#fdab5e',1.7,.7)
  oval(556,798,77,48,air,.44)
  oval(737,785,114,110,air,.61)
  end()
  for(let [x,y,h] of [[510,824,98],[751,865,118],[939,974,137]]){
    light('lower')
    poly([x-6,y,x+4,y,x+77,y+12,x+49,y+13],ink,.72)
    end()
    lantern('lower',x,y,h,true)
  }
  const corner='M-10 1006V879L233 780 353 803Q363 812 328 826Q120 910 -10 1023Z'
  pavement('climb',corner,'M-10 1023Q120 910 328 826Q362 812 353 803L308 792',[[264,839,178],[112,949,105]])
  for(let i=0;i<10;i++){
    const x=55+i*30,y=973-(x-55)*.7+.00057*(x-55)**2
    line('M'+x+' '+y+'l-62 -25',ink,1.5,.5)
  }
  path('M242 856L319 822 255 833 218 843Z',ink,.7)
  light('climb')
  path('M255 847L178 869 70 882 233 821 255 835Z',ink,.68)
  path('M309 821L323 822 404 839 396 841 352 833 358 839 336 831Z','#49203c',.84)
  oval(277,752,120,174,air,.9)
  end()
  lantern('climb',266,844,159,true)
  // Three-quarter back view. One heel lifted, chin tipped towards the glass.
  function passenger(){
    const black='#060b1c'
    start('transform="translate(312 823) scale(.91)"')
    path('M-8 -36L4 -34 1 -18 0 -4Q1 -2 -2 0H-13Q-13 -3 -7 -5L-6 -23Z',black)
    path('M1 -34L9 -32Q7 -20 13 -8L13 -3 9 -2 4 -4 9 -8 0 -20Z',black)
    start('transform="rotate(19 0 -69)"')
    path('M-4 -65L-6 -70Q-10 -72 -9 -74L-12 -77 -10 -78Q-10 -86 -3 -86Q6 -86 4 -73L1 -68 3 -63Z',black)
    path('M-11 -79Q-9 -90 0 -88C7 -88 6 -81 9 -81C17 -82 17 -71 10 -72Q5 -69 1 -72L-4 -76 -5 -81Z',black)
    end()
    path('M-7 -66Q-3 -69 3 -66Q10 -65 9 -53L8 -46Q9 -40 17 -27Q6 -20 -14 -26L-8 -45Q-13 -53 -7 -66Z','#9e2e4b')
    path('M4 -65Q10 -63 8 -49L8 -43 16 -27 5 -25 0 -40Z','#601936')
    path('M-9 -70Q-3 -68 3 -71L6 -66 -6 -63 -9 -65Z','#d84149')
    path('M4 -67Q12 -64 17 -66T31 -64Q20 -64 16 -61L4 -64Z','#c83245')
    line('M-6 -64Q5 -59 9 -46',black,1.75)
    path('M7 -48L15 -50 19 -38 9 -36 5 -40Z',black)
    path('M-6 -59L-9 -48 -12 -39 -10 -37 -6 -46Z','#381831')
    light('climb')
    start('transform="rotate(19 0 -69)"')
    path('M-9 -80L-10 -78 -12 -77 -9 -74 -7 -71 -6 -74Z','#ff924a')
    end()
    path('M-8 -70L-8 -65 -4 -65 -2 -67Z M-6 -65Q-10 -60 -9 -54L-7 -56 -4 -64Z M-8 -45L-14 -26 -9 -25 -5 -37Z','#ff924a')
    line('M-6 -25L-7 -6M-9 -68L-4 -66','#ffad55',1.15)
    end()
    end()
  }
  passenger()
  // Roofs seen from the lookout
  function chimney(x,y,s){
    start('transform="translate('+x+' '+y+') scale('+s+')"')
    const night='#060b21'
    path('M-28 9L1 14 20 8 21 -54 -28 -54Z',night)
    path('M1 14L20 8 21 -54 1 -50Z','#24294a')
    path('M-32 -56V-48L1 -43 25 -49V-57L-6 -63Z',ink)
    path('M-32 -57L-9 -64 25 -57 0 -50Z','#424369')
    path('M1 -43L25 -49V-56L1 -50Z','#1e2140')
    for(let [a,b,w,h] of [[-23,-57,15,28],[-2,-56,18,40]]){
      path('M'+(a-2)+' '+b+'l3 -8 -1 -'+(h-8)+'h'+w+'l-1 '+(h-8)+' 2 8Z',night)
      rect(a-2,b-h-2,w+4,5,night)
      rect(a+w-4,b-h+3,3,h-5,'#363759')
      oval(a+w/2,b-h-2,w*.65,2.3,'#61618a')
      oval(a+w/2,b-h-2,w*.52,1.36,night)
    }
    path('M-27 -34H-12V-27H-27Z M-16 -16H-1V-11H-16Z M-22 -5H-11V0H-22Z','#101532')
    line('M18 -40L19 8M5 -30L15 -33M8 -19L19 -22','#56547a',1.1,.62)
    end()
  }
  function roof(name,outline,x0,y0,dx,dy,count,rows,drift,drop){
    path(outline,'#161e40')
    cut(name,outline)
    for(let j=rows;j>=0;j--){
      const x=x0+j*drift,y=y0+j*drop
      line('M'+x+' '+y+'l'+dx*count+' '+dy*count,ink,2,.95)
      for(let i=0;i<count;i++){
        let a=x+dx*i,b=y+dy*i
        line('M'+a+' '+b+'l'+drift+' '+drop,'#0a112d',3,.9)
        if(rand()<.72)line('M'+(a+3)+' '+b+'l'+drift+' '+drop,'#525782',r(1,2.7),r(.19,.5))
        if(rand()<.24)line('M'+a+' '+b+'l'+dx+' '+dy,'#67638c',1.3,.59)
      }
    }
    end()
  }
  path('M-20 585L207 570 207 835 -20 976Z','#101734')
  const house='M-10 630L205 576 205 836 -10 965Z'
  path(house,grad('front',[[0,'#242a50'],[.58,'#161d3b'],[1,'#0b132f']]))
  cut('frontwall',house)
  if(day)path('M-10 633L210 578V902L-10 950Z','#de7550')
  light('climb')
  oval(262,767,254,236,air)
  oval(227,766,148,160,wash,.66)
  path('M119 623L222 656 216 587 15 615Z','#1e122a',.84)
  path('M0 690L185 742 5 839Z',ink,.69)
  end()
  // Venetian shutters, the stairwell and two open doors
  for(let [x,y,w,h,on] of [[-15,659,52,130,true],[93,635,40,110,false],[159,614,25,62,false]]){
    start('transform="matrix(1 -0.31 0 1 '+x+' '+y+')"')
    rect(-4,-5,w+8,h+9,'#12152e')
    rect(-7,-8,w+14,5,'#434264')
    rect(0,0,w,h,'#080c20')
    if(on){
      start('data-layer="windows"')
      oval(w/2,h/2,94,128,inside,.32)
      rect(3,3,w-6,h-6,grad('lamplit',[[0,'#515785'],[.49,'#8595bc'],[1,'#343868']]))
      path('M2 3H23L17 58 12 68 15 120H0Z','#382547',.85)
      end()
    }
    rect(w*.45,0,4,h,ink)
    for(let a=1;a<4;a++) rect(0,a*h/4,w,3,ink)
    const shutter=x===93?-23:w+1
    rect(shutter,0,w*.48,h,'#0c122c')
    for(let a=5;a<h-3;a+=6)rect(shutter+2,a,w*.4,1.45,'#292c4b')
    end()
  }
  path('M-8 827L220 732 214 741 -10 846Z',ink)
  path('M-8 825L212 735 217 740 -15 840Z','#1d2645')
  light('climb')
  line('M60 804L207 741','#ffc372',3,.78)
  end()
  for(let [x,y,w] of [[17,852,67],[115,810,57]]){
    start('transform="matrix(1 -.46 0 1 '+x+' '+y+')"')
    path(arch(-7,-9,w+14,138),'#161634')
    path(arch(0,0,w,130),'#080e28')
    path(arch(6,7,w-12,120),'#0e142e')
    rect(w*.5,14,3,120,'#070b20')
    rect(0,39,w,5,ink)
    light('climb')
    line('M-7 117V28q-1 -38 31 -38','#ffb459',3,.55)
    line('M6 108V36L9 28','#bc5c39',2,.74)
    rect(11,48,1.4,68,'#b76745',.48)
    end()
    end()
  }
  end()
  roof('left-eaves','M-24 641V518L112 490 220 581Z',-190,556,14,-3.5,28,9,15,13)
  path('M-10 523L113 488 223 583 217 586 110 499 -10 531Z',ink)
  path('M-5 636L225 575 224 588 -3 650Z','#060c25')
  line('M-4 638L224 577','#565272',3)
  chimney(49,536,1.01)
  path('M76 602V554L102 527 151 570 151 581Z',ink)
  path('M96 547L118 562 118 590 80 604 80 564Z','#222947')
  path('M95 538L117 530 160 561 124 568Z','#333559')
  path('M69 564L95 534 132 565 120 568 96 547 72 573Z','#080d21')
  path(arch(87,560,20,29),ink)
  line('M97 560v26M86 573L108 568','#363957',2)
  line('M207 587L207 839',ink,7)
  line('M210 592V834','#3d3b5b',1.8)
  light('climb')
  line('M210 675V834','#ffad59',1.9,.8)
  end()
  // Balcony brackets, rail and trailing plants
  path('M-8 799L140 731 175 747 177 758 -8 841Z','#05091c')
  line('M-8 827L177 746 145 735','#494664',3)
  for(let x of [15,88,153]){
    let y=836-x*.442
    path('M'+x+' '+y+'v26l14 -31Z',ink)
  }
  start('transform="matrix(1 -.443 0 1 0 829)"')
  for(let x=3;x<175;x+=11){
    line('M'+x+' 0v-17q-6 -6 0 -14v-24',ink,2.4)
    oval(x,-38,2.3,3.5,ink)
  }
  rect(-1,-56,178,5,ink)
  rect(-1,-15,175,2,ink)
  rect(170,-55,5,53,ink)
  line('M171 -53L141 -79V-25M154 -66V-13',ink,3)
  oval(172,-59,5,5,ink)
  light('climb')
  line('M75 -52H173V-5M166 -11H45','#ffb353',1.3,.76)
  end()
  for(let x of [36,101,132]){
    path('M'+(x-15)+' -19h32l-6 21h-22Z','#080c23')
    for(let i=0;i<16;i++){
      const a=x+r(-20,20),b=r(-53,-18)
      line('M'+x+' -17L'+a+' '+b,ink,1.6)
      oval(a,b,r(2,8),r(3,7),pick(['#050b22','#0b112a','#111734']))
    }
    for(let i=0;i<3;i++){
      let a=x+r(-12,14),b=r(18,60)
      line('M'+a+' -22q-10 11 2 '+b,ink,1.4)
      for(let j=0;j<b;j+=5)oval(a+r(-7,3),j-21,r(1,4),r(1,5),ink)
    }
  }
  end()

  if(day){
    path('M4 645L198 594V610L13 674ZM-8 786L143 751 101 798 -7 877Z','#512c45',.77)
    line('M207 580V841M176 699V755M224 577L0 637','#ffd680',3)
  }
  // Narrow strips of reflected light along the balcony
  light('climb')
  line('M208 686V836M174 700V748L140 766','#ffb456',1.2)
  for(let [x,y] of [[142,731],[135,721],[115,739],[144,726],[148,737],[121,721],[135,744],[143,750],[116,760],[117,767]]){
    path('M'+x+' '+y+'q3 -4 6 -4q-2 5 -6 4Z','#e98348',.86)
  }
  end()
  // Ridge tiles below the viewer
  path('M964 1026L1098 875 1385 937 1483 1013Z',ink)
  roof('eastRoof','M1068 886L1182 840 1420 911 1310 986Z',1053,811,19,5.7,27,8,-19,11)
  path('M1181 837L1441 909 1440 918 1174 842Z','#090f28')
  path('M901 1030L1077 874 1371 975 1381 1020Z','#080d25')
  path('M1077 875L1374 956 1481 1032 1186 1024Z','#1a2143')
  path('M1113 897L1111 863 1118 863 1118 833 1133 833 1134 862 1144 862 1144 913Z',ink)
  path('M1129 864L1145 860 1145 912 1129 917Z','#282b4d')
  line('M1120 833H1138M1109 864L1129 866 1148 861',ink,5)
  path('M962 978L1075 873 1197 1010 1174 1007 1075 893Z','#151a36')
  path(arch(1055,934,38,76),'#040a1e')
  path(arch(1059,938,31,65),'#202440')
  line('M1074 936V1000M1057 965H1093',ink,4)
  light('lower')
  path('M952 987L1073 875 968 999Z','#ff8a3b',.25)
  line('M951 988L1058 890','#ffae5b',1.65,.62)
  end()
  path('M1209 1031L1362 894 1610 836V1020Z','#060c21')
  roof('near-eaves','M1242 1018L1364 893 1624 827V1016Z',1279,918,21,-5.45,25,11,-12.5,13)
  path('M1211 1033L1357 888 1611 822 1616 833 1364 898 1237 1032Z','#090d25')
  line('M1357 889L1604 824','#50537c',3)
  chimney(1504,913,1.53)
  roof('bottom','M270 1019L449 949 761 1014Z',407,940,19,3.9,24,8,-23,10)
  path('M248 1024L441 945 754 1005 724 1009 447 956 287 1025Z',ink)
  line('M265 1016L442 945 709 996','#34395a',2)
  path('M1567 841L1731 797 1808 806 1980 706 2004 722V1010H1570Z',ink)
  path('M1574 835L1732 788 1816 818 1941 753 2007 754V1010H1574Z','#101730')
  for(let x of [1698,1730,1749,1810,1870,1914,1928,1991]) cypress(x,839-(x-1680)*.24,r(78,233),ink)
  pine(1904,798,269,ink)
  pine(1788,840,147,ink)
  path('M1570 829L1740 774 2010 862V1000H1570Z','#080d24')
  line('M1570 831L1740 775 2010 863','#464968',4)
  if(day){
    // The sun catches the upper storeys, the bridge parapet and the ridges.
    line('M1075 550L2010 660M1610 830L1740 774 2010 863M271 1014L446 946 665 993','#ffb964',4)
    oval(1148,388,879,405,grad('flare',[[0,'#ffe192',.49],[.47,'#ff9a4b',.21],[1,'#ff702a',0]],true))
  }
}
