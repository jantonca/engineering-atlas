import {p,l,e,many,rect,g,at,o,layer,grad,milk,navy,hair,leather,brass,ochre,sun,gold,peach,skinLit,bronze,plum,pants,wood} from './brush.js'
// The ladder rests against the near shoulder.

function ladder(){
 let rungs='',rails=''
 for(let i=0;i<12;i++){
  const t=i/11,y=496+402*t,x=680+t*75,w=73+t*14
  rungs+=g(p('M0 1L'+w+' -3v11L0 13Z','#743623')+
  p('M0 1L'+w+' -3v7L0 9Z','#d78439')+l('M0 1L'+w+' -3',sun,2)+l('M12 5l22 -1','#bd602e',1),at(x,y))
 }
 for(let [x,k] of [[674,82],[747,96]])rails+=g(
  rect(-6,0,16,459,'#552d29')+rect(-6,0,11,457,wood)+rect(-6,1,2,451,'#ffe39e')+rect(-6,435,16,24,navy)+
  rect(-6,18,15,15,leather)+l('M-6 20H8M-6 25H8M-6 30H8','#efb759',3)+many(12,i=>e(.2,29+i*36.6,2.35,2.5,'#6d3427')+e(0,28+i*36.6,1.55,1.6,sun)), 'translate('+x+' 468) skewX('+Math.atan(k/459)*180/Math.PI+')')
 return layer('ladder',g(rungs+rails,'translate(7 6)',o(.27)+' style="filter:brightness(.25)"')+rungs+rails)
}
const saffron=grad('saffron','fff295 ffc52e/.36 f0970c/.74 b74a12',1,.45)
function tailor(){
 const clothes=
 // Shoe on the higher rung, toe pointed down
 p('M700 484L733 460Q780 479 773 520L756 559L732 555L738 529L696 527',navy)+
 p('M736 547L756 552L750 568L732 569Z',peach)+
 p('M733 557Q745 566 752 560L755 573L748 576L709 574Q704 567 724 563Z',hair)+l('M708 573H751','#ffca6c',2.7)+
 p('M679 457Q725 435 744 488Q750 506 724 529L725 582L692 586L673 520Z',pants)+
 p('M675 487Q689 505 719 505Q691 511 716 580L691 578Z','#365673')+
 p('M689 575L720 573L717 598L698 601Z',peach)+
 p('M693 590Q700 599 719 592L719 610L669 611Q660 605 674 600Z',hair)+p('M676 599L694 592L697 598L676 602',ochre)+l('M667 609H719','#ffc45f',3)+
 p('M680 562L728 560L727 576L686 580Z','#547990')+l('M687 575L724 571','#aac3ba',2)+
 // Blouse, sash and apron
 p('M662 381L680 358Q708 358 719 378L754 446L712 481L677 425Z',sun)+
 p('M669 394L696 368Q691 399 728 403L711 405L754 453L692 461Z','#9eb8c3')+
 p('M679 383L707 418Q720 439 748 426L770 472L746 497L727 485L731 503L677 527L661 513L675 459L655 403Z',saffron)+
 p('M674 450L702 441L675 516L660 514ZM716 458L743 435L758 479L732 470L732 504Z','#d8750f')+
 p('M679 448L751 422L755 435L675 464Z',leather)+l('M681 450L752 425','#ffe89a',2)+
 p('M747 430Q781 406 779 425L757 432Q784 438 779 444L754 437L794 464L785 472Z','#febd25')+
 p('M695 475L720 466L720 489L694 498Z','#ffd950')+l('M695 479L720 470M667 509L721 490','#b75712',1,'stroke-dasharray="2 2"')+
 l('M706 474L700 451M713 473L714 449','#66432f',2)+e(698,449,5,6,'none','stroke="#fde7a8" stroke-width="2.5"')+e(714,444,5,6,'none','stroke="#fde7a8" stroke-width="2.5"')
 const face=(content,open=false)=>g(
 p('M644 352L663 335L687 367L666 381L649 364Z',bronze)+
 p('M635 324Q619 336 624 350L616 361L627 362Q630 380 642 378L657 369L672 347L663 319Z',peach)+
 p('M632 325Q618 337 625 349L616 361L629 359L634 365L655 353L645 340L644 328Z',skinLit)+
 p('M627 353L616 361L628 361Z','#e36b35')+
 e(643,357,7.6,4.5,'#ef8051')+
 p('M622 343Q602 318 645 308Q664 304 675 321Q691 345 663 358L653 351L649 338L640 331Z','#acc7d2')+
 e(676,308,19,19,'#bad0d7')+p('M659 311Q655 288 679 288Q700 292 691 304L687 296L677 293L684 306L672 300Z',milk)+
 p('M625 344C611 319 636 301 659 313L672 325Q658 316 642 320L656 325Q640 321 625 344',milk)+
 p('M651 333L661 341L671 337L671 348L662 359L655 348Z','#67879d')+e(658,348,6,8,peach)+e(657,356,3.7,4,'#fff0a4')+
 l('M664 314L681 295M674 323L697 306',brass,2.2)+e(682,294,3.3,3.3,sun)+e(698,306,3,3,sun)+
 p('M628 344Q632 338 641 341L635 341L629 345',hair)+
 l('M625 348L619 348M640 350L654 345','#673528',2)+
 e(631,351,9,8,'#fff9d3','fill-opacity=".32" stroke="#49223a" stroke-width="2.6"')+
 (open?
  e(631,351,6.5,6.4,milk)+e(628,350,3.1,3.6,hair)+
  e(636,369,5.7,6.6,plum)+e(636,372,3.7,2.4,'#f5503e'):
  content?
  l('M625 350Q631 356 638 349',hair,3)+
  p('M630 365Q639 368 647 360Q646 370 634 371Z',plum)+
  l('M633 366Q639 368 645 363',milk,1.8):
  e(630,352,4,4.5,milk)+e(628,353,2.7,3.3,hair)+
  p('M630 366Q638 367 644 362Q641 369 631 369Z',plum)+
  l('M633 368L601 375','#fff6d7',1.7)+e(602,374,3,1.4,'none','stroke="white"'))+
 p('M663 376L680 359L690 365L668 386Z','#418e91'), 'rotate(-10 650 350)')
 let hand=
 p('M655 398L632 424L601 396L592 407L627 445Q644 453 669 417Z',bronze)+
 p('M651 398L631 423L601 396L594 403L630 436Q641 437 669 417Z',peach)+
 p('M690 370Q706 384 697 396L669 436L637 411L665 377Z',sun)+
 p('M694 379L677 403L664 411L679 414L669 432L693 408L700 396Z','#c6c6bd')+
 p('M644 403L680 425L670 438L634 417Z','#fffbe4')+l('M639 415L669 432','#4a9198',2.5)+
 p('M599 394L607 402L610 414L595 411L585 409Q580 407 585 404L596 406L591 396L586 393L592 390Z',skinLit)+
 p('M676 423L645 460Q636 471 618 456L584 422L590 414L633 441L655 414Z',peach)+
 p('M595 418L634 441L661 410L665 417Q641 458 630 449Z',skinLit)+
 p('M653 418L673 401L685 424L663 449L643 432Z',sun)+
 p('M593 416L587 405Q583 400 581 405L583 411L572 409Q569 407 569 411L576 420Q580 424 591 425Z',peach)+
 l('M573 413L581 418M575 418L580 421M582 404L584 409',bronze,1.35)+
 l('M594 391L601 402M590 394L594 400',bronze,1.25)
 return {clothes,face,hand}
}

// The close view drops a separate needle, so the mouth must be empty.
export const surprised = () => tailor().face(false,true)

export function designer(add){
add('ladder',ladder(),651,451,228,495,1.35)
const tailorParts=tailor()
add('tailor',tailorParts.clothes,640,341,170,287)
add('head',tailorParts.face(false),585,264,131,133)
add('smile',tailorParts.face(true),585,264,131,133)
add('arms',tailorParts.hand,552,354,161,124)
add('thread',l('M0 0C43 4 -1 96 -34 58S-21 11 -1 3M-1 -2Q-40 -65 10 -35Q36 -18 40 -26','#ffdf84',2),-60,-57,116,144)

 add('wheel',e(0,0,14,14,navy)+e(0,0,10,10,gold)+e(0,0,7,7,leather)+l('M0 -8V8M-8 0H8',milk,2)+e(0,0,3,3,brass),-16,-16,32,32,2)
}
