import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answers, browsers, racks, taps, wet } from './counts.ts';
import { gather, time } from './gather.ts';
import { scene, finish } from './paint.ts';
import { pickups } from './pickup.ts';
import plan from './plates/plan.json' with { type: 'json' };
import { crosses, routes } from './routes.ts';

test('each pickup removes one folded umbrella from the correct stand', () => {
  const paint = scene(plan, false);
  for (const t of [0, ...pickups.map(p => p.take), finish]) {
    let rail = -1;
    const slots = [0,0,0];
    paint(key => {
      if (key.startsWith('rail')) rail++;
      if (key === 'jacket' || key === 'tourEcho' || key === 'guest0') rail = -1;
      if (rail !== -1 && key === 'folded') slots[rail]++;
    }, t, false);
    assert.deepEqual(slots, plan.racks.map((rack,i) => rack[3] - pickups.filter(p => p.rack === i && t >= p.take).length));
    if (t === finish) assert.equal(slots[0], 12);
  }
});

test('one visit per person, grouped by rack and browser', () => {
  assert.deepEqual(racks.map(r => [r.total,r.wet]), [[80,24],[90,0],[70,0]]);
  assert.deepEqual(browsers.map(b => [b.total,b.wet]), [[24,24],[216,0]]);
  for (const split of [racks, browsers]) {
    assert.equal(split.reduce((n,r) => n+r.total,0), taps);
    assert.equal(split.reduce((n,r) => n+r.wet,0), wet);
  }
});

for (const phone of [false,true]) {
  const device = phone ? 'phone' : 'desktop';
  const {journeys, rails} = routes(plan,phone);
  test(device + ' keeps all identities and finishes each walk before its count', () => {
    assert.equal(new Set(journeys.map(j => j.id)).size, answers);
    assert.deepEqual(racks.map((_,i) => journeys.filter(j => j.rack === i).length), [56,90,70]);
    for (const {id,rack} of pickups) assert.equal(journeys.find(j => j.id === id)?.rack,rack);
    const paint = gather(plan,phone);
    for (const progress of [.3,.44,.68]) {
      const {beat} = time(progress);
      const people: number[][] = [];
      let window = {x:0,y:0,w:0,h:0};
      paint((key,x,y,s=1) => {
        if (/^(open|soaked)/.test(key)) people.push([x,y,s]);
      }, view => window = view,progress,false);
      assert.equal(people.length,taps);
      for (const [x,y,s] of people) {
        assert.ok(x - 39*s >= window.x && x+39*s <= window.x+window.w);
        assert.ok(y - 37*s >= window.y && y <= window.y+window.h);
      }
      for (const person of journeys) assert.deepEqual(person.at(beat,.65),person.at(beat,1));
    }
  });
  test(device + ' has continuous paths clear of the racks, in both directions', () => {
    for (const {at} of journeys) {
      let previous = at(0,1);
      for (const beat of [1,2,3,4]) {
        for (let i=0; i<=100; i++) {
          const next = at(beat,i/100);
          if (i===0) assert.ok(Math.hypot(previous.x-next.x,previous.y-next.y) < .001);
          assert.ok(rails.every(rail => !crosses(previous,next,rail)));
          previous = next;
        }
      }
    }
  });
}
