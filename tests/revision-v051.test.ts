import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DiceGesture} from '../apps/web/src/dice-gesture';
import {TrayPhysics,TRAY_X,TRAY_Z,DIE_HALF,faceUp,faceOrientation} from '../packages/engines/dice-tray';
import {physicalRoll,replayPose,seededRandom} from '../packages/engines/physical-roll';
import {createGame,applyAction} from '../packages/game-core/engine';
import {Rooms} from '../server/rooms.mjs';
test('physical trajectory actually moves, bounces and settles; official faces derived from unchanged last pose',async()=>{
 for(let f=1;f<=6;f++)assert.equal(faceUp(faceOrientation(f)),f);
 const rng=seededRandom(379);
 for(const count of [1,2] as const)for(let n=0;n<10;n++){
  const {values,replay}=await physicalRoll(count,{power:n/10},rng),tray=new TrayPhysics(count);
  assert.ok(replay.frames.length>20);assert.ok(replay.frames.every(f=>f.length===7*count&&f.every(Number.isFinite)));
  const initial=replay.frames[0];let moved=false,lifted=false;
  for(let t=0;t<=replay.durationMs;t+=replay.stepMs){replayPose(replay,t,tray.bodies);for(const [i,b] of tray.bodies.entries()){moved ||= Math.hypot(b.p.x-initial[i*7],b.p.z-initial[i*7+2])>.35;lifted ||= b.p.y>DIE_HALF+.5;assert.ok(Math.abs(b.p.x)<=TRAY_X&&Math.abs(b.p.z)<=TRAY_Z);assert.ok(b.p.y>=DIE_HALF-.04)}}
  replayPose(replay,replay.durationMs,tray.bodies);assert.ok(moved&&lifted);assert.deepEqual(tray.bodies.map(b=>faceUp(b.q)),values);assert.ok(tray.bodies.every(b=>Math.abs(b.p.y-DIE_HALF)<.055));
  const last=tray.bodies.map(b=>[...b.p.toArray(),...b.q.toArray()]);replayPose(replay,replay.durationMs+500,tray.bodies);assert.deepEqual(tray.bodies.map(b=>[...b.p.toArray(),...b.q.toArray()]),last);
 }
});
test('sensor shake requires real motion and quiet, commits once, never commits old epoch',()=>{
 const g=new DiceGesture();g.arm('sensor',3,0);assert.equal(g.quiet(3,2000),false);assert.equal(g.motion(3,100,.1),false);assert.equal(g.motion(3,200,.7),true);assert.equal(g.quiet(3,900),false);assert.equal(g.motion(3,1000,.6),true);assert.equal(g.quiet(3,1649),false);assert.equal(g.quiet(4,2000),false);assert.equal(g.quiet(3,1650),true);assert.equal(g.quiet(3,2000),false);
});
test('manual release commits exactly once, pointer cancel and wrong epoch do not commit',()=>{
 const g=new DiceGesture();g.arm('manual',4,0);assert.equal(g.release(5),false);assert.equal(g.release(4),true);assert.equal(g.release(4),false);g.arm('manual',5,0);g.cancel();assert.equal(g.release(5),false);
});
test('room accepts all three roll methods for each game, rejects duplicate and late shakes, host values drive rules',async()=>{
 for(const game of ['ludo','snakes','property'] as const)for(const method of ['tap','sensor','manual']){
 const rooms=new Rooms(()=>100000),host=rooms.create({mode:'personal',players:['A','B']}),seat=rooms.join({code:host.code,seat:0});
 const state=createGame({game,theme:game==='ludo'?'royal':game==='snakes'?'jungle':'indonesia',players:2,mode:'local',view:'3D',purchaseCycles:1});
 const snapshot={state,epoch:17,busy:false,ready:true,rolling:false,receipt:null};rooms.poll({...host,snapshot});
 const cmd=(kind:string,extra:any={})=>rooms.command({...seat,command:{kind,turn:state.turn,phase:'roll',epoch:17,...extra}});
 if(method!=='tap')cmd('shake',{power:.7});
 assert.throws(()=>cmd('roll',{method:'wrong'}));assert.throws(()=>cmd('roll',{method,power:2}));assert.throws(()=>cmd('roll',{method,direction:[2,0]}));cmd('roll',{method,power:.6,direction:[.3,-.2]});assert.throws(()=>cmd('roll',{method}));assert.throws(()=>cmd('shake',{power:.5}));const commands=rooms.poll(host).commands;assert.equal(commands.filter(c=>c.kind==='roll').length,1);assert.equal(commands.at(-1)!.method,method);assert.equal(commands.at(-1)!.power,.6);assert.deepEqual(commands.at(-1)!.direction,[.3,-.2]);
 const {values:dice,replay}=await physicalRoll(game==='property'?2:1,{},seededRandom(938));assert.equal(dice.length,game==='property'?2:1);assert.ok(dice.every(n=>n>=1&&n<=6));const next=applyAction(state,{type:'roll',dice});assert.deepEqual(next.dice,dice);
 rooms.poll({...host,snapshot:{...snapshot,busy:true,epoch:18,rolling:true,replay,result:{actor:'A',dice:[],message:'Dadu berputar'}},after:commands.at(-1)!.id});assert.deepEqual(rooms.poll(seat).snapshot.result.dice,[]);assert.deepEqual(rooms.poll(seat).snapshot.replay,replay);assert.throws(()=>cmd('roll',{method}));}
});
test('presentation waits for authoritative result before move; dedicated tray, clear setup and object home controls',()=>{
 const main=readFileSync('apps/web/src/main.tsx','utf8'),ctrl=readFileSync('apps/web/src/Connected.tsx','utf8'),css=readFileSync('apps/web/src/style.css','utf8');
 assert.match(main,/await pause\(official.replay.durationMs\+550\);dice=official.values/);assert.match(main,/await pause\(REVEAL_MS\);setRevealing\(false\)/);assert.doesNotMatch(main,/randomDice\(state\)/);assert.match(ctrl,/gesture.current.quiet\(snap.epoch,Date.now\(\)\)\)void commit\('sensor'/);assert.match(ctrl,/onPointerUp=\{\(\)=>/);assert.match(ctrl,/onPointerCancel=/);assert.match(main,/payment-choice/);const world=readFileSync('apps/web/src/PlayverseWorld.tsx','utf8');assert.match(main,/onResume=\{saved&&saved.phase!=='done'\?resume:undefined\}/);assert.match(main,/onJoin=\{\(\)=>location.assign\("\?join="\)\}/);assert.match(world,/onClick=\{onResume\}>Resume game/);assert.match(world,/onClick=\{onJoin\}>Join room/);assert.match(world,/src="\/playverse\/logo.webp"/);
});
test('mode persists across rolling epochs and automatically rearms only when eligible',()=>{
 const ctrl=readFileSync('apps/web/src/Connected.tsx','utf8');assert.match(ctrl,/localStorage.getItem\('bv-dice-mode'\)/);assert.match(ctrl,/localStorage.setItem\('bv-dice-mode',m\)/);assert.match(ctrl,/mode==='sensor'&&sensorAllowed&&available\(\)&&!gesture.current.kind/);assert.match(ctrl,/\[mode,sensorAllowed,snapshot,seat,online,tab,visible,sending\]/);
 const g=new DiceGesture();for(const epoch of [3,4,5]){g.arm('sensor',epoch,0);g.motion(epoch,100,.6);g.motion(epoch,200,.8);assert.ok(g.quiet(epoch,850));assert.equal(g.quiet(epoch,1000),false)}
});
