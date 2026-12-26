import * as T from 'three';
import {faceNormals} from './model-controls';
/** Lightweight pre-release gesture animation only. Official rolls use physical-roll.ts. */
export const REVEAL_MS=1500;
export const TRAY_RADIUS=3.15,TRAY_SEGMENTS=40,TRAY_X=TRAY_RADIUS,TRAY_Z=TRAY_RADIUS,DIE_HALF=.58;
const UP=new T.Vector3(0,1,0);
export type DieBody={p:T.Vector3;v:T.Vector3;q:T.Quaternion;w:T.Vector3};
export function faceUp(q:T.Quaternion){return Object.keys(faceNormals).map(Number).reduce((a,b)=>faceNormals[b].clone().applyQuaternion(q).y>faceNormals[a].clone().applyQuaternion(q).y?b:a,1)}
export function faceOrientation(face:number,yaw=0){return new T.Quaternion().setFromAxisAngle(UP,yaw).multiply(new T.Quaternion().setFromUnitVectors(faceNormals[face]??faceNormals[1],UP))}
const extent=(q:T.Quaternion,axis:'x'|'y'|'z')=>DIE_HALF*(Math.abs(new T.Vector3(1,0,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,1,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,0,1).applyQuaternion(q)[axis]));
// Same tangent planes as the physical collider perimeter.
function contain(b:DieBody,bounce:boolean){for(let i=0;i<TRAY_SEGMENTS;i++){const a=i*2*Math.PI/TRAY_SEGMENTS,n=new T.Vector3(Math.cos(a),0,Math.sin(a)),local=n.clone().applyQuaternion(b.q.clone().invert()),support=DIE_HALF*(Math.abs(local.x)+Math.abs(local.y)+Math.abs(local.z)),over=b.p.dot(n)+support-TRAY_RADIUS;if(over>0){b.p.addScaledVector(n,-over);const speed=b.v.dot(n);if(bounce&&speed>0){b.v.addScaledVector(n,-1.68*speed);b.w.add(new T.Vector3(n.z*2,.4,-n.x*2))}}}}
export class TrayPhysics{
 bodies:DieBody[];
 constructor(count:number,private rng:()=>number=Math.random){this.bodies=Array.from({length:count},(_,i)=>({p:new T.Vector3(count===1?0:i===0?-1:1,DIE_HALF,0),v:new T.Vector3(),q:faceOrientation(1),w:new T.Vector3()}))}
 shake(power:number){for(const b of this.bodies){b.v.x+=(this.rng()-.5)*5*power;b.v.z+=(this.rng()-.5)*5*power;b.v.y=Math.max(b.v.y,2+power*2.5);b.w.add(new T.Vector3((this.rng()-.5)*16,5*power,(this.rng()-.5)*16));b.v.clampLength(0,8);b.w.clampLength(0,22)}}
 /** Small fixed steps, gravity, wall/floor restitution, friction, equal-mass collisions. */
 step(dt:number){for(const b of this.bodies){b.v.y-=15*dt;b.p.addScaledVector(b.v,dt);const speed=b.w.length();if(speed>.001)b.q.premultiply(new T.Quaternion().setFromAxisAngle(b.w.clone().normalize(),speed*dt)).normalize();
  const floor=extent(b.q,'y');if(b.p.y<floor){b.p.y=floor;if(b.v.y<0)b.v.y=-b.v.y*.43;if(b.v.y<.35)b.v.y=0;b.v.x*=Math.exp(-3.6*dt);b.v.z*=Math.exp(-3.6*dt);b.w.multiplyScalar(Math.exp(-2.7*dt))}
  contain(b,true);
  b.v.multiplyScalar(Math.exp(-.45*dt));b.w.multiplyScalar(Math.exp(-.48*dt));b.p.y=Math.min(2.8,b.p.y)}
 if(this.bodies.length===2){const [a,b]=this.bodies,d=b.p.clone().sub(a.p),dist=d.length(),min=1.23;if(dist<min&&dist>.0001){const n=d.divideScalar(dist),push=(min-dist)/2;a.p.addScaledVector(n,-push);b.p.addScaledVector(n,push);const approach=b.v.clone().sub(a.v).dot(n);if(approach<0){const j=-approach*.79;a.v.addScaledVector(n,-j);b.v.addScaledVector(n,j);a.w.y-=j;b.w.y+=j}}}
 for(const b of this.bodies){b.p.y=Math.max(b.p.y,extent(b.q,'y'));contain(b,false)}
 }
 settle(values:number[]){for(const [i,b] of this.bodies.entries()){b.p.set(this.bodies.length===1?0:i===0?-.98:.98,DIE_HALF,0);b.q.copy(faceOrientation(values[i]??1,.17*(i===0?1:-1)));b.v.set(0,0,0);b.w.set(0,0,0)}}
}
