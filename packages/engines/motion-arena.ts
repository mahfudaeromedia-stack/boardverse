import * as T from 'three';
import type {MotionCue,MotionDirection,MotionGameId} from '../games/motion';

type ArenaMode=MotionGameId|'hub';
type ArenaPulse={cue:MotionCue|null;progress:number;result:'perfect'|'good'|'miss'|'';elapsed:number};
const colors:Record<MotionGameId,string>={rhythm:'#53f5e5',saber:'#8be9ff',angklung:'#ffd26b'};
const directionGlyph:Record<MotionDirection,string>={left:'←',right:'→',up:'↑',down:'↓'};

function labelTexture(text:string,color:string){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=160;const c=canvas.getContext('2d')!;
 c.clearRect(0,0,512,160);c.fillStyle='#06151acc';c.strokeStyle=color;c.lineWidth=6;c.roundRect(12,12,488,136,30);c.fill();c.stroke();
 c.fillStyle='#efffff';c.font='800 74px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,82);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex;
}
function directionMark(direction:MotionDirection,color:string){
 const material=new T.MeshBasicMaterial({map:labelTexture(directionGlyph[direction],color),transparent:true,depthWrite:false});
 const mesh=new T.Mesh(new T.PlaneGeometry(1.8,.56),material);mesh.position.z=.58;return mesh;
}
function neonMaterial(color:string,opacity=1){return new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.7,metalness:.24,roughness:.28,transparent:opacity<1,opacity})}

export class MotionArena{
 private host:HTMLElement;private mode:ArenaMode;private scene=new T.Scene();private camera=new T.PerspectiveCamera(52,1,.1,90);private renderer:T.WebGLRenderer;private frame=0;private resize:ResizeObserver;private disposed=false;
 private clock=new T.Clock();private cueGroup=new T.Group();private saber=new T.Group();private instruments:T.Group[]=[];private portals:T.Group[]=[];private lastCue=-1;private pulse:ArenaPulse={cue:null,progress:0,result:'',elapsed:0};
 constructor(host:HTMLElement,mode:ArenaMode){
  this.host=host;this.mode=mode;this.scene.background=new T.Color(mode==='saber'?'#081322':mode==='angklung'?'#123a33':mode==='rhythm'?'#102c38':'#17362c');
  this.scene.fog=new T.Fog(this.scene.background,25,62);this.camera.position.set(0,2.55,9.5);this.camera.lookAt(0,.25,-5);
  this.renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));this.renderer.setSize(Math.max(1,host.clientWidth),Math.max(1,host.clientHeight));this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.25;host.appendChild(this.renderer.domElement);
  this.illuminate();this.makeFloor();if(mode==='hub')this.makeHub();else{this.makeRails();if(mode==='saber')this.makeSaber();if(mode==='angklung')this.makeInstruments(mode)}
  this.scene.add(this.cueGroup);this.resize=new ResizeObserver(()=>this.onResize());this.resize.observe(host);this.animate();
 }
 private illuminate(){
  this.scene.add(new T.HemisphereLight('#c4ffff','#143226',2.1));const key=new T.DirectionalLight('#fff4ce',3.2);key.position.set(-4,8,6);this.scene.add(key);
  const colorset=this.mode==='hub'?['#f6c873','#66e7da','#ff66cd']:this.mode==='saber'?['#6cfaff','#ff4fe2','#99a2ff']:this.mode==='angklung'?['#ffcb60','#6bf0b8','#ff75a4']:['#6fffe6','#b77aff','#ffc96b'];
  for(const [i,color] of colorset.entries()){const p=new T.PointLight(color,33,27,2);p.position.set((i-1)*3.3,2,-5-i*4);this.scene.add(p)}
 }
 private makeFloor(){
  const floor=new T.Mesh(new T.PlaneGeometry(90,90),new T.MeshStandardMaterial({color:this.mode==='hub'?'#31533d':'#0e2330',metalness:.22,roughness:.7}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.9;this.scene.add(floor);
  const grid=new T.GridHelper(64,42,'#52f3e5','#287d74');grid.position.y=-1.87;(grid.material as T.Material).transparent=true;(grid.material as T.Material).opacity=this.mode==='angklung'?.2:.38;this.scene.add(grid);
  for(let i=-1;i<=1;i++){const lane=new T.Mesh(new T.BoxGeometry(.018,.025,55),new T.MeshBasicMaterial({color:i===0?colors[this.mode==='hub'?'rhythm':this.mode]:'#c4faff',transparent:true,opacity:.3}));lane.position.set(i*2.1,-1.84,-17);this.scene.add(lane)}
 }
 private makeRails(){
  const railMat=neonMaterial(this.mode==='saber'?'#5172ff':this.mode==='angklung'?'#e7b44a':'#50d9d4',.52);
  for(const z of [-20,-14,-8,-2]){const arch=new T.Mesh(new T.TorusGeometry(6,.045,8,64),railMat);arch.position.set(0,1.4,z);this.scene.add(arch)}
  for(const x of [-3.25,3.25]){const rail=new T.Mesh(new T.BoxGeometry(.07,.08,48),railMat);rail.position.set(x,-1.36,-17);this.scene.add(rail)}
 }
 private makeHub(){
  const palette=['#48e9d8','#67c8ff','#ff9be2'];
  for(let i=0;i<3;i++){
   const x=(i-1)*3.4,g=new T.Group();g.position.set(x,-.8,-3);const base=new T.Mesh(new T.CylinderGeometry(1.35,1.55,.5,9),new T.MeshStandardMaterial({color:i===0?'#476144':i===1?'#305a69':'#734f63',roughness:.42,metalness:.18}));g.add(base);
   const portal=new T.Mesh(new T.TorusGeometry(1.05,.12,14,48),neonMaterial(palette[i]));portal.position.y=1.45;g.add(portal);const inner=new T.Mesh(new T.CircleGeometry(.92,40),new T.MeshBasicMaterial({color:palette[i],transparent:true,opacity:.13,side:T.DoubleSide}));inner.position.set(0,1.45,-.06);g.add(inner);
   if(i===0){const dancers=new T.Group();const body=new T.Mesh(new T.CapsuleGeometry(.18,.48,4,8),neonMaterial('#9bffe8'));body.position.y=1.1;dancers.add(body);for(const sx of [-.32,.32]){const arm=new T.Mesh(new T.CylinderGeometry(.07,.1,.58,8),neonMaterial('#9bffe8'));arm.position.set(sx,1.35,0);arm.rotation.z=sx<0?-.8:.8;dancers.add(arm)}g.add(dancers)}
   if(i===1){const box=new T.Mesh(new T.BoxGeometry(.8,.8,.8),neonMaterial('#ff6ce6',.84));box.position.y=1.45;box.rotation.set(.35,.5,.25);g.add(box);const edge=new T.LineSegments(new T.EdgesGeometry(box.geometry),new T.LineBasicMaterial({color:'#ffffff'}));edge.position.copy(box.position);edge.rotation.copy(box.rotation);g.add(edge)}
   if(i===2)this.addAngklungModel(g,1.35,palette[i]);
   this.scene.add(g);this.portals.push(g);
  }
 }
 private addAngklungModel(parent:T.Object3D,y:number,color:string){
  const frame=new T.Mesh(new T.BoxGeometry(1.5,.08,.1),neonMaterial('#d8b57b'));frame.position.set(0,y,0);parent.add(frame);
  for(let i=0;i<5;i++){const h=.55+i%3*.25,x=(i-2)*.22,pipe=new T.Mesh(new T.CylinderGeometry(.038,.055,h,8),neonMaterial(i%2?color:'#ffe09c'));pipe.position.set(x,y-h/2-.04,.04);parent.add(pipe);const cross=new T.Mesh(new T.BoxGeometry(.43,.045,.08),neonMaterial('#b28d57'));cross.position.set(x,y-h*.66,.04);parent.add(cross)}
 }
 private makeInstruments(mode:MotionGameId){
  if(mode!=='angklung')return;
  const palette=['#5cebd5','#ffcf72','#ff75aa','#83bfff'];
  for(let i=0;i<4;i++){const g=new T.Group();g.position.set((i-1.5)*1.65,-.65,-1.2);g.scale.setScalar(.83);this.addAngklungModel(g,.2,palette[i]);this.scene.add(g);this.instruments.push(g)}
 }
 private makeSaber(){
  const grip=new T.Mesh(new T.CylinderGeometry(.15,.18,.85,12),new T.MeshStandardMaterial({color:'#b5c1ca',metalness:.8,roughness:.22}));grip.position.set(2,-1.05,2.3);grip.rotation.z=-.3;this.saber.add(grip);
  const guard=new T.Mesh(new T.CylinderGeometry(.29,.29,.12,12),new T.MeshStandardMaterial({color:'#d6e3e8',metalness:.8,roughness:.2}));guard.position.set(2,-.6,2.3);guard.rotation.z=-.3;this.saber.add(guard);
  const blade=new T.Mesh(new T.CylinderGeometry(.065,.12,3.2,12),new T.MeshStandardMaterial({color:'#e9ffff',emissive:'#73f4ff',emissiveIntensity:3.8,roughness:.15}));blade.position.set(1.9,.95,2.3);blade.rotation.z=-.3;this.saber.add(blade);
  const glow=new T.PointLight('#4eeaff',26,8);glow.position.set(1.9,.9,2.3);this.saber.add(glow);this.scene.add(this.saber);
 }
 update(pulse:ArenaPulse){
  this.pulse=pulse;
  if(pulse.cue&&pulse.cue.id!==this.lastCue){this.lastCue=pulse.cue.id;this.buildCue(pulse.cue)}
  const z=-18+Math.max(0,Math.min(1,pulse.progress))*16;
  if(this.cueGroup.children.length&&pulse.cue){this.cueGroup.position.z=z;const scale=1+Math.max(0,pulse.progress)*.38;this.cueGroup.scale.setScalar(scale);this.cueGroup.rotation.y=Math.sin(pulse.elapsed*1.7)*.045;if(pulse.result)this.cueGroup.scale.multiplyScalar(pulse.result==='miss'?.86:1.22)}
  if(pulse.result&&this.mode==='saber'){this.saber.rotation.z=pulse.result==='miss'?.1:-.66;this.saber.rotation.x=pulse.result==='miss'?0:.12}else{this.saber.rotation.z=-.3;this.saber.rotation.x=0}
  if(this.mode==='angklung'&&pulse.cue){const index=({left:0,right:1,up:2,down:3} as Record<MotionDirection,number>)[pulse.cue.direction];for(let i=0;i<this.instruments.length;i++){this.instruments[i].rotation.z=i===index&&pulse.result?Math.sin(pulse.elapsed*18)*.2:Math.sin(pulse.elapsed*1.5+i)*.025}}
 }
 private buildCue(cue:MotionCue){
  this.cueGroup.clear();this.cueGroup.position.z=-18;this.cueGroup.rotation.set(0,0,0);const color=colors[this.mode as MotionGameId];
  if(this.mode==='saber'){
   const mat=neonMaterial(cue.id%2?'#ff62e9':'#5cf6ff',.92),core=new T.Mesh(new T.BoxGeometry(1.65,1.65,1.65),mat);core.rotation.set(.08,.12,.06);this.cueGroup.add(core);const edges=new T.LineSegments(new T.EdgesGeometry(core.geometry),new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.9}));edges.rotation.copy(core.rotation);this.cueGroup.add(edges);this.cueGroup.add(directionMark(cue.direction,'#ffffff'));
   const slash=new T.Mesh(new T.BoxGeometry(2.35,.045,.045),new T.MeshBasicMaterial({color:'#fff7ff'}));slash.rotation.z=cue.direction==='left'?-Math.PI/4:cue.direction==='right'?Math.PI/4:cue.direction==='up'?Math.PI/2:0;slash.position.z=.61;this.cueGroup.add(slash);
  }else{
   const lane=({left:-3,right:3,up:-1,down:1} as Record<MotionDirection,number>)[cue.direction];this.cueGroup.position.x=lane;
   const ring=new T.Mesh(new T.TorusGeometry(.64,.1,12,42),neonMaterial(this.mode==='angklung'?({left:'#5cebd5',right:'#ffcf72',up:'#ff75aa',down:'#83bfff'} as Record<MotionDirection,string>)[cue.direction]:color));ring.rotation.x=.16;this.cueGroup.add(ring);
   const orb=new T.Mesh(new T.SphereGeometry(.36,20,16),neonMaterial(color,.8));this.cueGroup.add(orb);this.cueGroup.add(directionMark(cue.direction,'#ffffff'));
   if(cue.holdBeats){const tail=new T.Mesh(new T.CylinderGeometry(.09,.09,3.8,10),neonMaterial(this.mode==='angklung'?'#ffd26b':'#6fffe7',.55));tail.position.z=-2.1;tail.rotation.x=Math.PI/2;this.cueGroup.add(tail)}
  }
 }
 private onResize(){if(this.disposed)return;const w=Math.max(1,this.host.clientWidth),h=Math.max(1,this.host.clientHeight);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setSize(w,h,false);this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))}
 private animate=()=>{if(this.disposed)return;this.frame=requestAnimationFrame(this.animate);const t=this.clock.getElapsedTime();for(let i=0;i<this.portals.length;i++){this.portals[i].rotation.y=Math.sin(t*.45+i*.8)*.055;this.portals[i].position.y=-.8+Math.sin(t*1.2+i)*.045}this.renderer.render(this.scene,this.camera)};
 dispose(){this.disposed=true;cancelAnimationFrame(this.frame);this.resize.disconnect();this.scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];for(const m of mats){if(m instanceof T.MeshStandardMaterial&&m.map)m.map.dispose();m.dispose()}}});this.renderer.dispose();this.renderer.domElement.remove()}
}
