import * as T from 'three';
import {faceNormals} from './model-controls';
/** Visual physics only. Game engine remains sole source of official die values. */
export const ROLL_MS=2100,REVEAL_MS=1500;
export const TRAY_X=2.52,TRAY_Z=1.62,DIE_HALF=.58;
const UP=new T.Vector3(0,1,0);
export type DieBody={p:T.Vector3;v:T.Vector3;q:T.Quaternion;w:T.Vector3};
export function faceUp(q:T.Quaternion){return Object.keys(faceNormals).map(Number).reduce((a,b)=>faceNormals[b].clone().applyQuaternion(q).y>faceNormals[a].clone().applyQuaternion(q).y?b:a,1)}
export function faceOrientation(face:number,yaw=0){return new T.Quaternion().setFromAxisAngle(UP,yaw).multiply(new T.Quaternion().setFromUnitVectors(faceNormals[face]??faceNormals[1],UP))}
const extent=(q:T.Quaternion,axis:'x'|'y'|'z')=>DIE_HALF*(Math.abs(new T.Vector3(1,0,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,1,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,0,1).applyQuaternion(q)[axis]));
export class TrayPhysics{
 bodies:DieBody[];elapsed=0;private final:{p:T.Vector3;q:T.Quaternion;fromP:T.Vector3;fromQ:T.Quaternion}[]|null=null;
 constructor(count:number,private rng:()=>number=Math.random){this.bodies=Array.from({length:count},(_,i)=>({p:new T.Vector3(count===1?0:i===0?-1:1,DIE_HALF,0),v:new T.Vector3(),q:faceOrientation(1),w:new T.Vector3()}))}
 launch(){this.final=null;this.elapsed=0;for(const [i,b] of this.bodies.entries()){const sign=i===0?1:-1;b.v.set(sign*(3.2+this.rng()*1.8),3+this.rng()*1.8,(this.rng()-.5)*5);b.w.set(6+this.rng()*8,5+this.rng()*6,sign*(5+this.rng()*8));b.p.y=Math.max(b.p.y,.8)}}
 shake(power:number){for(const b of this.bodies){b.v.x+=(this.rng()-.5)*5*power;b.v.z+=(this.rng()-.5)*5*power;b.v.y=Math.max(b.v.y,2+power*2.5);b.w.add(new T.Vector3((this.rng()-.5)*16,5*power,(this.rng()-.5)*16));b.v.clampLength(0,8);b.w.clampLength(0,22)}}
 /** Small fixed steps, gravity, wall/floor restitution, friction, equal-mass collisions. */
 step(dt:number){for(const b of this.bodies){b.v.y-=15*dt;b.p.addScaledVector(b.v,dt);const speed=b.w.length();if(speed>.001)b.q.premultiply(new T.Quaternion().setFromAxisAngle(b.w.clone().normalize(),speed*dt)).normalize();
  const floor=extent(b.q,'y');if(b.p.y<floor){b.p.y=floor;if(b.v.y<0)b.v.y=-b.v.y*.43;if(b.v.y<.35)b.v.y=0;b.v.x*=Math.exp(-3.6*dt);b.v.z*=Math.exp(-3.6*dt);b.w.multiplyScalar(Math.exp(-2.7*dt))}
  for(const axis of ['x','z'] as const){const limit=(axis==='x'?TRAY_X:TRAY_Z)-extent(b.q,axis);if(Math.abs(b.p[axis])>limit){const sign=Math.sign(b.p[axis]);b.p[axis]=sign*limit;if(b.v[axis]*sign>0){b.v[axis]*=-.68;b.w.add(new T.Vector3(axis==='z'?sign*2:0,.7,axis==='x'?-sign*2:0))}}}
  b.v.multiplyScalar(Math.exp(-.45*dt));b.w.multiplyScalar(Math.exp(-.48*dt));b.p.y=Math.min(2.8,b.p.y)}
 if(this.bodies.length===2){const [a,b]=this.bodies,d=b.p.clone().sub(a.p),dist=d.length(),min=1.23;if(dist<min&&dist>.0001){const n=d.divideScalar(dist),push=(min-dist)/2;a.p.addScaledVector(n,-push);b.p.addScaledVector(n,push);const approach=b.v.clone().sub(a.v).dot(n);if(approach<0){const j=-approach*.79;a.v.addScaledVector(n,-j);b.v.addScaledVector(n,j);a.w.y-=j;b.w.y+=j}}}
 for(const b of this.bodies){b.p.y=Math.max(b.p.y,extent(b.q,'y'));for(const axis of ['x','z'] as const){const lim=(axis==='x'?TRAY_X:TRAY_Z)-extent(b.q,axis);b.p[axis]=T.MathUtils.clamp(b.p[axis],-lim,lim)}}
 }
 /** Settle toward the committed face only during final 550ms. */
 roll(dt:number,values:number[]){this.elapsed+=dt;const end=ROLL_MS/1000,at=end-.55;if(this.elapsed<at)this.step(dt);else{if(!this.final){this.final=this.bodies.map((b,i)=>({fromP:b.p.clone(),fromQ:b.q.clone(),p:new T.Vector3(this.bodies.length===1?0:i===0?-.98:.98,DIE_HALF,0),q:faceOrientation(values[i]??1,.17*(i===0?1:-1))}))}const t=T.MathUtils.clamp((this.elapsed-at)/(end-at),0,1),smooth=t*t*(3-2*t);this.bodies.forEach((b,i)=>{const f=this.final![i];b.p.copy(f.fromP).lerp(f.p,smooth);b.q.copy(f.fromQ).slerp(f.q,smooth);b.p.y=Math.max(b.p.y,extent(b.q,'y'));if(t>=1){b.p.copy(f.p);b.q.copy(f.q);b.v.set(0,0,0);b.w.set(0,0,0)}})}}
 settle(values:number[]){for(const [i,b] of this.bodies.entries()){b.p.set(this.bodies.length===1?0:i===0?-.98:.98,DIE_HALF,0);b.q.copy(faceOrientation(values[i]??1,.17*(i===0?1:-1)));b.v.set(0,0,0);b.w.set(0,0,0)}}
}
