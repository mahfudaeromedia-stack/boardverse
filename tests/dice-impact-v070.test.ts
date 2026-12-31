import test from 'node:test';
import assert from 'node:assert/strict';
import {TrayPhysics,TRAY_RADIUS,type DiceImpact} from '../packages/engines/dice-tray';
import {physicalRoll,seededRandom} from '../packages/engines/physical-roll';
test('enclosed 3D shaking contacts surfaces and rises visibly',()=>{
 const tray=new TrayPhysics(2,seededRandom(22)),events:DiceImpact[]=[];let maxY=0;
 for(let i=0;i<360;i++){if(i%29===0)tray.shake(.85);tray.step(1/120,e=>events.push(e));for(const b of tray.bodies){maxY=Math.max(maxY,b.p.y);assert.ok(Math.hypot(b.p.x,b.p.z)<TRAY_RADIUS)}}
 assert.ok(maxY>2.0&&maxY<4.37, String(maxY));for(const k of ['wall','floor','dice'])assert.ok(events.some(e=>e.kind===k),k);
 assert.ok(events.every(e=>e.strength>0&&e.strength<=1));
 tray.settle([1,2]);events.length=0;for(let i=0;i<120;i++)tray.step(1/120,e=>events.push(e));assert.equal(events.length,0);
});
test('real rim collision reverses horizontal velocity and emits wall sound only on contact',()=>{
 const tray=new TrayPhysics(1),b=tray.bodies[0];b.p.x=2.52;b.v.x=6;const events:DiceImpact[]=[];tray.step(1/120,e=>events.push(e));assert.ok(b.v.x<0);assert.ok(events.some(e=>e.kind==='wall'));
});
test('official contact replay events are bounded and do not alter seeded roll result',async()=>{
 const a=await physicalRoll(2,{power:.8},seededRandom(22),true),b=await physicalRoll(2,{power:.8},seededRandom(22),false);
 assert.deepEqual(a.values,b.values);const hits=a.replay.impacts!;assert.ok(hits.length>0);assert.ok(hits.some(e=>e.kind==='wall'));assert.ok(hits.some(e=>e.kind==='floor'));assert.ok(hits.every((e,i)=>e.at>=0&&e.at<=Math.ceil(a.replay.durationMs)&&e.strength>0&&e.strength<=1&&(i===0||e.at>=hits[i-1].at)));assert.equal(b.replay.impacts?.length,0);
});

test('curved roof reverses a rising die instead of clamping Y and reports physical contact',()=>{
 const tray=new TrayPhysics(1),b=tray.bodies[0];b.p.set(0,3.55,0);b.v.set(0,9,0);let hit=false;for(let i=0;i<28;i++)tray.step(1/120,e=>{if(e.kind==='wall')hit=true});assert.ok(hit);assert.ok(b.v.y<0);assert.ok(b.p.y<3.55);
});
test('official launch replays include substantial vertical flight and preserve physical settlement',async()=>{
 const roll=await physicalRoll(2,{power:1},seededRandom(91),true);let maxY=0;for(const f of roll.replay.frames){maxY=Math.max(maxY,f[1],f[8]);}assert.ok(maxY>2.1&&maxY<4.37,String(maxY));assert.ok(roll.values.every(v=>v>=1&&v<=6));assert.ok(roll.replay.impacts?.some(x=>x.kind==='floor'));
});
