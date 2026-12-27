import RAPIER from '@dimforge/rapier3d-compat';
import {TOWER_DIMS} from './strategy-games';
export {TOWER_DIMS} from './strategy-games';
const H=TOWER_DIMS.height,GAP=.005,STEP=1/120,LAYERS=8;
export type TowerBlock={id:number;layer:number;slot:number;x:number;y:number;z:number;qx:number;qy:number;qz:number;qw:number};
export type TowerSnapshot={phase:'ready'|'pulling'|'placing'|'settling'|'collapsing'|'done';turn:0|1;moves:number;loser:0|1|null;blocks:TowerBlock[];eligible:number[];maxLayer:number};
type Entry={id:number;layer:number;slot:number;body:RAPIER.RigidBody};
let init:Promise<void>|null=null;
export function prepareTower(){return init??=RAPIER.init()}
function pose(layer:number,slot:number){
 const lane=(slot-1)*(TOWER_DIMS.width+.009),y=(layer+.5)*(H+GAP)+.002;
 return{x:layer%2?lane:0,y,z:layer%2?0:lane,angle:layer%2?Math.PI/2:0}
}
export class TowerEngine{
 private world:RAPIER.World;private entries:Entry[]=[];private phase:TowerSnapshot['phase']='ready';private turn:0|1=0;private moves=0;private loser:0|1|null=null;private elapsed=0;private pull:Entry|null=null;private start:{x:number;y:number;z:number}|null=null;private direction=1;private closed=false;
 constructor(){
  this.world=new RAPIER.World({x:0,y:-9.81,z:0});this.world.timestep=STEP;
  this.world.numSolverIterations=12;
  const ground=this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0,-.10,0));this.world.createCollider(RAPIER.ColliderDesc.cuboid(3,.1,3).setFriction(.85),ground);
  for(let layer=0;layer<LAYERS;layer++)for(let slot=0;slot<3;slot++)this.add(layer*3+slot,layer,slot,0);
  for(let n=0;n<280;n++)this.world.step()
 }
 private add(id:number,layer:number,slot:number,offset:number){
  const p=pose(layer,slot),body=this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(p.x,p.y+offset,p.z).setRotation({x:0,y:Math.sin(p.angle/2),z:0,w:Math.cos(p.angle/2)}).setLinearDamping(.18).setAngularDamping(.4).setCcdEnabled(true));
  this.world.createCollider(RAPIER.ColliderDesc.cuboid(TOWER_DIMS.length/2,H/2,TOWER_DIMS.width/2).setDensity(1).setFriction(.72).setRestitution(.025),body);this.entries.push({id,layer,slot,body})
 }
 private maxLayer(){return Math.max(...this.entries.map(b=>b.layer))}
 private legal(){const top=this.maxLayer();return this.phase==='ready'?this.entries.filter(b=>b.layer<top-1).map(b=>b.id):[]}
 snapshot():TowerSnapshot{return{phase:this.phase,turn:this.turn,moves:this.moves,loser:this.loser,maxLayer:this.maxLayer(),eligible:this.legal(),blocks:this.entries.map(e=>{const p=e.body.translation(),q=e.body.rotation();return{id:e.id,layer:e.layer,slot:e.slot,x:p.x,y:p.y,z:p.z,qx:q.x,qy:q.y,qz:q.z,qw:q.w}})}}
 begin(id:number,direction:1|-1=1):boolean{
  if(this.closed||!this.legal().includes(id)||direction!==1&&direction!==-1)return false;
  const entry=this.entries.find(b=>b.id===id)!;const p=entry.body.translation();this.start={x:p.x,y:p.y,z:p.z};this.direction=direction;this.pull=entry;this.phase='pulling';this.elapsed=0;
  entry.body.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased,true);for(const b of this.entries)b.body.wakeUp();return true
 }
 private collapsed():boolean{return this.entries.some(e=>{if(e===this.pull&&this.phase==='pulling')return false;const p=e.body.translation(),q=e.body.rotation(),up=1-2*(q.x*q.x+q.z*q.z);return Math.abs(p.x)>1.08||Math.abs(p.z)>1.08||p.y<pose(e.layer,e.slot).y-.32||up<.64})}
 private finish(){this.phase='collapsing';this.loser=this.turn;this.elapsed=0;if(this.pull)this.pull.body.setBodyType(RAPIER.RigidBodyType.Dynamic,true);this.pull=null}
 step(){
  if(this.closed||this.phase==='done')return;
  this.elapsed+=STEP;
  if(this.phase==='collapsing'){this.world.step();if(this.elapsed>=2.2)this.phase='done';return}
  if(this.phase==='pulling'&&this.pull&&this.start){
   const t=Math.min(1,this.elapsed/.8),distance=t*t*(3-2*t)*1.55*this.direction,p=this.start;
   this.pull.body.setNextKinematicTranslation({x:p.x+(this.pull.layer%2?0:distance),y:p.y,z:p.z+(this.pull.layer%2?distance:0)})
  }
  this.world.step();if(this.collapsed()){this.finish();return}
  if(this.phase==='pulling'&&this.elapsed>=.8&&this.pull){
   const id=this.pull.id;this.world.removeRigidBody(this.pull.body);this.entries=this.entries.filter(b=>b.id!==id);this.pull=null;this.start=null;
   // Reserve the first vacant slot on the highest tier; start an alternating tier if full.
   let layer=this.maxLayer(),slots=new Set(this.entries.filter(b=>b.layer===layer).map(b=>b.slot));
   if(slots.size===3){layer++;slots=new Set()}
   const slot=[1,0,2].find(n=>!slots.has(n))!;this.add(id,layer,slot,.075);this.phase='placing';this.elapsed=0
  }else if(this.phase==='placing'&&this.elapsed>=.6){this.phase='settling';this.elapsed=0}
  else if(this.phase==='settling'&&this.elapsed>=1.05){this.moves++;this.turn=this.turn===0?1:0;this.phase='ready';this.elapsed=0;if(!this.legal().length)this.phase='done'}
 }
 free(){if(!this.closed){this.closed=true;this.world.free()}}
}
