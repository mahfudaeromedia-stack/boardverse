import test from 'node:test';
import assert from 'node:assert/strict';
import {newBekel,bekelToss,bekelTick,bekelPick,bekelCatch,bekelQuota,BEKEL_CATCH,BEKEL_FLIGHT,newGasing,gasingLaunch,gasingStep,discStep,newMarbles,marbleLaunch,marbleStep,PHYSICS_STEP,newEngklek,engklekTick,engklekThrow,engklekHop,engklekExpected,engklekTarget,ENGKLEK_ROWS,type GasingState,type MarbleState} from '../packages/games/heritage-games';
test('Bekel full three-round collection is possible; early, duplicate and late actions are handled',()=>{
 let s=newBekel();assert.equal(bekelPick(s,0),s);s=bekelToss(s);s=bekelPick(s,0);assert.equal(bekelPick(s,0),s);s=bekelCatch(s);assert.equal(s.strikes,1);assert.equal(s.remaining.length,6);
 while(s.phase==='ready'){s=bekelToss(s);for(const id of s.remaining.slice(0,bekelQuota(s)))s=bekelPick(s,id);s=bekelTick(s,BEKEL_CATCH+10);s=bekelCatch(s)}
 assert.equal(s.phase,'won');assert.equal(s.score,180);assert.equal(s.remaining.length,0);
 let q=newBekel();for(let i=0;i<3;i++)q=bekelTick(bekelToss(q),BEKEL_FLIGHT+1);assert.equal(q.phase,'lost');assert.equal(q.strikes,3)
});
test('Bekel enforces pickup quota, preserves pieces on failure and rejects late pickup',()=>{
 let s=bekelPick(bekelToss(newBekel()),0);s=bekelPick(s,1);assert.equal(s.strikes,1);assert.equal(s.remaining.length,6);
 s=bekelTick(bekelToss(s),BEKEL_CATCH);assert.equal(bekelPick(s,0),s)
});
function battle(a:number,p:number,b:number,q:number):GasingState{
 let s=gasingLaunch(gasingLaunch(newGasing(),{angle:a,power:p}),{angle:b,power:q});
 for(let i=0;i<2000&&s.phase==='running';i++)s=gasingStep(s);return s;
}
test('Gasing launch parameters are locked by turns; fixed-step outcomes are reproducible',()=>{
 const s=newGasing();assert.equal(gasingLaunch(s,{angle:61,power:.9}),s);assert.equal(gasingLaunch(s,{angle:0,power:NaN}),s);
 const first=gasingLaunch(s,{angle:0,power:.9});assert.equal(first.phase,'p2');assert.equal(first.discs[0].vx,0);
 assert.equal(battle(0,1,0,1).winner,null);const win=battle(0,.9,0,.6);assert.equal(win.phase,'done');assert.equal(win.winner,0);assert.deepEqual(win,battle(0,.9,0,.6))
});
test('Gasing risky full-power angled shots can lose by ring out to a lower-power opponent',()=>{
 const s=battle(-60,1,0,.8);assert.equal(s.winner,1);assert.equal(s.reason,'Ring out');assert.equal(s.discs[0].out,true)
});
test('Disc collision transfers momentum, separates contact and ignores out-of-ring pieces',()=>{
 const a={id:1,x:-.09,y:0,vx:1,vy:0,r:.1,spin:2,angle:0,out:false},b={...a,id:2,x:.09,vx:0};
 const [x,y]=discStep([a,b],0,1,0);assert.ok(x.vx<1e-6);assert.ok(y.vx>.99);assert.ok(Math.hypot(x.x-y.x,x.y-y.y)>=.2);
 const [out]=discStep([{...a,x:1.03,vx:1}],0,1);assert.equal(out.out,true);assert.equal(out.vx,0);
 const frozen=discStep([{...a,out:true},b],0,1)[1];assert.equal(frozen.vx,0)
});
function shoot(s:MarbleState,angle:number,power:number){let x=marbleLaunch(s,{angle,power});for(let i=0;i<1000&&x.phase==='rolling';i++)x=marbleStep(x);return x}
test('Marble Arena has a valid winning sequence with real collision and counted exits',()=>{
 let s=newMarbles();assert.equal(s.discs.length,7);assert.equal(marbleLaunch(s,{angle:90,power:1}),s);
 s=shoot(s,-2,1);assert.equal(s.score,4);assert.equal(s.shots,1);assert.equal(s.phase,'aim');assert.equal(s.discs.filter(b=>b.id!==0&&b.out).length,4);
 s=shoot(s,-4,.8);assert.equal(s.phase,'won');assert.equal(s.score,6);assert.equal(s.shots,2);assert.equal(marbleLaunch(s,{angle:0,power:1}),s)
});
test('Marble Arena consumes missed shots, leaves a valid next shooter and ends after six shots',()=>{
 let s=newMarbles();for(let i=0;i<6;i++){s=shoot(s,80,.2);assert.equal(s.shots,i+1);assert.ok(s.discs.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.y)))}assert.equal(s.phase,'lost');assert.equal(s.score,0)
});
test('Engklek completes all eight marker throws, outbound and return paths; skipping occupied squares is enforced',()=>{
 let s=newEngklek();for(let round=1;round<=8;round++){
  assert.equal(s.round,round);s=engklekThrow(engklekTick(s,engklekTarget(round)*1000));assert.equal(s.phase,'outbound');
  const visited:number[]=[];for(let k=0;k<ENGKLEK_ROWS.length*2;k++){const expected=engklekExpected(s);assert.ok(!expected.includes(round));visited.push(...expected);s=engklekHop(s,expected)}
  assert.equal(visited.length,14);assert.equal(s.score,round*100)
 }assert.equal(s.phase,'won')
});
test('Engklek rejects inaccurate throws and illegal hop selection; five mistakes end the round',()=>{
 let s=newEngklek();s=engklekThrow(s);assert.equal(s.mistakes,1);s=engklekThrow(engklekTick(s,200));assert.equal(s.phase,'outbound');assert.deepEqual(engklekExpected(s),[]);s=engklekHop(s,[1]);assert.equal(s.mistakes,2);assert.equal(s.phase,'throw');
 for(let i=0;i<3;i++)s=engklekThrow(s);assert.equal(s.phase,'lost');assert.equal(s.mistakes,5)
});
