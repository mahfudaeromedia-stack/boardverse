import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import * as T from 'three';
import {livingScenes,motionWorld} from '../packages/games/living-worlds';
import {arenaArchitecture,angklungModel,starbladeHilt} from '../apps/web/src/arena-models-v070';

test('three navigable worlds, each currently playable game is routed once',()=>{
 assert.deepEqual(livingScenes.home.portals.map(p=>p.id),['classic','motion','music']);
 assert.deepEqual(livingScenes.classic.portals.map(p=>p.id),['ludo','snakes','property']);
 assert.deepEqual(livingScenes.tabletop.portals.map(p=>p.id),['congklak','checkers','domino','labyrinth']);
 assert.deepEqual(livingScenes.playground.portals.map(p=>p.id),['bekel','gasing','marbles','engklek']);
 assert.deepEqual(livingScenes.strategy.portals.map(p=>p.id),['dam','chess','tower','carrom']);
 assert.deepEqual(livingScenes.motion.portals.map(p=>p.id),['saber','spin-clash','sports']);
 assert.deepEqual(livingScenes.sports.portals.map(p=>p.id),['strike','arrow','hoop','ocean']);
 assert.deepEqual(livingScenes.adventure.portals.map(p=>p.id),['punch','racer','shuttle']);
 assert.deepEqual(livingScenes.music.portals.map(p=>p.id),['rhythm','angklung','drum']);
 assert.equal(motionWorld('saber'),'motion');assert.equal(motionWorld('rhythm'),'music');assert.equal(motionWorld('angklung'),'music');
});
test('all nine native scene assets are valid WebP files and portal regions stay inside image',()=>{
 const ids=new Set<string>();for(const scene of Object.values(livingScenes)){
  const path='assets'+scene.image;assert.ok(existsSync(path),path);const bytes=readFileSync(path);
  assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.ok(bytes.length>100_000);
  const centers=new Set<number>();
  for(const p of scene.portals){assert.ok(p.x-p.width/2>=0&&p.x+p.width/2<=100,p.id);assert.ok(p.y-p.height*.1>=0&&p.y+p.height*.9<=100,p.id);assert.ok(!centers.has(p.x));centers.add(p.x);ids.add(p.id)}
 }
 assert.equal(ids.size,31);
});
test('all eight Angklung pitch models have distinct progressively shorter geometry',()=>{
 const names=new Set<string>(),heights:number[]=[];
 for(let i=0;i<8;i++){const g=angklungModel(i);names.add(g.name);const size=new T.Box3().setFromObject(g).getSize(new T.Vector3());heights.push(size.y);assert.ok(size.x>.65&&size.x<.85);assert.ok(g.children.length>20)}
 assert.equal(names.size,8);assert.ok(heights.every((h,i)=>i===0||h<heights[i-1]));
});
test('starblade hilt remains behind gameplay grip along local Y with no visual collision expansion',()=>{
 const g=starbladeHilt(),box=new T.Box3().setFromObject(g);assert.ok(box.min.y<-.3);assert.ok(box.max.y<.05);assert.ok(box.max.x<.16);assert.ok(g.children.length>=10);
});
test('architectures are unique original 3D scenes, with floor, rib structure and animated orbital accents',()=>{
 const a=arenaArchitecture('saber'),b=arenaArchitecture('rhythm'),c=arenaArchitecture('angklung');
 for(const w of [a,b,c]){const size=new T.Box3().setFromObject(w.group).getSize(new T.Vector3());assert.ok(size.x>=10&&size.z>=50);assert.ok(w.group.userData.authoredMeshCount>45);assert.ok(w.group.children.length<40)}
 const ring=a.group.children.find(o=>o instanceof T.Mesh&&o.geometry instanceof T.TorusGeometry)!;assert.ok(ring);a.update(2);assert.notEqual(ring.rotation.z,0);
 assert.notEqual(a.group.userData.authoredMeshCount,b.group.userData.authoredMeshCount);assert.notEqual(b.group.userData.authoredMeshCount,c.group.userData.authoredMeshCount);
});
