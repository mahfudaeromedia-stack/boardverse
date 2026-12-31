// Render-only shutter accumulation and world-position history. No mutation to simulation.
import * as T from 'three';
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const TAU=Math.PI*2;
export function shutterAngle(omega,frame=1/60){return clamp(Math.abs(omega)*Math.min(frame,.028)*.72,0,Math.PI*1.2)}
export function trailProfile(speed,omega,elemental){return {rot:clamp((Math.abs(omega)-23)/110,0,1),travel:clamp((speed-7)/38,0,1),opacity:elemental?.34:.16}}
function ghostModel(root,material,slots){
 const g=new T.Group();for(const name of slots){const original=root.getObjectByName(name);if(!original)continue;const copy=original.clone(true);copy.traverse(o=>{if(o.isMesh){o.material=material;o.castShadow=false;o.receiveShadow=false;o.renderOrder=4}});g.add(copy)}return g;
}
export function makeMotionRenderer(scene,quality=()=> 'high'){
 const states=new Map(),scratch=new T.Color(),width=36;
 function attach(obj,id,color){
  const mats=[],rotor=[],ghosts=[],rotSlots=['Impact_Ring','Energy_Core'],allSlots=['Impact_Ring','Energy_Core','Weight_Disc'];
  for(const n of rotSlots)obj.root.getObjectByName(n)?.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material)){if(!mats.some(a=>a.m===m))mats.push({m,opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite})}});
  const rotorGroup=new T.Group();obj.lean.add(rotorGroup);
  for(let i=0;i<5;i++){const m=new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,blending:T.NormalBlending,toneMapped:false});const mesh=ghostModel(obj.root,m,rotSlots);rotorGroup.add(mesh);rotor.push({mesh,m})}
  const ggroup=new T.Group();scene.add(ggroup);
  for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});const mesh=ghostModel(obj.root,m,allSlots);ggroup.add(mesh);ghosts.push({mesh,m})}
  const geo=new T.BufferGeometry(),pos=new Float32Array(width*6),col=new Float32Array(width*6),index=[];
  for(let i=0;i<width-1;i++){const k=i*2;index.push(k,k+1,k+2,k+1,k+3,k+2)}geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setIndex(index);geo.setDrawRange(0,0);
  const ribbon=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));ribbon.frustumCulled=false;ggroup.add(ribbon);
  states.set(id,{obj,mats,rotor,rotorGroup,ghosts,ggroup,ribbon,geo,history:[],color:new T.Color(color),time:0});
 }
 function detach(){for(const s of states.values()){for(const {m,opacity,transparent,depthWrite} of s.mats){m.opacity=opacity;m.transparent=transparent;m.depthWrite=depthWrite;m.needsUpdate=true}for(const g of [...s.rotor,...s.ghosts])g.m.dispose();s.rotorGroup.removeFromParent();s.ggroup.removeFromParent();s.geo.dispose();s.ribbon.material.dispose()}states.clear()}
 function update(players,dt,elemental=false,visible=true){
  const q=quality(),low=q==='performance';
  for(const p of players){const s=states.get(p.id);if(!s)continue;const speed=Math.hypot(p.vx||0,p.vy||0),f=trailProfile(speed,p.omega,elemental),on=visible&&p.active&&!p.out;
   s.rotorGroup.visible=on&&!low;s.ggroup.visible=on&&!low;
   const theta=s.obj.root.rotation.y,sh=shutterAngle(p.omega,dt||1/60),rot=on&&!low?f.rot:0;
   for(const a of s.mats){const alpha=1-rot*.58,trans=rot>.03||a.transparent;if(a.m.transparent!==trans){a.m.transparent=trans;a.m.needsUpdate=true}a.m.depthWrite=rot<.57&&a.depthWrite;a.m.opacity=a.opacity*alpha;}
   for(let i=0;i<s.rotor.length;i++){const g=s.rotor[i];g.mesh.rotation.y=theta-Math.sign(p.omega)*sh*(i+1)/s.rotor.length;g.m.opacity=rot*(.145-i*.013);g.mesh.visible=rot>.03}
   if(!on||low){s.history.length=0;continue}
   s.time+=dt;if(dt>0){const pos=s.obj.group.position;s.history.unshift({t:s.time,x:pos.x,y:pos.y,z:pos.z,theta,leanX:s.obj.lean.rotation.x,leanZ:s.obj.lean.rotation.z});while(s.history.length>width||s.history.at(-1)?.t<s.time-.48)s.history.pop()}
   const trail=elemental?f.travel:.62*f.travel;
   for(let i=0;i<3;i++){const g=s.ghosts[i],age=.056*(i+1),h=s.history.find(a=>s.time-a.t>=age);g.mesh.visible=!!h&&trail>.08;if(h){g.mesh.position.set(h.x,h.y+.03,h.z);g.mesh.rotation.set(h.leanX,h.theta,h.leanZ);g.m.opacity=trail*f.opacity*(1-i*.22)}}
   const pos=s.geo.attributes.position,col=s.geo.attributes.color;let n=0;
   for(let i=0;i<s.history.length-1;i++){const h=s.history[i],b=s.history[i+1],dx=h.x-b.x,dz=h.z-b.z,d=Math.hypot(dx,dz);if(d<.03)continue;const fage=clamp(1-(s.time-h.t)/.42,0,1),w=(elemental?.9:.42)*fage*trail;const nx=-dz/d,nz=dx/d;
    for(let side=0;side<2;side++){const sign=side?1:-1;pos.setXYZ(n*2+side,h.x+nx*w*sign,h.y+2.5,h.z+nz*w*sign);scratch.copy(s.color).multiplyScalar(fage*fage*trail*(elemental?1.3:.55));col.setXYZ(n*2+side,scratch.r,scratch.g,scratch.b)}n++}
   pos.needsUpdate=true;col.needsUpdate=true;s.geo.setDrawRange(0,Math.max(0,n-1)*6);s.ribbon.visible=trail>.07;
  }
 }
 return {attach,detach,update};
}
