import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {livingScenes} from '../packages/games/living-worlds';
const read=(name:string)=>readFileSync(name,'utf8');
test('production Motion Arena has equal sibling entries rather than Starblade subnavigation',()=>{
 const p=livingScenes.motion.portals;
 assert.deepEqual(p.map(x=>x.id),['saber','spin-clash','sports']);
 assert.deepEqual(p.map(x=>x.width),[32,32,32]);assert.ok(p.every((x,i)=>i===0||x.x-x.width/2>p[i-1].x+p[i-1].width/2));
 const routes=read('apps/web/src/PlayverseWorld.tsx');
 assert.match(routes,/id==='spin-clash'\)onSpin/);assert.match(routes,/id==='sports'\)onSports/);assert.doesNotMatch(routes,/onClick=\{onSpin\}/);
});
test('production Spin Clash owns React stages and WebGL renderer without lab DOM injection',()=>{
 const ui=read('apps/web/src/SpinClash.tsx'),renderer=read('apps/web/src/spin-clash/battle-view.mjs');
 for(const phase of ['mode','lobby','loadout','arena','battle'])assert.ok(ui.includes("phase==='"+phase+"'"));
 assert.doesNotMatch(ui,/attachShadow|innerHTML|layout\.mjs|viewer\.mjs/);
 assert.doesNotMatch(renderer,/querySelector|innerHTML|\$\('|classList/);
 assert.match(ui,/connected\.slice\(0,cfg\.count\)\.every\(Boolean\)/);
 assert.match(renderer,/readyShots\.size===playerCount\(\)/);
 assert.match(renderer,/createMatch\(settings\.slice/);assert.match(renderer,/createGuardianScene\(/);
});
import {congklakMotion,newCongklak,congklakChoices,sow} from '../packages/games/classic-expansion';
test('Congklak animation timeline conserves seeds and matches the authoritative move, including capture and sweep',()=>{
 let s=newCongklak(),captures=0,sweeps=0;
 for(let t=0;t<2000&&!s.done;t++){
  const candidates=congklakChoices(s);
  const i=candidates[t%candidates.length],result=congklakMotion(s,i);const pits=[...s.pits];let hand=0;if(s.capture===null){pits[i]=0;hand=s.pits[i];}
  for(const m of result.moves){if(m.kind==='sow')hand--;else{pits[m.from]-=m.count;captures+=Number(m.kind==='capture');sweeps+=Number(m.kind==='sweep')}pits[m.to]+=m.count;assert.equal(pits.reduce((a,b)=>a+b,0)+hand,98);}
  assert.deepEqual(pits,sow(s,i).pits);assert.equal(hand,0);s=result.next;
 }
 assert.ok(captures>0);assert.ok(sweeps>0);assert.ok(s.done);
});
