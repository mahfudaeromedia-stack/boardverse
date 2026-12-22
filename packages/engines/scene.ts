import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {legalMoves} from '../game-core/engine';
import {type State} from '../game-core/types';
import {boardSize,ladders,snakes,square,propertyPoint,propertyTiles} from '../games/boards';
import {drawBoard,piecePositions,snakeCurve,playerColor,seatColors,type Motion} from './board-render';
import {themeOf} from './themes';
export type CameraMemory={position:number[];target:number[]};
export function mountScene(host:HTMLElement,state:State,onPiece:(p:number,i:number)=>void,memory:{current:CameraMemory|null}){
 const n=boardSize(state.config.game),t=themeOf(state.config.theme);
 const scene=new THREE.Scene();scene.background=null;
 const camera=new THREE.PerspectiveCamera(38,1,.1,150);camera.position.set(n*.6,n*1.3,n*1.15);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
 const orbit=new OrbitControls(camera,renderer.domElement);orbit.target.set(0,0,0);orbit.enableDamping=true;orbit.minDistance=n*.9;orbit.maxDistance=n*3;orbit.maxPolarAngle=Math.PI*.47;if(memory.current){camera.position.fromArray(memory.current.position);orbit.target.fromArray(memory.current.target)}orbit.update();
 scene.add(new THREE.HemisphereLight('#fff8e6','#45565b',2.6));const sun=new THREE.DirectionalLight('#fff0c4',3.1);sun.position.set(-n,n*1.8,n*.7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-n;sun.shadow.camera.right=n;sun.shadow.camera.top=n;sun.shadow.camera.bottom=-n;scene.add(sun);
 const box=(w:number,h:number,d:number,color:string,x:number,y:number,z:number)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.8}));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
 box(n+1,.45,n+1,t.dark,0,-.31,0);box(n+1.25,.19,n+1.25,t.accent,0,-.6,0);
 const matte=new THREE.Mesh(new THREE.PlaneGeometry(n+2,n+2),new THREE.MeshStandardMaterial({color:t.ground,roughness:.95}));matte.rotation.x=-Math.PI/2;matte.position.y=-.8;matte.receiveShadow=true;scene.add(matte);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1536;drawBoard(canvas,state,false,false);const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8;
 const board=new THREE.Mesh(new THREE.PlaneGeometry(n,n),new THREE.MeshStandardMaterial({map:texture,roughness:.86}));board.rotation.x=-Math.PI/2;board.receiveShadow=true;scene.add(board);
 const xy=(x:number,y:number,z=.1)=>new THREE.Vector3(x+.5-n/2,z,y+.5-n/2);
 function tube(points:THREE.Vector3[],r:number,color:string){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),Math.max(points.length*2,12),r,8,false),new THREE.MeshStandardMaterial({color,roughness:.75}));m.castShadow=true;scene.add(m);return m}
 if(state.config.game==='snakes'){
  Object.entries(snakes).forEach(([a,b],i)=>{const p=snakeCurve(square(+a),square(b));const color=['#3b9a62','#c96443','#9971bd','#e2a238'][i%4];tube(p.map(v=>xy(v.x,v.y,.18)),.115,color);const head=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),new THREE.MeshStandardMaterial({color}));head.position.copy(xy(p[0].x,p[0].y,.2));head.scale.set(1.2,.7,1);scene.add(head)});
  Object.entries(ladders).forEach(([a,b])=>{const A=xy(square(+a).x,square(+a).y,.12),B=xy(square(b).x,square(b).y,.12),D=new THREE.Vector3().subVectors(B,A),side=new THREE.Vector3(-D.z,0,D.x).normalize().multiplyScalar(.13);for(const k of [-1,1])tube([A.clone().addScaledVector(side,k),B.clone().addScaledVector(side,k)],.045,'#a46d36');for(let i=0;i<=Math.floor(D.length()*3);i++){const p=A.clone().lerp(B,i/Math.floor(D.length()*3));tube([p.clone().sub(side),p.clone().add(side)],.038,'#d1a468')}});
 }
 if(state.config.game==='ludo'&&state.config.theme!=='classic-ludo'){
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
  corners.forEach(([a,b],i)=>{const X=a*(n/2-.7),Z=b*(n/2-.7);box(.95,.5,.95,'#d2c3a1',X,.25,Z);box(.68,.95,.68,'#d2c3a1',X,.95,Z);const roof=new THREE.Mesh(new THREE.ConeGeometry(.59,.72,4),new THREE.MeshStandardMaterial({color:seatColors[i]}));roof.position.set(X,1.79,Z);roof.rotation.y=Math.PI/4;roof.castShadow=true;scene.add(roof)});
 }
 if(state.config.game==='property'){Object.entries(state.owners).forEach(([i,id])=>{const p=propertyPoint(+i);const v=xy(p.x,p.y);box(.32,.4,.32,playerColor(state,id),v.x-.22,.2,v.z-.22)});}
 // Low-cost peripheral vegetation and landmarks, clear of board.
 for(let i=0;i<24;i++){const a=i*Math.PI*2/24,r=n*.83+(i%3)*.45,x=Math.cos(a)*r,z=Math.sin(a)*r;if(t.material==='metal'){box(.25,.35+(i%3)*.25,.25,t.accent,x,-.5,z);continue}const trunk=box(.09,.35,.09,'#795840',x,-.56,z);trunk.castShadow=false;const leaf=new THREE.Mesh(new THREE.ConeGeometry(.23+(i%3)*.07,.65,6),new THREE.MeshStandardMaterial({color:i%2?'#567e41':'#336e4e'}));leaf.position.set(x,-.12,z);scene.add(leaf)}
 const interactive:THREE.Object3D[]=[];const groups=new Map<string,{group:THREE.Group;ring:THREE.Mesh}>();const poses=piecePositions(state);
 poses.forEach(p=>{const same=poses.filter(q=>q.x===p.x&&q.y===p.y);const off=(same.indexOf(p)-(same.length-1)/2)*.18;const group=new THREE.Group();group.position.copy(xy(p.x+off,p.y,.02));const mat=new THREE.MeshStandardMaterial({color:p.color,roughness:.45,metalness:.05});const base=new THREE.Mesh(new THREE.CylinderGeometry(.2,.27,.12,24),mat);base.position.y=.08;const body=new THREE.Mesh(new THREE.ConeGeometry(.18,.37,20),mat);body.position.y=.3;const head=new THREE.Mesh(new THREE.SphereGeometry(.14,20,12),mat);head.position.y=.55;group.add(base,body,head);group.traverse(x=>{if(x instanceof THREE.Mesh){x.castShadow=true;x.userData={player:p.player,piece:p.piece};interactive.push(x)}});scene.add(group);{const ring=new THREE.Mesh(new THREE.TorusGeometry(.31,.028,6,24),new THREE.MeshStandardMaterial({color:'#ffe4a0',emissive:'#a16d15',emissiveIntensity:.6}));ring.rotation.x=-Math.PI/2;ring.position.copy(group.position);ring.position.y=.04;scene.add(ring);groups.set(p.player+':'+p.piece,{group,ring})}});
 let down={x:0,y:0};const onDown=(e:PointerEvent)=>{down={x:e.clientX,y:e.clientY}};const onUp=(e:PointerEvent)=>{if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)return;const r=renderer.domElement.getBoundingClientRect();const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hit=ray.intersectObjects(interactive)[0];if(hit)onPiece(hit.object.userData.player,hit.object.userData.piece)};
 renderer.domElement.addEventListener('pointerdown',onDown);renderer.domElement.addEventListener('pointerup',onUp);
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.zoom=Math.min(1,w/h*1.15);camera.updateProjectionMatrix();renderer.setSize(w,h,false)};const ro=new ResizeObserver(resize);ro.observe(host);resize();
 let frame=0;const animate=()=>{orbit.update();renderer.render(scene,camera);frame=requestAnimationFrame(animate)};animate();
 if(state.config.game==='snakes'){box(2.4,.18,1.0,'#d1ac70',1.2-n/2,-.03,10.55-n/2)}
 let ownerKey=JSON.stringify(state.owners);
 const update=(s:State,motion?:Motion)=>{const poses=piecePositions(s,motion);for(const p of poses){const item=groups.get(p.player+':'+p.piece)!;const same=poses.filter(q=>q.x===p.x&&q.y===p.y);const start=s.config.game==='snakes'&&p.y===10.05;const off=start?same.indexOf(p)*.34:(same.indexOf(p)-(same.length-1)/2)*.18;item.group.position.copy(xy(p.x+off,p.y,.02));item.ring.position.copy(item.group.position);item.ring.position.y=.04;item.ring.visible=p.player===s.active&&(s.phase!=='select'||legalMoves(s).includes(p.piece));}const key=JSON.stringify(s.owners);if(key!==ownerKey){ownerKey=key;drawBoard(canvas,s,false,false);texture.needsUpdate=true}};
 update(state);
 return {update,dispose:()=>{memory.current={position:camera.position.toArray(),target:orbit.target.toArray()};cancelAnimationFrame(frame);ro.disconnect();orbit.dispose();renderer.domElement.removeEventListener('pointerdown',onDown);renderer.domElement.removeEventListener('pointerup',onUp);scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())}});texture.dispose();renderer.dispose();renderer.domElement.remove()}}
}
