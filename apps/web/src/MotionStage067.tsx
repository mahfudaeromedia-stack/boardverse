import {useEffect,useRef,useState,type MutableRefObject} from 'react';
import * as T from 'three';
import {graphicsScale,readQuality} from '../../../packages/engines/graphics';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {slashVector} from '../../../packages/games/sweep-v070';
import type {PerformanceRound} from '../../../packages/games/performance-v070';
import {bambooPitches} from '../../../packages/games/score-v070';
import {arenaArchitecture,angklungModel,starbladeHilt} from './arena-models-v070';
import type {MotionGameId,MotionDirection} from '../../../packages/games/motion';
import {type LiveInput,cubeCenter,halfCube,bladeFor} from '../../../packages/games/motion-v067';
export const palette:Record<MotionDirection,number>={left:0x34e7ff,right:0xffd257,up:0xf95fc9,down:0x62eb8f};
export const laneX:Record<MotionDirection,number>={left:-1.68,right:-.56,up:.56,down:1.68};
const v=(p:{x:number;y:number;z:number})=>new T.Vector3(p.x,p.y,p.z);
const glow=(color:number)=>new T.MeshBasicMaterial({color});
const box=(w:number,h:number,d:number,material:T.Material)=>new T.Mesh(new T.BoxGeometry(w,h,d),material);
function cylinder(radius:number,length:number,material:T.Material){return new T.Mesh(new T.CylinderGeometry(radius,radius,length,16),material)}
function rod(mesh:T.Mesh,a:T.Vector3,b:T.Vector3){const delta=b.clone().sub(a);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize());mesh.scale.y=delta.length()}
export function MotionStage067({mode,roundRef,clock,pose,guide,onFailure,onPointer}:{mode:MotionGameId;roundRef:MutableRefObject<PerformanceRound|null>;clock:MutableRefObject<number>;pose:MutableRefObject<LiveInput>;guide:boolean;onFailure:()=>void;onPointer?:(x:number,y:number)=>void}){
 const host=useRef<HTMLDivElement>(null),cb=useRef({onFailure,guide,onPointer});cb.current={onFailure,guide,onPointer};const [failed,setFailed]=useState(false);
 useEffect(()=>{const root=host.current;if(!root)return;const quality=readQuality();let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:quality!=='performance',powerPreference:quality==='performance'?'low-power':'high-performance'});}catch{setFailed(true);cb.current.onFailure();return}
 renderer.setClearColor(0x081126);renderer.outputColorSpace=T.SRGBColorSpace;root.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','Live 3D game arena');renderer.domElement.style.touchAction='none';renderer.domElement.dataset.renderer='three-webgl';
 const scene=new T.Scene();scene.background=new T.Color(mode==='angklung'?0x091f26:0x071023);scene.fog=new T.FogExp2(scene.background,.035);
 const camera=new T.PerspectiveCamera(46,1,.1,70);camera.position.set(0,0,6.3);camera.lookAt(0,0,-10);
 scene.add(new T.HemisphereLight(mode==='angklung'?0xffe3b7:0xc7ddff,mode==='angklung'?0x47321c:0x222651,2.1));const sun=new T.DirectionalLight(mode==='angklung'?0xffd7a0:0x86caff,2.8);sun.position.set(4,8,5);scene.add(sun);
 for(const [x,c] of [[-4,0x28bcff],[4,0xf046c9]]){const l=new T.PointLight(c,65,30);l.position.set(x,1,-3);scene.add(l)}
 const architecture=arenaArchitecture(mode);scene.add(architecture.group);
 const stars=new Float32Array(350*3);for(let i=0;i<350;i++){stars[i*3]=Math.sin(i*91.71)*15;stars[i*3+1]=Math.cos(i*39.3)*8;stars[i*3+2]=-5-(i*13.13%49)}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(stars,3));scene.add(new T.Points(sg,new T.PointsMaterial({color:0x8fc9f6,size:.035,transparent:true,opacity:.65})));
 const bambooX=(i:number)=>(i-3.5)*.9;
 const targets=new T.Group();scene.add(targets);
 if(mode!=='saber'){
  const lanes=mode==='rhythm'?Object.entries(laneX).map(([d,x])=>({x,c:palette[d as MotionDirection]})):bambooPitches.map((_,i)=>({x:bambooX(i),c:0xffce75}));
  for(const {x,c} of lanes){
   const radius=mode==='angklung'?.26:.33,ring=new T.Mesh(new T.TorusGeometry(radius,.035,12,44),glow(c));ring.position.set(x,-.46,0);targets.add(ring);
   const track=box(.025,.025,37,glow(c));track.position.set(x,-.85,-18);targets.add(track);
  }
 }
 const blade=new T.Group();scene.add(blade);const bladeCore=cylinder(.064,1,glow(0xe9feff));const halo=cylinder(.115,1,new T.MeshBasicMaterial({color:0x1ccfff,transparent:true,opacity:.28,depthWrite:false,blending:T.AdditiveBlending}));const hilt=starbladeHilt();blade.add(halo,bladeCore,hilt);blade.visible=mode==='saber';
 const trailGeo=new T.BufferGeometry(),trailPos=new Float32Array(12*6*3);trailGeo.setAttribute('position',new T.BufferAttribute(trailPos,3));trailGeo.setDrawRange(0,0);
 const trail=new T.Mesh(trailGeo,new T.MeshBasicMaterial({color:0x37cbff,transparent:true,opacity:.21,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));trail.frustumCulled=false;scene.add(trail);
 const trace:{a:T.Vector3;b:T.Vector3;time:number}[]=[];
 const bamboo=mode==='angklung'?bambooPitches.map((pitch,i)=>{const g=angklungModel(i);g.position.set(bambooX(i),-1.85,.3);scene.add(g);
  const halo=new T.Mesh(new T.TorusGeometry(.33,.025,10,30),glow(0xffc55c));halo.rotation.x=Math.PI/2;halo.position.set(bambooX(i),-1.78,.3);halo.visible=false;scene.add(halo);return {pitch,g,halo}
 }):[];
 const objects=new Map<number,{g:T.Group;tail?:T.Mesh}>();let previous:PerformanceRound|null=null;const seen=new Set<number>();const fragments:{mesh:T.Mesh;vel:T.Vector3;life:number}[]=[];
 const destroy=(g:T.Object3D)=>{g.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments||o instanceof T.Points){o.geometry.dispose();const a=Array.isArray(o.material)?o.material:[o.material];a.forEach(m=>m.dispose())}});g.removeFromParent()};
 const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;renderer.setPixelRatio(graphicsScale(quality,w,h,devicePixelRatio||1));renderer.setSize(w,h);camera.aspect=w/h;camera.position.z=Math.max(6.3,(mode==='angklung'?8.7:5.4)/camera.aspect);camera.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(root);resize();
 let raf=0,last=performance.now(),lastRender=0,previewPosition={x:0,y:0},previewVector={x:0,y:-1};const frame=(now:number)=>{if(document.hidden||quality==='performance'&&now-lastRender<32){raf=requestAnimationFrame(frame);return}lastRender=now;const dt=Math.min(.05,(now-last)/1000);last=now;const r=roundRef.current,t=clock.current,p=pose.current;architecture.update(t);
 if(r!==previous){for(const o of objects.values())destroy(o.g);objects.clear();seen.clear();trace.length=0;trailGeo.setDrawRange(0,0);previous=r}
 if(mode==='saber'&&r){const slash=r.lastSlash,sv=slash?slashVector(slash.direction):{x:0,y:-1},age=slash?t-slash.time:10,progress=Math.min(1,Math.max(0,age/.24));const shown=r.track.directional?bladeFor(age<.36?{x:sv.x*(-.68+1.36*progress),y:sv.y*(-.68+1.36*progress)}:{x:0,y:.45},sv):r.blade;const {grip:g,tip:b}=shown;const a=v(g),end=v(b),direction=end.clone().sub(a).normalize();rod(bladeCore,a,end);rod(halo,a,end);hilt.position.copy(a);hilt.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction);
 if(p.valid&&(!trace.length||a.distanceTo(trace.at(-1)!.a)>.025)){trace.push({a:a.clone(),b:end.clone(),time:now});if(trace.length>12)trace.shift()}
 while(trace.length&&now-trace[0].time>145)trace.shift();
 let n=0;for(let i=1;i<trace.length;i++){const q=trace[i-1],w=trace[i];for(const pt of [q.a,q.b,w.b,q.a,w.b,w.a]){trailPos[n++]=pt.x;trailPos[n++]=pt.y;trailPos[n++]=pt.z}}
 trailGeo.attributes.position.needsUpdate=true;trailGeo.setDrawRange(0,n/3);
 }
 else if(mode==='saber'){
 const target=p.valid?p:previewPosition,dx=target.x-previewPosition.x,dy=target.y-previewPosition.y,n=Math.hypot(dx,dy);
 if(n>.015)previewVector={x:dx/n,y:dy/n};
 previewPosition={x:previewPosition.x+dx*.35,y:previewPosition.y+dy*.35};
 const b=bladeFor(previewPosition,previewVector),a=v(b.grip),end=v(b.tip),direction=end.clone().sub(a).normalize();
 rod(bladeCore,a,end);rod(halo,a,end);hilt.position.copy(a);hilt.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction)
 }
 if(mode==='angklung')for(const station of bamboo){const active=r?.activePitches.has(station.pitch)??false;station.halo.visible=active;station.g.rotation.z+=((active?Math.sin(now*.046)*.10:0)-station.g.rotation.z)*.30}
 if(r){for(const c of r.cues){const outcome=r.outcomes.get(c.id);if(outcome&&!seen.has(c.id)){seen.add(c.id);const obj=objects.get(c.id);if(obj&&outcome.grade!=='miss'){if(mode==='saber'){const vertical=c.direction==='up'||c.direction==='down';for(const sign of [-1,1]){const piece=box(vertical?halfCube*.9:halfCube*1.8,vertical?halfCube*1.8:halfCube*.9,halfCube*1.8,new T.MeshStandardMaterial({color:palette[c.direction],emissive:palette[c.direction],emissiveIntensity:.4,metalness:.35,roughness:.3}));piece.position.copy(obj.g.position);piece.position.add(new T.Vector3(vertical?sign*.12:0,vertical?0:sign*.12,0));scene.add(piece);fragments.push({mesh:piece,vel:new T.Vector3(vertical?sign*1.8:0,vertical?0:sign*1.8,.7),life:.45})}}
 for(let i=0;i<7;i++){const m=box(.10,.10,.10,glow(mode==='angklung'?0xffd078:palette[c.direction]));m.position.copy(obj.g.position);const a=i*Math.PI*2/7;scene.add(m);fragments.push({mesh:m,vel:new T.Vector3(Math.cos(a)*2,Math.sin(a)*2,.6+i*.12),life:.45})}}}
 if(outcome||c.at-t>3.7||t>c.end+.5){const o=objects.get(c.id);if(o){destroy(o.g);objects.delete(c.id)}continue}
 let o=objects.get(c.id);if(!o){const g=new T.Group();let tail:T.Mesh|undefined;const col=mode==='angklung'?0xffd078:palette[c.direction];
 if(mode==='saber'){const body=new T.Mesh(new RoundedBoxGeometry(halfCube*2,halfCube*2,halfCube*2,2,.055),new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.16,roughness:.24,metalness:.42}));g.add(body);const outlineSource=new T.BoxGeometry(halfCube*1.88,halfCube*1.88,halfCube*1.88),outlineGeo=new T.EdgesGeometry(outlineSource);outlineSource.dispose();const outline=new T.LineSegments(outlineGeo,new T.LineBasicMaterial({color:col,transparent:true,opacity:.72}));g.add(outline);const mark=new T.Group();const stem=box(.07,.23,.012,glow(0xffffff));stem.position.y=-.05;const shape=new T.Shape();shape.moveTo(-.15,.04);shape.lineTo(0,.21);shape.lineTo(.15,.04);shape.closePath();mark.add(stem,new T.Mesh(new T.ShapeGeometry(shape),glow(0xffffff)));mark.position.z=halfCube+.009;const dir=slashVector(c.slashDirection??c.direction);mark.rotation.z=Math.atan2(-dir.y,dir.x)-Math.PI/2;g.add(mark)}
 else{const disc=new T.Mesh(new T.CylinderGeometry(.28,.28,.12,32),new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.45,metalness:.35,roughness:.22}));disc.rotation.x=Math.PI/2;g.add(disc);const ring=new T.Mesh(new T.TorusGeometry(.27,.035,12,32),glow(0xffffff));ring.position.z=.08;g.add(ring);if(c.end>c.at){tail=box(.18,.13,1,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.65}));g.add(tail)}}
 scene.add(g);o={g,tail};objects.set(c.id,o)}
 if(mode==='saber')o.g.position.copy(v({...cubeCenter(c,t),...(r.track.directional?{x:0,y:0}:{})}));else{const at=Math.max(c.at,Math.min(t,c.end));o.g.position.set(mode==='rhythm'?laneX[c.direction]:bambooX(c.lane),-.46,(t-at)*6.6);if(o.tail){const len=Math.max(.01,(c.end-at)*6.6);o.tail.scale.z=len;o.tail.position.z=-len/2}}
 }}
 for(let i=fragments.length-1;i>=0;i--){const f=fragments[i];f.life-=dt;f.mesh.position.addScaledVector(f.vel,dt);f.mesh.rotation.x+=dt*8;f.mesh.scale.setScalar(Math.max(.01,f.life/.45));if(f.life<=0){destroy(f.mesh);fragments.splice(i,1)}}
 renderer.render(scene,camera);raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame);
 const move=(e:PointerEvent)=>{const rect=renderer.domElement.getBoundingClientRect();const ndc=new T.Vector3((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2,.5);ndc.unproject(camera);const ray=ndc.sub(camera.position);const plane=camera.position.clone().addScaledVector(ray,-camera.position.z/ray.z);cb.current.onPointer?.(plane.x/2.17,-(plane.y-.05)/1.32)};const lost=(e:Event)=>{e.preventDefault();cancelAnimationFrame(raf);setFailed(true);cb.current.onFailure()};renderer.domElement.addEventListener('webglcontextlost',lost);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerdown',move);
 return()=>{cancelAnimationFrame(raf);ro.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.domElement.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('pointerdown',move);destroy(scene);renderer.dispose();renderer.domElement.remove()}
 },[mode]);
 return <div className="mv67-stage" ref={host}>{failed&&<div className="mv67-error">WebGL 3D is unavailable on this device.</div>}</div>
}
