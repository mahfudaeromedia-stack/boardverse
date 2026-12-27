import test from 'node:test';
import assert from 'node:assert/strict';
import {newBowling,bowl,bowlingStep,newArrow,shootArrow,arrowStep,newHoop,throwHoop,hoopStep,newOcean,oceanAction,oceanStep,SportGesture,SPORT_DT,type SportsAction,type SportState} from '../packages/games/motion-sports';
const a:SportsAction={aim:{x:0,y:0},power:.75};
function until<S extends SportState>(s:S,step:(s:S)=>S,done:(s:S)=>boolean,limit=2400):S{for(let i=0;i<limit&&!done(s);i++)s=step(s);assert.ok(done(s),'simulation must terminate: '+s.phase);return s}
test('five bowling frames score only actual pin contacts, never more than 50',()=>{
 let s=newBowling();for(let i=0;i<10&&s.phase!=='done';i++){
  s=bowl(s,a);const score=s.score;assert.equal(s.score,score);s=until(s,bowlingStep,s=>s.phase!=='flight');
 }
 assert.equal(s.phase,'done');assert.equal(s.history.length,5);assert.equal(s.score,s.history.reduce((x,y)=>x+y,0));assert.equal(s.score,50);
});
test('bowling gutter misses and second ball does not recreate knocked pins',()=>{
 let s=bowl(newBowling(),{aim:{x:1,y:0},power:.4,curve:1});s=until(s,bowlingStep,s=>s.phase!=='flight');
 assert.equal(s.score,0);assert.equal(s.throwIn,2);assert.equal(s.pins.length,10);
 s=until(bowl(s,a),bowlingStep,s=>s.phase!=='flight');assert.equal(s.frame,2);assert.equal(s.history.length,1);assert.ok(s.score>0&&s.score<=10);
});
test('arrow collision is scored at target plane and stays visible before next shot',()=>{
 let s=shootArrow(newArrow(),a);assert.equal(s.score,0);s=until(s,arrowStep,s=>s.phase==='impact');assert.equal(s.last,10);assert.equal(s.impact?.z,14);assert.equal(s.score,10);assert.equal(shootArrow(s,a),s);const target=s.target;
 s=until(s,arrowStep,s=>s.phase==='aim');assert.notDeepEqual(s.target,target);assert.equal(s.score,10);assert.equal(s.projectile.z,0);
 for(let i=1;i<8;i++){s=until(shootArrow(s,a),arrowStep,s=>s.phase==='aim'||s.phase==='done')}
 assert.equal(s.phase,'done');assert.equal(s.attempts,8);assert.ok(s.score<=80);
});
test('arrow misses with wide aim; invalid power cannot release',()=>{
 const s=newArrow();assert.equal(shootArrow(s,{...a,power:NaN}),s);
 const miss=until(shootArrow(s,{aim:{x:1,y:0},power:.75}),arrowStep,s=>s.phase==='impact');assert.equal(miss.score,0);
});
test('basket requires downward crossing; low power misses and complete round caps at 16',()=>{
 let s=throwHoop(newHoop(),{...a,power:1});assert.equal(s.score,0);
 s=until(s,hoopStep,s=>s.phase!=='flight');assert.equal(s.score,2);
 const miss=until(throwHoop(newHoop(),{...a,power:.25}),hoopStep,s=>s.phase!=='flight');assert.equal(miss.score,0);
 for(let i=1;i<8;i++)s=until(throwHoop(s,{...a,power:1}),hoopStep,s=>s.phase!=='flight');
 assert.equal(s.phase,'done');assert.equal(s.attempts,8);assert.ok(s.score<=16);
});
test('ocean catch rewards timed bite and steady reeling; overreeling snaps line',()=>{
 const cast=()=>until(oceanAction(newOcean(),a),oceanStep,s=>s.phase==='bite');
 let s=oceanAction(cast(),a);assert.equal(s.phase,'reeling');
 for(let i=0;i<20&&s.phase==='reeling';i++){s=oceanAction(s,{...a,power:.4});for(let j=0;j<Math.ceil(.6/SPORT_DT)&&s.phase==='reeling';j++)s=oceanStep(s)}
 assert.equal(s.fish,1);assert.equal(s.score,100);
 s=oceanAction(cast(),a);for(let i=0;i<10&&s.phase==='reeling';i++)s=oceanAction(s,{...a,power:1});
 assert.equal(s.score,0);assert.match(s.message,/snapped/);
 const late=until(cast(),oceanStep,s=>s.phase==='aim');assert.match(late.message,/missed/);
 const waiting=until(oceanAction(newOcean(),a),oceanStep,s=>s.phase==='waiting');assert.match(oceanAction(waiting,a).message,/Too early/);
});
test('sport gesture rejects horizontal and stale samples; accepts deliberate upward motion',()=>{
 const g=new SportGesture(),p=(x:number,y:number,at:number,valid=true)=>({x,y,at,valid});
 assert.equal(g.sample('strike',p(0,.6,0)),null);assert.equal(g.sample('strike',p(.8,.6,120)),null);assert.equal(g.sample('strike',p(.8,-.6,600)),null);
 g.reset();assert.equal(g.sample('hoop',p(.2,.6,100)),null);const shot=g.sample('hoop',p(.3,-.5,260));assert.ok(shot&&shot.power>=.25&&shot.aim.x===.2);
 assert.equal(g.sample('hoop',p(.3,-.8,320)),null);g.sample('hoop',p(0,.7,400));g.sample('hoop',p(0,.4,450,false));assert.equal(g.sample('hoop',p(0,-.6,500)),null);
});
test('archery camera requires held fist and stable open release',()=>{
 const g=new SportGesture(),p=(fingers:number,at:number)=>({x:.1,y:-.2,at,valid:true,fingers});
 for(let t=0;t<=500;t+=100)assert.equal(g.sample('arrow',p(0,t)),null);
 assert.equal(g.sample('arrow',p(5,600)),null);const shot=g.sample('arrow',p(5,700));assert.ok(shot&&shot.power===.6&&shot.aim.x===.1);
 assert.equal(g.sample('arrow',p(5,800)),null);
});
