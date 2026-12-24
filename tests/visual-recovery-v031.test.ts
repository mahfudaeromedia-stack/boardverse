import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Vector3,Mesh,TorusGeometry} from 'three';
import {ludoPoint,square,snakes,ladders,propertyTiles} from '../packages/games/boards';
import {boardDetail} from '../packages/engines/world-detail';
import {approvedSnakeCurve,approvedSnakes,approvedLadders,jungleDock} from '../packages/engines/jungle-layout';
import {propertyPhoto,specialPhoto,configurePropertyArt} from '../packages/engines/property-art';
import {cards} from '../packages/game-core/cards';
test('all 16 Ludo sockets in every theme coincide with the actual pawn coordinates',()=>{
 for(const theme of ['royal','classic-ludo','galactic'] as const){
  const g=boardDetail(theme,15);g.updateMatrixWorld(true);const centers:Vector3[]=[];
  g.traverse(o=>{if(o instanceof Mesh&&o.geometry instanceof TorusGeometry)centers.push(o.getWorldPosition(new Vector3()))});
  for(let seat=0;seat<4;seat++)for(let j=0;j<4;j++){const p=ludoPoint(seat,-1,j);assert.ok(centers.some(c=>Math.abs(c.x-(p.x+.5-7.5))<1e-6&&Math.abs(c.z-(p.y+.5-7.5))<1e-6),theme+' seat '+seat+' piece '+j)}
 }
});
test('approved Jungle route coordinates equal the live rule tables and the 100 finish is untouched',()=>{
 assert.deepEqual(Object.fromEntries(approvedSnakes),snakes);
 assert.deepEqual(Object.fromEntries(approvedLadders),ladders);
 for(const [a,b] of approvedSnakes){const start=square(a),end=square(b),pts=approvedSnakeCurve(start,end);assert.deepEqual(pts[0],start);assert.ok(Math.hypot(pts.at(-1)!.x-end.x,pts.at(-1)!.y-end.y)<1e-9);assert.ok(pts.some((p,i)=>i>0&&i<40&&Math.abs((p.x-start.x)*(end.y-start.y)-(p.y-start.y)*(end.x-start.x))>.02))}
 assert.equal(snakes[100],undefined);
});
test('Jungle dice docks correspond to all players, remain off the board and are distinct',()=>{
 for(let n=2;n<=6;n++){const ds=Array.from({length:n},(_,i)=>jungleDock(i,n));assert.equal(new Set(ds.map(d=>Math.round(d.x*100)+','+Math.round(d.z*100))).size,n);assert.ok(ds.every(d=>Math.max(Math.abs(d.x),Math.abs(d.z))>4.6));}
});
test('every property image and every card illustration resolves to Vite-provided asset URLs',()=>{
 const assets=Object.fromEntries(['indonesia','world','metro','special'].map(t=>[t+'.webp','/assets/'+t+'-hashed.webp']));
 try {configurePropertyArt(assets);for(const theme of ['indonesia','world','metro'] as const){for(const [i,tile] of propertyTiles(theme).entries())if(tile.kind==='property')assert.equal(propertyPhoto(theme,i)?.url,assets[theme+'.webp']);}
 for(const deck of ['chance','fund'] as const){assert.equal(cards[deck].length,16);for(const card of cards[deck])assert.equal(specialPhoto(card.icon)?.url,assets['special.webp'],card.title)}
 }finally{configurePropertyArt({})}
});
test('recovery art is shipped as source imports instead of relying on undeployed public paths',()=>{
 const s=readFileSync('packages/engines/recovery-assets.ts','utf8');for(const file of ['castle.glb','oak.glb','palm.glb','monument.glb','temple.glb','traditional-house.glb','gate.glb','indonesia.webp','world.webp','metro.webp','special.webp']){assert.ok(existsSync('packages/engines/recovery-assets/'+file));assert.ok(s.includes(file+'?url'));} 
 const scene=readFileSync('packages/engines/scene.ts','utf8');assert.ok(scene.includes('acquireForest(renderer,state.players.length)'));assert.ok(readFileSync('packages/engines/scene-resources.ts','utf8').includes('buildApprovedJungle(renderer,players)'));assert.ok(scene.includes('if(state.config.game===\'snakes\'&&!jungle)classicPaths()'));
});

test('the 60 previously prepared reference photographs resolve one-to-one to property tiles',()=>{const assets:Record<string,string>={};for(const theme of ['indonesia','world','metro'])for(let i=0;i<20;i++){const file=theme+'/'+String(i).padStart(2,'0')+'.jpg';assert.ok(existsSync('packages/engines/recovery-assets/cities/'+file));assets['city/'+file]='/assets/'+file}try{configurePropertyArt(assets);for(const theme of ['indonesia','world','metro'] as const){const photos=propertyTiles(theme).map((_,i)=>propertyPhoto(theme,i)).filter(p=>p!==null);assert.equal(photos.length,20);assert.equal(new Set(photos.map(p=>p.url)).size,20);assert.ok(photos.every(p=>p.direct));}}finally{configurePropertyArt({})}});
test('actual restored Forest scene builds geometry and textures without a demo game state',async()=>{
 const {buildApprovedJungle}=await import('../packages/engines/approved-jungle');
 const {Box3}=await import('three');
 const old=globalThis.document;
 const ctx=new Proxy({}, {get:(_,key)=>key==='createLinearGradient'?()=>({addColorStop(){}}):()=>{},set:()=>true});
 Object.defineProperty(globalThis,'document',{value:{createElement:()=>({width:0,height:0,getContext:()=>ctx})},configurable:true,writable:true});
 try{
  const g=buildApprovedJungle({capabilities:{getMaxAnisotropy:()=>8}},4);
  const bounds=new Box3().setFromObject(g);assert.ok(bounds.min.x<-20&&bounds.max.x>20,'forest terrain spans beyond the board');
  let meshes=0,textured=0;g.traverse((o:any)=>{if(o instanceof Mesh){meshes++;if(o.material?.map)textured++;}});
  assert.ok(meshes>30);assert.ok(textured>=1,'numbered board texture');
 }finally{if(old===undefined)Reflect.deleteProperty(globalThis,'document');else Object.defineProperty(globalThis,'document',{value:old,configurable:true,writable:true})}
});
