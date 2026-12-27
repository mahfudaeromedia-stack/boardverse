import test from 'node:test';
import assert from 'node:assert/strict';
import {newPunch,punchHit,punchStep,punchTarget,PUNCH_WINDOW,newRacer,raceStep,roadCenter,TRACK_LENGTH,barriers,newShuttle,shuttleHit,shuttleStep,shuttleLanes,drumTrack,newDrum,drumHit,drumAdvance,drumLane,AdventureStroke,ADVENTURE_DT} from '../packages/games/motion-adventure';
test('punch challenge advances only one pad per window; full round scores all 24',()=>{
 let s=newPunch();for(let i=0;i<24;i++){
  while(s.time<s.index*PUNCH_WINDOW)s=punchStep(s);
  const next=punchHit(s,punchTarget(s.index));assert.equal(next.hits,i+1);s=next;
  assert.equal(punchHit(s,punchTarget(s.index)).hits,i+1);
 }assert.equal(s.phase,'done');assert.equal(s.misses,0);assert.ok(s.score>2400);
});
test('wrong aim and timeout cannot score; invalid aim rejected',()=>{
 let s=newPunch();assert.equal(punchHit(s,{x:NaN,y:0}),s);
 s=punchHit(s,{x:1,y:1});assert.equal(s.score,0);
 for(let i=0;i<Math.ceil(24*PUNCH_WINDOW/ADVENTURE_DT)+2;i++)s=punchStep(s);
 assert.equal(s.phase,'done');assert.equal(s.misses,24);
});
test('island race can finish with active road following and obstacle avoidance',()=>{
 let s=newRacer();
 for(let i=0;i<65/ADVENTURE_DT&&s.phase!=='done';i++){
  const obstacle=barriers[s.gate],ahead=obstacle?obstacle.at-s.distance:Infinity;
  const avoidance=ahead<11?(obstacle.lane>=0?-1.65:1.65)*Math.min(1,(11-ahead)/4):0;
  const wanted=roadCenter(s.distance+2)+avoidance;
  s=raceStep(s,Math.max(-1,Math.min(1,(wanted-s.x)*1.4)));
 }assert.equal(s.phase,'done');assert.equal(s.distance,TRACK_LENGTH);assert.ok(s.hits>8);assert.ok(s.score>1000);
});
test('steering stays bounded and barrier contact slows kart; offroad penalized',()=>{
 let s=newRacer();const b=barriers[0];s={...s,distance:b.at-.03,x:roadCenter(b.at)+b.lane,speed:18};s=raceStep(s,0);assert.equal(s.damage,1);assert.ok(s.speed<10);
 s=raceStep({...s,x:9,speed:20},1);assert.ok(s.offRoad);assert.ok(s.speed<=7);assert.ok(s.x<=9);
});
test('shuttle early or inaccurate return does not score; ten timed successful returns finish',()=>{
 let s=newShuttle();s=shuttleHit(s,{x:shuttleLanes[0],y:0});assert.equal(s.score,0);
 for(let i=0;i<10;i++){
  while(s.flight<1.64)s=shuttleStep(s);
  s=shuttleHit(s,{x:shuttleLanes[i],y:0});assert.equal(s.hits,i+1);assert.ok(s.returned);
  assert.equal(shuttleHit(s,{x:shuttleLanes[i],y:0}),s);
  while(s.returned)s=shuttleStep(s);
 }assert.equal(s.phase,'done');assert.equal(s.score,1000);assert.equal(s.misses,0);
});
test('shuttle timeout counts misses and cannot roll into another round',()=>{
 let s=newShuttle();for(let i=0;i<3000&&s.phase!=='done';i++)s=shuttleStep(s);
 assert.equal(s.phase,'done');assert.equal(s.misses,10);assert.equal(s.score,0);
});
test('four drum levels have actual four instruments with no duplicate automatic percussion',()=>{
 let prev=0;for(const level of [1,2,3,4] as const){const t=drumTrack(level);assert.equal(new Set(t.cues.map(c=>c.note.instrument)).size,4);assert.ok(t.cues.length>prev);prev=t.cues.length;assert.ok(t.score.backing.every(n=>!['kick','snare','hat','tom'].includes(n.instrument)));assert.ok(t.cues.every(c=>c.at===t.score.secondsAt(c.note.tick)&&c.lane>=0&&c.lane<=3))}
});
test('drum strikes make distinct sounds even offbeat but only matching timed notes score',()=>{
 const t=drumTrack(1);let s=newDrum(),r=drumHit(s,t,3,.5);assert.equal(r.state.score,0);assert.equal(r.note?.instrument,'tom');s=r.state;
 for(const cue of t.cues){r=drumHit(s,t,cue.lane as 0|1|2|3,cue.at);assert.equal(r.note?.instrument,cue.note.instrument);s=r.state}
 assert.equal(s.hits,t.cues.length);assert.equal(s.score,t.cues.length*100);assert.equal(s.best,t.cues.length);s=drumAdvance(s,t,t.duration);assert.equal(s.phase,'done');assert.equal(s.misses,0);
});
test('drum missed notes judge once, repeated attack rejected and lane selection bounded',()=>{
 const t=drumTrack(1),c=t.cues[0];let r=drumHit(newDrum(),t,c.lane as 0,c.at);assert.equal(r.state.hits,1);assert.equal(drumHit(r.state,t,c.lane as 0,c.at+.02).note,null);
 let s=drumAdvance(newDrum(),t,c.at+.21);assert.equal(s.misses,1);s=drumAdvance(s,t,c.at+.25);assert.equal(s.misses,1);assert.equal(drumLane(-1),0);assert.equal(drumLane(1),3);
});
test('camera strokes reject stale, reversed and horizontal shuttle gestures; one event per stroke',()=>{
 const g=new AdventureStroke();assert.equal(g.sample('shuttle',{x:0,y:.5},0,true),null);assert.equal(g.sample('shuttle',{x:.6,y:.5},100,true),null);assert.equal(g.sample('shuttle',{x:0,y:-.5},500,true),null);
 g.reset();g.sample('shuttle',{x:0,y:.5},0,true);assert.ok(g.sample('shuttle',{x:0,y:-.1},100,true));assert.equal(g.sample('shuttle',{x:0,y:-.6},200,true),null);
 g.reset();g.sample('drum',{x:-.5,y:-.4},0,true);assert.ok(g.sample('drum',{x:-.5,y:.1},100,true));g.sample('drum',{x:0,y:0},120,false);assert.equal(g.sample('drum',{x:0,y:.9},150,true),null);
});
