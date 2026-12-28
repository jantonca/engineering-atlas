// The field can see both payments. Her phone can only see replies.
export const couples = 12;
export const others = couples - 1;
export const price = 240;
const words: Record<number,string> = {12:'Twelve', 13:'Thirteen'};
export const title = [words[couples]+' couples.', words[couples+1]+' balloons.'];

// The opening compresses the wait and the crews' work into a few seconds.
export const pay = 1.04, lost = 3.92, again = 5.54;
export const trip = .58, replyAt = .76, returnTrip = .44;
export const boarding = again + .22, delivery = 1.46, filling = 2.29;
export const end = again + trip + delivery + filling + .17;
const booked = again + replyAt + returnTrip;
export type Play = {time:number; auto:boolean};

export function start(auto:boolean, reduced=false):Play {
  return {time:auto && reduced ? end : 0, auto};
}

export function scene({time}:Play) {
  const state = time < pay ? 'ready' : time < lost ? 'waiting' :
    time < again ? 'no reply' : time < booked ? 'waiting' : 'booked';
  const requests = Number(time>=pay)+Number(time>=again);
  const payments = Number(time>=pay+trip)+Number(time>=again+trip);
  const balloons = others+payments;
  const total = price*payments;
  const result = state==='booked' ? 'Booked ✓' : state==='no reply' ? 'No reply' : '';
  const action = state==='ready' ? 'Pay' : state==='no reply' ? 'Pay again' :
    state==='waiting' ? 'Waiting…' : 'Try it yourself';
  const announcement = state==='no reply' ? 'No reply. One balloon is ready for the couple.' :
    state==='booked' ? `Booked. Two balloons for one couple. Two payments totalling €${total}.` : '';
  return {time,state,requests,payments,balloons,total,result,action,announcement} as const;
}

export const paid = scene(start(true, true)).total;

export function advance(play:Play,seconds:number):Play {
  const limit = play.auto || play.time>=again ? end : play.time>=pay ? lost : 0;
  return {...play,time:Math.min(limit,play.time+seconds)};
}

export function press(play:Play,instant=false):Play {
  switch(scene(play).state) {
    case 'ready': return {time:instant?lost:pay,auto:false};
    case 'no reply': return {time:instant?end:again,auto:false};
    case 'booked': return start(false);
    case 'waiting': return play;
  }
}
