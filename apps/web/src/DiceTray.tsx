import React,{useEffect,useRef} from 'react';
import {gameAudio} from './audio';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {TrayPhysics,TRAY_RADIUS,TRAY_SEGMENTS,DIE_HALF} from '../../../packages/engines/dice-tray';
import {domeMesh,DOME_BASE,DOME_HEIGHT,DOME_RADIUS} from '../../../packages/engines/dice-dome';
import {replayPose,type RollReplay} from '../../../packages/engines/physical-roll';
import {faceNormals,pipPattern,makeDie} from '../../../packages/engines/model-controls';
import {fitCanvas,graphicsScale,readQuality} from '../../../packages/engines/graphics';
import {themeOf} from '../../../packages/engines/themes';
import type {ThemeId} from '../../../packages/game-core/types';
const palettes:Record<ThemeId,{rim:string;side:string;floor:string}>={royal:{rim:'#b39456',side:'#583c25',floor:'#782e3b'},'classic-ludo':{rim:'#aa7649',side:'#573921',floor:'#315b42'},galactic:{rim:'#7186af',side:'#253b60',floor:'#122c54'},jungle:{rim:'#8c9973',side:'#3d5033',floor:'#2d684c'},'classic-snakes':{rim:'#ca9660',side:'#603f2b',floor:'#315c67'},dragon:{rim:'#a76346',side:'#47282a',floor:'#683128'},indonesia:{rim:'#a6794d',side:'#584027',floor:'#146366'},world:{rim:'#bd995b',side:'#425869',floor:'#284c76'},metro:{rim:'#7e99a5',side:'#293e43',floor:'#26575d'}};
export const trayPalette=(theme:ThemeId)=>palettes[theme];
export type DiceStage='idle'|'shaking'|'rolling'|'result';
/** Project real 3D positions and quaternion-rotated faces into Canvas2D. No second WebGL context. */
export function paintDiceTray(canvas:HTMLCanvasElement,physics:TrayPhysics,theme:ThemeId){
 const ctx=canvas.getContext('2d');if(!ctx)return;const W=canvas.width,H=canvas.height,sc=W/8.5;
 const camera=new T.OrthographicCamera(-4.25,4.25,4.25*H/W,-4.25*H/W,.1,30);camera.position.set(0,7.8,6.8);camera.lookAt(0,1.05,0);camera.updateMatrixWorld();
 const project=(v:T.Vector3)=>{const p=v.clone().project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2,p.z] as const};
 const poly=(points:readonly (readonly number[])[],color:string,stroke?:string)=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1,W/540);ctx.stroke()}};
 const p=(x:number,y:number,z:number)=>project(new T.Vector3(x,y,z));ctx.clearRect(0,0,W,H);
 const th=themeOf(theme),{rim,side,floor}=trayPalette(theme),r=TRAY_RADIUS,h=.66,o=.26;
 const vertex=(i:number,radius:number,y:number)=>{const a=(i+.5)*2*Math.PI/TRAY_SEGMENTS,rr=radius/Math.cos(Math.PI/TRAY_SEGMENTS);return p(Math.cos(a)*rr,y,Math.sin(a)*rr)};
 const circle=(radius:number,y:number)=>Array.from({length:TRAY_SEGMENTS},(_,i)=>vertex(i,radius,y));
 poly(circle(r+o,-.18),side);poly(circle(r,0),floor);
 const wall=(i:number)=>{const j=(i+1)%TRAY_SEGMENTS;poly([vertex(i,r,0),vertex(j,r,0),vertex(j,r,h),vertex(i,r,h)],side);poly([vertex(i,r,h),vertex(j,r,h),vertex(j,r+o,h),vertex(i,r+o,h)],rim,i%5===0?th.accent:undefined)};
 for(let i=0;i<TRAY_SEGMENTS;i++)if(Math.sin((i+1)*2*Math.PI/TRAY_SEGMENTS)<0)wall(i);
 // Radial engraving on the rim only, never the rolling surface.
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
 for(let i=0;i<TRAY_SEGMENTS;i++)if(Math.sin((i+1)*2*Math.PI/TRAY_SEGMENTS)>=0)wall(i);
 // Curved transparent cover: two subtle visual meridians, no opaque overlay.
 for(const a of [0,Math.PI*.34]){ctx.beginPath();for(let i=0;i<=60;i++){const t=i*Math.PI/60,rr=DOME_RADIUS*Math.cos(t),v=p(rr*Math.cos(a),DOME_BASE+DOME_HEIGHT*Math.sin(t),rr*Math.sin(a));i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1])}ctx.strokeStyle='rgba(183,225,245,.32)';ctx.lineWidth=Math.max(1,W/420);ctx.stroke()}

}
/** Main renderer uses physical 3D mesh and lighting; Canvas projection remains the compatibility path. */
function webGLTray(canvas:HTMLCanvasElement,count:number,theme:ThemeId){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});const resize=()=>{const r=canvas.parentElement!.getBoundingClientRect(),w=Math.max(200,r.width);renderer.setPixelRatio(graphicsScale(readQuality(),w,w,window.devicePixelRatio||1));renderer.setSize(w,w,false)};resize();renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-4.25,4.25,4.25,-4.25,.1,30);camera.position.set(0,7.8,6.8);camera.lookAt(0,1.05,0);
 const th=themeOf(theme),metal=th.material==='metal',palette=trayPalette(theme);
 const rim=new T.MeshStandardMaterial({color:palette.rim,roughness:metal?.36:.76,metalness:metal?.57:.02});const felt=new T.MeshStandardMaterial({color:palette.floor,roughness:1});
 // Real, small-scale textured surfaces: no clipped illustration behind game components.
 const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=128;const tex=texCanvas.getContext('2d');if(tex){tex.fillStyle='#a9a9a9';tex.fillRect(0,0,128,128);let x=77;for(let i=0;i<5000;i++){x=(Math.imul(x,1664525)+1013904223)>>>0;const px=x%128,py=(x>>>8)%128;tex.fillStyle=i%2?'#858585':'#c4c4c4';tex.fillRect(px,py,2,1)}const bump=new T.CanvasTexture(texCanvas);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(5,4);felt.bumpMap=bump;felt.bumpScale=.028}
 const mesh=(geometry:T.BufferGeometry,mat:T.Material,y:number)=>{const m=new T.Mesh(geometry,mat);m.position.y=y;m.receiveShadow=true;m.castShadow=true;scene.add(m);return m};
 mesh(new T.CylinderGeometry(TRAY_RADIUS+.28,TRAY_RADIUS+.28,.25,TRAY_SEGMENTS),rim,-.15);
 mesh(new T.CylinderGeometry(TRAY_RADIUS,TRAY_RADIUS,.1,TRAY_SEGMENTS),felt,-.052);
 for(let i=0;i<TRAY_SEGMENTS;i++){const a=i*Math.PI*2/TRAY_SEGMENTS,wall=mesh(new T.BoxGeometry(.28,.76,2*(TRAY_RADIUS+.28)*Math.tan(Math.PI/TRAY_SEGMENTS)+.05),rim,.32);wall.position.x=Math.cos(a)*(TRAY_RADIUS+.14);wall.position.z=Math.sin(a)*(TRAY_RADIUS+.14);wall.rotation.y=-a}
 const cage=domeMesh(),glassGeo=new T.BufferGeometry();glassGeo.setAttribute('position',new T.BufferAttribute(cage.vertices,3));glassGeo.setIndex(new T.BufferAttribute(cage.indices,1));glassGeo.computeVertexNormals();const glass=new T.Mesh(glassGeo,new T.MeshPhysicalMaterial({color:0xb9dded,metalness:.1,roughness:.13,transparent:true,opacity:.10,depthWrite:false,side:T.DoubleSide}));glass.renderOrder=10;scene.add(glass);
 for(const a of [0,Math.PI*.34]){const points=Array.from({length:65},(_,i)=>{const t=i*Math.PI/64,r=DOME_RADIUS*Math.cos(t);return new T.Vector3(r*Math.cos(a),DOME_BASE+DOME_HEIGHT*Math.sin(t),r*Math.sin(a))});const glint=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0xc7e7f6,transparent:true,opacity:.26}));glint.renderOrder=11;scene.add(glint)}
 const accent=new T.MeshStandardMaterial({color:th.accent,metalness:.5,roughness:.45,emissive:th.accent,emissiveIntensity:theme==='galactic'?.35:.04});
 for(let i=0;i<20;i++){const a=i*Math.PI/10,gem=mesh(new T.BoxGeometry(.09,.055,.19),accent,.715);gem.position.x=Math.cos(a)*(TRAY_RADIUS+.14);gem.position.z=Math.sin(a)*(TRAY_RADIUS+.14);gem.rotation.y=-a}
 scene.add(new T.HemisphereLight('#fff9ef','#6e848a',2.15));const key=new T.DirectionalLight('#fff7e8',2.7);key.position.set(-3,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-4.5;key.shadow.camera.right=4.5;key.shadow.camera.top=4.5;key.shadow.camera.bottom=-4.5;key.shadow.normalBias=.025;key.shadow.bias=-.0005;scene.add(key,new T.AmbientLight('#ffffff',.35));
 const meshes=Array.from({length:count},()=>{const die=makeDie(DIE_HALF*2);die.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}});scene.add(die);return die});
 return {resize,paint:(engine:TrayPhysics)=>{meshes.forEach((m,i)=>{m.position.copy(engine.bodies[i].p);m.quaternion.copy(engine.bodies[i].q)});renderer.render(scene,camera)},dispose:()=>{const materials=new Set<T.Material>();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Line){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)}});for(const m of materials){if(m instanceof T.MeshStandardMaterial)m.bumpMap?.dispose();m.dispose()}renderer.dispose();renderer.forceContextLoss()}};
}
export function DiceTray({theme,count,stage,values=[],power=0,serial=0,replay,onLanded}:{theme:ThemeId;count:number;stage:DiceStage;values?:number[];power?:number;serial?:number;replay?:RollReplay|null;onLanded?:(serial:number)=>void}){
 const ref=useRef<HTMLCanvasElement>(null),gl=useRef<HTMLCanvasElement>(null),current=useRef({stage,values,power,serial,theme,replay,onLanded});current.current={stage,values,power,serial,theme,replay,onLanded};
 useEffect(()=>{const canvas=ref.current,gpu=gl.current;if(!canvas||!gpu)return;let renderer:ReturnType<typeof webGLTray>|null=null;try{renderer=webGLTray(gpu,count,theme)}catch{}const fallback=()=>{const old=renderer;renderer=null;old?.dispose();gpu.hidden=true;canvas.hidden=false;paintDiceTray(canvas,engine,theme)};const contextLost=(e:Event)=>{e.preventDefault();fallback()};gpu.addEventListener('webglcontextlost',contextLost);gpu.hidden=!renderer;canvas.hidden=!!renderer;const engine=new TrayPhysics(count);const ro=new ResizeObserver(()=>{renderer?.resize();if(!renderer)fitCanvas(canvas);if(renderer)renderer.paint(engine);else paintDiceTray(canvas,engine,theme)});ro.observe(canvas.parentElement!);let raf=0,last=0,prev:DiceStage='idle',previousSerial=-1,shakeAt=0,acc=0,played=-1,elapsed=0,landed=false,impactIndex=0,blend:{p:T.Vector3;q:T.Quaternion}[]=[];const frame=(now:number)=>{const c=current.current,dt=last?Math.min(.04,(now-last)/1000):0;last=now;const changed=c.stage!==prev||c.serial!==previousSerial;
 if(changed){if(c.stage==='idle')engine.settle(c.values);else if(c.stage==='shaking'){engine.shake(Math.max(.5,c.power));shakeAt=now;}else if(c.stage==='result'&&!c.replay)engine.settle(c.values);prev=c.stage;previousSerial=c.serial;acc=0}
 const replaying=!!c.replay&&(c.stage==='rolling'||c.stage==='result');
 let paint=changed;
 if(replaying){if(played!==c.serial){played=c.serial;elapsed=c.stage==='result'?c.replay!.durationMs:-220;landed=false;impactIndex=c.stage==='result'?(c.replay!.impacts?.length??0):0;blend=engine.bodies.map(b=>({p:b.p.clone(),q:b.q.clone()}))}
  if(!landed){if(!document.hidden)elapsed+=dt*1000;replayPose(c.replay!,Math.max(0,elapsed),engine.bodies);
   if(elapsed<0){const u=Math.max(0,Math.min(1,(elapsed+220)/220)),t=u*u*(3-2*u);engine.bodies.forEach((b,i)=>{b.p.lerpVectors(blend[i].p,b.p,t);b.q.copy(blend[i].q.clone().slerp(b.q,t))})}
   const impacts=c.replay!.impacts??[];while(impactIndex<impacts.length&&impacts[impactIndex].at<=elapsed){const hit=impacts[impactIndex++];if(elapsed-hit.at<130)gameAudio.impact(hit.kind,hit.strength)}
   if(elapsed>=c.replay!.durationMs){landed=true;c.onLanded?.(c.serial)}paint=true}
 }else if(c.stage==='shaking'||c.stage==='rolling'){if(now-shakeAt>275){engine.shake(Math.max(.35,c.power));shakeAt=now}acc+=dt;while(acc>=1/120){engine.step(1/120,hit=>gameAudio.impact(hit.kind,hit.strength));acc-=1/120}paint=true}
 if(paint){if(renderer){try{renderer.paint(engine)}catch{fallback()}}else paintDiceTray(canvas,engine,c.theme)}
 raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);ro.disconnect();gpu.removeEventListener('webglcontextlost',contextLost);renderer?.dispose()}},[count,theme]);
 const label=stage==='result'?'Hasil dadu '+values.join(' dan '):stage==='rolling'?'Dadu sedang dilempar':stage==='shaking'?'Dadu sedang dikocok':'Arena dadu siap';
 return <div className="tray-render" role="img" aria-label={label}><canvas ref={gl} hidden className="physical-dice-tray" width={720} height={720} aria-hidden="true"/><canvas ref={ref} className="physical-dice-tray" width={720} height={720} aria-hidden="true"/></div>;
}
export function DiceResult({values}:{values:number[]}){return <div className="official-result" role="status"><small>HASIL DADU</small><strong>{values.reduce((a,b)=>a+b,0)}</strong>{values.length>1&&<span>{values.join(' + ')}</span>}</div>}
