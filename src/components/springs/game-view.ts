type View={width:number;height:number;top:number;bottom:number};

export function gameTop(before:View,after:View,nav:number){
  // A phone's address bar can change the height repeatedly while scrolling.
  if(after.width===before.width&&Math.abs(after.height-before.height)<100)return;
  if(before.top>=before.height||before.bottom<=nav)return;
  // Keep the gap unless it would push a previously visible footer off screen.
  const lastTop=after.height-(after.bottom-after.top);
  const top=before.bottom<=before.height?Math.min(before.top,lastTop):before.top;
  return top>=after.height?nav:Math.max(nav,top);
}

export function keepGameInView(game:HTMLElement,reduced:MediaQueryList){
  const nav=document.querySelector<HTMLElement>('[data-localnav]');
  function measure(){
    const {top,bottom}=game.getBoundingClientRect();
    return {width:innerWidth,height:innerHeight,top,bottom};
  }
  let before=measure(),pending=0,still=reduced.matches;
  addEventListener('scroll',()=>{
    if(!pending&&innerWidth===before.width&&innerHeight===before.height)before=measure();
  },{passive:true});
  addEventListener('resize',()=>{
    // Keep the pre-rotation position until the last layout change settles.
    clearTimeout(pending);
    pending=window.setTimeout(()=>{
      const after=measure();
      // The scene layout already restored the visible control on a switch.
      const top=still===reduced.matches?gameTop(before,after,nav?.offsetHeight??0):undefined;
      still=reduced.matches;
      if(top!==undefined&&Math.abs(after.top-top)>=1){
        scrollBy({top:after.top-top,behavior:'instant'});
      }
      pending=0;
      before=measure();
    },100);
  });
}
