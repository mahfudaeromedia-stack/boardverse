import test from 'node:test';
import assert from 'node:assert/strict';
import {ConsoleRooms} from '../server/console-rooms.mjs';
import {GestureTargetLock} from '../packages/games/gesture-lock';
import {newFight,tickFight} from '../packages/games/stickman-fighter';
import {SweepTracker} from '../packages/games/sweep-v070';
import {makePerformance} from '../packages/games/performance-v070';
import {SportGesture} from '../packages/games/motion-sports';
test('universal room remembers seat and keeps player 2 out of host navigation',()=>{
 const r=new ConsoleRooms(),h=r.handle('create',{}),a=r.handle('join',{code:h.code}),b=r.handle('join',{code:h.code});
 assert.equal(a.seat,0);assert.equal(b.seat,1);assert.equal(r.handle('join',b).seat,1);
 assert.throws(()=>r.handle('input',{...b,button:'a',down:true}));
 r.handle('host',{...h,game:'fighter',title:'Fighter',route:'?motion=123456&game=spin-clash'});
 assert.equal(r.handle('poll',b).route,'?motion=123456&game=spin-clash');
 r.handle('input',{...b,button:'x',down:true});assert.equal(r.handle('host',{...h,game:'fighter',after:0}).events[0].seat,1);
 r.handle('host',{...h,route:'https://example.com'});assert.equal(r.handle('poll',a).route,'');
});
test('pinch and fist freeze stable pit; cannot retarget mid-grip',()=>{
 const g=new GestureTargetLock();g.sample(3,.9,0,'pinch');g.sample(3,.9,150,'pinch');g.sample(4,.5,170,'pinch');
 assert.equal(g.sample(5,.2,200,'pinch').pick,3);assert.equal(g.sample(5,.2,210,'pinch').pick,null);
 g.sample(-1,.9,220,'pinch',false);assert.equal(g.sample(4,.1,240,'pinch').pick,null);
});
test('fighter co-op, skill expenditure and damage, ultimate guard',()=>{
 const s=newFight('adventure',2,['Inferno','Volt']);assert.equal(s.actors.filter(x=>!x.ai).length,2);
 const p=s.actors[0],q=s.actors[2];p.x=0;q.x=1;p.face=1;
 for(let i=0;i<18;i++)tickFight(s,[{skill:i===0},{}]);assert.ok(q.hp<q.maxHp);assert.ok(p.energy<40);
 const v=newFight('versus',2,['Inferno','Titan']);v.actors[0].x=0;v.actors[1].x=1;v.actors[0].energy=100;
 for(let i=0;i<25;i++)tickFight(v,[{ultimate:i===0},{guard:true}]);assert.ok(v.actors[1].hp>80);assert.ok(v.events.some(e=>e.kind==='ultimate'));
});
test('diagonal enabled explicitly at higher levels and charts remain timed',()=>{
 const s=new SweepTracker(.22,180,true);let hit:string|undefined;for(let i=0;i<5;i++){const r=s.sample({x:i*.1,y:-i*.1,at:25*i,valid:true});if(r.sweep)hit=r.sweep.direction}assert.equal(hit,'up-right');
 assert.ok(makePerformance('saber',3).cues.some(c=>c.slashDirection));assert.ok(makePerformance('saber',1).cues.every(c=>!c.slashDirection));
});
test('camera bowling grip release and fishing wait are distinct',()=>{
 const s=new SportGesture();const p=(x:number,y:number,at:number,fingers:number)=>({x,y,at,fingers,valid:true});
 assert.equal(s.sample('strike',p(0,.4,0,0),'aim'),null);assert.equal(s.sample('strike',p(.2,.1,100,0),'aim'),null);assert.ok(s.sample('strike',p(.2,-.1,180,5),'aim'));
 assert.equal(s.sample('ocean',p(0,.4,250,5),'waiting'),null);assert.equal(s.sample('ocean',p(0,-.4,380,5),'waiting'),null);
});
