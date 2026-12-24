import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DiceGesture} from '../apps/web/src/dice-gesture';
import {TrayPhysics,ROLL_MS,TRAY_X,TRAY_Z,DIE_HALF,faceUp,faceOrientation} from '../packages/engines/dice-tray';
import {createGame,applyAction,randomDice} from '../packages/game-core/engine';
import {Rooms} from '../server/rooms.mjs';
const seed=()=>{let x=379;return ()=>((x=(1664525*x+1013904223)>>>0)/2**32)};
test('all six official faces orient correctly, and a tray roll travels and settles on host-selected faces',()=>{
 for(let f=1;f<=6;f++)assert.equal(faceUp(faceOrientation(f)),f);
 for(const count of [1,2])for(let f=1;f<=6;f++){const tray=new TrayPhysics(count,seed()),faces=count===1?[f]:[f,7-f];const origins=tray.bodies.map(b=>b.p.clone());tray.launch();let moved=false,lifted=false;
 for(let tick=0;tick<Math.ceil(ROLL_MS/1000*120)+2;tick++){tray.roll(1/120,faces);for(const [i,b] of tray.bodies.entries()){moved ||= Math.hypot(b.p.x-origins[i].x,b.p.z-origins[i].z)>.45;lifted ||= b.p.y>DIE_HALF+.5;assert.ok(Math.abs(b.p.x)<=TRAY_X&&Math.abs(b.p.z)<=TRAY_Z);assert.ok(b.p.y>=DIE_HALF-.0001&&Number.isFinite(b.q.length()));}}
 assert.ok(moved&&lifted);assert.deepEqual(tray.bodies.map(b=>faceUp(b.q)),faces);assert.ok(tray.bodies.every(b=>b.v.length()===0&&b.w.length()===0&&Math.abs(b.p.y-DIE_HALF)<.0001));}
});
test('sensor shake requires real motion and quiet, commits once, never commits old epoch',()=>{
 const g=new DiceGesture();g.arm('sensor',3,0);assert.equal(g.quiet(3,2000),false);assert.equal(g.motion(3,100,.1),false);assert.equal(g.motion(3,200,.7),true);assert.equal(g.quiet(3,900),false);assert.equal(g.motion(3,1000,.6),true);assert.equal(g.quiet(3,1649),false);assert.equal(g.quiet(4,2000),false);assert.equal(g.quiet(3,1650),true);assert.equal(g.quiet(3,2000),false);
});
test('manual release commits exactly once, pointer cancel and wrong epoch do not commit',()=>{
 const g=new DiceGesture();g.arm('manual',4,0);assert.equal(g.release(5),false);assert.equal(g.release(4),true);assert.equal(g.release(4),false);g.arm('manual',5,0);g.cancel();assert.equal(g.release(5),false);
});
test('room accepts all three roll methods for each game, rejects duplicate and late shakes, host values drive rules',()=>{
 for(const game of ['ludo','snakes','property'] as const)for(const method of ['tap','sensor','manual']){
 const rooms=new Rooms(()=>100000),host=rooms.create({mode:'personal',players:['A','B']}),seat=rooms.join({code:host.code,seat:0});
 const state=createGame({game,theme:game==='ludo'?'royal':game==='snakes'?'jungle':'indonesia',players:2,mode:'local',view:'3D',purchaseCycles:1});
 const snapshot={state,epoch:17,busy:false,ready:true,rolling:false,receipt:null};rooms.poll({...host,snapshot});
 const cmd=(kind:string,extra:any={})=>rooms.command({...seat,command:{kind,turn:state.turn,phase:'roll',epoch:17,...extra}});
 if(method!=='tap')cmd('shake',{power:.7});
 assert.throws(()=>cmd('roll',{method:'wrong'}));cmd('roll',{method});assert.throws(()=>cmd('roll',{method}));assert.throws(()=>cmd('shake',{power:.5}));const commands=rooms.poll(host).commands;assert.equal(commands.filter(c=>c.kind==='roll').length,1);assert.equal(commands.at(-1)!.method,method);
 const dice=randomDice(state);assert.equal(dice.length,game==='property'?2:1);assert.ok(dice.every(n=>n>=1&&n<=6));const next=applyAction(state,{type:'roll',dice});assert.deepEqual(next.dice,dice);
 rooms.poll({...host,snapshot:{...snapshot,busy:true,epoch:18,rolling:true,result:{actor:'A',dice,message:'Dadu berputar'}},after:commands.at(-1)!.id});assert.deepEqual(rooms.poll(seat).snapshot.result.dice,dice);assert.throws(()=>cmd('roll',{method}));}
});
test('presentation waits for authoritative result before move; dedicated tray, clear setup and object home controls',()=>{
 const main=readFileSync('apps/web/src/main.tsx','utf8'),ctrl=readFileSync('apps/web/src/Connected.tsx','utf8'),css=readFileSync('apps/web/src/style.css','utf8');
 assert.match(main,/await pause\(ROLL_MS\);setRolling\(false\);setRevealing\(true\)/);assert.match(main,/await pause\(REVEAL_MS\);setRevealing\(false\)/);assert.match(main,/randomDice\(state\)/);assert.match(ctrl,/gesture.current.quiet\(snap.epoch,Date.now\(\)\)\)void commit\('sensor'/);assert.match(ctrl,/onPointerUp=\{endManual\}/);assert.match(ctrl,/onPointerCancel=\{cancelGesture\}/);assert.match(main,/payment-choice/);assert.match(main,/dock-artifact saved-artifact/);assert.match(main,/dock-artifact invite-artifact/);assert.match(css,/\.brand\{position:absolute;[^}]*left:50%/);
});
