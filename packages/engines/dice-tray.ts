import * as T from 'three';
import {DOME_BASE,DOME_HEIGHT,DOME_RADIUS} from './dice-dome';
import {faceNormals} from './model-controls';
/** Lightweight pre-release gesture animation only. Official rolls use physical-roll.ts. */
export const REVEAL_MS=1500;
export const TRAY_RADIUS=3.15,TRAY_SEGMENTS=40,TRAY_X=TRAY_RADIUS,TRAY_Z=TRAY_RADIUS,DIE_HALF=.58;
const UP=new T.Vector3(0,1,0);
export type DiceImpactKind='wall'|'floor'|'dice';
export type DiceImpact={kind:DiceImpactKind;strength:number};
export type DieBody={p:T.Vector3;v:T.Vector3;q:T.Quaternion;w:T.Vector3};
export function faceUp(q:T.Quaternion){return Object.keys(faceNormals).map(Number).reduce((a,b)=>faceNormals[b].clone().applyQuaternion(q).y>faceNormals[a].clone().applyQuaternion(q).y?b:a,1)}
export function faceOrientation(face:number,yaw=0){return new T.Quaternion().setFromAxisAngle(UP,yaw).multiply(new T.Quaternion().setFromUnitVectors(faceNormals[face]??faceNormals[1],UP))}
const extent=(q:T.Quaternion,axis:'x'|'y'|'z')=>DIE_HALF*(Math.abs(new T.Vector3(1,0,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,1,0).applyQuaternion(q)[axis])+Math.abs(new T.Vector3(0,0,1).applyQuaternion(q)[axis]));
// Same tangent planes as the physical collider perimeter.
function contain(b:DieBody,bounce:boolean,hit?:(impact:DiceImpact)=>void){for(let i=0;i<TRAY_SEGMENTS;i++){const a=i*2*Math.PI/TRAY_SEGMENTS,n=new T.Vector3(Math.cos(a),0,Math.sin(a)),local=n.clone().applyQuaternion(b.q.clone().invert()),support=DIE_HALF*(Math.abs(local.x)+Math.abs(local.y)+Math.abs(local.z)),over=b.p.dot(n)+support-TRAY_RADIUS;if(over>0){b.p.addScaledVector(n,-over);const speed=b.v.dot(n);if(bounce&&speed>0){b.v.addScaledVector(n,-1.68*speed);b.w.add(new T.Vector3(n.z*speed*.44,.25,-n.x*speed*.44));if(speed>.65)hit?.({kind:'wall',strength:Math.min(1,speed/9)})}}}}
// Corner contacts with the curved roof, including inward rebound and angular kick.
function containRoof(b:DieBody,hit?:(impact:DiceImpact)=>void){for(let pass=0;pass<3;pass++){let corrected=false;for(const x of [-DIE_HALF,DIE_HALF])for(const y of [-DIE_HALF,DIE_HALF])for(const z of [-DIE_HALF,DIE_HALF]){const arm=new T.Vector3(x,y,z).applyQuaternion(b.q),p=arm.clone().add(b.p),dy=p.y-DOME_BASE;if(dy<=0)continue;const f=(p.x*p.x+p.z*p.z)/(DOME_RADIUS**2)+dy*dy/(DOME_HEIGHT**2);if(f<=1)continue;const n=new T.Vector3(p.x/(DOME_RADIUS**2),dy/(DOME_HEIGHT**2),p.z/(DOME_RADIUS**2)),length=n.length();n.divideScalar(length);b.p.addScaledVector(n,-(f-1)/(2*length)-.003);const speed=b.v.dot(n);if(speed>0){b.v.addScaledVector(n,-1.64*speed);b.w.add(arm.clone().cross(n).multiplyScalar(-speed*.55));if(speed>.7)hit?.({kind:'wall',strength:Math.min(1,speed/9)})}corrected=true;}if(!corrected)break}}
export class TrayPhysics{
 bodies:DieBody[];private pulse=0;private direction=0;
 constructor(count:number,private rng:()=>number=Math.random){this.bodies=Array.from({length:count},(_,i)=>({p:new T.Vector3(count===1?0:i===0?-1:1,DIE_HALF,0),v:new T.Vector3(),q:faceOrientation(1),w:new T.Vector3()}))}
 shake(power:number){
 const p=Math.max(.25,Math.min(1,power));if(this.pulse++%3===0)this.direction=this.rng()*Math.PI*2;
 for(const [i,b] of this.bodies.entries()){
  const a=this.direction+(i===1?.40:-.22)+(this.rng()-.5)*.24,drive=5.6+5.4*p;
  // Sustained horizontal tray acceleration, with floor-driven vertical impulse; airborne dice keep their trajectories.
  b.v.x=b.v.x*.56+Math.cos(a)*drive*.72;b.v.z=b.v.z*.56+Math.sin(a)*drive*.72;
  const floor=extent(b.q,'y');if(b.p.y-floor<.30&&b.v.y<1.2)b.v.y=4.6+p*5.5+this.rng()*.9;
  b.w.add(new T.Vector3(Math.sin(a)*3.2*p,(this.rng()-.5)*2.6,-Math.cos(a)*3.2*p));
  b.v.clampLength(0,17);b.w.clampLength(0,24)
 }
 }
 /** Small fixed steps, gravity, wall/floor restitution, friction, equal-mass collisions. */
 step(dt:number,hit?:(impact:DiceImpact)=>void){for(const b of this.bodies){b.v.y-=19*dt;b.p.addScaledVector(b.v,dt);const speed=b.w.length();if(speed>.001)b.q.premultiply(new T.Quaternion().setFromAxisAngle(b.w.clone().normalize(),speed*dt)).normalize();
  const floor=extent(b.q,'y');if(b.p.y<floor){b.p.y=floor;if(b.v.y<0){const v=-b.v.y;b.v.y=v*.52;if(v>1.05)hit?.({kind:'floor',strength:Math.min(1,v/8)})}if(b.v.y<.35)b.v.y=0;b.v.x*=Math.exp(-3.6*dt);b.v.z*=Math.exp(-3.6*dt);b.w.multiplyScalar(Math.exp(-2.7*dt))}
  contain(b,true,hit);
  b.v.multiplyScalar(Math.exp(-.45*dt));b.w.multiplyScalar(Math.exp(-.48*dt));containRoof(b,hit)}
 if(this.bodies.length===2){const [a,b]=this.bodies,d=b.p.clone().sub(a.p),dist=d.length(),min=1.23;if(dist<min&&dist>.0001){const n=d.divideScalar(dist),push=(min-dist)/2;a.p.addScaledVector(n,-push);b.p.addScaledVector(n,push);const approach=b.v.clone().sub(a.v).dot(n);if(approach<0){const j=-approach*.79;a.v.addScaledVector(n,-j);b.v.addScaledVector(n,j);a.w.y-=j;b.w.y+=j;if(-approach>.75)hit?.({kind:'dice',strength:Math.min(1,-approach/9)})}}}
 for(const b of this.bodies){b.p.y=Math.max(b.p.y,extent(b.q,'y'));contain(b,false);containRoof(b,hit)}
 }
 settle(values:number[]){for(const [i,b] of this.bodies.entries()){b.p.set(this.bodies.length===1?0:i===0?-.98:.98,DIE_HALF,0);b.q.copy(faceOrientation(values[i]??1,.17*(i===0?1:-1)));b.v.set(0,0,0);b.w.set(0,0,0)}}
}
