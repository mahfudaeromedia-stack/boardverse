import test from 'node:test';
import assert from 'node:assert/strict';
import {makePerformance,PerformanceRound,type PerformanceSound,type PerformanceTrack} from '../packages/games/performance-v070';
import {bambooPitches,compileScore,type ScoreNote} from '../packages/games/score-v070';
import {emptyInput} from '../packages/games/motion-v067';
import type {MotionDirection,MotionGameId,MotionLevel} from '../packages/games/motion';
const pose=(at:number,x=0,y=0,edge:MotionDirection|null=null,held:MotionDirection|null=null,shake=false)=>({...emptyInput,at,x,y,valid:true,edge,held,shake});
function fixture(mode:MotionGameId,direction:MotionDirection,pitch=60,long=false):PerformanceTrack{
 const note:ScoreNote={id:'note',tick:960,length:long?960:120,pitch,velocity:.8,part:'player',instrument:mode==='angklung'?'angklung':mode==='rhythm'?'lead':'cut',lane:direction};
 const score=compileScore({title:'Test',tempos:[{tick:0,bpm:120}],endTick:2880,notes:[note]});
 const n=score.cues[0];return {title:score.title,score,duration:score.duration,cues:[{id:0,at:n.at,end:long?n.end:n.at,note:n,pitch,direction,lane:0,difficulty:1,accent:1}]};
}
test('all four authored difficulty arrangements use exact backing cue onsets and distinct musical parts',()=>{
 for(const mode of ['rhythm','saber','angklung'] as const){
  const counts:number[]=[];for(const level of [1,2,3,4] as const){
   const track=makePerformance(mode,level);counts.push(track.cues.length);
   assert.ok(track.duration>30&&track.duration<50);
   for(let i=0;i<track.cues.length;i++){const c=track.cues[i];assert.equal(c.at,c.note.at);assert.ok(track.score.backing.some(b=>b.tick===c.note.tick));assert.ok(c.note.part==='player');if(i)assert.ok(c.at>track.cues[i-1].at&&c.at>track.cues[i-1].end);if(mode==='angklung')assert.ok(bambooPitches.includes(c.pitch as any))}
   assert.ok(track.score.backing.every(n=>n.part==='backing'));if(mode!=='saber')assert.ok(track.cues.some(c=>c.end>c.at));
  }assert.ok(counts.every((n,i)=>i===0||n>counts[i-1]));
 }assert.equal(new Set(['rhythm','saber','angklung'].map(m=>makePerformance(m as MotionGameId,1).title)).size,3)
});
test('practice has all eight bamboo pitches; sixteenth bar arrangements span eight pitch lanes',()=>{
 const practice=makePerformance('angklung',1,true),track=makePerformance('angklung',1);
 assert.deepEqual(practice.cues.map(c=>c.pitch),[...bambooPitches]);assert.equal(new Set(track.cues.map(c=>c.lane)).size,8);
});
test('rhythm sound comes from a real matched input and actual authored pitch; unmatched motion is silent',()=>{
 const events:PerformanceSound[]=[],r=new PerformanceRound('rhythm',fixture('rhythm','left',69),1,e=>events.push(e));
 r.tick(.9,900);r.input(pose(965,0,0,'right','right'),.965);assert.equal(events.length,0);r.input(pose(1000,0,0,'left','left'),1);assert.equal(r.outcomes.get(0)?.grade,'perfect');assert.equal(events[0].type,'note');if(events[0].type==='note')assert.equal(events[0].note.pitch,69);r.input(pose(1020,0,0,'left','left'),1.02);assert.equal(events.length,1)
});
test('long rhythm voice starts on the leading edge and releases when pose is lost',()=>{
 const events:PerformanceSound[]=[],r=new PerformanceRound('rhythm',fixture('rhythm','up',67,true),1,e=>events.push(e));
 r.input(pose(1000,0,0,'up','up'),1);
 for(let i=1;i<21;i++){const t=1+i*.05;r.input(pose(t*1000,0,0,null,'up'),t);r.tick(t,t*1000)}
 assert.equal(r.outcomes.get(0)?.grade,'perfect');assert.equal(events[0].type,'note');assert.equal(events.at(-1)?.type,'release');
 const bad:PerformanceSound[]=[],q=new PerformanceRound('rhythm',fixture('rhythm','up',67,true),1,e=>bad.push(e));q.input(pose(1000,0,0,'up','up'),1);q.input(pose(1100,0,0,null,null),1.1);q.tick(1.4,1400);assert.equal(bad[1].type,'release');assert.equal(q.outcomes.get(0)?.grade,'miss')
});
test('angklung selection is silent, wrong pitches sound but do not score, separate seats can play independently',()=>{
 const events:PerformanceSound[]=[],r=new PerformanceRound('angklung',fixture('angklung','up',64),1,e=>events.push(e));
 r.selectPitch('A',60,.8);r.selectPitch('B',64,.8);assert.equal(events.length,0);
 r.input(pose(995,0,0,'left',null,true),.995,'A',60);assert.ok(r.activePitches.has(60));r.tick(1,1000);assert.equal(r.score,0);
 r.input(pose(1020,0,0,'right',null,true),1.02,'B',64);r.tick(1.03,1030);assert.ok(r.score>0);assert.ok(r.activePitches.has(64));assert.equal(events.filter(e=>e.type==='bamboo'&&e.action.type==='attack').length,2);
 r.tick(1.4,1400);assert.equal(r.activePitches.size,0);assert.equal(events.filter(e=>e.type==='bamboo'&&e.action.type==='release').length,2)
});
test('long bamboo note requires repeated real shake reversals, stationary phone cannot earn sustain',()=>{
 for(const repeat of [true,false]){const events:PerformanceSound[]=[],r=new PerformanceRound('angklung',fixture('angklung','up',67,true),1,e=>events.push(e));
  r.input(pose(1000,0,0,'left',null,true),1,'A',67);
  for(let i=1;i<=20;i++){const t=1+i*.05;if(i%4===0)r.input(pose(t*1000,0,0,repeat?'right':null,null,true),t,'A',67);r.tick(t,t*1000)}
  assert.equal(r.outcomes.get(0)?.grade,repeat?'perfect':'miss')
 }
});
test('new sweep tracker cuts four real spatial targets, wrong direction and diagonal cannot score',()=>{
 for(const d of ['left','right','up','down'] as const){
  const events:PerformanceSound[]=[],r=new PerformanceRound('saber',fixture('saber',d),1,e=>events.push(e));
  const axis=d==='left'||d==='right',sign=d==='left'||d==='up'?-1:1;
  for(let i=0;i<8;i++){const v=sign*(-.75+i*.21),t=.87+i*.04;r.input(pose(t*1000,axis?v:0,axis?0:v),t)}
  assert.ok(r.score>0,d);assert.equal(events.filter(e=>e.type==='cut').length,1,d)
 }
 const r=new PerformanceRound('saber',fixture('saber','left'),1,()=>{});for(let i=0;i<8;i++)r.input(pose(860+i*40,.7-i*.2,.7-i*.2),.86+i*.04);assert.equal(r.score,0);
 const teleport=new PerformanceRound('saber',fixture('saber','left'),1,()=>{});teleport.input(pose(950,.8),.95);teleport.input({...emptyInput,at:970},.97);teleport.input(pose(1000,-.8),1);assert.equal(teleport.score,0);
});
test('reset clears active instrument audio and does not award points for pause',()=>{
 const events:PerformanceSound[]=[],r=new PerformanceRound('angklung',fixture('angklung','up',64,true),1,e=>events.push(e));r.input(pose(1000,0,0,'left',null,true),1,'A',64);r.resetInput(1.1);assert.equal(r.activePitches.size,0);assert.equal(r.score,0);assert.equal(events.at(-1)?.type,'bamboo');if(events.at(-1)?.type==='bamboo')assert.equal((events.at(-1) as any).action.type,'release')
});
