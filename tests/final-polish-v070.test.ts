import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {AdaptiveHandFilter,relaySampleTime} from '../packages/games/motion-quality';
import {SportGesture} from '../packages/games/motion-sports';
import {sportWave,type SportEffect} from '../packages/engines/sport-sfx';
test('batched relay events retain sample intervals instead of identical arrival time',()=>{
 const earlier=relaySampleTime(1000,1200,800),later=relaySampleTime(1130,1200,800);
 assert.equal(earlier,600);assert.equal(later,730);assert.equal(later!-earlier!,130);
 assert.equal(relaySampleTime(1000,1600,800),null);assert.equal(relaySampleTime(undefined,1200,800),null);
 const g=new SportGesture();assert.equal(g.sample('strike',{x:0,y:.55,at:earlier!,valid:true}),null);
 assert.ok(g.sample('strike',{x:0,y:-.55,at:later!,valid:true}));
});
test('hand jitter is attenuated, deliberate movement follows quickly and reset does not bridge loss',()=>{
 const f=new AdaptiveHandFilter();assert.deepEqual(f.sample({x:0,y:0},0),{x:0,y:0});
 const jitter=f.sample({x:.03,y:.02},33)!;assert.ok(jitter.x<.018&&jitter.y<.012);
 const motion=f.sample({x:.65,y:0},66)!;assert.ok(motion.x>.55);
 f.reset();assert.deepEqual(f.sample({x:-.8,y:.9},500),{x:-.8,y:.9});
 assert.equal(f.sample({x:NaN,y:0},510),null);
 assert.deepEqual(f.sample({x:1,y:-1},600),{x:1,y:-1});
});
test('sports physical sounds are bounded, distinct and tapered to avoid clipping at edges',()=>{
 const names:SportEffect[]=['roll','pins','release','target','swish','splash','reel','pad','barrier','shuttle'];const signatures=new Set<string>();
 for(const kind of names){const p=sportWave(kind,48000);assert.ok(p.length>2000);assert.ok(p.every(v=>Number.isFinite(v)&&Math.abs(v)<=.941));assert.equal(p[0],0);assert.ok(Math.abs(p.at(-1)!)<1e-8);signatures.add(p.length+':'+p.slice(100,120).join(','))}assert.equal(signatures.size,names.length);
});
test('release service worker precaches manifest-listed lazy chunks, caches navigation under shell and bypasses API',async()=>{
 const handlers:Record<string,Function>={},stored=new Map<string,Response>(),added:string[]=[];
 const cache={put:async(k:any,v:Response)=>{stored.set(typeof k==='string'?k:k.url,v)},match:async(k:any)=>stored.get(typeof k==='string'?k:k.url),addAll:async(paths:string[])=>{added.push(...paths)},add:async(p:string)=>{added.push(p)}};
 const calls:string[]=[];const fakeFetch=async(k:any)=>{const path=typeof k==='string'?k:k.url;calls.push(path);return path==='/playverse-build.json'?new Response(JSON.stringify(['/assets/MotionGames-test.js','/assets/ClassicExpansion-test.css']),{headers:{'Content-Type':'application/json'}}):new Response('<script src="/assets/index-test.js"></script>',{headers:{'Content-Type':'text/html'}})};
 vm.runInNewContext(readFileSync('assets/sw.js','utf8'),{self:{addEventListener:(n:string,f:Function)=>handlers[n]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true},fetch:fakeFetch,URL,Response,location:{origin:'https://playverse.test'}});
 let job:Promise<unknown>|undefined;handlers.install({waitUntil:(p:Promise<unknown>)=>job=p});await job;assert.ok(added.includes('/assets/index-test.js'));assert.ok(added.includes('/assets/MotionGames-test.js'));assert.ok(added.includes('/assets/ClassicExpansion-test.css'));
 let intercepted=false;handlers.fetch({request:{url:'https://playverse.test/api/boardverse/motion/poll',method:'GET'},respondWith:()=>{intercepted=true}});assert.equal(intercepted,false);
 handlers.fetch({request:{url:'https://playverse.test/?motion=123456',method:'GET',mode:'navigate'},respondWith:(p:Promise<unknown>)=>job=p});await job;assert.ok(stored.has('/'));assert.ok(!stored.has('https://playverse.test/?motion=123456'));
});
