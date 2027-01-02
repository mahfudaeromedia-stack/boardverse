import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {graphicsScale,readQuality} from '../../../packages/engines/graphics';
import type {SportGameId,SportState,Aim,V} from '../../../packages/games/motion-sports';
type RenderState={state:SportState;aim:Aim;power:number};
const pos=(m:T.Object3D,p:V)=>m.position.set(p.x,p.y,-p.z);
const mat=(c:string,roughness=.72)=>new T.MeshStandardMaterial({color:c,roughness});
function arena(game:SportGameId,canvas:HTMLCanvasElement){
 const quality=readQuality(),renderer=new T.WebGLRenderer({canvas,antialias:quality!=='performance',alpha:false,powerPreference:quality==='performance'?'low-power':'high-performance'});renderer.shadowMap.enabled=quality!=='performance';renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.05,100),bg=game==='ocean'?'#86b9c2':'#182d45';scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,17,43);
 const wood=mat('#b17b4d'),dark=mat('#21394a'),white=mat('#f7f5dc'),gold=mat('#e4bb64'),teal=mat('#39c8b7'),grass=mat('#397c67'),red=mat('#d75943');
 const mesh=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,parent:T.Object3D=scene)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,parent:T.Object3D=scene)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,parent);
 const cylinder=(x:number,y:number,z:number,r1:number,r2:number,h:number,m:T.Material,parent:T.Object3D=scene)=>mesh(new T.CylinderGeometry(r1,r2,h,24),m,x,y,z,parent);
 scene.add(new T.HemisphereLight('#e1f6ff','#374d48',2.4));const sun=new T.DirectionalLight('#fff0cb',3.2);sun.position.set(4,10,3);sun.castShadow=true;sun.shadow.mapSize.setScalar(quality==='ultra'?2048:1024);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;sun.target.position.set(0,0,-6);scene.add(sun,sun.target);
 box(0,-.32,-7,25,.55,30,game==='ocean'?wood:dark);
 // Original arena architecture: alternating ribs, luminous rails, distant foliage.
 for(let i=0;i<(game==='ocean'?2:6);i++){
  const z=1-i*3.2;for(const side of [-1,1]){box(side*4.2,1.8,z,.19,3.6,.3,dark);box(side*4.2,2.9,z,.3,.12,.4,gold);if(game!=='ocean')box(side*4.2,3.5,z,.3,.12,.3,teal)}
  if(game!=='ocean')box(0,3.65,z,8.5,.11,.25,dark)
 }
 for(let i=0;i<12;i++){const x=(i%2===0?-1:1)*(5.4+((i*17)%5)*.35),z=-2-Math.floor(i/2)*4.2;cylinder(x,.7,z,.11,.18,1.4,wood);for(let j=0;j<3;j++){const leaf=mesh(new T.SphereGeometry(.64+(i%3)*.12,14,10),grass,x+Math.sin(j*2.4)*.37,1.68+j*.24,z+Math.cos(j*2.4)*.27);leaf.scale.set(1,.8,1)}}
 let projectile:T.Object3D=new T.Group(),target:T.Group=new T.Group(),pins:T.Group[]=[],line:T.Line,water:T.Mesh|undefined;
 scene.add(projectile,target);
 const tracerGeometry=new T.BufferGeometry();const traceBuffer=new Float32Array(24*3);tracerGeometry.setAttribute('position',new T.BufferAttribute(traceBuffer,3).setUsage(T.DynamicDrawUsage));tracerGeometry.setDrawRange(0,0);const tracerMat=new T.LineBasicMaterial({color:'#ffe1a0',transparent:true,opacity:.65});line=new T.Line(tracerGeometry,tracerMat);line.frustumCulled=false;scene.add(line);
 const ringMaterial=mat('#e57436',.38);
 const grain=document.createElement('canvas');grain.width=256;grain.height=512;const ctx=grain.getContext('2d')!;ctx.fillStyle='#b68353';ctx.fillRect(0,0,256,512);for(let i=0;i<110;i++){ctx.strokeStyle=i%4===0?'#d1a57438':'#60371615';ctx.lineWidth=1+(i%3)*.4;ctx.beginPath();const x=(i*73)%256;ctx.moveTo(x,0);ctx.bezierCurveTo(x+4,130,x-3,360,x+2,512);ctx.stroke()}const timber=new T.CanvasTexture(grain);timber.colorSpace=T.SRGBColorSpace;timber.wrapS=timber.wrapT=T.RepeatWrapping;timber.repeat.set(3,4);wood.map=timber;wood.color.set('#e4c39e');wood.roughness=.52;
 if(game==='strike'){
  camera.position.set(0,4.7,5.3);camera.lookAt(0,.5,-5.5);
  box(0,-.018,-6.25,2.05,.08,13.6,wood);
  for(let n=0;n<9;n++)box(-.9+n*.225,.026,-6.25,.013,.003,13.6,gold);
  for(const x of [-1.16,1.16]){box(x,-.07,-6.2,.26,.12,13.8,dark);box(x*1.20,.13,-6.3,.14,.28,14,teal)}
  box(0,-.01,-12.2,3.0,.13,2.0,dark);for(let i=0;i<7;i++)box(-.78+i*.26,.032,-3.3,.04,.004,.18,dark);
  const sphere=mesh(new T.SphereGeometry(.17,28,18),mat('#366ca5',.25),0,0,0,projectile);
  for(let i=0;i<3;i++)mesh(new T.SphereGeometry(.019,10,8),dark,.07+((i%2)*.045),.145-i*.007,.04-i*.045,projectile);
  for(let i=0;i<10;i++){const pin=new T.Group();scene.add(pin);const profile=[[0,0],[.075,.01],[.095,.07],[.105,.16],[.085,.24],[.045,.32],[.053,.39],[.066,.43],[.035,.47],[0,.48]].map(([x,y])=>new T.Vector2(x,y));mesh(new T.LatheGeometry(profile,26),white,0,0,0,pin);cylinder(0,.332,0,.047,.047,.022,red,pin);cylinder(0,.37,0,.057,.057,.025,red,pin);pins.push(pin)}
 }else if(game==='arrow'){
  camera.position.set(0,2.6,3.6);camera.lookAt(0,1.65,-9);
  box(0,-.02,-7,5.6,.10,15,grass);for(const x of [-2.8,2.8])box(x,.1,-7,.12,.23,15,teal);for(let i=1;i<=5;i++)box(0,.04,-i*2.4,5,.01,.035,white);
  for(const x of [-.55,.55])box(x,-.75,0,.12,1.5,.12,wood,target);
  const rings=['#e9dfbd','#263b4c','#36a6c9','#de6754','#f0c44e'];
  for(let i=0;i<5;i++){const r=[.86,.68,.50,.32,.15][i],m=mesh(new T.CylinderGeometry(r,r,.045,64),mat(rings[i]),0,0,i*.028,target);m.rotation.x=Math.PI/2}
  const shaft=cylinder(0,0,0,.015,.015,.65,wood,projectile);shaft.rotation.x=Math.PI/2;const tip=mesh(new T.ConeGeometry(.028,.1,12),gold,0,0,-.36,projectile);tip.rotation.x=-Math.PI/2;
  for(let i=0;i<3;i++){const f=box(0,0,.31,.095,.011,.14,teal,projectile);f.rotation.z=i*Math.PI/3}
 }else if(game==='hoop'){
  camera.position.set(0,3.7,4.5);camera.lookAt(0,1.6,-4.5);
  box(0,-.02,-3.9,6.5,.08,9,wood);
  for(const x of [-2.8,2.8])box(x,.03,-4,.045,.01,8,white);
  const foul=mesh(new T.RingGeometry(1.45,1.49,64,1,0,Math.PI),white,0,.033,-4.0);foul.rotation.x=-Math.PI/2;
  box(0,.03,-1.5,2.7,.008,.045,white);
  box(0,-1.48,-.71,.12,3,.12,dark,target);
  box(0,.36,-.38,1.4,.88,.07,mat('#d9e7df'),target);box(0,.22,-.335,.53,.36,.012,teal,target);
  const hoop=mesh(new T.TorusGeometry(.27,.026,10,40),ringMaterial,0,0,0,target);hoop.rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){const a=i*Math.PI/6,b=(i+.5)*Math.PI/6;const geo=new T.BufferGeometry().setFromPoints([new T.Vector3(Math.cos(a)*.27,0,Math.sin(a)*.27),new T.Vector3(Math.cos(b)*.15,-.36,Math.sin(b)*.15)]);target.add(new T.Line(geo,new T.LineBasicMaterial({color:'#f4ead8'})))}
  mesh(new T.SphereGeometry(.12,32,20),mat('#db7038',.85),0,0,0,projectile);for(const a of [0,Math.PI/2,Math.PI*.25]){const seam=mesh(new T.TorusGeometry(.1205,.003,5,48),dark,0,0,0,projectile);seam.rotation.set(a,0,a)}
 }else{
  camera.position.set(0,5.8,5.8);camera.lookAt(0,0,-4.7);water=mesh(new T.PlaneGeometry(16,19,16,16),mat('#297d92',.35),0,.035,-7);water.rotation.x=-Math.PI/2;
  box(0,.12,1.1,4.6,.3,3.2,wood);for(let i=0;i<12;i++)box(0,.278,2.5-i*.25,4.6,.015,.025,dark);
  for(const x of [-2.1,2.1])for(const z of [0,1.5,2.5]){cylinder(x,.7,z,.065,.09,1.1,wood);box(x,1.22,z,.22,.1,.22,gold)}
  mesh(new T.SphereGeometry(.095,18,12),red,0,.04,0,projectile);cylinder(0,.15,0,.025,.025,.15,white,projectile);
  for(let i=0;i<8;i++){const f=new T.Group();f.position.set(Math.sin(i*2.4)*2.4,-.03,-3-i*.52);scene.add(f);mesh(new T.SphereGeometry(.16,14,9),mat('#1c6375'),0,0,0,f).scale.set(1.7,.35,.65);mesh(new T.ConeGeometry(.10,.14,3),mat('#1c6375'),-.2,0,0,f).rotation.z=Math.PI/2}
 }
 let lastRender:RenderState|null=null;
 const resize=()=>{const rect=canvas.parentElement!.getBoundingClientRect();renderer.setPixelRatio(graphicsScale(quality,rect.width,rect.height,devicePixelRatio||1));renderer.setSize(Math.max(1,rect.width),Math.max(1,rect.height),false);camera.aspect=rect.width/Math.max(1,rect.height);camera.updateProjectionMatrix()};
 resize();
 const trace=(pts:T.Vector3[])=>{pts.forEach((p,i)=>{traceBuffer[i*3]=p.x;traceBuffer[i*3+1]=p.y;traceBuffer[i*3+2]=p.z});tracerGeometry.attributes.position.needsUpdate=true;tracerGeometry.setDrawRange(0,pts.length)};
 const render=(value:RenderState)=>{lastRender=value;const {state:s,aim,power}=value;
  const ready=s.phase==='aim';
  if(s.game==='strike'){
   pos(projectile,ready?{x:aim.x*.68,y:.17,z:.2}:s.ball);projectile.rotation.x=s.ball.z/.17;
   for(let i=0;i<pins.length;i++){const p=s.pins.find(p=>p.id===i),m=pins[i];m.visible=!!p;if(p){m.position.set(p.x,0,-p.z);m.rotation.set(Math.cos(p.angle)*p.tilt,0,-Math.sin(p.angle)*p.tilt)}}
   trace(ready?[new T.Vector3(aim.x*.68,.04,-.2),new T.Vector3(aim.x*.68,.04,-9.6)]:[])
  }else if(s.game==='arrow'||s.game==='hoop'){
   pos(target,s.target);pos(projectile,ready?{x:0,y:s.game==='arrow'?1.45:1.55,z:0}:s.projectile);
   if(s.game==='arrow'&&!ready){const d=new T.Vector3(s.velocity.x,s.velocity.y,-s.velocity.z).normalize();projectile.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),d)}else if(s.game==='hoop')projectile.rotation.x=s.projectile.z/.12;
   const vz=s.game==='arrow'?15+16*power:5.2+power*1.6,vy=s.game==='arrow'?vz*(.12-aim.y*.13):4.85+power*1.66-aim.y*1.4,vx=s.game==='arrow'?aim.x*vz*.14:aim.x*1.9,y=s.game==='arrow'?1.45:1.55;
   const pts=Array.from({length:24},(_,i)=>{const t=i/23*s.target.z/vz;return new T.Vector3(vx*t,y+vy*t-4.905*t*t,-vz*t)});trace(ready?pts:[])
  }else{
   pos(projectile,ready?{x:0,y:1,z:0}:s.bobber);
   const end=ready?new T.Vector3(aim.x*2.2,.13,-(2.5+power*4.2)):projectile.position.clone();trace([new T.Vector3(.5,1.45,.2),end]);
   if(water)water.material instanceof T.MeshStandardMaterial&&(water.material.roughness=.38+.07*Math.sin(s.elapsed*2))
  }
  renderer.render(scene,camera)
 };
 const observer=new ResizeObserver(()=>{resize();if(lastRender)render(lastRender)});observer.observe(canvas.parentElement!);
 return{render,dispose(){observer.disconnect();const materials=new Set<T.Material>();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Line){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)}});materials.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss()}}
}
function fallback(canvas:HTMLCanvasElement,{state:s,aim,power}:RenderState){
 const r=canvas.parentElement!.getBoundingClientRect();canvas.width=Math.max(1,Math.round(r.width));canvas.height=Math.max(1,Math.round(r.height));const c=canvas.getContext('2d');if(!c)return;const w=canvas.width,h=canvas.height;
 const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#153a4f');bg.addColorStop(1,'#091e29');c.fillStyle=bg;c.fillRect(0,0,w,h);
 const point=(x:number,y:number,z:number)=>[w/2+x*w*.12,h*.84-z*h*.052-y*h*.09] as const;
 const disk=(x:number,y:number,z:number,r:number,color:string)=>{const p=point(x,y,z);c.beginPath();c.arc(p[0],p[1],r,0,Math.PI*2);c.fillStyle=color;c.fill()};
 if(s.game==='strike'){c.fillStyle='#a3794d';c.fillRect(w*.35,h*.15,w*.3,h*.7);for(const p of s.pins)disk(p.x,0,p.z,Math.max(4,w*.012),p.fallen?'#8b6b4f':'#fff1db');disk(s.phase==='aim'?aim.x*.68:s.ball.x,.1,s.ball.z,Math.max(7,w*.018),'#55aaff')}
 else if(s.game==='arrow'||s.game==='hoop'){const p=point(s.target.x,s.target.y,s.target.z);for(const [i,color] of ['#eadabc','#26394b','#36a6c9','#de6754','#ecca57'].entries()){c.beginPath();c.arc(p[0],Math.max(h*.12,p[1]),Math.max(7,w*.08)*(1-i*.17),0,Math.PI*2);c.fillStyle=color;c.fill();if(s.game==='hoop')break}
  disk(s.projectile.x,s.projectile.y,s.projectile.z,Math.max(4,w*.013),s.game==='hoop'?'#e58c41':'#f4d47b')}
 else{c.fillStyle='#26768a';c.fillRect(w*.15,h*.15,w*.7,h*.69);disk(s.bobber.x,s.bobber.y,s.bobber.z,9,'#f47765');const p=point(aim.x*2.2,.1,2.5+power*4.2);c.strokeStyle='#ffe0a3';c.beginPath();c.moveTo(w/2,h*.84);c.lineTo(p[0],p[1]);c.stroke()}
}
export function SportArena({game,state,aim,power,onPointer}:{game:SportGameId;state:SportState;aim:Aim;power:number;onPointer:(x:number,y:number)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),flat=useRef<HTMLCanvasElement>(null),engine=useRef<ReturnType<typeof arena>|null>(null),latest=useRef({state,aim,power});latest.current={state,aim,power};const [failed,setFailed]=useState(false);
 useEffect(()=>{if(!canvas.current)return;let r:ReturnType<typeof arena>|null=null;try{r=arena(game,canvas.current);engine.current=r;r.render(latest.current)}catch{setFailed(true)}
 const lost=(e:Event)=>{e.preventDefault();const old=engine.current;engine.current=null;old?.dispose();setFailed(true)};const c=canvas.current;c.addEventListener('webglcontextlost',lost);return()=>{c.removeEventListener('webglcontextlost',lost);engine.current?.dispose();engine.current=null}
 },[game]);
 useEffect(()=>{if(engine.current)engine.current.render({state,aim,power});else if(failed&&flat.current)fallback(flat.current,{state,aim,power})},[state,aim,power,failed]);
 return <div className="sport-arena" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();onPointer(Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1)))}}><canvas ref={canvas} hidden={failed} aria-label="Interactive sports arena"/><canvas ref={flat} hidden={!failed} aria-label="Simplified sports arena"/>{failed&&<small className="sport-render-note">Compatibility view</small>}</div>
}
