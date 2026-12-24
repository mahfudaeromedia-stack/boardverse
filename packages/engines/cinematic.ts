import * as T from 'three';
import {shortestAngle} from './ludo-presentation';
export const easeSine=(t:number)=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,t))))/2;
export const cameraDuration=(delta:number)=>1.2+.6*Math.min(1,Math.abs(delta)/Math.PI);
export function rotationPlan(from:number,to:number){const delta=shortestAngle(from,to);return {delta,duration:cameraDuration(delta)}}
export const ballistic=(t:number,height=.55)=>Math.max(0,4*height*t*(1-t));
export type CaptureFrame={attacker:number;attackerPiece:number;victim:number;victimPiece:number;progress:number;mode:'full'|'quick'};
export function captureEffects(theme:string){
 const group=new T.Group(),positions=new Float32Array(36*3),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));const material=new T.PointsMaterial({color:theme==='galactic'?'#72efff':theme==='royal'?'#ffd078':'#f7e8c6',size:.10,transparent:true,opacity:0,depthWrite:false});const points=new T.Points(geometry,material);points.frustumCulled=false;group.add(points);const ring=new T.Mesh(new T.TorusGeometry(.36,.045,8,32),new T.MeshBasicMaterial({color:material.color,transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=Math.PI/2;group.add(ring);
 return {group,update(t:number){let u=Math.max(0,Math.min(1,(t-.3)/.5));material.opacity=t>.3?(1-u)*.9:0;(ring.material as T.MeshBasicMaterial).opacity=material.opacity;ring.scale.setScalar(.4+u*2.1);for(let i=0;i<36;i++){const a=i*2.39996,r=u*(.28+(i%7)*.10);positions[i*3]=Math.cos(a)*r;positions[i*3+1]=ballistic(u,.25+(i%5)*.09);positions[i*3+2]=Math.sin(a)*r}geometry.attributes.position.needsUpdate=true}}
}
