import assert from 'node:assert/strict';
import * as T from 'three';
import {createGuardianScene} from './guardian-cinematic.mjs';
import {makeMotionRenderer,shutterAngle,trailProfile} from './motion-render.mjs';
import {makeElementVfx} from './elemental-vfx.mjs';
import {ELEMENTS,applyReaction,updateCombat} from './combat.mjs';
import {createMatch,DT,activateSkill,step} from './physics.mjs';
import {height} from './arena.mjs';
let n=0;function pass(s){n++;console.log('PASS',s)}
for(const k of Object.keys(ELEMENTS)){
 const g=createGuardianScene(k),before=[],after=[];g.update(.1,.05,16/9);g.actor.root.updateMatrixWorld(true);g.actor.root.traverse(o=>{if(o.isMesh){before.push(o.matrixWorld.elements.slice());assert(o.geometry.attributes.position.array.every(Number.isFinite));}});
 g.update(.9,.65,16/9);g.actor.root.updateMatrixWorld(true);g.actor.root.traverse(o=>{if(o.isMesh)after.push(o.matrixWorld.elements.slice())});assert(before.length>=40,k+' only '+before.length);assert(after.some((m,i)=>m.some((v,j)=>Math.abs(v-before[i][j])>.01)));assert(after.every(m=>m.every(Number.isFinite)));assert(g.camera.position.toArray().every(Number.isFinite));g.dispose();pass(k+' articulated guardian: '+before.length+' meshes; pose changes');
}
assert(shutterAngle(140)>shutterAngle(12));assert(trailProfile(40,120,true).travel>trailProfile(3,10,true).travel);pass('rotation and translation effect parameters independently follow omega/speed');
{
 const scene=new T.Scene(),root=new T.Group(),lean=new T.Group(),group=new T.Group();scene.add(group);group.add(lean);lean.add(root);for(const name of ['Impact_Ring','Energy_Core','Weight_Disc']){const q=new T.Group();q.name=name;q.add(new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial()));root.add(q)}const motion=makeMotionRenderer(scene,()=> 'high');motion.attach({root,lean,group},0,0xff8822);const p={id:0,omega:140,vx:40,vy:0,active:true};for(let i=0;i<20;i++){group.position.x+=.6;root.rotation.y+=1.7;motion.update([p],1/60,true,true)}assert(scene.children.length===2);motion.update([p],0,true,false);motion.detach();assert(scene.children.length===1);pass('motion ghosts and trail update + detach cleanup');
}
for(const k of Object.keys(ELEMENTS)){
 const s=createMatch([{element:k},{element:'titan'}],'gravity',{mode:'elemental'}),[a,b]=s.players;a.x=0;a.y=0;b.x=7;b.y=0;b.vx=5;b.vy=0;a.charge=100;let events=[];
 if(k==='volt')applyReaction(s,a,b,1,e=>events.push(e));else activateSkill(s,0);assert(b.reaction?.kind===k,k);
 const v=[b.vx,b.vy,b.omega];for(let i=0;i<36;i++){s.time+=DT;updateCombat(s,DT,e=>events.push(e))}assert.notDeepEqual([b.vx,b.vy,b.omega],v);s.resultLocked=true;updateCombat(s,DT,()=>{});assert.equal(b.reaction,null);pass(k+' timed physical reaction distinct from collision');
}
{
 const scene=new T.Scene(),vfx=makeElementVfx(scene,(x,z)=>height('gravity',x,z));
 for(const k of Object.keys(ELEMENTS)){const p={id:0,element:'inferno',active:true,x:3,y:6,vx:12,vy:2,reaction:{kind:k,source:1,start:0,until:1.4,power:1}},m={rules:{mode:'elemental'},players:[p],time:.4,resultLocked:false};vfx.update(m,.02);let shader=false;scene.traverse(o=>{if(o.material?.isShaderMaterial)shader=true;});assert(shader,k);vfx.clear()}
 pass('six target-linked shader reaction envelopes and cleanup');
}
console.log(n+' quality checks');
