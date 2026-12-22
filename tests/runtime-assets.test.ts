import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Box3,Vector3,Mesh} from 'three';
import {advanceFrame,smoothstep} from '../packages/engines/animation-clock';
import {square} from '../packages/games/boards';
const files=['snakes/jungle/board.glb','ludo/royal/castle.glb','property/indonesia/temple.glb','property/indonesia/monument.glb','shared/models/pawn.glb','shared/models/oak.glb','shared/models/palm.glb','property/indonesia/traditional-house.glb','property/indonesia/gate.glb'];
test('frame clock never teleports after a long frame',()=>{assert.equal(advanceFrame(0,5000,390),40);assert.equal(advanceFrame(380,1000,390),390);assert.equal(advanceFrame(10,-1,390),10);let t=0,frames=0;while(t<390){t=advanceFrame(t,10000,390);frames++}assert.equal(frames,10);assert.equal(smoothstep(0),0);assert.equal(smoothstep(1),1)});
test('Start placed on authored jungle platform, outside cells',()=>{const p=square(0);assert.equal(p.x,-1.4);assert.equal(p.y,8.9);assert.notDeepEqual(p,square(1));assert.ok(p.x<0)});
test('all runtime GLBs parse with Three GLTFLoader; static jungle has no demo pieces',async()=>{
 for(const file of files){
  const data=await readFile(new URL('../assets/'+file,import.meta.url));
  const buf=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength) as ArrayBuffer;
  const gltf=await new GLTFLoader().parseAsync(buf,'');
  const bounds=new Box3().setFromObject(gltf.scene);assert.ok(bounds.getSize(new Vector3()).length()>0);
  let meshes=0;gltf.scene.traverse(o=>{if(o instanceof Mesh){meshes++;if(file.startsWith('snakes'))assert.ok(!o.name.toLowerCase().includes('pawn')&&!o.name.toLowerCase().includes('dice'))}});
  assert.ok(meshes>0,file);if(file.startsWith('snakes')){assert.ok(meshes<95,'batched static mesh primitives');assert.ok(bounds.min.x<-6);assert.ok(bounds.max.x>6)}
 }
});
