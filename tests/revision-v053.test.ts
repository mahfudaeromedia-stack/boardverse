import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,applyAction} from '../packages/game-core/engine';
import {jailFee,propertyRent} from '../packages/game-core/property';
import {propertyTiles} from '../packages/games/boards';
import {walletFor} from '../packages/game-core/wallet';
import {Rooms} from '../server/rooms.mjs';
import {graphicsScale,boardTextureSize} from '../packages/engines/graphics';
import {physicalRoll,replayPose,seededRandom} from '../packages/engines/physical-roll';
import {TRAY_RADIUS,TrayPhysics,faceUp} from '../packages/engines/dice-tray';
const game=(rules:'basic'|'advanced'='basic')=>createGame({game:'property',theme:'indonesia',players:2,mode:'local',view:'3D',purchaseCycles:1,rules});
const jailed=(rules:'basic'|'advanced'='basic')=>{const s=game(rules);s.players[0].jailed=true;s.players[0].pieces=[30];return s};
test('Basic optional bail is 100 before two failures, 75 after two; third failure compulsory 50 and moves',()=>{
 let s=jailed();assert.equal(jailFee(s),100);let paid=applyAction(s,{type:'jail',method:'pay'});assert.equal(paid.players[0].cash,1400);assert.equal(paid.players[0].jailed,false);
 for(let i=1;i<=2;i++){s.active=0;s=applyAction(s,{type:'roll',dice:[1,2]});assert.equal(s.players[0].jailTurns,i);assert.equal(s.players[0].pieces[0],30)}
 s.active=0;assert.equal(jailFee(s),75);paid=applyAction(s,{type:'jail',method:'pay'});assert.equal(paid.players[0].cash,1425);assert.equal(paid.players[0].jailTurns,0);
 s=applyAction(s,{type:'roll',dice:[1,2]});assert.equal(s.players[0].cash,1450);assert.equal(s.players[0].jailed,false);assert.equal(s.players[0].pieces[0],33);assert.equal(s.transactions?.[0].amount,50)
});
test('Advanced retains doubles and 50 optional/forced; third failure can be debt and settle via asset sale',()=>{
 let s=jailed('advanced');assert.equal(jailFee(s),50);let freed=applyAction(s,{type:'roll',dice:[2,2]});assert.equal(freed.players[0].jailed,false);assert.equal(freed.players[0].pieces[0],34);
 s.players[0].cash=0;s.players[0].wallet=[0,0,0,0,0,0,0];s.players[0].jailTurns=2;s.owners[1]=0;s=applyAction(s,{type:'roll',dice:[1,2]});assert.equal(s.phase,'debt');assert.equal(s.debt?.jailMove,3);assert.equal(s.players[0].jailed,true);s=applyAction(s,{type:'asset',tile:1,operation:'sell'});assert.equal(s.players[0].jailed,false);assert.equal(s.players[0].pieces[0],33);assert.equal(s.players[0].cash,10);assert.ok(walletFor(s.players[0]));
});
test('Single property 10%, complete unmortgaged group 20%, houses/hotel unchanged',()=>{
 let s=game(),tiles=propertyTiles('indonesia'),i=tiles.findIndex(t=>t.kind==='property'),group=tiles.map((t,j)=>t.kind==='property'&&t.district===tiles[i].district?j:-1).filter(j=>j>=0);
 s.owners[i]=1;assert.equal(propertyRent(s,i),Math.round(tiles[i].price!*.1));for(const j of group)s.owners[j]=1;
 assert.equal(propertyRent(s,i),Math.round(tiles[i].price!*.2));s.mortgages![group.find(j=>j!==i)!]=true;assert.equal(propertyRent(s,i),Math.round(tiles[i].price!*.1));
 for(const [level,m] of [[1,.25],[2,.5],[3,.75],[4,1],[5,1.5]]){s.buildings![i]=level;assert.equal(propertyRent(s,i),Math.round(tiles[i].price!*m))}
});
test('Companion may connect in AI mode but cannot claim or roll for bots; shared view retains human wallet',()=>{
 const rooms=new Rooms(()=>100000),host=rooms.create({mode:'personal',players:['A','Bot'],bots:[1]});assert.throws(()=>rooms.join({code:host.code,seat:1}));assert.equal(rooms.join({code:host.code,seat:0}).seat,0);
 const h=rooms.create({mode:'shared',players:['A','Bot'],bots:[1]}),c=rooms.join({code:h.code,seat:-1}),s=game();s.active=1;s.players[1].bot=true;rooms.poll({...h,snapshot:{state:s,epoch:1,busy:false,ready:true}});const poll=rooms.poll(c);assert.equal(poll.seat,0);assert.ok(poll.snapshot.state.players[0].wallet);assert.equal(poll.snapshot.state.players[1].wallet,undefined);assert.throws(()=>rooms.command({...c,command:{kind:'roll',epoch:1,turn:s.turn,phase:'roll'}}))
});
test('Circular tray official replay has replay-consistent result and stays in round radius',async()=>{const rng=seededRandom(3820);for(const n of [1,2] as const){const {values,replay}=await physicalRoll(n,{power:.8},rng),t=new TrayPhysics(n);for(let ms=0;ms<=replay.durationMs;ms+=replay.stepMs){replayPose(replay,ms,t.bodies);for(const b of t.bodies)assert.ok(Math.hypot(b.p.x,b.p.z)<=TRAY_RADIUS+.02)}replayPose(replay,replay.durationMs,t.bodies);assert.deepEqual(t.bodies.map(b=>faceUp(b.q)),values)}});
test('Graphics scaling preserves DPR under bounded pixel budget and hires board textures',()=>{assert.equal(graphicsScale('performance',1280,720,2),1);assert.equal(graphicsScale('high',1920,1080,2),2);assert.ok(graphicsScale('auto',3840,2160,2)<=1.01);assert.equal(boardTextureSize('ultra',3840,2160,4096),4096);assert.equal(boardTextureSize('ultra',3840,2160,2048),2048)});
