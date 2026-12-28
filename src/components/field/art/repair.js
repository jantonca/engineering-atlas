import {path,line,oval,g,clip,grad,horizontal,many,pt} from './brush.js'

// The far knee rests in the shadow. The near hand pulls thread through
// the loose panel. Its moving forearm and needle are separate pieces.
export function tailor(){
 const coat=grad('oilskin',[[0,'#bd6230'],[.38,'#ffba59'],[.74,'#cb6a2e'],[1,'#652d31']],horizontal)
 const navy='#19253c',sun='#ffe091'
 return oval(0,-2,81,9,'#101933',.49)+
 path('M-16 -43L-42 -52Q-56 -50 -54 -32L-51 -10L-67 -6L-68 0H-37L-32 -31L-4 -12Z',navy)+
 path('M24 -37Q35 -18 10 -13L52 -12L59 -22L67 -19L63 -2L-17 -1Q-39 -4 -32 -23L-15 -43Z','#263749')+
 path('M15 -35Q17 -23 -11 -18L-26 -19L-6 -31M-27 -8L23 -6L29 -2H-23Z','#506170')+
 line('M-53 -13L-54 -38Q-54 -51 -43 -51L-24 -46M-31 -12Q-32 -20 -21 -25','#cf854e',2)+
 path('M38 -14L56 -14L60 -25L69 -22L64 0H40ZM-52 -14L-37 -12L-36 0H-72Q-74 -6 -55 -9','#201b2c')+
 line('M-68 -2H-38M44 -2H63L66 -22','#ce894a',2)+
 path('M-17 -79L-34 -76L-55 -44L-68 -22L-55 -18L-30 -44Z','#9b482c')+
 path('M-55 -24L-66 -28L-76 -17L-62 -15Z','#ffc386')+
 path('M-33 -82L-5 -83Q23 -70 27 -37Q6 -26 -22 -36L-18 -55L-39 -65Z',coat)+
 path('M-4 -75L7 -59L22 -46L23 -38L-3 -36L-17 -51Z','#90402b')+
 path('M-34 -85Q-18 -95 -5 -83L1 -76L-18 -71Z','#30465a')+
 path('M-42 -99L-20 -106L-13 -91L-25 -75L-39 -79L-41 -86L-47 -89L-42 -91Z','#d77c4b')+
 path('M-38 -98L-28 -88L-29 -82L-18 -83L-12 -90L-17 -99Z','#41222b')+
 line('M-42 -89L-46 -89L-39 -85M-39 -81L-31 -78',sun,1.6)+oval(-38,-91,1.8,1.5,navy)+
 path('M-46 -99Q-46 -118 -25 -115Q-10 -114 -9 -101L-10 -93L-27 -96L-47 -94L-62 -90Q-63 -94 -46 -99Z',navy)+
 line('M-61 -92L-44 -100Q-45 -116 -25 -114M-47 -99L-22 -100',sun,2)+
 path('M-22 -72Q-8 -78 -4 -66L-8 -48L-24 -38L-35 -52Z',coat)+line('M-33 -53L-21 -71',sun,2)
}
export function sleeve(){
 return path('M7 -9L11 5L-30 14L-35 1Z','#df8237')+path('M8 1L-32 8L-31 14L6 8Z','#974527')+
 line('M-33 0L-1 -7','#ffda7d',2)+path('M-37 1L-31 -3L-28 13L-35 15Z','#23334a')+
 path('M-34 3L-44 1L-53 5L-51 11L-45 13L-34 10Z','#ffaa64')+
 line('M-50 7L-65 18','#391f30',3)+line('M-50 6L-65 17','#fff4c3',1.7)
}
export function loose(){
 const rim='M-152 -12Q-146 -34 -137 -70L-55 -54L-30 -64L34 -55L82 -72L152 -52L177 -18L101 -5L4 -11L-61 -2Z'
 return path(rim,'#446d9c')+
 g('bands',many(6,i=>line('M'+pt(i*69-215,-2)+'l97 -80','#ffebb5',22)),'',clip('spread',rim))+
 many(9,i=>path('M'+pt(-112+i*32,-52-9*Math.sin(i*4))+'l-21 42 15 -4Z','#421632',.34)+line('M'+pt(-116+i*32,-50)+'l-18 36','#ffdc95',1.2,.8))+
 line(rim,'#571c34',1.7)
}

export function patch(){
 const rim='M-39 -30L37 -28L43 28L-42 26Z'
 return path(rim,'#315585')+path('M-40 9L5 -29L34 -28L-32 26H-42Z','#ffebb5')+
   line(rim,'#192d4d',2)+line('M-34 -24L32 -22L37 22L-36 20Z','#ffe6a6',2,1,'stroke-dasharray="4 4"')
}
