import test from 'node:test';
import assert from 'node:assert/strict';
import {compileScore,ScoreTransport,BackingScheduler,AngklungInput,NoteJudge,bambooPitches,midiHz,sampleRateFor,type Score,type InstrumentAction} from '../packages/games/score-v070';
import {SweepTracker} from '../packages/games/sweep-v070';
// Synthetic test events, not a track for public gameplay.
const fixture:Score={title:'Timing fixture',tempos:[{tick:0,bpm:120},{tick:960,bpm:60}],endTick:1920,notes:[
 {id:'accompaniment',tick:0,length:240,pitch:48,velocity:.5,part:'backing',instrument:'bass'},
 {id:'player-a',tick:480,length:960,pitch:60,velocity:.8,part:'player',instrument:'angklung',seat:'A'},
 {id:'player-b',tick:960,length:480,pitch:67,velocity:.8,part:'player',instrument:'angklung',seat:'B'},
 {id:'backing-2',tick:1440,length:120,pitch:48,velocity:.5,part:'backing',instrument:'bass'}
]};
test('tempo change preserves actual note length and exact cue timing',()=>{const s=compileScore(fixture);assert.equal(s.duration,3);assert.equal(s.cues[0].at,.5);assert.equal(s.cues[0].end,2);assert.equal(s.cues[1].at,1);assert.equal(s.cues[1].end,2)});
test('invalid tempo, duplicate IDs or unsupported bamboo pitch fail before playback',()=>{assert.throws(()=>compileScore({...fixture,tempos:[{tick:20,bpm:120}]}));assert.throws(()=>compileScore({...fixture,notes:[fixture.notes[0],fixture.notes[0]]}));assert.throws(()=>compileScore({...fixture,notes:[{...fixture.notes[1],pitch:61}]}))});
test('audio transport freezes on pause and resumes with stable time mapping',()=>{let now=10;const t=new ScoreTransport(3,()=>now);t.start();assert.equal(t.time,0);now=11.12;assert.ok(Math.abs(t.time-1)<1e-8);t.pause();now=30;assert.ok(Math.abs(t.time-1)<1e-8);t.resume(0);now=31;assert.ok(Math.abs(t.time-2)<1e-8);t.stop();assert.equal(t.time,0)});
test('scheduler never auto-sounds player notes or emits a note twice',()=>{let now=10;const t=new ScoreTransport(3,()=>now),q=new BackingScheduler(compileScore(fixture),t),heard:string[]=[];t.start(0,.1);q.reset();for(let i=0;i<27;i++){now=10+i*.1;q.schedule(now,n=>heard.push(n.id));q.schedule(now,n=>heard.push(n.id))}assert.deepEqual(heard,['accompaniment','backing-2'])});
test('eight chromatic MIDI mapped diatonic pitches, correct octave and playback ratio',()=>{assert.equal(new Set(bambooPitches).size,8);assert.equal(midiHz(69),440);assert.equal(sampleRateFor(72,60),2);assert.ok(Math.abs(midiHz(60)-261.625565)<.001)});
test('angklung shakes sound selected pitch; no sound on selection, stop on silence and pitch change',()=>{const events:InstrumentAction[]=[];const g=new AngklungInput(a=>events.push(a));g.assign('A',60,0);g.assign('B',67,0);assert.equal(events.length,0);g.shake('A',.1);g.shake('A',.2);g.shake('B',.25);g.tick(.53);g.assign('B',72,.6);g.shake('B',.65);g.disconnect('B',.75);assert.deepEqual(events.map(e=>[e.type,e.seat,e.pitch]),[['attack','A',60],['attack','B',67],['release','A',60],['release','B',67],['attack','B',72],['release','B',72]])});
test('wrong pitch, wrong seat and duplicate hit do not score',()=>{const j=new NoteJudge(compileScore(fixture));assert.equal(j.hit('B',60,.5),null);assert.equal(j.hit('A',67,.5),null);assert.equal(j.hit('A',60,.1),null);assert.equal(j.hit('A',60,.51)?.id,'player-a');assert.equal(j.hit('A',60,.52),null);assert.equal(j.hit('B',67,1)?.id,'player-b')});
test('sweep recognizes all four axes once per continuous movement',()=>{for(const [dx,dy,d] of [[-.12,0,'left'],[.12,0,'right'],[0,-.12,'up'],[0,.12,'down']] as const){const s=new SweepTracker(),hits=[];for(let i=0;i<7;i++){const v=s.sample({x:dx*i,y:dy*i,at:i*25,valid:true});if(v.sweep)hits.push(v.sweep.direction)}assert.deepEqual(hits,[d])}});
test('diagonal, static jitter, stale sample, reacquisition and teleport do not trigger swings',()=>{const s=new SweepTracker();for(let i=0;i<5;i++)assert.equal(s.sample({x:i*.10,y:i*.10,at:i*25,valid:true}).sweep,null);assert.equal(s.sample({x:-1,y:0,at:125,valid:true}).sweep,null);assert.equal(s.sample({x:1,y:0,at:600,valid:true}).sweep,null);assert.equal(s.sample({x:0,y:0,at:599,valid:true}).sweep,null);s.sample({x:0,y:0,at:610,valid:false});assert.equal(s.sample({x:-1,y:0,at:620,valid:true}).sweep,null);for(let i=0;i<8;i++)assert.equal(s.sample({x:-.99+(.005*(i%2)),y:0,at:645+i*25,valid:true}).sweep,null)});

import {SustainedNoteJudge} from '../packages/games/score-v070';
test('long notes require continuous played pitch, not a single early shake',()=>{
 const score=compileScore(fixture),j=new SustainedNoteJudge(score),g=new AngklungInput(e=>j.event(e));
 g.assign('A',60,0);g.assign('B',67,0);
 for(let i=0;i<=15;i++){const t=.5+i*.1;g.shake('A',t);if(i===5)g.shake('B',t);g.tick(t);j.tick(t)}
 g.tick(2.01);j.tick(2.01);
 assert.equal(j.outcomes.get('player-a')?.grade,'hit');
 assert.equal(j.outcomes.get('player-b')?.grade,'miss');
 assert.ok((j.outcomes.get('player-b')?.coverage??1)<.5);
});
