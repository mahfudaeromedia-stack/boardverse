import {propertyCenter,propertyFrame} from './property-center';
import {configureBoardControls} from './board-camera';
import {boardAtmosphere,boardLighting,printShadow} from './board-lighting';
import {graphicsScale,boardTextureSize,readQuality} from './graphics';
import {deepScenery} from './environment';
import {easeSine,cameraDuration,ballistic,captureEffects,type CaptureFrame} from './cinematic';
import {poseRig,resetRig} from './character-rig';
import {acquireForest,loadModelTemplate,cloneModelTemplate,releaseSceneResources} from './scene-resources';
import {dragonRoute,volcanicValley,finishSculpture,finishPawnPosition,propertyDevelopment} from './theme-objects';
import {jungleDock} from './jungle-layout';
import {recoveryAssets} from './recovery-assets';
import {boardDetail} from './world-detail';
import {preloadPropertyArt,preloadSpecialArt} from './property-art';
import {makeDie,faceNormals} from './model-controls';
import {miniature,themedScenery} from './miniatures';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {legalMoves} from '../game-core/engine';
import type {State} from '../game-core/types';
import {boardSize,ladders,snakes,square,propertyPoint} from '../games/boards';
import {drawBoard,piecePositions,snakeCurve,playerColor,seatColors,type Motion} from './board-render';
import {themeOf} from './themes';
import {ludoSeatView,shortestAngle} from './ludo-presentation';
export type CameraMemory={position:number[];target:number[]};
type SceneOptions={preview?:boolean;view:'2D'|'3D';onReady:()=>void;onAssetError:(msg:string)=>void;onTurnCamera:(moving:boolean)=>void;onRoll:()=>void;onLoadFailure?:()=>void};
const assetPath=(s:string)=>recoveryAssets[s.split('/').pop()!]??import.meta.env.BASE_URL+s;
export function mountScene(host:HTMLElement,initial:State,onPiece:(p:number,i:number)=>void,memory:{current:CameraMemory|null},opts:SceneOptions){
 const n=boardSize(initial.config.game),t=themeOf(initial.config.theme),jungle=initial.config.theme==='jungle',dragon=initial.config.theme==='dragon';
 const scene=new THREE.Scene(),lighting=boardLighting(initial.config.game);scene.fog=boardAtmosphere(initial.config.theme);if(jungle)scene.background=new THREE.Color('#213b28');else if(dragon)scene.background=new THREE.Color('#8b7770');let disposed=false,state=initial,view=opts.view;
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(graphicsScale(readQuality(),host.clientWidth||800,host.clientHeight||600,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=lighting.exposure;host.appendChild(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(jungle?42:36,1,.1,180);const top=new THREE.OrthographicCamera(-10,10,10,-10,.1,180);top.position.set(0,30,0);top.up.set(0,0,-1);top.lookAt(0,0,0);
 const extent=n+(initial.config.theme==='jungle'||initial.config.theme==='dragon'?6.2:5.6);const ludo=initial.config.game==='ludo';
 let tracked=initial.active,flatAngle=ludo?ludoSeatView(initial.players.length,initial.config.camera==='player'?0:tracked,n).flatBearing:0;
 let turnCamera:{from:number;delta:number;flatFrom:number;flatDelta:number;radius:number;height:number;elapsed:number;duration:number;target:THREE.Vector3;topTarget:THREE.Vector3}|null=null;
 const orientTop=(a:number)=>{flatAngle=a;top.up.set(-Math.sin(a),0,-Math.cos(a));top.lookAt(0,0,0)};
 let manuallyMoved=false;const orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;configureBoardControls(orbit,false);orbit.minDistance=n*.20;orbit.maxDistance=n*4.2;orbit.maxPolarAngle=Math.PI*.44;orbit.minPolarAngle=.15;
 if(jungle)camera.position.set(0,21.3*.92/1.2,21.3*.53/1.2);else camera.position.set(n*.55,n*1.85,n*1.4);orbit.target.set(0,0,0);if(ludo){const a=ludoSeatView(initial.players.length,initial.config.camera==='player'?0:tracked,n).bearing,r=Math.hypot(n*.55,n*1.4);camera.position.set(r*Math.sin(a),n*1.85,r*Math.cos(a));orientTop(flatAngle)}else if(initial.config.camera==='all'&&tracked!==0){const a=(jungle?-1:1)*tracked*Math.PI*2/initial.players.length,r=Math.hypot(n*.55,n*1.4);camera.position.set(r*Math.sin(a),n*1.85,r*Math.cos(a));orientTop(-a)}orbit.update();const topControls=new OrbitControls(top,renderer.domElement);configureBoardControls(topControls,true);topControls.minZoom=.65;topControls.maxZoom=5;topControls.enabled=view==='2D';for(const controls of [orbit,topControls]){let interacting=false;controls.addEventListener('start',()=>{interacting=true});controls.addEventListener('end',()=>{interacting=false});controls.addEventListener('change',()=>{if(interacting&&!opts.preview)manuallyMoved=true})}
 scene.add(new THREE.HemisphereLight(lighting.sky,lighting.ground,lighting.hemi));const sun=new THREE.DirectionalLight(lighting.sun,lighting.key);sun.position.set(-n,n*1.7,n*.65);sun.castShadow=true;sun.shadow.mapSize.set(jungle||dragon||initial.config.game==='property'?2048:1024,jungle||dragon||initial.config.game==='property'?2048:1024);sun.shadow.camera.left=-extent*.65;sun.shadow.camera.right=extent*.65;sun.shadow.camera.top=extent*.65;sun.shadow.camera.bottom=-extent*.65;sun.shadow.bias=-.0004;scene.add(sun);
 const fill=new THREE.DirectionalLight(lighting.fill,lighting.fillPower);fill.position.set(n,n,n*-1);scene.add(fill);
 const staticGroup=new THREE.Group();scene.add(staticGroup);const atmosphere=deepScenery(initial.config.theme,n);scene.add(atmosphere.group);let terrainTick:((t:number)=>void)|undefined;let forestRelease:(()=>void)|undefined;let dirty=true;let sceneReady=false;let finish:ReturnType<typeof finishSculpture>|undefined;let finishedCount=initial.players.reduce((n,p)=>n+p.pieces.filter(q=>q===56).length,0);let finishPulse=0;
 const box=(w:number,h:number,d:number,color:string,x:number,y:number,z:number,parent:THREE.Object3D=staticGroup)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(.065,h*.25,w*.15,d*.15)),new THREE.MeshStandardMaterial({color,roughness:.74}));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m};
 const xy=(x:number,y:number,h=.02)=>new THREE.Vector3(x+.5-n/2,h,y+.5-n/2);
 const surface=0;if(!jungle&&!dragon){staticGroup.add(themedScenery(initial.config.theme,n));staticGroup.add(boardDetail(initial.config.theme,n));}
 let texture:THREE.CanvasTexture|undefined,boardCanvas:HTMLCanvasElement|undefined;
 function makeFlatBoard(){
  box(n+1,.43,n+1,t.dark,0,-.30,0);box(n+1.25,.17,n+1.25,initial.config.theme==='galactic'?'#536c83':initial.config.theme==='dragon'?'#526d60':'#674327',0,-.57,0);if(state.config.game==='property'){staticGroup.add(propertyFrame(n,state.config.theme));staticGroup.add(propertyCenter(state.config.theme))}
  boardCanvas=document.createElement('canvas');boardCanvas.width=boardCanvas.height=boardTextureSize(readQuality(),host.clientWidth,host.clientHeight,renderer.capabilities.maxTextureSize);drawBoard(boardCanvas,state,false,false,undefined,state.config.game==='property');
  texture=new THREE.CanvasTexture(boardCanvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(n,n),new THREE.MeshBasicMaterial({map:texture,toneMapped:false,fog:false}));mesh.rotation.x=-Math.PI/2;mesh.receiveShadow=false;staticGroup.add(mesh);if(state.config.game!=='ludo')staticGroup.add(printShadow(n,0));
 }

 function classicPaths(){
  Object.entries(snakes).forEach(([a,b],i)=>{const points=snakeCurve(square(+a),square(b)),curve=new THREE.CatmullRomCurve3(points.map(v=>xy(v.x,v.y,.15)));if(dragon){staticGroup.add(dragonRoute(curve,i));return}const colors=['#458a48','#ad6936','#288e85','#b18a40','#719f43','#b6654b','#527f9a','#917740'],color=state.config.theme==='dragon'?['#8d3f36','#3a8773','#d4a747','#4466a0'][i%4]:state.config.theme==='classic-snakes'?['#a92e2a','#176bad','#31833b','#bf8819'][i%4]:colors[i%8],g=new THREE.TubeGeometry(curve,100,.145,12,false),pos=g.attributes.position,cs=[];for(let j=0;j<=100;j++){const t=j/100,center=curve.getPointAt(t),r=(1+.14*Math.sin(t*Math.PI))*(1-.92*t*t);for(let k=0;k<=12;k++){const q=j*13+k,v=new THREE.Vector3().fromBufferAttribute(pos,q).sub(center).multiplyScalar(r);v.y*=.72;pos.setXYZ(q,center.x+v.x,center.y+v.y,center.z+v.z);const c=new THREE.Color(color);if(Math.cos(j*.62+Math.sin(k*.48))>.45)c.multiplyScalar(.53);cs.push(c.r,c.g,c.b)}}g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.computeVertexNormals();const body=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55}));body.castShadow=true;staticGroup.add(body);const head=new THREE.Group();head.position.copy(curve.getPointAt(0));const dir=curve.getTangentAt(0);head.rotation.y=Math.atan2(dir.x,dir.z);staticGroup.add(head);const sphere=(r:number,col:string,x:number,y:number,z:number,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshStandardMaterial({color:col}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);head.add(m)};sphere(.21,color,0,0,0,1,.58,1.35);for(const k of [-1,1]){sphere(.065,'#e6d693',k*.14,.09,-.10);sphere(.032,'#181e19',k*.14,.133,-.117);if(state.config.theme==='dragon'){const horn=new THREE.Mesh(new THREE.ConeGeometry(.055,.25,8),new THREE.MeshStandardMaterial({color:'#e7d6a5'}));horn.position.set(k*.13,.20,.07);head.add(horn);const w=new THREE.Mesh(new THREE.ConeGeometry(.08,.17,5),new THREE.MeshStandardMaterial({color:'#d7ad63'}));w.position.set(k*.15,.06,.11);w.rotation.z=k*.58;head.add(w)}}if(state.config.theme==='dragon'){for(let j=12;j<80;j+=8){const pt=curve.getPointAt(j/100);const crest=new THREE.Mesh(new THREE.ConeGeometry(.075,.15,4),new THREE.MeshStandardMaterial({color:'#deb963'}));crest.position.copy(pt);crest.position.y+=.13;staticGroup.add(crest)}}});

  Object.entries(ladders).forEach(([a,b])=>{const A=xy(square(+a).x,square(+a).y,.135),B=xy(square(b).x,square(b).y,.135),D=new THREE.Vector3().subVectors(B,A),side=new THREE.Vector3(-D.z,0,D.x).normalize().multiplyScalar(.14),wood=dragon?'#754324':'#89562d',rung=dragon?'#c58949':'#d6a064';
   const beamBetween=(p:THREE.Vector3,q:THREE.Vector3,w:number,h:number,col:string)=>{const m=box(w,h,p.distanceTo(q),col,(p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2);m.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);return m};
   for(const k of [-1,1])beamBetween(A.clone().addScaledVector(side,k),B.clone().addScaledVector(side,k),.085,.095,wood);
   const count=Math.max(1,Math.floor(D.length()*3));for(let i=0;i<=count;i++){const p=A.clone().lerp(B,i/count);beamBetween(p.clone().sub(side),p.clone().add(side),.075,.065,rung)}
  });
  const p=square(0);box(1.3,.18,1.5,'#d1ac70',p.x+.5-n/2,-.08,p.y+.5-n/2);
 }
 // Shared geometry can be reused; instance material owned per model.
 const release=releaseSceneResources;
 const fetchModel=async(path:string)=>{const model=await loadModelTemplate(assetPath(path));if(disposed)throw new Error('Scene disposed');return model};
 const cloneModel=cloneModelTemplate;
 const positions=piecePositions(state),groups=new Map<string,{group:THREE.Group;ring:THREE.Mesh;hit:THREE.Mesh;visual:THREE.Group}>();const interactive:THREE.Object3D[]=[];
 const ringGeo=new THREE.TorusGeometry(.33,.028,8,32),ringMat=new THREE.MeshStandardMaterial({color:'#fff0b1',emissive:'#b47913',emissiveIntensity:.75});
 const hitGeo=new THREE.CylinderGeometry(.34,.34,.7,12);const hitMat=new THREE.MeshBasicMaterial({visible:false});
 for(const p of positions){
  const group=new THREE.Group(),visual=new THREE.Group();group.add(visual);scene.add(group);
  const hit=new THREE.Mesh(hitGeo,hitMat);hit.position.y=.34;hit.userData={player:p.player,piece:p.piece};group.add(hit);interactive.push(hit);
  const ring=new THREE.Mesh(ringGeo,ringMat);ring.rotation.x=-Math.PI/2;scene.add(ring);groups.set(p.player+':'+p.piece,{group,ring,hit,visual});
  visual.add(miniature(state.config.theme,p.color,state.players[p.player].token??p.player));
 }
 // Real physical dice, with six independently modelled faces.
 const diceGroups:THREE.Group[]=[],diceCount=state.config.game==='property'?2:1;
 for(let k=0;k<diceCount;k++){const die=makeDie(jungle?.91:1.02);scene.add(die);diceGroups.push(die)}
 const dockPads:THREE.Mesh[]=[];
 if(ludo){for(const pl of initial.players){const d=ludoSeatView(initial.players.length,pl.id,n).dock;const pad=box(1.45,.22,1.45,playerColor(initial,pl.id),d.x,-.18,d.z);dockPads.push(pad)}}
 function placeDice(){const d=ludo?ludoSeatView(state.players.length,state.active,n).dock:jungle?jungleDock(state.active,state.players.length):{x:Math.sin(2*Math.PI*state.active/state.players.length)*(n/2+1.25),z:Math.cos(2*Math.PI*state.active/state.players.length)*(n/2+1.25)};diceGroups.forEach((die,k)=>die.position.set(d.x+(k-.5*(diceGroups.length-1))*1.12,.53,d.z));dockPads.forEach((pad,i)=>{const mat=pad.material as THREE.MeshStandardMaterial;mat.emissive.set(i===state.active?playerColor(state,i):'#000000');mat.emissiveIntensity=i===state.active?.35:0})}
 placeDice();
 const dieHit=opts.preview?null:document.createElement('button');
 if(dieHit){dieHit.hidden=true;dieHit.type='button';dieHit.className='die-hit';dieHit.setAttribute('aria-label','Lempar dadu');dieHit.title='Lempar dadu';dieHit.addEventListener('click',opts.onRoll);host.appendChild(dieHit)}
 const dieLabel=opts.preview?null:document.createElement('span');
 if(dieLabel){dieLabel.hidden=true;dieLabel.className='die-label';dieLabel.textContent='Lempar dadu';host.appendChild(dieLabel)}
 let trayActive=false;function setTrayActive(active:boolean){trayActive=active;diceGroups.forEach(d=>d.visible=!active);dirty=true;renderer.shadowMap.needsUpdate=true}let shakePower=0,shakeCurrent=0;function setShake(power:number){shakePower=Math.max(0,Math.min(1,power))};let rolling=false,dice:number[]=[],rollTime=0;let rollStart:THREE.Quaternion[]=[];
 const settle=(die:THREE.Group,i:number)=>{die.quaternion.setFromUnitVectors(faceNormals[dice[i]||1],new THREE.Vector3(0,1,0));die.position.y=.53};
 function setDice(next:number[],isRolling:boolean){if(isRolling&&!rolling){rollTime=performance.now();rollStart=diceGroups.map(d=>d.quaternion.clone())}rolling=isRolling; if(next.length)dice=next.slice();if(!rolling&&shakeCurrent<.012&&shakePower===0)diceGroups.forEach(settle);dirty=true;renderer.shadowMap.needsUpdate=true}
 const readiness=async()=>{
  // Yield to the first layout/paint before preparing the scene.
  await new Promise<void>(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));if(disposed)return;
  if(jungle){const lease=acquireForest(renderer,state.players.length);forestRelease=lease.release;staticGroup.add(lease.group);const p=square(0);box(1.2,.22,1.18,'#9a9472',p.x+.5-n/2,-.13,p.y+.5-n/2);}
  else makeFlatBoard();
  if(dragon){const terrain=volcanicValley(n);staticGroup.add(terrain.group);terrainTick=terrain.tick;}
  if(ludo){finish=finishSculpture(state.config.theme);staticGroup.add(finish.group)}
  if(state.config.theme==='royal'||state.config.theme==='indonesia')box(n+4.3,.50,n+4.3,state.config.theme==='royal'?'#596b3b':'#764c2e',0,-.83,0);
  if(state.config.game==='snakes'&&!jungle)classicPaths();
  update(state);renderer.shadowMap.needsUpdate=true;dirty=true;sceneReady=true;opts.onReady();
  const refreshBoard=()=>{if(!disposed&&texture&&boardCanvas){drawBoard(boardCanvas,state,false,false,undefined,state.config.game==='property');texture.needsUpdate=true;dirty=true}};
  if(state.config.game==='property'){void Promise.allSettled([preloadPropertyArt(state.config.theme),preloadSpecialArt()]).then(refreshBoard)}
  void Promise.allSettled([document.fonts.ready,document.fonts.load('700 18px Barlow')]).then(refreshBoard);
  // Architectural decoration is progressive and model templates are reused between Setup and match.
   if(state.config.theme==='royal'){
    try{const [castle,oak]=await Promise.all([fetchModel('ludo/royal/castle.glb'),fetchModel('shared/models/oak.glb')]);if(disposed)return;for(const [i,[x,z]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const model=cloneModel(castle,seatColors[i]);model.scale.setScalar(1.04);model.position.set(x*(n/2+.8),-.55,z*(n/2+.8));model.rotation.y=z===1?Math.PI:0;staticGroup.add(model)}
     for(const [i,[x,z]] of [[-1,-.32],[-1,.32],[1,-.32],[1,.32],[-.32,-1],[.32,-1],[-.32,1],[.32,1]].entries()){const tree=cloneModel(oak);tree.scale.setScalar(.72+(i%3)*.1);tree.position.set(x*(n/2+1.45),-.57,z*(n/2+1.45));staticGroup.add(tree)}
    }catch(e){if(!disposed)opts.onAssetError('Royal environment assets unavailable.')}
   }
   if(state.config.theme==='indonesia'){
    try{const [monument,temple,house,gate,palm]=await Promise.all([fetchModel('property/indonesia/monument.glb'),fetchModel('property/indonesia/temple.glb'),fetchModel('property/indonesia/traditional-house.glb'),fetchModel('property/indonesia/gate.glb'),fetchModel('shared/models/palm.glb')]);if(disposed)return;for(const [template,x,z,angle] of [[monument,n/2+1,-2.3,0],[temple,-n/2-1,1.9,0],[house,0,-n/2-1.0,0],[gate,0,n/2+1.1,0]] as const){const obj=cloneModel(template);obj.position.set(x,-.56,z);obj.rotation.y=angle;staticGroup.add(obj)}
     for(const [i,[x,z]] of [[-1,-1],[1,-1],[-1,1],[1,1]].entries()){const tree=cloneModel(palm);tree.scale.setScalar(.69);tree.position.set(x*(n/2+1.4),-.57,z*(n/2+1.3));tree.rotation.y=i*.9;staticGroup.add(tree)}
    }catch(e){if(!disposed)opts.onAssetError('Indonesia environment assets unavailable.')}
   }

  if(!disposed){dirty=true;renderer.shadowMap.needsUpdate=true}
 };
 const ownership=new Map<number,THREE.Mesh>();const developments=new THREE.Group();scene.add(developments);
 let ownerKey='';const shotCamera=camera.clone();let captureActive=false;let captureFX:ReturnType<typeof captureEffects>|undefined;
 function captureShot(c:CaptureFrame){const a=groups.get(c.attacker+':'+c.attackerPiece),v=groups.get(c.victim+':'+c.victimPiece);if(!a||!v)return;
  captureActive=true;orbit.enabled=false;topControls.enabled=false;
  const t=c.progress,center=a.group.position.clone().add(v.group.position).multiplyScalar(.5),base=center.clone(),attack=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.19)/.46))),hit=Math.max(0,Math.min(1,(t-.38)/.45));const dir=camera.position.clone().sub(center);dir.y=0;dir.normalize();const side=new THREE.Vector3(dir.z,0,-dir.x);
  a.group.position.copy(base).addScaledVector(side,-.33+attack*.16);v.group.position.copy(base).addScaledVector(side,.33+hit*.15);
  a.visual.rotation.y=Math.atan2(side.x,side.z);v.visual.rotation.y=a.visual.rotation.y+Math.PI;
  const theme=state.config.theme;if(theme==='classic-ludo'){a.group.position.y+=ballistic(Math.min(1,t*1.6),.18);v.group.position.y+=ballistic(hit,.50);v.visual.rotation.z=hit*Math.PI*2}else{poseRig(a.visual,'attacker',t);poseRig(v.visual,'victim',hit);if(theme==='galactic'){v.group.position.y+=ballistic(hit,.65);const scale=1-.7*Math.sin(Math.PI*hit);v.visual.scale.setScalar(scale)}else{v.visual.rotation.z=.65*Math.sin(Math.PI*hit);v.group.position.y+=ballistic(hit,.15)}}
  if(!captureFX){captureFX=captureEffects(theme);scene.add(captureFX.group)}captureFX.group.visible=true;captureFX.group.position.copy(center);captureFX.update(t);
  shotCamera.copy(camera);const close=center.clone().addScaledVector(dir,3.1).add(new THREE.Vector3(0,2.05,0));const engage=c.mode==='full'?Math.min(easeSine(t/.24),easeSine((1-t)/.24)):0;
  shotCamera.position.lerp(close,engage);const focus=orbit.target.clone().lerp(center.clone().add(new THREE.Vector3(0,.36,0)),engage);shotCamera.lookAt(focus);dirty=true;renderer.shadowMap.needsUpdate=true
 }
 function clearCapture(){if(!captureActive)return;captureActive=false;if(captureFX)captureFX.group.visible=false;for(const item of groups.values()){resetRig(item.visual);item.visual.rotation.set(0,0,0);item.visual.scale.setScalar(1)}orbit.enabled=!opts.preview&&view==='3D'&&!turnCamera;topControls.enabled=!opts.preview&&view==='2D'&&!turnCamera}

 function update(s:State,motion?:Motion,capture?:CaptureFrame){
  if(!capture)clearCapture();
  const nextCount=s.players.reduce((n,p)=>n+p.pieces.filter(q=>q===56).length,0);if(ludo&&nextCount>finishedCount&&finish){finish.glow.emissive.set(playerColor(s,state.active));finishPulse=performance.now();}finishedCount=nextCount;
  state=s;dirty=true;renderer.shadowMap.needsUpdate=true;
  if(s.active!==tracked){
   tracked=s.active;placeDice();if(s.config.camera!=='player'&&!manuallyMoved){const aim=ludo?ludoSeatView(s.players.length,tracked,n):{bearing:(jungle?-1:1)*tracked*Math.PI*2/s.players.length,flatBearing:(jungle?1:-1)*tracked*Math.PI*2/s.players.length},target=orbit.target.clone(),relative=camera.position.clone().sub(target),from=Math.atan2(relative.x,relative.z);
   turnCamera={from,delta:shortestAngle(from,aim.bearing),flatFrom:flatAngle,flatDelta:shortestAngle(flatAngle,aim.flatBearing),radius:Math.hypot(relative.x,relative.z),height:relative.y,elapsed:0,duration:cameraDuration(shortestAngle(from,aim.bearing)),target,topTarget:topControls.target.clone()};
   orbit.enabled=false;topControls.enabled=false;opts.onTurnCamera(true);}
  }
  const poses=piecePositions(s,motion);
  for(const p of poses){const item=groups.get(p.player+':'+p.piece);if(!item)continue;const same=poses.filter(q=>q.x===p.x&&q.y===p.y),isStart=s.config.game==='snakes'&&p.x===square(0).x&&p.y===square(0).y;const index=same.indexOf(p);let dx=isStart?(index%2-.5)*.34:(index-(same.length-1)/2)*.22,dy=isStart?(Math.floor(index/2)-Math.floor((same.length-1)/2)/2)*.30:0;
   const moving=motion?.player===p.player&&motion.piece===p.piece;const finished=ludo&&s.players[p.player].pieces[p.piece]===56&&!moving;const spot=finished?finishPawnPosition(s.players.length,p.player,p.piece):{x:p.x+dx,y:p.y+dy};const lift=moving?motion?.lift??0:0;
   item.group.position.copy(xy(spot.x,spot.y,surface+.025+lift));item.group.scale.setScalar(finished?.68:isStart?.66:1);item.ring.position.copy(xy(spot.x,spot.y,surface+.032));item.ring.visible=!finished&&p.player===s.active&&(s.phase!=='select'||legalMoves(s).includes(p.piece));
  }
  if(capture)captureShot(capture);
  const key=JSON.stringify([s.owners,s.buildings,s.mortgages]);if(key!==ownerKey){ownerKey=key;for(const child of [...developments.children]){release(child);developments.remove(child)}for(const [tile,b] of Object.entries(s.buildings??{})){const index=+tile;if(!b||s.owners[index]===undefined)continue;developments.add(propertyDevelopment(s.config.theme,index,b,playerColor(s,s.owners[index])))}if(texture&&boardCanvas){drawBoard(boardCanvas,s,false,false,undefined,s.config.game==='property');texture.needsUpdate=true}
   for(const [i,mesh] of ownership){if(s.owners[i]===undefined){scene.remove(mesh);release(mesh);ownership.delete(i)}}
   for(const [tile,player] of Object.entries(s.owners)){const index=+tile,p=propertyPoint(index),v=xy(p.x,p.y);if(!ownership.has(index))ownership.set(index,box(.22,.27,.22,playerColor(s,player),v.x-.28,.135,v.z-.27,scene));else (ownership.get(index)!.material as THREE.MeshStandardMaterial).color.set(playerColor(s,player))}
  }
 }
 const pointers=new Map<number,{x:number;y:number}>();let gestureBlocked=false;
 const onDown=(e:PointerEvent)=>{if(!pointers.size)gestureBlocked=e.button!==0;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size>1)gestureBlocked=true};
 const onDrag=(e:PointerEvent)=>{const p=pointers.get(e.pointerId);if(p&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>8)gestureBlocked=true};
 const onCancel=(e:PointerEvent)=>{pointers.delete(e.pointerId);gestureBlocked=true};
 const onUp=(e:PointerEvent)=>{const down=pointers.get(e.pointerId);onDrag(e);pointers.delete(e.pointerId);if(!down||gestureBlocked||pointers.size||turnCamera||captureActive||e.button!==0)return;const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),view==='2D'?top:camera);if(!trayActive&&ray.intersectObjects(diceGroups,true).length){opts.onRoll();return}const hit=ray.intersectObjects(interactive)[0];if(hit)onPiece(hit.object.userData.player,hit.object.userData.piece)};
 if(!opts.preview){renderer.domElement.addEventListener('pointerdown',onDown);renderer.domElement.addEventListener('pointermove',onDrag);renderer.domElement.addEventListener('pointerup',onUp);renderer.domElement.addEventListener('pointercancel',onCancel);renderer.domElement.addEventListener('lostpointercapture',onCancel)}

 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight),a=w/h;camera.aspect=a;camera.zoom=jungle?Math.min(1.12,a*1.12):Math.min(.92,a*.89);camera.updateProjectionMatrix();const span=extent/Math.min(1,a);top.left=-span*a/2;top.right=span*a/2;top.top=span/2;top.bottom=-span/2;top.updateProjectionMatrix();renderer.setPixelRatio(graphicsScale(readQuality(),w,h,window.devicePixelRatio||1));renderer.setSize(w,h,false);if(boardCanvas&&texture){const size=boardTextureSize(readQuality(),w,h,renderer.capabilities.maxTextureSize);if(boardCanvas.width!==size){boardCanvas.width=boardCanvas.height=size;drawBoard(boardCanvas,state,false,false,undefined,state.config.game==='property');texture.needsUpdate=true}}dirty=true};
 const ro=new ResizeObserver(resize);ro.observe(host);resize();orbit.enabled=!opts.preview&&view==='3D';topControls.enabled=!opts.preview&&view==='2D';
 let frame=0,last=performance.now(),lastTerrain=0;const animate=(now:number)=>{const dt=Math.min(.033,Math.max(0,(now-last)/1000));last=now;if(turnCamera){const c=turnCamera;c.elapsed+=dt;const q=Math.min(1,c.elapsed/c.duration),e=easeSine(q),a=c.from+c.delta*e;camera.position.set(c.target.x+c.radius*Math.sin(a),c.target.y+c.height,c.target.z+c.radius*Math.cos(a));camera.lookAt(c.target);flatAngle=c.flatFrom+c.flatDelta*e;top.up.set(-Math.sin(flatAngle),0,-Math.cos(flatAngle));top.lookAt(c.topTarget);if(q===1){turnCamera=null;orbit.enabled=!opts.preview&&view==='3D';topControls.enabled=!opts.preview&&view==='2D';orbit.update();opts.onTurnCamera(false)}}else if(!captureActive){if(view==='3D')orbit.update();}if(!rolling){shakeCurrent+=(shakePower-shakeCurrent)*Math.min(1,dt*9);if(shakeCurrent>.012){diceGroups.forEach((die,i)=>{die.rotateOnAxis(new THREE.Vector3(.6,.8,.35).normalize(),dt*(2+shakeCurrent*18));die.position.y=.53+Math.abs(Math.sin(now*.016+i))*shakeCurrent*.34;if(shakePower===0){const q=new THREE.Quaternion().setFromUnitVectors(faceNormals[dice[i]||1],new THREE.Vector3(0,1,0));die.quaternion.slerp(q,Math.min(1,dt*7))}});dirty=true;renderer.shadowMap.needsUpdate=true}else if(shakeCurrent>0){shakeCurrent=0;diceGroups.forEach(settle)}}if(rolling){shakeCurrent=0;renderer.shadowMap.needsUpdate=true;const t=Math.min(1,Math.max(0,(now-rollTime)/2100));diceGroups.forEach((die,i)=>{const axis=new THREE.Vector3(.8,.45+i*.21,.64).normalize(),angle=(1-(1-t)**2)*Math.PI*(5+i*2);const tumble=rollStart[i].clone().multiply(new THREE.Quaternion().setFromAxisAngle(axis,angle));const target=new THREE.Quaternion().setFromUnitVectors(faceNormals[dice[i]||1],new THREE.Vector3(0,1,0));const k=Math.max(0,(t-.52)/.48),ease=k*k*(3-2*k);die.quaternion.copy(tumble).slerp(target,ease);die.position.y=.53+Math.abs(Math.sin(t*Math.PI*3))*.48*(1-t)**1.7})}if(finishPulse&&finish){finish.glow.emissiveIntensity=Math.max(0,1.4*(1-(now-finishPulse)/1400));if(now-finishPulse>=1400)finishPulse=0;dirty=true}
 if(!opts.preview)atmosphere.tick(now);if(terrainTick&&!opts.preview&&now-lastTerrain>70){terrainTick(now);lastTerrain=now;dirty=true}
 if(!document.hidden&&(!opts.preview||dirty)){renderer.render(scene,view==='2D'?top:captureActive?shotCamera:camera);dirty=false}if(dieHit&&dieLabel){const cam=view==='2D'?top:camera,p=diceGroups[0].position.clone();if(diceGroups.length===2)p.add(diceGroups[1].position).multiplyScalar(.5);const v=p.clone().project(cam),q=p.clone().add(new THREE.Vector3(.55,.0,0)).project(cam),w=host.clientWidth,h=host.clientHeight,x=(v.x*.5+.5)*w,y=(-v.y*.5+.5)*h,size=Math.max(48,Math.min(160,Math.abs(q.x-v.x)*w+18));const visible=v.z>-1&&v.z<1&&Math.abs(v.x)<.95&&Math.abs(v.y)<.93&&sceneReady&&!rolling&&!trayActive&&!state.players[state.active].bot&&state.phase==='roll'&&!turnCamera&&!captureActive;dieHit.hidden=dieLabel.hidden=!visible;if(visible){dieHit.style.left=dieLabel.style.left=x+'px';dieHit.style.top=y+'px';dieHit.style.width=(size*(diceGroups.length===2?1.7:1))+'px';dieHit.style.height=size+'px';dieLabel.style.top=(y+size*.48)+'px'}}frame=requestAnimationFrame(animate)};frame=requestAnimationFrame(animate);update(initial);void readiness().catch(e=>{if(!disposed){opts.onAssetError('Papan gagal dimuat: '+(e instanceof Error?e.message:String(e)));opts.onLoadFailure?.()}});
 return {update,setDice,setShake,setTrayActive,refreshGraphics:resize,setView:(v:'2D'|'3D')=>{view=v;orbit.enabled=!opts.preview&&v==='3D'&&!turnCamera;topControls.enabled=!opts.preview&&v==='2D'&&!turnCamera;resize();dirty=true},dispose:()=>{disposed=true;memory.current={position:camera.position.toArray(),target:orbit.target.toArray()};cancelAnimationFrame(frame);ro.disconnect();orbit.dispose();topControls.dispose();renderer.domElement.removeEventListener('pointerdown',onDown);renderer.domElement.removeEventListener('pointerup',onUp);renderer.domElement.removeEventListener('pointermove',onDrag);renderer.domElement.removeEventListener('pointercancel',onCancel);renderer.domElement.removeEventListener('lostpointercapture',onCancel);release(scene);forestRelease?.();texture?.dispose();renderer.dispose();renderer.domElement.remove();dieHit?.remove();dieLabel?.remove()}};
}
