import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {MotionGameId} from '../../../packages/games/motion';

const metal=(color:number,roughness=.34,metalness=.73)=>new T.MeshStandardMaterial({color,roughness,metalness});
const lit=(color:number)=>new T.MeshBasicMaterial({color});
const mesh=(geometry:T.BufferGeometry,material:T.Material)=>new T.Mesh(geometry,material);
function cube(w:number,h:number,d:number,m:T.Material,x=0,y=0,z=0){const o=mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o}
function cyl(radius:number,height:number,m:T.Material,x=0,y=0,z=0){const o=mesh(new T.CylinderGeometry(radius,radius,height,24),m);o.position.set(x,y,z);return o}
function pipe(points:T.Vector3[],radius:number,m:T.Material){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),48,radius,8,false),m)}
function torus(radius:number,tube:number,m:T.Material,x=0,y=0,z=0){const o=mesh(new T.TorusGeometry(radius,tube,12,64),m);o.position.set(x,y,z);return o}

/** Original hand-built mesh assembly. Coordinates are local and pitch sizes are distinct. */
export function angklungModel(noteIndex:number){
 const index=Math.max(0,Math.min(7,noteIndex)),height=1.22-index*.065,group=new T.Group();
 group.name='Angklung '+['C4','D4','E4','F4','G4','A4','B4','C5'][index];
 const frame=metal(0xbd8540,.73,.07),tube=metal(0xe3b15c,.55,.05),end=metal(0x5b391b,.83,.03),binding=metal(0x433123,.86,.02);
 const cross=(len:number,y:number,z=0,rad=.035)=>{const o=cyl(rad,len,frame,0,y,z);o.rotation.z=Math.PI/2;group.add(o)};
 for(const x of [-.31,.31]){
  group.add(cyl(.039,height+.17,frame,x,(height+.17)/2,0));
  for(const y of [.13,height*.42,height+.11]){const band=cyl(.046,.035,binding,x,y,0);group.add(band)}
 }
 cross(.72,.13,0,.046);cross(.72,height+.11);cross(.71,height*.58,-.045,.024);
 for(const [i,x] of [[0,-.13],[1,.13]] as const){
  const h=height*(i===0?.82:.61),y=.22+h/2,r=i===0?.083:.066;
  // Open tubes, dark internal lining and narrow bamboo nodes.
  const body=mesh(new T.CylinderGeometry(r,r*.94,h,24,1,true),tube);body.position.set(x,y,0);group.add(body);
  const inner=mesh(new T.CylinderGeometry(r*.79,r*.77,h-.012,24,1,true),new T.MeshStandardMaterial({color:0x5d3c20,side:T.BackSide,roughness:.95}));inner.position.set(x,y,0);group.add(inner);
  for(const yy of [.22,.22+h]){const lip=torus(r*.9,r*.105,end,x,yy,0);lip.rotation.x=Math.PI/2;group.add(lip)}
  for(const yy of [.22+h*.2,.22+h*.64]){const ring=cyl(r*1.03,.024,frame,x,yy,0);group.add(ring)}
  group.add(cyl(.013,Math.max(.05,height+.08-(.22+h)),binding,x,(height+.08+.22+h)/2,0));
 }
 const foot=mesh(new RoundedBoxGeometry(.76,.075,.28,2,.025),frame);foot.position.set(0,.04,0);group.add(foot);
 return group;
}

/** A modern alloy hilt, oriented along local +Y. Ends align to the same gameplay grip. */
export function starbladeHilt(){
 const g=new T.Group();g.name='Starblade alloy hilt';
 const alloy=metal(0x6e8b9a,.26,.9),dark=metal(0x182637,.64,.5),silver=metal(0xb2ced6,.24,.92),energy=lit(0x8aeaff);
 g.add(cyl(.097,.30,dark,0,-.15,0));g.add(cyl(.114,.055,alloy,0,-.31,0));
 for(let i=0;i<5;i++)g.add(cyl(.105,.021,alloy,0,-.055-i*.049,0));
 g.add(cyl(.125,.065,silver,0,-.012,0));g.add(cyl(.140,.022,energy,0,.023,0));
 for(let i=0;i<4;i++){
  const angle=i*Math.PI/2,detail=cube(.037,.11,.026,energy,Math.cos(angle)*.102,-.15,Math.sin(angle)*.102);detail.rotation.y=-angle;g.add(detail)
 }
 return g;
}

/** Architecturally distinct scene geometry; never a collider and never changes note coordinates. */
export function arenaArchitecture(mode:MotionGameId){
 const group=new T.Group();group.name='Living Worlds '+mode;
 const warm=mode==='angklung',rhythm=mode==='rhythm';
 const trim=metal(warm?0x9b6237:0x45647c,warm?.68:.28,warm?.08:.82);
 const structure=metal(warm?0x583b26:0x1c3042,warm?.75:.42,warm?.05:.68);
 const primary=lit(warm?0xffc575:0x53d9ff),secondary=lit(warm?0xf1a760:rhythm?0xe45fdc:0xb48bff);
 const floorMat=metal(warm?0x704c30:0x182536,warm?.42:.28,warm?.12:.74);
 group.add(cube(11,.15,58,floorMat,0,-2.04,-21));
 for(let i=0;i<9;i++){
  const z=-2-i*5.4;
  if(warm){
   for(const sign of [-1,1]){
    const x=sign*4.65;
    // Bundled bamboo pillars and curved roof ribs, with real ring nodes.
    for(const offset of [-.19,0,.19]){
     group.add(cyl(.095,5.2,trim,x+offset,.7,z));
     for(const y of [-1.2,.0,1.2,2.4])group.add(cyl(.103,.045,structure,x+offset,y,z));
    }
    const rib=pipe([new T.Vector3(x,2.4,z),new T.Vector3(sign*3.5,3.5,z),new T.Vector3(sign*1.9,4,z),new T.Vector3(0,4.25,z)],.105,trim);group.add(rib);
    group.add(cube(.28,.12,.28,primary,x,1.1,z+.16));
   }
  }else{
   const pts=[new T.Vector3(-4.7,-1.9,z),new T.Vector3(-4.6,2.05,z),new T.Vector3(-3.55,3.2,z),new T.Vector3(0,3.7,z),new T.Vector3(3.55,3.2,z),new T.Vector3(4.6,2.05,z),new T.Vector3(4.7,-1.9,z)];
   group.add(pipe(pts,.19,structure),pipe(pts.map(p=>new T.Vector3(p.x*.967,p.y-.12,p.z+.18)),.032,i%2?secondary:primary));
   for(const side of [-1,1]){group.add(cube(.48,.14,3.7,trim,side*4.25,-1.82,z));group.add(cube(.04,.04,3.55,primary,side*4.0,-1.73,z))}
  }
 }
 const accentRings:T.Mesh[]=[];let heroCrystal:T.Mesh|undefined;
 if(rhythm){
  const colors=[0x34e7ff,0xffd257,0xf95fc9,0x62eb8f];
  for(let i=0;i<4;i++){
   const x=-1.68+i*1.12,c=colors[i],mat=new T.MeshStandardMaterial({color:new T.Color(c).multiplyScalar(.18),metalness:.37,roughness:.32,emissive:new T.Color(c).multiplyScalar(.08)});
   group.add(cube(1.04,.07,35,mat,x,-.92,-17.5));
   for(const dx of [-.52,.52])group.add(cube(.022,.024,35,lit(c),x+dx,-.865,-17.5));
  }
  const ring=torus(2.3,.055,secondary,0,1.7,-28);group.add(ring);accentRings.push(ring)
 }else if(!warm){
  // Distant, slowly rotating orbital crystal installation is behind the playable volume.
  const crystal=mesh(new T.OctahedronGeometry(1.4,0),new T.MeshStandardMaterial({color:0x768fda,emissive:0x382d8b,emissiveIntensity:.65,roughness:.22,metalness:.42,flatShading:true}));crystal.scale.y=1.9;crystal.position.set(0,1.1,-30);group.add(crystal);heroCrystal=crystal;
  for(const rotation of [.4,-.4]){const ring=torus(2.14,.04,primary,0,1,-30);ring.rotation.x=rotation;group.add(ring);accentRings.push(ring)}
  for(const x of [-3.5,3.5])group.add(cube(.055,.028,45,primary,x,-1.92,-20))
 }else{
  for(const x of [-3.6,3.6])group.add(cube(.04,.03,46,primary,x,-1.94,-20));
 }
 // Batch static architecture by material to avoid hundreds of independent draw calls.
 const staticGroups=new Map<T.Material,T.Mesh[]>();
 for(const o of [...group.children])if(o instanceof T.Mesh&&!accentRings.includes(o)&&o!==heroCrystal&&!Array.isArray(o.material)){
  const list=staticGroups.get(o.material)??[];list.push(o);staticGroups.set(o.material,list)
 }
 group.userData.authoredMeshCount=group.children.length;
 for(const [material,objects] of staticGroups){
  if(objects.length<2)continue;
  const geometries=objects.map(o=>{o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return g.applyMatrix4(o.matrix)});
  const merged=mergeGeometries(geometries);geometries.forEach(g=>g.dispose());
  if(!merged)continue;
  for(const o of objects){o.removeFromParent();o.geometry.dispose()}
  group.add(mesh(merged,material))
 }
 return {group,update(time:number){for(let i=0;i<accentRings.length;i++){accentRings[i].rotation.z=time*.12*(i%2?-1:1);accentRings[i].rotation.y=Math.sin(time*.35+i)*.22}if(heroCrystal){heroCrystal.rotation.y=time*.17;heroCrystal.position.y=1.1+Math.sin(time*.8)*.14}}};
}
