// @ts-nocheck — source from approved Forest visual, retained without redesign.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const mats=new Map();
export function resetGeometry(){mats.clear();seed=215;}
function material(color,rough=.65){const k=color+'|'+rough;if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color,roughness:rough}));return mats.get(k)}
const beam=(w,h,d,c)=>new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.14),material(c));
const cyl=(r1,r2,h,color,n=24)=>new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),material(color));
function put(g,o,x=0,y=0,z=0){o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
function ball(g,r,c,x,y,z,sx=1,sy=1,sz=1){const o=new T.Mesh(new T.SphereGeometry(r,16,12),material(c));o.scale.set(sx,sy,sz);return put(g,o,x,y,z)}
function rod(g,A,B,r,color){const v=new T.Vector3().subVectors(B,A),o=cyl(r,r,v.length(),color,12);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize());put(g,o,...A.clone().add(B).multiplyScalar(.5).toArray());return o}
let seed=215;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
function stone(g,x,y,z,s=1,color='#8e8c79'){let m=new T.Mesh(new T.IcosahedronGeometry(s,1),material(color,.96));m.scale.set(.75+rnd()*.6,.5+rnd()*.55,.75+rnd()*.7);m.rotation.set(rnd()*3,rnd()*3,rnd()*3);return put(g,m,x,y,z)}
function tree(g,x,z,s=.9,palm=false){
 const t=new T.Group();if(palm){const trunk=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(.12,.8,.02),new T.Vector3(.28,1.7,.05),new T.Vector3(.15,2.28,.04)]);put(t,new T.Mesh(new T.TubeGeometry(trunk,12,.095,8,false),material('#89634b',.87)));for(let i=0;i<9;i++){const q=i*Math.PI*2/9,dx=Math.cos(q),dz=Math.sin(q),sx=-dz,sz=dx;const v=[],ind=[];for(let k=0;k<=10;k++){const u=k/10,L=1.22*u,y=2.27+.45*Math.sin(u*Math.PI)-.47*u,span=.25*Math.sin(u*Math.PI);v.push(.15+dx*L+sx*span,y-.06,.04+dz*L+sz*span,.15+dx*L,y,.04+dz*L,.15+dx*L-sx*span,y-.06,.04+dz*L-sz*span);if(k<10){let j=k*3;ind.push(j,j+3,j+1,j+1,j+3,j+4,j+1,j+4,j+2,j+2,j+4,j+5)}}const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));geometry.setIndex(ind);geometry.computeVertexNormals();geometry.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));let mat=material(['#397b28','#4e8f31','#2d6b30'][i%3],.88);mat.side=T.DoubleSide;put(t,new T.Mesh(geometry,mat))}for(let i=0;i<3;i++)ball(t,.11,'#75583a',.03+i*.13,2.18,.12)}
 else{put(t,cyl(.08,.18,1.3,'#6b4c33',10),0,.65,0);for(let i=0;i<6;i++){const a=i*Math.PI/3;rod(t,new T.Vector3(0,.7,0),new T.Vector3(Math.cos(a)*.45,1.42,Math.sin(a)*.45),.035,'#78543b');for(let j=0;j<3;j++){let r=.34+rnd()*.23;let m=new T.Mesh(new T.IcosahedronGeometry(r,2),material(['#316032','#56833e','#6b963e','#3a733d'][Math.floor(rnd()*4)],.9));m.scale.set(1.1,.8,1);put(t,m,Math.cos(a)*(.35+j*.09),1.35+rnd()*.5,Math.sin(a)*(.35+j*.09))}}ball(t,.52,'#56833e',0,1.97,0,1,.85,1)}
 t.scale.setScalar(s);put(g,t,x,-.5,z);return t
}
function batchStatic(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map(),old=[];g.traverse(o=>{if(!o.isMesh||o.geometry.attributes.color||Array.isArray(o.material))return;let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(geo);old.push(o)});for(const o of old){o.removeFromParent();o.geometry.dispose()}for(const [m,arr] of by){let combined=mergeGeometries(arr,false);for(const a of arr)a.dispose();if(combined)put(g,new T.Mesh(combined,m))}}

export {material,beam,cyl,put,ball,rod,stone,tree,batchStatic,rnd};
