import test from 'node:test';
import assert from 'node:assert/strict';
import {MotionRound,GestureClassifier,playverseChart,neutralGesture} from '../packages/games/playverse-motion';
import type {MotionCue} from '../packages/games/motion';
const cue=(id:number,at:number,holdBeats:MotionCue['holdBeats']=0):MotionCue=>({id,at,beat:id,direction:'left',holdBeats,instrument:'Angklung',inputWindowMs:400});
test('early preview does not mark miss; two consecutive short cues resolve independently',()=>{
 const r=new MotionRound('rhythm',[cue(0,2),cue(1,4)],120);
 r.advance(.5,{...neutralGesture,direction:'left',at:100},100);
 assert.equal(r.outcomes.size,0);
 r.advance(2,{...neutralGesture,direction:'left',held:'left',at:200},200);
 r.advance(4,{...neutralGesture,direction:'left',held:'left',at:400},400);
 assert.equal(r.outcomes.size,2);assert.equal(r.bestCombo,2)
});
test('hold uses the whole duration; early release is a miss',()=>{
 for(const release of [false,true]){
 const r=new MotionRound('rhythm',[cue(0,2,2)],120);
 for(let t=1.9;t<=3.15;t+=.02){const at=t*1000;r.advance(t,{...neutralGesture,held:release&&t>2.3?null:'left',at},at)}
 assert.equal(r.outcomes.get(0)?.grade,release?'miss':'perfect')
 }
});
test('different gesture classifiers, canonical axes, no repeated swing while stationary',()=>{
 const g=new GestureClassifier();assert.equal(g.sample(-.8,0,10,'rhythm').direction,'left');assert.equal(g.sample(-.8,0,50,'rhythm').direction,null);g.reset();
 g.sample(0,0,10,'saber');assert.equal(g.sample(0,-.6,100,'saber').direction,'up');assert.equal(g.sample(0,-.6,400,'saber').swing,false);g.reset();
 g.sample(0,0,10,'angklung');g.sample(.7,0,120,'angklung');assert.equal(g.sample(-.7,0,240,'angklung').shake,true);
});
test('all tracks use ordered charts; rhythm and angklung contain holds, saber never does',()=>{
 for(const mode of ['rhythm','saber','angklung'] as const)for(const level of [1,2,3,4] as const){const c=playverseChart(mode,level);assert.ok(c.length>12);assert.equal(c.some(x=>x.holdBeats>0),mode!=='saber');assert.ok(c.every((x,i)=>!i||x.at>c[i-1].at))}
});
test('saber requires a swing edge and cannot score from static tilt',()=>{
 const r=new MotionRound('saber',[cue(0,2)],120);
 r.advance(2,{...neutralGesture,direction:'left',held:'left',at:100},100);
 assert.equal(r.score,0);
 r.advance(2.1,{...neutralGesture,direction:'left',swing:true,at:200},200);
 assert.equal(r.bestCombo,1)
});
test('angklung responds to shaking, not directional tilting, and supports sustained notes',()=>{
 const r=new MotionRound('angklung',[cue(0,2,2)],120);
 r.advance(1.8,{...neutralGesture,direction:'left',held:'left',at:1800},1800);
 assert.equal(r.score,0);
 for(let t=1.9;t<3.2;t+=.02)r.advance(t,{...neutralGesture,shake:true,at:t*1000},t*1000);
 assert.equal(r.outcomes.get(0)?.grade,'perfect')
});
