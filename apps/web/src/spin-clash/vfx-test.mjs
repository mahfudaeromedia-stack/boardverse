import assert from 'node:assert/strict';
import * as T from 'three';
import {makeElementVfx} from './elemental-vfx.mjs';
import {ELEMENTS} from './combat.mjs';
import {height} from './arena.mjs';
const scene=new T.Scene(),h=(x,z)=>height('gravity',x,z),vfx=makeElementVfx(scene,h);
for(const element of Object.keys(ELEMENTS)){
 const p={id:0,element,active:true,x:8,y:4,vx:12,vy:4,skill:{element,power:1.45}};
 const match={rules:{mode:'elemental'},players:[p],time:.5,resultLocked:false};
 vfx.handle({kind:'skill',element,x:p.x,y:p.y});vfx.handle({kind:'skillHit',element,x:3,y:2});
 for(let i=0;i<20;i++){match.time+=.016;vfx.update(match,.016);p.x+=.02;}
 let meshes=0;scene.traverse(o=>{if(o.isMesh){meshes++;const position=o.geometry.attributes.position;assert(position.array.every(Number.isFinite),element);assert(Number.isFinite(o.position.y))}});assert(meshes>=8,element);
 p.skill=null;match.resultLocked=true;vfx.update(match,.016);vfx.clear();assert.equal(scene.children[0].children.length,1);console.log('PASS scene geometry, updates and cleanup:',element);
}
const classic={rules:{mode:'classic'},players:[{active:true}],time:0,resultLocked:false};vfx.update(classic,.1);assert.equal(scene.children[0].children.length,1);console.log('PASS classic has no elemental effect geometry');
