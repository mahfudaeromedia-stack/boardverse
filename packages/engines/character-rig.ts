import * as T from 'three';
import type {ThemeId} from '../game-core/types';
const mat=(color:string,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.47});
function part(parent:T.Object3D,geo:T.BufferGeometry,m:T.Material,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function bone(parent:T.Object3D,name:string,x:number,y:number,z:number){const b=new T.Bone();b.name=name;b.position.set(x,y,z);parent.add(b);return b}
export function articulatedLudo(theme:ThemeId,color:string){
 const g=new T.Group(),armour=mat(color,.24),steel=mat(theme==='galactic'?'#c8dce4':'#b8bfc0',.48),dark=mat('#26323d'),skin=mat('#d7a57e'),gold=mat('#bc914a',.45);
 part(g,new T.CylinderGeometry(.24,.29,.10,24),armour,0,.05,0);
 const body=bone(g,'body',0,.11,0),hips=bone(body,'hips',0,.24,0),chest=bone(hips,'chest',0,.11,0);
 part(chest,new T.CapsuleGeometry(.16,.11,4,12),armour,0,.07,0).scale.z=.73;part(hips,new T.BoxGeometry(.27,.065,.18),dark,0,-.015,0);
 for(const [label,sign] of [['left',-1],['right',1]] as const){
  const leg=bone(hips,label+'Hip',sign*.091,-.04,0),knee=bone(leg,label+'Knee',0,-.11,0);part(leg,new T.CapsuleGeometry(.057,.075,3,8),steel,0,-.045,0);part(knee,new T.BoxGeometry(.12,.13,.18),dark,0,-.065,.035);
  const shoulder=bone(chest,label+'Shoulder',sign*.19,.09,0),elbow=bone(shoulder,label+'Elbow',0,-.105,0);shoulder.rotation.z=sign*.15;part(shoulder,new T.SphereGeometry(.085,12,8),armour);part(shoulder,new T.CapsuleGeometry(.05,.07,3,8),steel,0,-.06,0);part(elbow,new T.CapsuleGeometry(.055,.07,3,8),steel,0,-.055,0);part(elbow,new T.SphereGeometry(.06,10,8),theme==='galactic'?steel:skin,0,-.12,0);
  if(theme==='royal'&&sign===-1){const shield=part(elbow,new T.CylinderGeometry(.13,.12,.035,6),armour,0,-.085,.075);shield.rotation.x=Math.PI/2;part(elbow,new T.BoxGeometry(.035,.19,.03),gold,0,-.085,.105)}
  if(theme==='royal'&&sign===1){part(elbow,new T.BoxGeometry(.045,.29,.026),steel,0,.005,.075);part(elbow,new T.BoxGeometry(.12,.03,.04),gold,0,-.08,.075)}
 }
 const head=bone(chest,'head',0,.29,0);
 if(theme==='royal'){part(head,new T.SphereGeometry(.145,16,12),skin);part(head,new T.SphereGeometry(.16,16,12),steel,0,.055,-.016).scale.y=.65;part(head,new T.BoxGeometry(.23,.065,.14),steel,0,.026,.085);for(const x of [-.05,.05])part(head,new T.SphereGeometry(.015,8,6),dark,x,-.018,.135)}
 else{part(head,new T.SphereGeometry(.175,16,12),steel);part(head,new T.SphereGeometry(.143,16,12),dark,0,.008,.074).scale.set(1,.69,.72);part(chest,new T.BoxGeometry(.23,.24,.12),steel,0,.075,-.16);for(const x of [-.08,.08])part(chest,new T.CylinderGeometry(.043,.043,.22,10),armour,x,.045,-.235)}
 return g
}
export function resetRig(g:T.Object3D){g.traverse(o=>{if(o instanceof T.Bone){o.rotation.set(0,0,0);if(o.name==='leftShoulder')o.rotation.z=-.15;if(o.name==='rightShoulder')o.rotation.z=.15}})}
export function poseRig(g:T.Object3D,role:'attacker'|'victim',t:number){resetRig(g);const hit=Math.sin(Math.PI*Math.min(1,t*1.7));const b=(n:string)=>g.getObjectByName(n);const arm=b('rightShoulder'),other=b('leftShoulder'),elbow=b('rightElbow'),body=b('body'),head=b('head');if(arm)arm.rotation.x=role==='attacker'?-1.8*hit:-.6*hit;if(other)other.rotation.x=role==='victim'?-1.1*hit:-.5*hit;if(elbow)elbow.rotation.x=-.8*hit;if(body)body.rotation.z=role==='victim'?.42*hit:-.15*hit;if(head)head.rotation.y=.22*hit;for(const side of ['left','right']){const leg=b(side+'Hip');if(leg)leg.rotation.x=(side==='left'?-1:1)*.35*hit}}
