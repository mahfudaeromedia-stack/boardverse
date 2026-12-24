import React,{useEffect,useRef} from 'react';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {TrayPhysics,TRAY_X,TRAY_Z,DIE_HALF} from '../../../packages/engines/dice-tray';
import {replayPose,type RollReplay} from '../../../packages/engines/physical-roll';
import {faceNormals,pipPattern,makeDie} from '../../../packages/engines/model-controls';
import {themeOf} from '../../../packages/engines/themes';
import type {ThemeId} from '../../../packages/game-core/types';
export type DiceStage='idle'|'shaking'|'rolling'|'result';
/** Project real 3D positions and quaternion-rotated faces into Canvas2D. No second WebGL context. */
export function paintDiceTray(canvas:HTMLCanvasElement,physics:TrayPhysics,theme:ThemeId){
 const ctx=canvas.getContext('2d');if(!ctx)return;const W=canvas.width,H=canvas.height,sc=W/7.5;
 const camera=new T.OrthographicCamera(-3.75,3.75,3.75*H/W,-3.75*H/W,.1,30);camera.position.set(0,7.8,6.8);camera.lookAt(0,.25,0);camera.updateMatrixWorld();
 const project=(v:T.Vector3)=>{const p=v.clone().project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2,p.z] as const};
 const poly=(points:readonly (readonly number[])[],color:string,stroke?:string)=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1,W/540);ctx.stroke()}};
 const p=(x:number,y:number,z:number)=>project(new T.Vector3(x,y,z));ctx.clearRect(0,0,W,H);
 const th=themeOf(theme),metal=th.material==='metal',stone=th.material==='stone',rim=metal?'#8295a1':stone?'#b4a78d':'#a77d51',side=metal?'#3a4b5b':stone?'#6c6352':'#64452e',floor=theme==='galactic'?'#172746':theme==='dragon'?'#532e35':theme==='indonesia'?'#174c53':'#244e3a';
 const a=TRAY_X,b=TRAY_Z,o=.22,h=.34;
 poly([p(-a-o,-.14,-b-o),p(a+o,-.14,-b-o),p(a+o,-.14,b+o),p(-a-o,-.14,b+o)],side);
 poly([p(-a,0,-b),p(a,0,-b),p(a,0,b),p(-a,0,b)],floor);
 // Subtle felt fibers clipped to the floor polygon.
 ctx.save();ctx.beginPath();[p(-a,0,-b),p(a,0,-b),p(a,0,b),p(-a,0,b)].forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.clip();
 for(let y=0;y<H;y+=5){ctx.strokeStyle=y%10?'#ffffff07':'#0000000b';ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y+W*.18);ctx.stroke()}
 ctx.restore();
 const wall=(x1:number,z1:number,x2:number,z2:number,ox:number,oz:number)=>{poly([p(x1,0,z1),p(x2,0,z2),p(x2,h,z2),p(x1,h,z1)],side);const top=[p(x1,h,z1),p(x2,h,z2),p(x2+ox,h,z2+oz),p(x1+ox,h,z1+oz)];poly(top,rim);ctx.save();ctx.beginPath();top.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.clip();for(let g=1;g<8;g++){const t=g/8,start=p(x1+ox*t,h,z1+oz*t),end=p(x2+ox*t,h,z2+oz*t);ctx.strokeStyle=g%2?'#4e2f192e':'#fff2ce20';ctx.lineWidth=g%2?1.3:1;ctx.beginPath();ctx.moveTo(start[0],start[1]);ctx.lineTo(end[0],end[1]);ctx.stroke()}ctx.restore()};
 wall(-a,-b,a,-b,0,-o);wall(-a,-b,-a,b,-o,0);wall(a,-b,a,b,o,0);
 const viewer=camera.position.clone().normalize();
 // Shadows and sorted visible faces; round pips lie on actual rotated cube faces.
 for(const die of physics.bodies){const shadow=project(new T.Vector3(die.p.x,.008,die.p.z));for(let i=7;i>=1;i--){ctx.beginPath();ctx.ellipse(shadow[0],shadow[1],sc*(.48+i*.031),sc*(.24+i*.016),0,0,Math.PI*2);ctx.fillStyle='rgba(0,0,0,'+Math.max(.014,.074-die.p.y*.014)+')';ctx.fill()}}
 const faces:{corners:ReturnType<typeof project>[];dots:ReturnType<typeof project>[][];depth:number;shade:string}[]=[];
 const d=DIE_HALF,k=d-.085,light=new T.Vector3(-.28,.91,.29).normalize();
 for(const die of physics.bodies){
 const world=(v:T.Vector3)=>project(v.clone().applyQuaternion(die.q).add(die.p));
 const surface=(verts:T.Vector3[],normal:T.Vector3,dots:T.Vector3[][]=[])=>{const n=normal.clone().applyQuaternion(die.q);if(n.dot(viewer)<.005)return;const corners=verts.map(world);const lum=.79+.21*Math.max(0,n.dot(light)),shade='rgb('+[255,249,229].map(v=>Math.round(v*lum)).join(',')+')';faces.push({corners,dots:dots.map(dot=>dot.map(world)),depth:corners.reduce((v,c)=>v+c[2],0)/corners.length,shade})};
 // Six inset faces, twelve chamfer bands and eight corner facets give the dice physical bevels.
 for(const f of Object.keys(faceNormals).map(Number)){const normal=faceNormals[f],q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),normal);const point=(x:number,y:number,z=d)=>new T.Vector3(x,y,z).applyQuaternion(q);surface([point(-k,-k),point(k,-k),point(k,k),point(-k,k)],normal,pipPattern[f].map(([x,y])=>Array.from({length:24},(_,i)=>point(x*d*.53+Math.cos(i*Math.PI/12)*d*.14,y*d*.53+Math.sin(i*Math.PI/12)*d*.14,d+.003))))}
 const axes=['x','y','z'] as const;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const u of [-1,1])for(const v of [-1,1]){const axis=axes[3-i-j],a=axes[i],b=axes[j],point=(x:number,y:number,z:number)=>{const p=new T.Vector3();p[a]=u*x;p[b]=v*y;p[axis]=z;return p},n=new T.Vector3();n[a]=u;n[b]=v;surface([point(d,k,-k),point(d,k,k),point(k,d,k),point(k,d,-k)],n.normalize())}
 for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])surface([new T.Vector3(x*d,y*k,z*k),new T.Vector3(x*k,y*d,z*k),new T.Vector3(x*k,y*k,z*d)],new T.Vector3(x,y,z).normalize());
 }
 faces.sort((x,y)=>y.depth-x.depth).forEach(f=>{poly(f.corners,f.shade);f.dots.forEach(d=>poly(d,'#202720'))});
 wall(-a,b,a,b,0,o);
}
/** Main renderer uses physical 3D mesh and lighting; Canvas projection remains the compatibility path. */
function webGLTray(canvas:HTMLCanvasElement,count:number,theme:ThemeId){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(1);renderer.setSize(720,500,false);renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3.75,3.75,3.75*500/720,-3.75*500/720,.1,30);camera.position.set(0,7.8,6.8);camera.lookAt(0,.25,0);
 const th=themeOf(theme),metal=th.material==='metal',stone=th.material==='stone';
 const rimColor=metal?'#7e91a1':stone?'#ab9c80':'#a57546',feltColor=theme==='galactic'?'#172746':theme==='dragon'?'#532e35':theme==='indonesia'?'#174c53':'#244e3a';
 const rim=new T.MeshStandardMaterial({color:rimColor,roughness:metal?.36:.76,metalness:metal?.57:.02});const felt=new T.MeshStandardMaterial({color:feltColor,roughness:1});
 // Real, small-scale textured surfaces: no clipped illustration behind game components.
 const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=128;const tex=texCanvas.getContext('2d');if(tex){tex.fillStyle='#a9a9a9';tex.fillRect(0,0,128,128);let x=77;for(let i=0;i<5000;i++){x=(Math.imul(x,1664525)+1013904223)>>>0;const px=x%128,py=(x>>>8)%128;tex.fillStyle=i%2?'#858585':'#c4c4c4';tex.fillRect(px,py,2,1)}const bump=new T.CanvasTexture(texCanvas);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(5,4);felt.bumpMap=bump;felt.bumpScale=.028}
 const box=(w:number,h:number,l:number,x:number,y:number,z:number,mat:T.Material)=>{const m=new T.Mesh(new RoundedBoxGeometry(w,h,l,3,Math.min(w,h,l)*.22),mat);m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=true;scene.add(m);return m};
 box(TRAY_X*2+.48,.25,TRAY_Z*2+.48,0,-.18,0,rim);box(TRAY_X*2,.1,TRAY_Z*2,0,-.045,0,felt);
 for(const z of [-TRAY_Z-.12,TRAY_Z+.12])box(TRAY_X*2+.48,.49,.26,0,.12,z,rim);
 for(const x of [-TRAY_X-.12,TRAY_X+.12])box(.26,.49,TRAY_Z*2,x,.12,0,rim);
 scene.add(new T.HemisphereLight('#fff9ef','#6e848a',2.15));const key=new T.DirectionalLight('#fff7e8',2.7);key.position.set(-3,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-4.5;key.shadow.camera.right=4.5;key.shadow.camera.top=4.5;key.shadow.camera.bottom=-4.5;key.shadow.normalBias=.025;key.shadow.bias=-.0005;scene.add(key,new T.AmbientLight('#ffffff',.35));
 const meshes=Array.from({length:count},()=>{const die=makeDie(DIE_HALF*2);die.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}});scene.add(die);return die});
 return {paint:(engine:TrayPhysics)=>{meshes.forEach((m,i)=>{m.position.copy(engine.bodies[i].p);m.quaternion.copy(engine.bodies[i].q)});renderer.render(scene,camera)},dispose:()=>{const materials=new Set<T.Material>();scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)}});for(const m of materials){if(m instanceof T.MeshStandardMaterial)m.bumpMap?.dispose();m.dispose()}renderer.dispose();renderer.forceContextLoss()}};
}
export function DiceTray({theme,count,stage,values=[],power=0,serial=0,replay,onLanded}:{theme:ThemeId;count:number;stage:DiceStage;values?:number[];power?:number;serial?:number;replay?:RollReplay|null;onLanded?:(serial:number)=>void}){
 const ref=useRef<HTMLCanvasElement>(null),gl=useRef<HTMLCanvasElement>(null),current=useRef({stage,values,power,serial,theme,replay,onLanded});current.current={stage,values,power,serial,theme,replay,onLanded};
 useEffect(()=>{const canvas=ref.current,gpu=gl.current;if(!canvas||!gpu)return;let renderer:ReturnType<typeof webGLTray>|null=null;try{renderer=webGLTray(gpu,count,theme)}catch{}const fallback=()=>{const old=renderer;renderer=null;old?.dispose();gpu.hidden=true;canvas.hidden=false;paintDiceTray(canvas,engine,theme)};const contextLost=(e:Event)=>{e.preventDefault();fallback()};gpu.addEventListener('webglcontextlost',contextLost);gpu.hidden=!renderer;canvas.hidden=!!renderer;const engine=new TrayPhysics(count);let raf=0,last=0,prev:DiceStage='idle',previousSerial=-1,shakeAt=0,acc=0,played=-1,elapsed=0,landed=false,blend:{p:T.Vector3;q:T.Quaternion}[]=[];const frame=(now:number)=>{const c=current.current,dt=last?Math.min(.04,(now-last)/1000):0;last=now;const changed=c.stage!==prev||c.serial!==previousSerial;
 if(changed){if(c.stage==='idle')engine.settle(c.values);else if(c.stage==='shaking')engine.shake(Math.max(.5,c.power));else if(c.stage==='result'&&!c.replay)engine.settle(c.values);prev=c.stage;previousSerial=c.serial;acc=0}
 const replaying=!!c.replay&&(c.stage==='rolling'||c.stage==='result');
 let paint=changed;
 if(replaying){if(played!==c.serial){played=c.serial;elapsed=c.stage==='result'?c.replay!.durationMs:-150;landed=false;blend=engine.bodies.map(b=>({p:b.p.clone(),q:b.q.clone()}))}
  if(!landed){if(!document.hidden)elapsed+=dt*1000;replayPose(c.replay!,Math.max(0,elapsed),engine.bodies);
   if(elapsed<0){const t=Math.max(0,Math.min(1,(elapsed+150)/150));engine.bodies.forEach((b,i)=>{b.p.lerpVectors(blend[i].p,b.p,t);b.q.copy(blend[i].q.clone().slerp(b.q,t))})}
   if(elapsed>=c.replay!.durationMs){landed=true;c.onLanded?.(c.serial)}paint=true}
 }else if(c.stage==='shaking'||c.stage==='rolling'){if(now-shakeAt>170){engine.shake(Math.max(.35,c.power));shakeAt=now}acc+=dt;while(acc>=1/120){engine.step(1/120);acc-=1/120}paint=true}
 if(paint){if(renderer){try{renderer.paint(engine)}catch{fallback()}}else paintDiceTray(canvas,engine,c.theme)}
 raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);gpu.removeEventListener('webglcontextlost',contextLost);renderer?.dispose()}},[count,theme]);
 const label=stage==='result'?'Hasil dadu '+values.join(' dan '):stage==='rolling'?'Dadu sedang dilempar':stage==='shaking'?'Dadu sedang dikocok':'Arena dadu siap';
 return <div className="tray-render" role="img" aria-label={label}><canvas ref={gl} hidden className="physical-dice-tray" width={720} height={500} aria-hidden="true"/><canvas ref={ref} className="physical-dice-tray" width={720} height={500} aria-hidden="true"/></div>;
}
export function DiceResult({values}:{values:number[]}){return <div className="official-result" role="status"><small>HASIL DADU</small><strong>{values.reduce((a,b)=>a+b,0)}</strong>{values.length>1&&<span>{values.join(' + ')}</span>}</div>}
