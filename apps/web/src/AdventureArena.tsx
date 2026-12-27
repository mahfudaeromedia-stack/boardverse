import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {graphicsScale,readQuality} from '../../../packages/engines/graphics';
import {punchPads,punchTarget,PUNCH_WINDOW,roadCenter,barriers,shuttlePose,type AdventureState,type Aim} from '../../../packages/games/motion-adventure';
const colors=['#32d6da','#fead59','#e75bbc','#8e96ff'];
type View={s:AdventureState;aim:Aim};
function build(canvas:HTMLCanvasElement,game:AdventureState['game']){
 const quality=readQuality(),renderer=new T.WebGLRenderer({canvas,antialias:quality!=='performance',powerPreference:quality==='performance'?'low-power':'high-performance'});renderer.shadowMap.enabled=quality!=='performance';renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.1,150);scene.background=new T.Color(game==='racer'?'#89c5d0':'#182c46');scene.fog=new T.Fog(scene.background,game==='racer'?45:22,game==='racer'?100:55);
 const materials=new Set<T.Material>(),geometries=new Set<T.BufferGeometry>();
 const mat=(color:string,metalness=0,roughness=.65)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness});materials.add(m);return m};
 const floor=mat('#658d80'),wood=mat('#b98a51'),metal=mat('#38495d',.55),white=mat('#eee9d9'),black=mat('#152632'),gold=mat('#edb667',.5),green=mat('#348869'),asphalt=mat('#2d4045');
 const mesh=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,p:T.Object3D=scene)=>{geometries.add(g);const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,p:T.Object3D=scene)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const cyl=(x:number,y:number,z:number,a:number,b:number,h:number,m:T.Material,p:T.Object3D=scene)=>mesh(new T.CylinderGeometry(a,b,h,28),m,x,y,z,p);
 const light=new T.DirectionalLight('#fff2d6',2.8);light.position.set(-5,12,3);light.castShadow=true;light.shadow.mapSize.setScalar(quality==='ultra'?2048:1024);light.shadow.camera.left=-12;light.shadow.camera.right=12;light.shadow.camera.top=12;light.shadow.camera.bottom=-20;scene.add(light,light.target,new T.HemisphereLight('#ccf3ff','#34554b',2.1));
 const group=(x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g};
 const tree=(x:number,z:number)=>{const g=group(x,0,z);cyl(0,1.3,0,.13,.22,2.6,wood,g);for(let i=0;i<4;i++){const a=i*Math.PI/2;const leaf=mesh(new T.SphereGeometry(.95,10,6),green,Math.cos(a)*.65,2.8+Math.sin(i)*.2,Math.sin(a)*.65,g);leaf.scale.set(1.35,.32,.75);leaf.rotation.y=a}return g};
 let update:(v:View)=>void;
 if(game==='racer'){
  box(0,-.35,-20,32,.55,100,floor);box(-21,-.42,-20,10,.2,100,mat('#3b9fae'));
  const segments=Array.from({length:46},()=>{const g=group();box(0,0,0,5.7,.15,2.15,asphalt,g);for(const x of [-2.9,2.9])box(x,.12,0,.15,.04,2.05,white,g);box(0,.12,0,.09,.025,1.05,gold,g);return g});
  const blockers=barriers.map(()=>{const g=group();box(0,.41,0,1.3,.82,.48,mat('#e46a40'),g);for(const x of [-.4,0,.4])box(x,.44,.25,.14,.54,.04,white,g);return g});
  const trees=Array.from({length:20},(_,i)=>tree(i%2===0?-8:8,-i*5));
  const rails=Array.from({length:26},()=>{const g=group();box(-3.55,.52,0,.13,.18,3.8,white,g);box(-3.55,.27,0,.10,.55,.10,metal,g);box(3.55,.52,0,.13,.18,3.8,white,g);box(3.55,.27,0,.10,.55,.10,metal,g);return g});
  const hills=Array.from({length:6},(_,i)=>{const m=mesh(new T.IcosahedronGeometry(7+i%3*2,1),green,11+i%2*5,1,-i*13);m.scale.set(1,1.1,.8);return m});
  const finish=group();for(let i=0;i<12;i++)for(let j=0;j<2;j++)box(-2.75+i*.5,.14,j*.50-.25,.5,.012,.5,(i+j)%2?white:black,finish);
  const car=group();box(0,.34,0,1.25,.32,1.68,mat('#23afb3',.5),car);box(0,.52,-.25,.8,.36,.8,metal,car);box(0,.65,-.24,.66,.18,.55,mat('#a6e4e7',.4),car);box(0,.44,.78,1.4,.16,.24,gold,car);
  for(const x of [-.67,.67])for(const z of [-.54,.54]){const w=cyl(x,.26,z,.26,.26,.23,black,car);w.rotation.z=Math.PI/2;cyl(x+(x<0?-.12:.12),.26,z,.14,.14,.03,metal,car).rotation.z=Math.PI/2}
  camera.position.set(0,4.4,7.3);camera.lookAt(0,0,-12);
  update=({s})=>{if(s.game!=='racer')return;const base=Math.floor(s.distance/2)*2;segments.forEach((g,i)=>{const d=base+(i-5)*2;g.position.set(roadCenter(d),0,s.distance-d);g.rotation.y=-Math.atan2(roadCenter(d+1)-roadCenter(d-1),2)});blockers.forEach((g,i)=>{const b=barriers[i];g.visible=b.at>s.distance-5&&b.at<s.distance+85;g.position.set(roadCenter(b.at)+b.lane,0,s.distance-b.at)});trees.forEach((g,i)=>{const d=Math.floor(s.distance/50)*50+i*5-10;g.position.set(roadCenter(d)+(i%2===0?-7.5:7.5),0,s.distance-d)});rails.forEach((g,i)=>{const d=Math.floor(s.distance/4)*4+(i-3)*4;g.position.set(roadCenter(d),0,s.distance-d);g.rotation.y=-Math.atan2(roadCenter(d+1)-roadCenter(d-1),2)});hills.forEach((g,i)=>{const d=Math.floor(s.distance/78)*78+i*13;g.position.z=s.distance-d-10});finish.visible=s.distance>370;finish.position.set(roadCenter(460),0,s.distance-460);car.position.x=s.x;car.rotation.y=-s.steer*.25;camera.position.x=s.x*.42;camera.lookAt(s.x*.3,0,-12);};
 }else if(game==='punch'){
  box(0,-.2,-5,18,.4,22,black);box(0,.02,-2,9,.1,7,metal);const pads=punchPads.map((p,i)=>{const g=group(p.x*5,2.55-p.y*2.6,-4.4);const m=mat(colors[i%4],.15);const plate=cyl(0,0,0,.68,.68,.25,m,g);plate.rotation.x=Math.PI/2;const edge=mesh(new T.TorusGeometry(.61,.065,10,36),gold,0,0,.16,g);cyl(0,0,.17,.23,.23,.035,white,g).rotation.x=Math.PI/2;return {g,m,edge}});
  for(const x of [-5.4,5.4]){box(x,2.7,-5,.25,5.4,.4,metal);box(x,4,-2,.16,.16,6,gold)}box(0,5.3,-5,11,.24,.45,metal);
  const cursor=mesh(new T.TorusGeometry(.24,.034,8,32),white,0,2.5,-3.8);
  camera.position.set(0,2.6,6.4);camera.lookAt(0,2.45,-4.4);
  update=({s,aim})=>{if(s.game!=='punch')return;const target=punchTarget(s.index),active=s.phase==='play'&&s.time>=s.index*PUNCH_WINDOW;pads.forEach((p,i)=>{const on=active&&punchPads[i]===target;p.m.emissive.set(on?colors[i%4]:'#000');p.m.emissiveIntensity=on?.72:0;p.g.scale.setScalar(on?1+.035*Math.sin(s.time*18):.88);p.edge.visible=on});cursor.position.set(aim.x*5,2.55-aim.y*2.6,-3.7)};
 }else if(game==='shuttle'){
  box(0,-.18,-6,13,.36,23,floor);box(0,.018,-5,6.4,.045,15,mat('#2b8277'));for(const x of [-3,3])box(x,.05,-5,.07,.025,14,white);for(const z of [-12,-2,2])box(0,.05,z,6,.025,.07,white);box(0,.05,-5,.06,.025,14,white);
  for(const x of [-3.3,3.3])cyl(x,.85,-5,.06,.09,1.7,metal);
  const netmat=new T.LineBasicMaterial({color:'#c5e9dc',transparent:true,opacity:.65});materials.add(netmat);const pts:T.Vector3[]=[];for(let i=0;i<=36;i++){const x=-3.25+i*6.5/36;pts.push(new T.Vector3(x,.75,-5),new T.Vector3(x,1.55,-5))}for(let i=0;i<=8;i++){const y=.75+i*.1;pts.push(new T.Vector3(-3.25,y,-5),new T.Vector3(3.25,y,-5))}const ng=new T.BufferGeometry().setFromPoints(pts);geometries.add(ng);scene.add(new T.LineSegments(ng,netmat));box(0,1.58,-5,6.5,.055,.055,white);
  const shuttle=group();mesh(new T.SphereGeometry(.12,16,10),gold,0,-.1,0,shuttle);cyl(0,.07,0,.24,.09,.23,white,shuttle);const racket=group();mesh(new T.TorusGeometry(.39,.035,10,36),gold,0,.45,0,racket).scale.y=1.32;cyl(0,-.18,0,.045,.06,.7,black,racket);for(let i=-3;i<=3;i++)box(i*.085,.45,0,.014,.66,.012,white,racket);
  for(const x of [-7,7])for(let i=0;i<4;i++)tree(x,-i*5);
  camera.position.set(0,3.1,5.3);camera.lookAt(0,1.2,-6);
  update=({s,aim})=>{if(s.game!=='shuttle')return;const p=shuttlePose(s);shuttle.position.set(p.x,p.y,p.z);shuttle.rotation.x=s.returned?-.7:.8;racket.position.set(aim.x*2.6,1.15,-.05);racket.rotation.z=s.returned?-.7*Math.sin((s.time-s.lastHit)*5):-.2};
 }else{
  box(0,-.22,-5,18,.44,20,black);box(0,.04,-1,8,.14,5,wood);const drums=colors.map((c,i)=>{const x=(i-1.5)*1.85,g=group(x,.13,-1.3),body=mat(c,.28),head=mat(i===2?'#ebcb89':'#e2efdf',i===2?.6:.05);
   if(i===2){cyl(0,.65,0,.045,.07,1.3,metal,g);for(let k=0;k<3;k++){const a=k*2*Math.PI/3;box(Math.cos(a)*.32,.06,Math.sin(a)*.32,.7,.07,.09,metal,g).rotation.y=-a}cyl(0,1.22,0,.61,.68,.07,gold,g);cyl(0,1.34,0,.66,.56,.065,head,g);cyl(0,1.44,0,.09,.1,.16,metal,g)}
   else{const r=i===0?.78:i===1?.56:.62,height=i===0?1.05:i===1?.34:.69,base=i===0?.13:i===1?.82:.38;cyl(0,base+height*.5,0,r,r*.94,height,body,g);cyl(0,base+height+.035,0,r+.02,r+.02,.07,head,g);cyl(0,base+.035,0,r+.035,r+.035,.07,gold,g);for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(Math.cos(a)*(r+.015),base+height*.5,Math.sin(a)*(r+.015),.025,.025,height,metal,g)}if(i!==0){for(let k=0;k<3;k++){const a=k*2*Math.PI/3;cyl(Math.cos(a)*r*.65,base*.5,Math.sin(a)*r*.65,.035,.045,base,metal,g)}}}
   return {g,body,head}});
  for(let i=0;i<5;i++){const ring=mesh(new T.TorusGeometry(3.7+i*.24,.045,8,56),mat(colors[i%4],.4),0,3.6,-6-i*.45);ring.scale.y=.72}
  camera.position.set(0,5.1,7.1);camera.lookAt(0,1.35,-1.5);
  update=({s})=>{if(s.game!=='drum')return;drums.forEach((d,i)=>{const hit=s.lastLane===i&&s.time-s.lastAt<.16;d.head.emissive.set(hit?colors[i]:'#000');d.head.emissiveIntensity=hit?.85:0;d.g.scale.y=hit?.96:1})};
 }
 let latest:View|null=null;
 const render=(v:View)=>{latest=v;update(v);renderer.render(scene,camera)};
 const resize=()=>{const r=canvas.parentElement!.getBoundingClientRect();renderer.setPixelRatio(graphicsScale(quality,r.width,r.height,devicePixelRatio||1));renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();if(latest)render(latest)};
 const ro=new ResizeObserver(resize);ro.observe(canvas.parentElement!);resize();
 return {render,dispose(){ro.disconnect();geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose()}};
}
function flat(canvas:HTMLCanvasElement,v:View){const r=canvas.parentElement!.getBoundingClientRect(),w=canvas.width=Math.max(1,r.width),h=canvas.height=Math.max(1,r.height),c=canvas.getContext('2d')!;const {s,aim}=v;c.fillStyle='#153943';c.fillRect(0,0,w,h);const circle=(x:number,y:number,r:number,color:string)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 if(s.game==='punch'){punchPads.forEach((p,i)=>circle(w*(.5+p.x*.37),h*(.5+p.y*.34),Math.min(w,h)*.085,punchTarget(s.index)===p&&s.time>=s.index*PUNCH_WINDOW?colors[i%4]:'#406370'));circle(w*(.5+aim.x*.37),h*(.5+aim.y*.34),10,'#fff')}
 else if(s.game==='racer'){for(let j=0;j<30;j++){const d=s.distance+(29-j)*2,x=w/2+roadCenter(d)*w*.045;c.fillStyle='#394c51';c.fillRect(x-w*.18,j*h/30,w*.36,h/30+1);c.fillStyle='#d7bc72';c.fillRect(x-2,j*h/30,4,h/30*.5)}for(const b of barriers)if(b.at>s.distance&&b.at<s.distance+60){c.fillStyle='#e36c47';c.fillRect(w/2+(roadCenter(b.at)+b.lane)*w*.045-13,h*(1-(b.at-s.distance)/60)-10,26,20)}c.fillStyle='#39d1c2';c.fillRect(w/2+s.x*w*.045-15,h*.86,30,40)}
 else if(s.game==='shuttle'){c.fillStyle='#367e70';c.fillRect(w*.2,h*.12,w*.6,h*.77);c.strokeStyle='#eee';c.strokeRect(w*.2,h*.12,w*.6,h*.77);c.beginPath();c.moveTo(w*.2,h*.5);c.lineTo(w*.8,h*.5);c.stroke();const p=shuttlePose(s);circle(w/2+p.x*w*.12,h*(.8+p.z*.045)-p.y*13,9,'#fff');circle(w/2+aim.x*w*.26,h*.84,16,'#edd18c')}
 else colors.forEach((col,i)=>circle(w*(.20+i*.20),h*.67,Math.min(w,h)*.075,s.lastLane===i&&s.time-s.lastAt<.16?'#fff':col));
}
export function AdventureArena({state,aim}:{state:AdventureState;aim:Aim}){const cv=useRef<HTMLCanvasElement>(null),fallback=useRef<HTMLCanvasElement>(null),engine=useRef<ReturnType<typeof build>|null>(null),latest=useRef({s:state,aim}),[failed,setFailed]=useState(false);latest.current={s:state,aim};
 useEffect(()=>{const el=cv.current!;try{engine.current=build(el,state.game);engine.current.render(latest.current)}catch{setFailed(true)}const lost=(e:Event)=>{e.preventDefault();engine.current?.dispose();engine.current=null;setFailed(true)};el.addEventListener('webglcontextlost',lost);return()=>{el.removeEventListener('webglcontextlost',lost);engine.current?.dispose();engine.current=null}},[state.game]);
 useEffect(()=>{if(engine.current)engine.current.render(latest.current);else if(failed&&fallback.current)flat(fallback.current,latest.current)},[state,aim,failed]);
 return <div className="sport-arena"><canvas ref={cv} hidden={failed} aria-label="3D adventure arena"/><canvas ref={fallback} hidden={!failed} aria-label="Compatibility arena"/>{failed&&<small className="sport-render-note">Compatibility view</small>}</div>}
