// Original procedural articulated Guardian assets. Units are cinematic scene units.
// Each creature has shaped mesh anatomy, separate jaw/limb/wing/tail joints, layered armor and animated emissive energy.
import * as T from 'three';
import {ELEMENTS} from './combat.mjs';
const TAU=Math.PI*2, V=(x,y,z)=>new T.Vector3(x,y,z);
const sphere=new T.SphereGeometry(1,32,20),diamond=new T.IcosahedronGeometry(1,1);
const rock=new T.IcosahedronGeometry(1,1);{const a=rock.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),r=1+.13*Math.sin(x*13.7+y*9.3+z*17.1);a.setXYZ(i,x*r,y*r,z*r)}rock.computeVertexNormals();}
function livingMaterial(mat,key){const tint=new T.Color(ELEMENTS[key].color);mat.userData.time={value:0};mat.onBeforeCompile=shader=>{shader.uniforms.guardianTime=mat.userData.time;shader.uniforms.guardianTint={value:tint};shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
 varying vec3 gPos;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 gPos=position;`);shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 gPos; uniform float guardianTime; uniform vec3 guardianTint;`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float v=sin(gPos.x*6.1+sin(gPos.y*9.1+guardianTime*3.1)*1.7+gPos.z*8.3);
 float w=sin(gPos.z*9.3+sin(gPos.x*12.8)*1.4-gPos.y*4.1+guardianTime*2.0);
 float veins=smoothstep(.82,.99,v)*smoothstep(.15,.74,w);
 totalEmissiveRadiance += guardianTint*(veins*.9+.06);
 `);};mat.customProgramCacheKey=()=> 'incandescent-guardian-v1';return mat;}

const coreMat=(color,metal=.45,rough=.34,em=.18)=>new T.MeshStandardMaterial({color,metalness:metal,roughness:rough,emissive:color,emissiveIntensity:em});
const glow=(color,em=3)=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:em,metalness:.1,roughness:.24});
function joint(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
function form(parent,mat,x,y,z,sx,sy,sz,geo=sphere){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m}
function taper(parent,points,radii,mat,segments=22,sides=12){
 const curve=new T.CatmullRomCurve3(points),frames=curve.computeFrenetFrames(segments,false),verts=[],idx=[];
 for(let i=0;i<=segments;i++){const f=i/segments,q=curve.getPointAt(f),t=f*(radii.length-1),k=Math.min(radii.length-2,Math.floor(t)),r=T.MathUtils.lerp(radii[k],radii[k+1],t-k);for(let j=0;j<sides;j++){const a=TAU*j/sides,v=q.clone().addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r);verts.push(v.x,v.y,v.z);if(i<segments){let u=i*sides+j,vv=i*sides+(j+1)%sides;idx.push(u,vv,u+sides,vv,vv+sides,u+sides)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=true;parent.add(m);return m;
}
function blade(parent,pts,mat,thick=.06){const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))s.lineTo(...p);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,steps:1});g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=true;parent.add(m);return m}
function creatureMaterials(key){const c=ELEMENTS[key].color;const palette={inferno:[0x602018,0xc03b17],eclipse:[0x17112d,0x6642a6],tempest:[0x466578,0x9cbcca],volt:[0x231632,0x62478b],glacier:[0x416c90,0x92ddf8],titan:[0x3d3732,0x83715a]}[key];return {base:livingMaterial(coreMat(palette[0],key==='titan'?.12:.35,.43,.11),key),plate:livingMaterial(coreMat(palette[1],.57,.28,.21),key),light:glow(c,2.4),eye:glow(0xffffff,4),dark:coreMat(0x0e131e,.2,.48,0),tooth:coreMat(0xffe7ba,.18,.29,.06),color:c}}
function serpent(key,m){
 const root=new T.Group(),nodes=[],count=22,sides=12,bodyGeo=new T.BufferGeometry(),bodyVerts=new Float32Array(count*sides*3),bodyIndex=[];
 for(let i=0;i<count-1;i++)for(let j=0;j<sides;j++){let a=i*sides+j,b=i*sides+(j+1)%sides;bodyIndex.push(a,b,a+sides,b,b+sides,a+sides)}
 bodyGeo.setAttribute('position',new T.BufferAttribute(bodyVerts,3));bodyGeo.setIndex(bodyIndex);const skin=new T.Mesh(bodyGeo,m.base);skin.frustumCulled=false;skin.castShadow=true;root.add(skin);
 const radius=f=>.52*Math.pow(1-f,.62)+.025;

 for(let i=0;i<count;i++){let g=joint(root),f=i/(count-1),r=radius(f);
  for(let j=0;j<4;j++){const a=j*TAU/4;const plate=form(g,m.plate,Math.cos(a)*r*.81,Math.sin(a)*r*.65,0,r*.34,r*.17,r*.92,diamond);plate.rotation.z=a;}
  if(i<15){const ridge=taper(g,[V(0,r*.7,-.11),V(0,r*1.32,-.22),V(0,r*1.64,-.49)],[r*(key==='eclipse'?.37:.27),r*.15,.008],i%3===0?m.light:m.plate,9,7);ridge.rotation.y=.12;}
  if(i%2===0)form(g,m.light,0,r*.52,.07,r*.18,r*.10,r*.64);
  nodes.push(g);
 }
 const head=joint(root);form(head,m.base,0,.02,0,.64,.49,.85);form(head,m.plate,0,.06,.66,.47,.23,.76,diamond);form(head,m.dark,0,-.24,.74,.49,.16,.57);const jaw=joint(head,0,-.27,.04);form(jaw,m.plate,0,-.07,.59,.46,.19,.76);
 for(const side of [-1,1]){
  form(head,m.plate,side*.60,.07,.26,.25,.29,.57);form(head,m.dark,side*.47,.22,.66,.23,.16,.28);form(head,m.eye,side*.49,.24,.77,.10,.034,.11);const brow=form(head,m.plate,side*.47,.36,.66,.24,.11,.32,diamond);brow.rotation.z=side*.23;
  taper(head,[V(side*.45,.43,-.34),V(side*.68,1.03,-.62),V(side*.91,1.35,-1.1)],[.24,.12,.006],m.plate);
  taper(head,[V(side*.61,.06,-.43),V(side*.99,.28,-.8),V(side*1.31,.35,-1.08)],[.17,.095,.005],m.light);
  for(let j=0;j<5;j++)taper(jaw,[V(side*(.36-j*.018),.09,.33+j*.18),V(side*(.34-j*.02),.37-j*.025,.35+j*.18)],[.055,.005],m.tooth,5,7);
  for(let j=0;j<3;j++)taper(head,[V(side*.42,-.21,.48+j*.22),V(side*.39,-.50,.50+j*.22)],[.078,.004],m.tooth,5,7);
 }
 for(let i=0;i<5;i++)form(head,m.plate,0,.49-i*.025,-.22+i*.17,.30,.15,.18,diamond);
 // The snout is the +Z tip. Head is f=0 and each following segment trails along -Z.
 const path=(f,t)=>V(Math.sin(f*TAU*1.22-t*3.1)*1.1*f,2.4+.38*Math.sin(t*5-f*5)-.75*f,2.0-6.5*f);
 const mouth=joint(head,0,-.12,1.30),flame=new T.Group();mouth.add(flame);
 for(let k=0;k<8;k++){const a=k*2.39996;const bit=form(flame,m.light,Math.cos(a)*.16,Math.sin(a)*.16,.16+k*.21,.16,.14,.42);bit.castShadow=false}
 
 return {root,animate(t,p){for(let i=0;i<count;i++){const f=i/(count-1),q=path(f,t),next=path(Math.min(1,f+.009),t);nodes[i].position.copy(q);const tangent=(i===count-1?path(f-.01,t).sub(q):q.clone().sub(next)).normalize();nodes[i].quaternion.setFromUnitVectors(V(0,0,1),tangent);const r=radius(f);for(let j=0;j<sides;j++){const a=j/sides*TAU,v=V(Math.cos(a)*r,Math.sin(a)*r*.78,0).applyQuaternion(nodes[i].quaternion).add(q);bodyGeo.attributes.position.setXYZ(i*sides+j,v.x,v.y,v.z)}}bodyGeo.attributes.position.needsUpdate=true;bodyGeo.computeVertexNormals();head.position.copy(path(0,t));head.position.y+=.13;head.quaternion.setFromUnitVectors(V(0,0,1),path(0,t).sub(path(.025,t)).normalize());jaw.rotation.x=.13+.45*Math.sin(Math.PI*Math.min(1,p*1.4))+.08*Math.sin(t*12);root.rotation.y=.2+Math.sin(t*.9)*.16;root.position.z=-1.8+2.6*p;flame.visible=p>.18;flame.scale.set(.7+.4*p,.7+.4*p,.3+1.7*p);}};
}
function eagle(m){
 const root=new T.Group(),body=joint(root,0,2.4,0);form(body,m.base,0,0,0,.66,1.05,.68);form(body,m.plate,0,.48,.35,.58,.77,.60);const head=joint(body,0,1,.27);form(head,m.plate,0,.23,0,.46,.49,.51);taper(head,[V(0,.15,.35),V(0,.12,.78),V(0,-.17,.86)],[.23,.15,.007],m.tooth);
 const wings=[],tail=joint(body,0,-.48,-.47);
 for(const side of [-1,1]){
  form(head,m.eye,side*.30,.31,.36,.10,.06,.08);const shoulder=joint(body,side*.49,.40,-.08),outer=joint(shoulder,side*1.58,-.10,-.03);wings.push({shoulder,outer,side});
  form(shoulder,m.plate,side*.82,0,0,1.08,.23,.42);
  for(let j=0;j<9;j++){const feather=blade(outer,[[0,0],[side*(1.05+j*.12),.19],[side*(1.77+j*.13),-.16],[side*.51,-.40],[0,-.20]],j%3===0?m.light:m.plate,.08);feather.position.set(side*(j*.08),-.06-j*.04,-.10-j*.10);feather.rotation.x=-.35-j*.04;feather.rotation.z=side*(-.19+j*.065)}
  for(let j=0;j<7;j++){const f=blade(shoulder,[[0,0],[side*.83,.12],[side*1.25,-.35],[side*.32,-.49],[0,-.11]],j%2?m.base:m.plate);f.position.set(side*(j*.21),-.03,-.18-j*.07);f.rotation.x=-.52;f.rotation.z=side*.21}
  const leg=joint(body,side*.27,-.69,.30);taper(leg,[V(0,0,0),V(side*.08,-.52,.28),V(side*.11,-.72,.57)],[.15,.10,.07],m.tooth);
  for(let i=0;i<3;i++)taper(leg,[V(side*.11,-.72,.57),V(side*(.02+i*.1),-.76,.86),V(side*(.02+i*.1),-.86,.94)],[.064,.045,.005],m.tooth,10,7);
 }
 for(let i=0;i<7;i++){const f=blade(tail,[[-.13,0],[.13,0],[.17,-1.3],[0,-1.6],[-.17,-1.3]],i%2?m.plate:m.base);f.position.x=(i-3)*.12;f.rotation.z=(i-3)*.10;f.rotation.x=.75}
 return {root,animate(t,p){root.position.set(0,.30*Math.sin(t*5),-1.7+3.2*p);body.rotation.x=-.12-.2*Math.sin(p*Math.PI);for(const {shoulder,outer,side} of wings){shoulder.rotation.z=side*(.19+.48*Math.sin(t*7));outer.rotation.z=side*(.36+.28*Math.sin(t*7-.6));shoulder.rotation.y=side*.10*Math.sin(t*5)}tail.rotation.x=.45+.15*Math.sin(t*7);head.rotation.x=.07*Math.sin(t*9);}};
}
function quadruped(key,m){
 const root=new T.Group(),torso=joint(root,0,1.65,0),wolf=key==='glacier';
 form(torso,m.base,0,0,-.25,.67,.67,1.34);form(torso,m.plate,0,.10,.60,.76,.78,.93);form(torso,m.base,0,-.05,-1.16,.61,.59,.68);
 const neck=joint(torso,0,.27,.90);form(neck,m.base,0,.25,.28,.48,.68,.60);const head=joint(neck,0,.42,.57);form(head,m.plate,0,.15,.06,.53,.48,.53);form(head,m.base,0,-.10,.47,wolf?.33:.43,wolf?.23:.26,wolf?.65:.40);const jaw=joint(head,0,-.21,.10);form(jaw,m.plate,0,-.03,.38,.39,.15,.44);form(head,m.dark,0,-.02,wolf?.96:.75,.18,.105,.12,diamond);
 for(const side of [-1,1]){
  form(head,m.eye,side*.35,.18,.39,.105,.033,.09);const brow=form(head,m.plate,side*.34,.26,.34,.20,.10,.23,diamond);brow.rotation.z=side*.27;const ear=taper(head,[V(side*.35,.45,-.13),V(side*.49,.72,-.15),V(side*.48,wolf?.99:.75,-.18)],[.24,.12,.007],m.plate,13,9);
  taper(head,[V(side*.29,-.15,.49),V(side*.25,-.43,.53)],[.068,.006],m.tooth,7,8);form(head,m.base,side*.41,-.07,.19,.20,.25,.36);
  if(wolf){for(let j=0;j<4;j++){const f=form(neck,m.plate,side*(.30+j*.065),.1-j*.14,-.20,.18,.22,.58,diamond);f.rotation.x=-.34;f.rotation.z=side*.3}}
 }
 const legs=[];
 for(let i=0;i<4;i++){const side=i%2?-1:1,front=i<2,hip=joint(torso,side*.49,-.28,front?.65:-1.02),knee=joint(hip,0,-.72,front?.08:-.19),ankle=joint(knee,0,-.57,front?-.05:.26);form(hip,m.plate,0,-.31,0,.25,.46,.31);form(knee,m.base,0,-.27,.03,.17,.32,.21);form(ankle,m.plate,0,-.06,.18,.23,.17,.36);for(let j=0;j<3;j++)taper(ankle,[V((j-1)*.13,-.06,.41),V((j-1)*.13,-.12,.58)],[.045,.003],m.tooth,6,6);legs.push({hip,knee,ankle,i})}
 const tail=[];let prev=joint(torso,0,.10,-1.65);
 for(let i=0;i<8;i++){const g=joint(prev,0,.035,-.26);form(g,m.base,0,0,-.12,(.19-i*.017)*(wolf?1.4:1),(.17-i*.015)*(wolf?1.5:1),.31);if(wolf&&i<6)form(g,m.plate,0,.12,-.16,.12,.18,.29,diamond);tail.push(g);prev=g}
 if(wolf){for(let i=0;i<9;i++){const spike=taper(torso,[V(0,.52,-1.1+i*.23),V(0,.96+i*.015,-1.2+i*.23),V(0,1.30,-1.42+i*.23)],[.19,.12,.004],i%2?m.plate:m.light,10,8);}}
 else {for(let i=0;i<9;i++){const a=i*.91;form(torso,m.light,Math.sin(a)*.52,.17+.27*Math.cos(a),-1.0+i*.23,.025,.085,.32,diamond)}}
 return {root,animate(t,p){root.position.set(0,.1+Math.max(0,Math.sin(p*Math.PI))*.6,-1.7+3.4*p);torso.rotation.x=-.12*Math.sin(p*Math.PI);torso.position.y=1.62+.12*Math.sin(t*9);for(const l of legs){const a=t*9+(l.i%2===0?0:Math.PI)+(l.i<2?0:Math.PI*.8);l.hip.rotation.x=.60*Math.sin(a);l.knee.rotation.x=-.52*Math.max(0,Math.cos(a));l.ankle.rotation.x=.17*Math.sin(a+1)}tail.forEach((j,i)=>{j.rotation.y=.20*Math.sin(t*5-i*.4);j.rotation.x=.12*Math.cos(t*4-i*.2)});head.rotation.x=-.08+.14*Math.sin(t*5);jaw.rotation.x=.06+.38*Math.sin(Math.PI*p);}};
}
function golem(m){
 m.base.flatShading=true;m.plate.flatShading=true;const root=new T.Group(),torso=joint(root,0,2.3,0);form(torso,m.base,0,.35,0,1.0,1.05,.65,rock);form(torso,m.plate,0,.45,.36,.89,.66,.48,rock);form(torso,m.light,0,.58,.79,.30,.35,.12,rock);
 const head=joint(torso,0,1.12,.05);form(head,m.plate,0,.23,0,.53,.55,.48,rock);form(head,m.dark,0,.22,.35,.36,.20,.17,rock);
 const arms=[],legs=[];
 for(const side of [-1,1]){form(head,m.eye,side*.21,.27,.47,.13,.06,.07);const arm=joint(torso,side*.91,.76,0),elbow=joint(arm,side*.47,-.66,.03),fist=joint(elbow,side*.11,-.70,.08);form(arm,m.plate,side*.20,-.16,0,.55,.74,.52,rock);form(elbow,m.plate,side*.10,-.35,0,.48,.64,.50,rock);form(fist,m.base,0,-.17,.14,.52,.45,.48,rock);for(let j=0;j<3;j++)form(fist,m.plate,(j-1)*.24,-.23,.41,.15,.23,.18,rock);for(let j=0;j<4;j++)form(arm,j%2?m.light:m.plate,side*(.22+j*.10),.05+j*.14,-.25,.16,.28,.21,rock);arms.push({arm,elbow,fist,side});const hip=joint(root,side*.43,2.02,0),knee=joint(hip,0,-.88,0);form(hip,m.plate,0,-.33,0,.39,.65,.45,rock);form(knee,m.base,0,-.40,.08,.42,.59,.48,rock);form(knee,m.plate,0,-.84,.34,.48,.25,.73,rock);legs.push({hip,knee,side});}
 for(let i=0;i<7;i++)form(torso,i%2?m.light:m.plate,Math.sin(i*1.5)*.78,.4+.75*Math.cos(i*.52),-.53,.16,.25,.21,rock);
 return {root,animate(t,p){root.position.z=-1.0+2*p;torso.rotation.y=.21*Math.sin(p*TAU);torso.rotation.x=.25*Math.sin(p*Math.PI);for(const a of arms){a.arm.rotation.x=-.85-.9*Math.sin(p*Math.PI);a.arm.rotation.z=a.side*(.27+.38*Math.sin(t*3));a.elbow.rotation.x=-.3-.65*Math.sin(p*Math.PI)}for(const l of legs){l.hip.rotation.x=.22*Math.sin(t*4+l.side);l.knee.rotation.x=-.22*Math.max(0,Math.cos(t*4+l.side))}head.rotation.y=.08*Math.sin(t*3)}};
}
export function createGuardianScene(key,environ=null){
 const m=creatureMaterials(key),scene=new T.Scene();scene.background=new T.Color(0x07101b);scene.fog=new T.FogExp2(0x07101b,.035);if(environ)scene.environment=environ;
 const actor=key==='inferno'||key==='eclipse'?serpent(key,m):key==='tempest'?eagle(m):key==='titan'?golem(m):quadruped(key,m);scene.add(actor.root);
 const light=new T.DirectionalLight(0xffead1,3.1);light.position.set(-5,8,7);scene.add(light);const rim=new T.DirectionalLight(m.color,4.7);rim.position.set(5,4,-5);scene.add(rim);scene.add(new T.HemisphereLight(0xbad8ef,0x171221,1.2));
 const energy=new T.PointLight(m.color,45,15,2);energy.position.set(0,2,3);scene.add(energy);
 const camera=new T.PerspectiveCamera(39,1,.1,80);const floor=new T.Mesh(new T.CircleGeometry(12,80),new T.MeshStandardMaterial({color:0x10202e,metalness:.75,roughness:.32}));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
 const n=160,positions=new Float32Array(n*3),geo=new T.BufferGeometry(),colors=new Float32Array(n*3),c=new T.Color(m.color);geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('color',new T.BufferAttribute(colors,3));const motes=new T.Points(geo,new T.PointsMaterial({size:.11,vertexColors:true,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));scene.add(motes);
 const rings=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(2.4+i*.6,.026,7,100),new T.MeshBasicMaterial({color:m.color,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));r.rotation.x=Math.PI/2;r.position.y=.15+i*.05;scene.add(r);rings.push(r)}
 function update(t,p,aspect,ultimate=false){actor.animate(t,p);for(const mat of [m.base,m.plate])if(mat.userData.time)mat.userData.time.value=t;camera.aspect=aspect;camera.updateProjectionMatrix();const a=.72-.64*p,dist=(key==='tempest'?11.5:10.4)*(aspect<1.2?1.25:1);camera.position.set(Math.sin(a+((key==='volt'||key==='glacier') ? .33 : 0))*dist,4.1+1.0*(1-p),Math.cos(a)*dist-1.9*p);camera.lookAt(0,key==='tempest'?3.0:2.55,.2+1.0*p);rim.intensity=3.5+2.1*Math.sin(Math.PI*p);energy.intensity=(ultimate?40:18)+(ultimate?95:38)*Math.sin(Math.PI*p);
  for(let i=0;i<n;i++){const f=i/n,a=i*2.39996+t*(key==='tempest'?4.8:2.7),r=1.0+(i%29)/9+2.3*p,y=((f*17+t*.42)%1)*5;positions.set([Math.cos(a)*r,y,Math.sin(a)*r],i*3);const v=.35+.65*Math.sin(i*7.3+t*4)**2;colors.set([c.r*v,c.g*v,c.b*v],i*3)}geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;rings.forEach((r,i)=>{r.scale.setScalar(1+(ultimate?1.65:.5)*p+.11*Math.sin(t*7+i));r.material.opacity=.45*(1-p)+.12});}
 function dispose(){const gs=new Set(),ms=new Set();scene.traverse(o=>{if(o.geometry&&o.geometry!==sphere&&o.geometry!==diamond&&o.geometry!==rock)gs.add(o.geometry);if(o.material)ms.add(o.material)});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());scene.clear()}
 return {scene,camera,actor,update,dispose};
}
