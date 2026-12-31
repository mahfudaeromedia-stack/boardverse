import * as T from 'three';
import {faceNormals} from './model-controls';
import {DIE_HALF,TRAY_RADIUS,TRAY_SEGMENTS,faceUp,type DieBody,type DiceImpactKind} from './dice-tray';
import {domeMesh,DOME_BASE} from './dice-dome';
import type RAPIER from '@dimforge/rapier3d-compat';
export type ReplayImpact={at:number;kind:DiceImpactKind;strength:number};
export type RollReplay={frames:number[][];stepMs:number;durationMs:number;impacts?:ReplayImpact[]};
export type RollImpulse={power?:number;direction?:[number,number]};
let engine:Promise<typeof RAPIER>|undefined;
export function preparePhysics(){return engine??=(import('@dimforge/rapier3d-compat').then(async m=>{const r=m.default;await r.init();return r}).catch(e=>{engine=undefined;throw e}))}
export function seededRandom(seed:number){return ()=>{seed=(seed+0x6D2B79F5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x^=x+Math.imul(x^x>>>7,61|x);return ((x^x>>>14)>>>0)/4294967296}}
function secureRandom(){return seededRandom(crypto.getRandomValues(new Uint32Array(1))[0])}
function uniformQuaternion(r:()=>number){const u=r(),a=r()*2*Math.PI,b=r()*2*Math.PI;return {x:Math.sqrt(1-u)*Math.sin(a),y:Math.sqrt(1-u)*Math.cos(a),z:Math.sqrt(u)*Math.sin(b),w:Math.sqrt(u)*Math.cos(b)}}
const round=(x:number)=>Math.round(x*10000)/10000||0;
const length=(v:{x:number;y:number;z:number})=>Math.hypot(v.x,v.y,v.z);
function top(q:{x:number;y:number;z:number;w:number}){const rotation=new T.Quaternion(q.x,q.y,q.z,q.w);const value=faceUp(rotation);return {value,flatness:faceNormals[value].clone().applyQuaternion(rotation).y}}
/** Host calculates one fixed-step rigid-body trajectory. No target face, no corrective rotation. */
export async function physicalRoll(count:1|2,impulse:RollImpulse={},rng=secureRandom(),record=true){
 const R=await preparePhysics(),world=new R.World({x:0,y:-19,z:0});world.timestep=1/120;
 const material=(x:number,y:number,z:number)=>R.ColliderDesc.cuboid(x,y,z).setFriction(.55).setRestitution(.32);
 const fixed=(x:number,y:number,z:number,hx:number,hy:number,hz:number)=>world.createCollider(material(hx,hy,hz).setTranslation(x,y,z));
 const floor=fixed(0,-.3,0,TRAY_RADIUS+.3,.3,TRAY_RADIUS+.3).handle;const walls=new Map<number,{x:number;z:number}>();
 // Tangential walls form a circular 40-sided bowl, aligned with the rendered rim.
 for(let i=0;i<TRAY_SEGMENTS;i++){const a=i*Math.PI*2/TRAY_SEGMENTS,r=TRAY_RADIUS+.14,half=(TRAY_RADIUS+.28)*Math.tan(Math.PI/TRAY_SEGMENTS)+.025;walls.set(world.createCollider(material(.14,DOME_BASE/2,half).setTranslation(Math.cos(a)*r,DOME_BASE/2,Math.sin(a)*r).setRotation({x:0,y:-Math.sin(a/2),z:0,w:Math.cos(a/2)})).handle,{x:Math.cos(a),z:Math.sin(a)})}
 const cage=domeMesh(),roof=world.createCollider(R.ColliderDesc.trimesh(cage.vertices,cage.indices).setFriction(.22).setRestitution(.50)).handle;
 const power=Math.max(0,Math.min(1,Number.isFinite(impulse.power)?impulse.power!:.55));
 const velocity=()=>{const angle=rng()*Math.PI*2,speed=3.1+power*2+rng()*1.5;const dir=impulse.direction??[0,0];return {x:Math.cos(angle)*speed+T.MathUtils.clamp(dir[0],-1,1)*power,y:5.4+power*4.4+rng()*.75,z:Math.sin(angle)*speed+T.MathUtils.clamp(dir[1],-1,1)*power}};
 const spin=()=>{const theta=rng()*Math.PI*2,z=2*rng()-1,k=Math.sqrt(1-z*z),speed=9+power*9+rng()*6;return {x:k*Math.cos(theta)*speed,y:z*speed,z:k*Math.sin(theta)*speed}};
 const frames:number[][]=[],impacts:ReplayImpact[]=[];const bodies=[] as RAPIER.RigidBody[];const handles=new Map<number,number>();const events=record?new R.EventQueue(true):null;const last:Record<DiceImpactKind,number>={wall:-Infinity,floor:-Infinity,dice:-Infinity};
 try{
 for(let i=0;i<count;i++){const v=velocity();const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(count===1?0:(i===0?-1.12:1.12),1.1,0).setRotation(uniformQuaternion(rng)).setLinvel(v.x,v.y,v.z).setAngvel(spin()).setLinearDamping(.22).setAngularDamping(.36).setCcdEnabled(true).setCanSleep(true));const collider=material(DIE_HALF,DIE_HALF,DIE_HALF).setDensity(1);if(events)collider.setActiveEvents(R.ActiveEvents.COLLISION_EVENTS);handles.set(world.createCollider(collider,body).handle,i);bodies.push(body)}
 const sample=()=>frames.push(bodies.flatMap(b=>{const p=b.translation(),q=b.rotation();return [p.x,p.y,p.z,q.x,q.y,q.z,q.w].map(round)}));
 if(record)sample();let stable=0,attempt=0;
 for(let tick=1;tick<=1440;tick++){
 const velocities=events?bodies.map(b=>b.linvel()):[];
 world.step(events??undefined);
 if(events)events.drainCollisionEvents((a,b,started)=>{
  if(!started)return;const va=velocities[handles.get(a)??-1],vb=velocities[handles.get(b)??-1],v=va??vb;if(!v)return;
  const wall=walls.get(a)??walls.get(b),kind:DiceImpactKind=a===floor||b===floor?'floor':wall||a===roof||b===roof?'wall':'dice';
  const speed=kind==='floor'?Math.abs(v.y):wall?Math.abs(v.x*wall.x+v.z*wall.z):a===roof||b===roof?length(v):va&&vb?Math.hypot(va.x-vb.x,va.y-vb.y,va.z-vb.z):0,at=tick*1000/120;
  if(speed<.65||at-last[kind]<65)return;last[kind]=at;if(impacts.length<180)impacts.push({at:Math.round(at),kind,strength:Math.min(1,speed/8)})
 });
 if(record&&tick%4===0)sample();
 const settled=bodies.every(b=>length(b.linvel())<.11&&length(b.angvel())<.13&&top(b.rotation()).flatness>.985&&Math.abs(b.translation().y-DIE_HALF)<.055);
 stable=settled?stable+1:0;
 if(stable>=24&&tick%4===0){const values=bodies.map(b=>top(b.rotation()).value);return {values,replay:{frames,stepMs:1000/30,durationMs:tick*1000/120,impacts} as RollReplay,attempts:attempt}}
 // Cocked or wedged dice are physically rethrown, never assigned a face.
 if(tick%480===0&&attempt<2){attempt++;for(const b of bodies){const v=velocity();b.setLinvel({...v,y:6.4},true);b.setAngvel(spin(),true)}stable=0}
 }
 throw Error('Dadu belum mendarat rata. Silakan lempar kembali.');
 }finally{events?.free();world.free()}
}
/** Replay interpolates actual sampled poses, including the unchanged final orientation. */
export function replayPose(replay:RollReplay,elapsed:number,bodies:DieBody[]){
 const index=elapsed>=replay.durationMs?replay.frames.length-1:Math.max(0,Math.min(replay.frames.length-1,elapsed/replay.stepMs)),i=Math.floor(index),j=Math.min(i+1,replay.frames.length-1),u=index-i;
 const a=replay.frames[i],b=replay.frames[j];if(!a||!b)return;
 bodies.forEach((body,k)=>{const n=k*7;body.p.set(a[n],a[n+1],a[n+2]).lerp(new T.Vector3(b[n],b[n+1],b[n+2]),u);body.q.set(a[n+3],a[n+4],a[n+5],a[n+6]).normalize();if(u>0&&i!==j)body.q.slerp(new T.Quaternion(b[n+3],b[n+4],b[n+5],b[n+6]).normalize(),u)});
}
