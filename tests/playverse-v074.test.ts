import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {MotionRooms} from '../server/motion-rooms.mjs';
import {createMatch,elementalControl,step,activateSkill} from '../apps/web/src/spin-clash/physics.mjs';
import {motionModifiers,updateCombat} from '../apps/web/src/spin-clash/combat.mjs';
import {readFileSync} from 'node:fs';
const match=(mode:string)=>createMatch([{type:'attack',element:'inferno',power:.8},{type:'defense',element:'tempest',power:.8}],'gravity',{mode});
test('only Elemental accepts finite bounded steering; control expires and does not teleport',()=>{
 const classic=match('classic');assert.equal(elementalControl(classic,0,'steer',1,1),false);assert.equal(elementalControl(classic,0,'boost',0,0),false);
 const m=match('elemental'),p=m.players[0],x=p.x,y=p.y;
 assert.equal(elementalControl(m,0,'steer',20,20),true);assert.equal(p.x,x);assert.equal(p.y,y);
 const a=motionModifiers(m,p);assert.ok(Math.hypot(a.ax,a.ay)<=82.00001);
 assert.equal(elementalControl(m,0,'steer',NaN,1),false);
 m.time=.26;assert.equal(motionModifiers(m,p).ax,0);assert.equal(motionModifiers(m,p).ay,0);
 m.resultLocked=true;assert.equal(elementalControl(m,0,'steer',1,0),false);
});
test('spin boost consumes 25 energy, preserves direction, has ceiling and cooldown; no revival',()=>{
 const m=match('elemental'),p=m.players[0];p.charge=100;p.omega*=.4;const old=Math.abs(p.omega),sign=Math.sign(p.omega);
 assert.equal(elementalControl(m,0,'boost',0,0),true);assert.equal(p.charge,75);assert.ok(Math.abs(p.omega)>old);assert.equal(Math.sign(p.omega),sign);
 assert.equal(elementalControl(m,0,'boost',0,0),false);m.time=3;assert.equal(elementalControl(m,0,'boost',0,0),true);assert.ok(Math.abs(p.omega)<=p.initialOmega);
 p.active=false;m.time=6;assert.equal(elementalControl(m,0,'boost',0,0),false);
});
test('repeated skill after genuine energy recharge and cooldown is possible',()=>{
 const m=match('elemental'),p=m.players[0];p.charge=50;assert.equal(activateSkill(m,0),true);assert.equal(activateSkill(m,0),false);
 for(let i=0;i<11;i++){m.time++;updateCombat(m,1,()=>{})}assert.ok(p.charge>=40);assert.equal(activateSkill(m,0),true);assert.equal(p.skillCount,2);
});
test('authenticated phone setup, arena and steering events survive actual HTTP relay, bounded payloads',async()=>{
 const rooms=new MotionRooms(),middleware=rooms.middleware(),server=http.createServer((q,r)=>middleware(q,r,()=>r.end()));
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));const addr=server.address();assert.ok(addr&&typeof addr!=='string');
 const post=async(route:string,body:any,status=200)=>{const res=await fetch('http://127.0.0.1:'+addr.port+'/api/boardverse/motion/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});assert.equal(res.status,status);return res.json() as Promise<any>};
 try{
  const h=await post('create',{}),a=await post('join',{code:h.code}),b=await post('join',{code:h.code});
  for(const [i,c] of [a,b].entries())await post('spin-action',{...c,role:'controller',slot:i,action:'loadout',patch:{type:'attack',ring:'tri',exploit:'ignore'},seq:1});
  await post('spin-action',{...a,role:'controller',slot:0,action:'arena',patch:{arena:'gravity',limit:90},seq:2});
  await post('spin-action',{...b,role:'controller',slot:1,action:'steer',x:9,y:-9,seq:2});
  const messages=(await post('poll',{...h,role:'host',after:0})).events;
  assert.equal(messages[0].seat,a.seat);assert.equal(messages[1].seat,b.seat);assert.equal(messages[0].patch.exploit,undefined);assert.equal(messages.at(-1).x,1);assert.equal(messages.at(-1).y,-1);
  await post('spin-state',{...h,role:'host',phase:'loadout',count:4,config:{arena:'gravity',limit:90},loadouts:Array.from({length:4},()=>({type:'attack',ring:'tri',weight:'standard',tip:'flat',spin:'cw',element:'inferno'})),workshopReady:[0,1],readyModel:true});
  const state=(await post('poll',{...a,role:'controller',after:0})).events.at(-1);assert.equal(state.phase,'loadout');assert.equal(state.loadouts.length,4);assert.deepEqual(state.workshopReady,[0,1]);assert.equal(state.readyModel,true);
 }finally{await new Promise<void>(r=>server.close(()=>r()))}
});
test('production renderer uses cached guardian scenes and does not freeze physics during cinematic',()=>{
 const ui=readFileSync('apps/web/src/SpinClash.tsx','utf8'),r=readFileSync('apps/web/src/spin-clash/battle-view.mjs','utf8');
 assert.match(ui,/prior.seat!==m.seat/);assert.match(ui,/slot===0&&phase==='arena'/);assert.match(ui,/slot===0&&phase==='battle'/);
 assert.match(r,/guardians.get\(p.element\)/);assert.doesNotMatch(r,/running&&!match.done&&!cinematic/);
 assert.ok(readFileSync('assets/audio/spin-clash-battle.mp3').length>100000);
});
import {PullSensor} from '../apps/web/src/pull-sensor';
test('stationary gravity cannot charge a pull; missing raw acceleration uses a calibrated transient',()=>{
 const f=new PullSensor(),g={x:0,y:0,z:9.8};for(let i=0;i<25;i++)assert.equal(f.sample({acceleration:null,accelerationIncludingGravity:g})!.z,0);
 const pulse=f.sample({acceleration:null,accelerationIncludingGravity:{x:8,y:0,z:9.8}})!;assert.ok(pulse.x>6&&pulse.x<8);
 assert.equal(f.sample({acceleration:{x:2,y:0,z:0},accelerationIncludingGravity:g})!.x,2);
 assert.equal(f.sample({acceleration:null,accelerationIncludingGravity:null}),null);
});
