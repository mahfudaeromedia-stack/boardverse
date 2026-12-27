import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PerformanceAudio} from '../apps/web/src/performance-audio-v070';
import {compileScore,sampleRateFor} from '../packages/games/score-v070';
import type {PerformanceTrack} from '../packages/games/performance-v070';
// A deterministic Web Audio adapter checks scheduled calls, not audible output.
class Param{value=0;setValueAtTime(v:number){this.value=v}exponentialRampToValueAtTime(v:number){this.value=v}linearRampToValueAtTime(v:number){this.value=v}setTargetAtTime(v:number){this.value=v}cancelAndHoldAtTime(){}cancelScheduledValues(){}}
class FakeNode{
 gain=new Param();frequency=new Param();Q=new Param();playbackRate=new Param();threshold=new Param();knee=new Param();ratio=new Param();attack=new Param();release=new Param();buffer:unknown;loop=false;loopStart=0;loopEnd=0;type='';onended:unknown;starts:number[]=[];stops:number[]=[];
 connect(){return this}disconnect(){}start(at:number){this.starts.push(at)}stop(at:number){this.stops.push(at)}
}
function fakeContext(){const oscillators:FakeNode[]=[],buffers:FakeNode[]=[],ctx={currentTime:10,sampleRate:48000,destination:new FakeNode(),createGain:()=>new FakeNode(),createDynamicsCompressor:()=>new FakeNode(),createBuffer:(_channels:number,n:number)=>({getChannelData:()=>new Float32Array(n)}),createBiquadFilter:()=>new FakeNode(),createOscillator:()=>{const n=new FakeNode();oscillators.push(n);return n},createBufferSource:()=>{const n=new FakeNode();buffers.push(n);return n},decodeAudioData:async()=>({duration:.7291666666666666})};return {ctx,oscillators,buffers}}
function track():PerformanceTrack{const score=compileScore({title:'Smoke test',tempos:[{tick:0,bpm:120}],endTick:1920,notes:[{id:'back',tick:0,length:240,pitch:48,velocity:.6,part:'backing',instrument:'bass'},{id:'melody',tick:480,length:960,pitch:64,velocity:.75,part:'player',instrument:'lead'}]});return {title:score.title,duration:score.duration,score,cues:[]}}
test('active Web Audio renderer schedules only backing before user action, releases a played note and stops on pause',()=>{
 const original=(globalThis as any).window;let callback:()=>void=()=>{};(globalThis as any).window={setInterval:(fn:()=>void)=>{callback=fn;return 1},clearInterval:()=>{},setTimeout:(fn:()=>void)=>{fn();return 1}};
 try{const {ctx,oscillators}=fakeContext(),t=track(),a=new PerformanceAudio(ctx as any,t);a.start();assert.equal(oscillators.length,2);assert.ok(Math.abs(oscillators[0].starts[0]-10.12)<1e-8);ctx.currentTime=10.62;callback();assert.equal(oscillators.length,2);
  a.sound({type:'note',note:t.score.cues[0],hold:true,time:.5});assert.equal(oscillators.length,5);assert.ok(oscillators.slice(2).every(o=>o.starts[0]>=10.62));ctx.currentTime=10.8;a.sound({type:'release',id:'melody',time:.68});assert.ok(oscillators.slice(2).every(o=>o.stops.length===2));a.pause();assert.equal(a.transport.playing,false);a.dispose()
 }finally{(globalThis as any).window=original}
});
test('live bamboo renderer loads the sample and plays separate looped voices at selected pitch ratios',async()=>{
 const originalWindow=(globalThis as any).window,originalFetch=globalThis.fetch;(globalThis as any).window={setInterval:()=>1,clearInterval:()=>{},setTimeout:(fn:()=>void)=>{fn();return 1}};
 const meta=JSON.parse(readFileSync('assets/audio/instruments/angklung-sustain.json','utf8'));globalThis.fetch=async(input:any)=>new Response(String(input).endsWith('.json')?JSON.stringify(meta):readFileSync('assets/audio/instruments/angklung-sustain.wav'));
 try{const {ctx,buffers}=fakeContext(),a=new PerformanceAudio(ctx as any,track());await a.prepare(true);a.start();assert.equal(buffers.length,0);
  a.sound({type:'bamboo',action:{type:'attack',seat:'A',pitch:60,at:.5}});a.sound({type:'bamboo',action:{type:'attack',seat:'B',pitch:72,at:.5}});
  assert.equal(buffers.length,2);assert.ok(buffers.every(b=>b.loop));assert.equal(buffers[0].playbackRate.value,sampleRateFor(60,meta.rootPitch));assert.equal(buffers[1].playbackRate.value,sampleRateFor(72,meta.rootPitch));
  a.sound({type:'bamboo',action:{type:'release',seat:'A',pitch:60,at:.7}});assert.equal(buffers[0].stops.length,1);assert.equal(buffers[1].stops.length,0);a.pause();assert.equal(buffers[1].stops.length,1);a.dispose()
 }finally{(globalThis as any).window=originalWindow;globalThis.fetch=originalFetch}
});

import {drumTrack,drumHit,newDrum} from '../packages/games/motion-adventure';
test('Drum Nation actual player attacks route kick and tom to resonant voices and snare/hat to separate noise voices',()=>{
 const original=(globalThis as any).window;(globalThis as any).window={setInterval:()=>1,clearInterval:()=>{},setTimeout:(fn:()=>void)=>{fn();return 1}};
 try{const {ctx,oscillators,buffers}=fakeContext(),t=drumTrack(1),a=new PerformanceAudio(ctx as any,t);a.start();const o=oscillators.length,b=buffers.length;let s=newDrum();
 for(let lane=0;lane<4;lane++){const time=.4+lane*.2;ctx.currentTime=10.12+time;const result=drumHit(s,t,lane as 0|1|2|3,time);s=result.state;a.sound({type:'note',note:result.note!,hold:false,time})}
 assert.equal(oscillators.length-o,2);assert.equal(buffers.length-b,2);assert.deepEqual(oscillators.slice(o).map(n=>n.frequency.value),[42,105]);a.pause();assert.equal(a.transport.playing,false);a.dispose();
 }finally{(globalThis as any).window=original}
});
