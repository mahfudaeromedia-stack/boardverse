import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,applyAction} from '../packages/game-core/engine';
import {financialReport} from '../packages/game-core/financial';
import {propertyTiles} from '../packages/games/boards';
import {themes} from '../packages/engines/themes';
import {Rooms} from '../server/rooms.mjs';
import {featuredTiles,financePoster,rankingPoster} from '../apps/web/src/result-poster';
import {spliceLoopChannel,galacticLoop} from '../apps/web/src/seamless-loop';
const state=()=>{const s=createGame({game:'property',theme:'indonesia',players:2,mode:'local',view:'2D',purchaseCycles:1,rules:'basic',payment:'manual'});s.phase='develop';s.pending=1;s.owners[1]=0;s.players[0].pieces[0]=1;return s};
test('remote development accepts exactly one host-authoritative decision and honors payment ledger',()=>{
 for(const mode of ['personal','shared'])for(const accept of [true,false]){
  const s=state(),r=new Rooms(),h=r.create({mode,players:['A','B']}),a=r.join({code:h.code,seat:0}),b=mode==='personal'?r.join({code:h.code,seat:1}):null;
  const snapshot={state:s,epoch:8,busy:false,ready:true,rolling:false,receipt:null};
  r.poll({...h,snapshot});
  const command={kind:'action',turn:s.turn,phase:s.phase,epoch:8,action:{type:'develop',accept}};
  if(b)assert.throws(()=>r.command({...b,command}));
  assert.throws(()=>r.command({...a,command:{...command,epoch:7}}));
  assert.throws(()=>r.command({...a,command:{...command,action:{type:'develop',accept:'true'}}}));
  assert.deepEqual(r.command({...a,command}),{ok:true});
  assert.throws(()=>r.command({...a,command}));
  const q=r.poll(h).commands[0],n=applyAction(s,q.action);
  assert.equal(n.buildings?.[1]??0,Number(accept));
  assert.equal(s.players[0].cash-n.players[0].cash,accept?Math.floor(propertyTiles(s.config.theme)[1].price!/2):0);
  assert.equal(n.active,1);assert.equal(n.phase,'roll');
  assert.equal(n.ledger?.length,accept?1:0);
  r.poll({...h,snapshot:{...snapshot,state:n,epoch:9},after:q.id});assert.throws(()=>r.command({...a,command}));
 }
});
test('theme and actual match are carried to every ranking and finance poster; figures unchanged',()=>{
 for(const t of themes){const s=createGame({game:t.game,theme:t.id,players:2,mode:'local',view:'2D',purchaseCycles:1});const rank=rankingPoster(s);assert.equal(rank.match?.config.theme,t.id);assert.equal(rank.match,s);
 if(t.game==='property'){const i=propertyTiles(t.id).findIndex(x=>x.kind==='property');s.owners[i]=0;const p=financePoster(s,0),r=financialReport(s,0);assert.equal(p.match,s);assert.equal(p.playerId,0);assert.deepEqual(p.assetParts,[r.cash,r.property,r.buildings]);assert.equal(featuredTiles(s,0)[0].i,i);assert.ok(featuredTiles(s,0).every(t=>t.owned));assert.ok(featuredTiles(s,1).every(t=>!t.owned))}}
});
test('Galactic loop is two 9-second harmonic repeats, with time-continuous splice and no source-file change',()=>{
 const sr=1000,x=Float32Array.from({length:24000},(_,i)=>Math.sin(i*.07)*.7),copy=x.slice();const {start,end,blend}=galacticLoop;
 spliceLoopChannel(x,sr,start,end,blend);
 assert.equal(end-start,18);assert.equal(x[start*sr],copy[end*sr]);assert.equal(x[start*sr+24],copy[start*sr+24]);assert.equal(x[start*sr-1],copy[start*sr-1]);assert.equal(x[end*sr],copy[end*sr]);assert.ok(x.every(Number.isFinite));
});
