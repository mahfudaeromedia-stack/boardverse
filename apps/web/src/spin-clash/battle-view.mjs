import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createMatch,step,DT,R,activateSkill,elementalControl} from './physics.mjs';
import {ARENAS,height,gateAt,wallSegments} from './arena.mjs';
import {RINGS,WEIGHTS,TIPS,PRESETS,assemble,profileStats} from './components.mjs';
import {ELEMENTS,remainingSpin,createSeries,recordRound} from './combat.mjs';
import {impactWave,elementalWave} from './sfx.mjs';
import {makeElementVfx} from './elemental-vfx.mjs';
import {createGuardianScene} from './guardian-cinematic.mjs';
import {createMetalFinish} from './surface-finish.mjs';
import {makeMotionRenderer} from './motion-render.mjs';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
// Production renderer: UI and session ownership belong to React, not the laboratory.
export function createSpinView(host,options={}){
let disposed=false; const listeners=new AbortController();
const colors=[0xf24d28,0x2eafff,0xebbc3e,0xa875fd],typeKeys=['attack','defense','stamina','balance'];
let config={count:2,mode:'elemental',format:'duel',limit:120,series:1,quality:'high',cinematics:'full'};
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.94;host.appendChild(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x111b28);scene.fog=new T.FogExp2(0x111b28,.008);
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.06).texture;room.dispose();pmrem.dispose();
const camera=new T.PerspectiveCamera(44,1,.1,300),controls=new OrbitControls(camera,renderer.domElement);camera.position.set(24,31,33);controls.target.set(0,1,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=8;controls.maxDistance=125;
let adaptive=false;const applyMetalFinish=createMetalFinish();const quality=()=>config.quality,composer=new EffectComposer(renderer),renderPass=new RenderPass(scene,camera),bloom=new UnrealBloomPass(new T.Vector2(1,1),.58,.55,1.05);composer.addPass(renderPass);composer.addPass(bloom);composer.addPass(new OutputPass());
function applyQuality(){const q=quality(),ratio=adaptive?1:{performance:1,balanced:1.25,high:1.25,ultra:1.65}[q];renderer.setPixelRatio(Math.min(devicePixelRatio,ratio));composer.setPixelRatio(Math.min(devicePixelRatio,ratio));renderer.shadowMap.enabled=!adaptive&&(q==='high'||q==='ultra');renderer.shadowMap.type=T.PCFSoftShadowMap;bloom.strength=q==='ultra'?.25:.17;bloom.radius=q==='ultra'?.66:.49;resize();}
const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);composer.setSize(w,h);camera.aspect=w/h;camera.fov=camera.aspect<1.1?Math.min(75,44*1.1/camera.aspect):44;camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(host);resize();applyQuality();
const TAU=Math.PI*2;let arenaId='gravity',arenaGroup;
const h=(x,z)=>height(arenaId,x,z);
const elementalVfx=makeElementVfx(scene,h),motionRender=makeMotionRenderer(scene,quality);let cinematic=null,shot=null,skillAudio=new Map(),energyStage=null,spinVoices=[],historyFrames=[],hitClip=null,replay=null,lastCapture=-1;
const material=(c,m=.65,r=.35)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
function mesh(v,indices,mat,colors){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(indices);if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return new T.Mesh(g,mat)}
function tube(points,color,em=.4,radius=.10,closed=false){const g=new T.TubeGeometry(new T.CatmullRomCurve3(points,closed),Math.max(16,points.length),radius,7,closed);return new T.Mesh(g,new T.MeshStandardMaterial({color,metalness:.6,roughness:.32,emissive:color,emissiveIntensity:em}))}
function clearEnergyStage(){if(!energyStage)return;energyStage.removeFromParent();energyStage.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});energyStage=null;}
function buildEnergyStage(){clearEnergyStage();if(match.rules.mode!=='elemental')return;energyStage=new T.Group();scene.add(energyStage);const n=match.players.length;
 for(const p of match.players){const color=ELEMENTS[p.element].color,a=TAU*p.id/n+.34,parts=[];for(let i=0;i<11;i++){const angle=a+(i-5)*TAU/n/13;if(gateAt(arenaId,angle))continue;const r=R+.95,x=r*Math.cos(angle),z=r*Math.sin(angle),y=h(R*Math.cos(angle),R*Math.sin(angle))+1.4;const m=new T.Mesh(new T.BoxGeometry(.68,.28,2.25),new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.5,metalness:.4,roughness:.32}));m.rotation.y=-angle;m.position.set(x,y,z);m.userData.player=p.id;energyStage.add(m);}}
}
function updateEnergyStage(){if(!energyStage||!match)return;for(const m of energyStage.children){const p=match.players[m.userData.player];m.material.emissiveIntensity=p.active?(p.skill?2.8+1.2*Math.sin(match.time*15)**2:.4+p.charge/100*1.7):.08;}}
function makeArena(id){
 if(arenaGroup){scene.remove(arenaGroup);arenaGroup.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of [].concat(o.material))m.dispose()})}
 arenaId=id;const a=ARENAS[id];arenaGroup=new T.Group();scene.add(arenaGroup);
 const vs=[],ix=[],cs=[],radial=72,angular=240,base=new T.Color(a.color),bright=new T.Color(a.accent);
 // continuous terrain sampled from the SAME field as the solver
 for(let j=0;j<=radial;j++){const r=R*j/radial;for(let i=0;i<=angular;i++){const t=2*Math.PI*i/angular,x=r*Math.cos(t),z=r*Math.sin(t);vs.push(x,h(x,z),z);let c=base.clone().multiplyScalar(.7+.24*(j/radial)+.055*Math.cos(t*12));if(gateAt(id,t)&&r/R>.78)c.lerp(new T.Color(0x7d4d24),.75);if(j===18||j===36||j===54)c.lerp(bright,.20);cs.push(c.r,c.g,c.b);if(j<radial&&i<angular){const k=j*(angular+1)+i;ix.push(k,k+1,k+angular+2,k,k+angular+2,k+angular+1)}}}
 // Faces are wound upwards; DoubleSide deliberately handles centre degeneracy.
 const floorMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:.55,roughness:.7,side:T.DoubleSide});arenaGroup.add(mesh(vs,ix,floorMat,cs));
 const baseDeck=new T.Mesh(new T.CylinderGeometry(25.1,26.3,2.3,160),material(0x182637,.82,.32));baseDeck.position.y=-1.7;arenaGroup.add(baseDeck);
 const metal=0x8295a3;
 for(const seg of wallSegments(id,360)){
  const wv=[],wi=[],top=[];
  for(let k=0;k<seg.length;k++){const t=seg[k],x=R*Math.cos(t),z=R*Math.sin(t),y=h(x,z);wv.push(x,y-.08,z,x,y+1.40,z,(R+.40)*Math.cos(t),y+1.40,(R+.40)*Math.sin(t));top.push(new T.Vector3(x,y+1.41,z));if(k<seg.length-1){const i=k*3;wi.push(i,i+1,i+4,i,i+4,i+3,i+1,i+2,i+5,i+1,i+5,i+4)}}
  const wm=material(metal,.95,.27);wm.side=T.DoubleSide;arenaGroup.add(mesh(wv,wi,wm));arenaGroup.add(tube(top,a.accent,.8,.13));
 }
 // ceramic support columns follow perimeter height, with intentional gaps at chute openings
 for(let i=0;i<48;i++){const t=i*2*Math.PI/48;if(gateAt(id,t))continue;const x=24*Math.cos(t),z=24*Math.sin(t),y=h(R*Math.cos(t),R*Math.sin(t));const post=new T.Mesh(new T.BoxGeometry(.7,y+2.0,1.5),material(i%3===0?0x677b8a:0x263848,.8,.35));post.position.set(x,(y-2)/2,z);post.rotation.y=-t;arenaGroup.add(post)}
 for(const r of (id==='cyclone'?[8.5,12.2,16.8,20.8]:[6.5,12.5,18.8])){const pts=Array.from({length:160},(_,i)=>{const t=i*2*Math.PI/160,x=r*Math.cos(t),z=r*Math.sin(t);return new T.Vector3(x,h(x,z)+.035,z)});arenaGroup.add(tube(pts,a.accent,.08,.045,true))}
 const edgePts=Array.from({length:144},(_,i)=>{const t=i*2*Math.PI/144;return new T.Vector3(25.5*Math.cos(t),-.8,25.5*Math.sin(t))});arenaGroup.add(tube(edgePts,a.accent,.8,.12,true));
 // Mark actual exit channels with illuminated rails and a sloped ramp surface.
 for(const t of a.gates){const v=[],f=[];for(let j=0;j<=10;j++){let r=R+j*.42;for(let i=0;i<=10;i++){const angle=t+(-1+i/5)*a.gateWidth,x=r*Math.cos(angle),z=r*Math.sin(angle);v.push(x,h(x,z)-j*.08,z);if(j<10&&i<10){let k=j*11+i;f.push(k,k+1,k+12,k,k+12,k+11)}}}const m=material(0x865c39,.7,.38);m.side=T.DoubleSide;arenaGroup.add(mesh(v,f,m));for(const off of [-a.gateWidth,a.gateWidth]){const pts=Array.from({length:11},(_,j)=>{const r=R+j*.42,x=r*Math.cos(t+off),z=r*Math.sin(t+off);return new T.Vector3(x,h(x,z)-j*.08+.05,z)});arenaGroup.add(tube(pts,0xff9834,.8,.11))}}
 // Stadium outer architecture sits OUTSIDE the collision boundary.
 const podium=new T.Mesh(new T.CylinderGeometry(30.4,32.1,1.5,128),material(0x101a29,.80,.27));podium.position.y=-3.05;arenaGroup.add(podium);
 for(let i=0;i<24;i++){const t=i*TAU/24,r=28.8;const panel=new T.Mesh(new T.BoxGeometry(2.1,.32,1.05),new T.MeshStandardMaterial({color:0x243e59,metalness:.75,roughness:.3,emissive:i%3===0?0x9edfff:0x284b6a,emissiveIntensity:i%3===0?1.8:.8}));panel.position.set(r*Math.cos(t),-2.14,r*Math.sin(t));panel.rotation.y=-t+Math.PI/2;arenaGroup.add(panel)}
 const outer=Array.from({length:160},(_,i)=>{const t=i*TAU/160;return new T.Vector3(30.1*Math.cos(t),-2.2,30.1*Math.sin(t))});arenaGroup.add(tube(outer,0x4c85b5,1.1,.1,true));
 arenaGroup.traverse(o=>{if(o.isMesh)o.receiveShadow=true}); 
}
makeArena(arenaId);
const key=new T.DirectionalLight(0xffddbf,1.8);key.position.set(26,42,-16);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:.5,far:125});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.055;key.shadow.bias=-.00015;scene.add(key);const fill=new T.DirectionalLight(0xb1edff,1.1);fill.position.set(-25,28,20);scene.add(fill);
let model,parts,previewId=0,match,objects=[],running=false,last=performance.now(),acc=0,seen=0,particles=[],musicCtx=null,mixer=null,audioOutput=null,clips=[],heavyImpact=null,shake=0,pulses=[];let viewMode="battle",inspect=null,wasRunning=false; 
const guardians=new Map();
function prepareGuardians(){if(config.mode!=='elemental')return;elementalVfx.prewarm(settings.slice(0,playerCount()).map(p=>p.element),()=>renderer.compile(scene,camera));if(config.cinematics==='off')return;for(const p of settings.slice(0,playerCount()))if(!guardians.has(p.element)){const a=createGuardianScene(p.element,scene.environment);guardians.set(p.element,a);renderer.compile(a.scene,a.camera)}}
let seriesState=null,bannerUntil=0,banner='',previewMode='arena',ready=false,error='';
const playerCount=()=>config.count;
let settings=Array.from({length:4},(_,i)=>({type:typeKeys[i],...PRESETS[typeKeys[i]],element:Object.keys(ELEMENTS)[i],spin:i%2?"ccw":"cw",power:.78,angle:0}));
let roundId=0,armed=false,readyShots=new Map(),phoneEnabled=false,nextPhoneRound=false;
const platform=new T.Mesh(new T.CylinderGeometry(5,5.5,.55,80),material(0x263c51,.8,.25));platform.position.y=-.3;scene.add(platform);platform.visible=false;
function reset(){armed=false;readyShots.clear();replay=null;historyFrames=[];hitClip=null;lastCapture=-1;clearEnergyStage();silenceSpin();cinematic=null;shot=null;elementalVfx.clear();seriesState=null;inspect=null;running=false;match=null;clearModels();clearPulses();shake=0;seen=0;particles=[];acc=0;banner='';}
function load(id){return new GLTFLoader().loadAsync('/playverse/spin-clash/'+(id==='model-data'?'Inferno_Fang_R01':'Modular_Parts')+'.glb')}
Promise.all([load('model-data'),load('parts-data')]).then(([base,mod])=>{if(disposed){for(const g of [base.scene,mod.scene])disposeTree(g);return}model=base.scene.getObjectByName('INFERNO_FANG');parts=mod.scene.getObjectByName('MODULAR_PARTS');if(!model||!parts)throw Error('Missing model nodes');model.scale.setScalar(1);ready=true;if(previewMode==='top')preview(previewId);publish()}).catch(e=>{if(disposed)return;error='Unable to load 3D models';publish();console.error(e)});
function clone(i,config=settings[i]){const root=model.clone(true),p=assemble(config);for(const [slot,id,defaultId,prefix] of [['Impact_Ring',p.ring,'tri','ring'],['Weight_Disc',p.weight,'standard','weight'],['Drive_Tip',p.tip,'round','tip']]){if(id===defaultId)continue;const old=root.getObjectByName(slot),replacement=parts.getObjectByName(prefix+'_'+id).clone(true);old.parent.remove(old);replacement.name=slot;root.add(replacement)}root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();const set=m=>{applyMetalFinish(m,o.geometry);m.roughness=Math.max(.62,m.roughness);m.envMapIntensity=.65;if(m.name.includes('copper')||m.name.includes('glacier')||m.name.includes('ceramic inlay')){m.color.setHex(colors[i]);if(m.emissiveIntensity>0)m.emissive.setHex(colors[i]);}};Array.isArray(o.material)?o.material.forEach(set):set(o.material)}});let group=new T.Group(),lean=new T.Group();group.add(lean);lean.add(root);scene.add(group);return {group,lean,root}}
function preview(i){previewMode='top';previewId=i;if(!ready)return;clearModels();arenaGroup.visible=false;platform.visible=true;viewMode='manual';const o=clone(i);objects=[o];o.group.position.set(0,0,0);camera.position.set(10,11,13);controls.target.set(0,2,0);controls.update()}
function previewArena(id=arenaId){previewMode='arena';clearModels();if(id!==arenaId)makeArena(id);arenaGroup.visible=true;platform.visible=false;viewMode='manual';camera.position.set(35,45,57);controls.target.set(0,0,0);controls.update()}
function clearModels(){motionRender.detach();for(let o of objects){scene.remove(o.group);o.root.traverse(n=>{if(n.isMesh){for(let m of [].concat(n.material))m.dispose()}})}objects=[]}
function rulesOptions(){return {mode:config.mode,format:config.format==='team'?'team':undefined,timeLimit:config.limit}}
function captureFrame(){
 if(match.time-lastCapture<1/30)return;lastCapture=match.time;
 const f={time:match.time,pose:match.players.map(p=>({id:p.id,x:p.x,y:p.y,theta:p.theta,tiltX:p.tiltX,tiltY:p.tiltY,active:p.active,out:p.out,stopped:p.stopped,omega:p.omega}))};historyFrames.push(f);
 while(historyFrames.length&&historyFrames[0].time<match.time-2.1)historyFrames.shift();
 if(hitClip&&f.time>hitClip.hit.time&&f.time<=hitClip.hit.time+.55)hitClip.frames.push(f);
}
function storeHit(e){if(replay)return;hitClip={hit:e,frames:historyFrames.filter(f=>f.time<e.time&&f.time>=e.time-1.6)};hitClip.frames.push({time:e.time,pose:e.pose});}
function startReplay(){if(!hitClip||hitClip.frames.length<2||cinematic)return;if(replay){stopReplay();return;}const clip=hitClip;replay={clip,start:performance.now(),duration:Math.max(.25,clip.frames.at(-1).time-clip.frames[0].time),wasRunning:running};running=false;viewMode='manual';spark.visible=false;for(const p of pulses)p.obj.visible=false;const e=clip.hit,y=h(e.x,e.y)+2.8;controls.target.set(e.x,y,e.y);camera.position.set(e.x+12,y+13,e.y+16);controls.update();}
function stopReplay(){if(!replay)return;const was=replay.wasRunning;replay=null;running=was&&!match?.done;viewMode='battle';spark.visible=true;for(const p of pulses)p.obj.visible=true;}
function replayPose(now){if(!replay)return null;const f=replay.clip.frames,t=f[0].time+(now-replay.start)/1000*.55;if(t>f.at(-1).time+.35){stopReplay();return null;}let i=0;while(i+1<f.length&&f[i+1].time<=t)i++;return f[i].pose;}
function useSkill(id,ultimate){
 if(!match||!running||inspect||replay||match.resultLocked||cinematic||match.rules.mode!=='elemental')return;
 const p=match.players[id],def=p&&ELEMENTS[p.element];if(!p?.active||!def||p.skill||match.time<p.cooldownUntil||p.charge+1e-8<(ultimate?100:def.cost))return;
 const level=config.cinematics;
 if(level==='off'||!ultimate){activateSkill(match,id,ultimate);return;}
 const duration=level==='short'?(ultimate?600:380):(ultimate?1000:650),idx=Object.keys(ELEMENTS).indexOf(p.element);
 const guardian=guardians.get(p.element);if(!activateSkill(match,id,ultimate))return;if(guardian){const started=performance.now();cinematic={id,ultimate,start:started,end:started+duration,guardian};}playElementAudio(p.element,ultimate,p.x,.85);
}
function finishCinematic(){if(!cinematic)return;const c=cinematic;cinematic=null;if(match&&!match.resultLocked){const p=match.players[c.id];shot={x:p.x,z:p.y,until:performance.now()+950,mode:'skill'};}}
function publish(){options.onState?.({readyModel:ready,error,roundId,armed,casting:!!cinematic,playing:!!match&&!match.resultLocked,finished:!!match?.done,count:playerCount(),mode:config.mode,ready:[...readyShots.keys()],elapsed:match?.time??0,remaining:Math.max(0,Math.ceil(config.limit-(match?.time??0))),paused:!!match&&!running&&!match.done,resultLocked:!!match?.resultLocked,winner:match?.winnerTeam??null,reason:match?.reason??'',scores:seriesState?.scores??{},seriesDone:!!seriesState?.done,seriesWinner:seriesState?.winnerTeam??null,round:(seriesState?.played??0)+(match?.resultLocked?0:1),replaying:!!replay,canReplay:!!hitClip&&hitClip.frames.length>1,banner:cinematic?ELEMENTS[match.players[cinematic.id].element].guardian:performance.now()<bannerUntil?banner:'',players:match?.players.map(p=>({id:p.id,charge:p.charge??0,active:p.active,skill:!!p.skill,cooldown:Math.max(0,(p.cooldownUntil??0)-match.time),cost:ELEMENTS[p.element]?.cost??100,spin:remainingSpin(p),out:p.out,stopped:p.stopped}))??[]});}
function launch(next=false){if(!ready)return;prepareGuardians();cinematic=null;shot=null;replay=null;historyFrames=[];hitClip=null;lastCapture=-1;elementalVfx.clear();inspect=null;viewMode='battle';previewMode='battle';arenaGroup.visible=true;platform.visible=false;spark.visible=true;clearModels();match=createMatch(settings.slice(0,playerCount()),arenaId,rulesOptions());buildEnergyStage();if(!next)seriesState=createSeries(match.rules,config.series);objects=match.players.map((p,i)=>clone(i,p));for(const p of match.players)motionRender.attach(objects[p.id],p.id,match.rules.mode==='elemental'?ELEMENTS[p.element].color:colors[p.id]);running=true;acc=0;seen=0;particles=[];clearPulses();shake=0;publish();try{initAudio();musicCtx.resume()}catch{}}
function arm(next=false){if(!ready)return;prepareGuardians();readyShots.clear();roundId++;armed=true;nextPhoneRound=next;publish();try{initAudio();musicCtx.resume()}catch{}}
function phoneAction(slot,action,power,angle,x,y){if(!phoneEnabled||slot<0||slot>=playerCount())return;if(action==='launch'&&armed&&!readyShots.has(slot)){readyShots.set(slot,{power,angle});if(readyShots.size===playerCount()){for(const [i,v] of readyShots){settings[i].power=T.MathUtils.clamp(v.power,.15,1);settings[i].angle=T.MathUtils.clamp(v.angle,-35,35)}armed=false;launch(nextPhoneRound)}publish()}else if((action==='steer'||action==='boost')&&running&&match&&!replay&&!inspect){const v=new T.Vector3();camera.getWorldDirection(v);v.y=0;v.normalize();const right=new T.Vector3(-v.z,0,v.x);elementalControl(match,slot,action,right.x*x-v.x*y,right.z*x-v.z*y);if(action!=='steer')publish()}else if(action==='skill'||action==='ultimate'){useSkill(slot,action==='ultimate');publish()}}
controls.addEventListener('start',()=>{if(viewMode==='battle')viewMode='manual'});
function battleCamera(dt){
 if(!match||viewMode!=='battle'||inspect||replay)return;let tops=match.players.filter(p=>p.active);if(!tops.length)tops=match.players.filter(p=>!p.out);if(!tops.length)return;
 let x=tops.reduce((v,p)=>v+p.x,0)/tops.length,z=tops.reduce((v,p)=>v+p.y,0)/tops.length;
 const focus=shot&&performance.now()<shot.until;if(focus){x=x*.55+shot.x*.45;z=z*.55+shot.z*.45}if(match.resultLocked&&match.winner!==null){const w=match.players[match.winner];if(w&&!w.out){x=w.x;z=w.y}}
 const spread=Math.max(0,...tops.map(p=>Math.hypot(p.x-x,p.y-z)));
 const dist=(match.resultLocked?Math.max(16,Math.min(39,16+spread*1.4)):Math.max(focus?17:21,Math.min(53,18+spread*2.1)))*Math.max(1,.85/camera.aspect);
 const target=new T.Vector3(x,h(x,z)+2.2,z),dest=target.clone().add(new T.Vector3(.57,.50,.70).normalize().multiplyScalar(dist));
 const a=1-Math.exp(-dt*3.8);controls.target.lerp(target,a);camera.position.lerp(dest,a);
}

function initAudio(){
 if(musicCtx)return;musicCtx=new AudioContext();mixer=musicCtx.createDynamicsCompressor();mixer.threshold.value=-16;mixer.knee.value=11;mixer.ratio.value=5;mixer.attack.value=.002;mixer.release.value=.13;audioOutput=musicCtx.createGain();audioOutput.gain.value=options.sfxVolume??1;mixer.connect(audioOutput).connect(musicCtx.destination);
 for(let wall=0;wall<2;wall++)for(let i=0;i<3;i++){const data=impactWave(musicCtx.sampleRate,i,!!wall),b=musicCtx.createBuffer(1,data.length,musicCtx.sampleRate);b.copyToChannel(data,0);clips.push(b)}
 const ctx=musicCtx;void fetch('/audio/spin-clash-impact.mp3').then(r=>{if(!r.ok)throw Error('impact asset');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>{if(musicCtx===ctx)heavyImpact=b}).catch(()=>{});
 for(const element of Object.keys(ELEMENTS))for(const ultimate of [false,true]){const d=elementalWave(musicCtx.sampleRate,element,ultimate),b=musicCtx.createBuffer(1,d.length,musicCtx.sampleRate);b.copyToChannel(d,0);skillAudio.set(element+':'+ultimate,b)}
}
function silenceSpin(){for(const v of spinVoices){try{v.gain.gain.setTargetAtTime(0,musicCtx.currentTime,.025)}catch{}}}
function updateSpin(){if(!musicCtx||musicCtx.state!=='running'||(options.sfxVolume??1)<=0||!match||!running||inspect||replay||match.done){silenceSpin();return}
 while(spinVoices.length<match.players.length){const osc=musicCtx.createOscillator(),gain=musicCtx.createGain(),filter=musicCtx.createBiquadFilter(),pan=musicCtx.createStereoPanner();osc.type='sawtooth';filter.type='lowpass';filter.frequency.value=700;filter.Q.value=.85;gain.gain.value=0;osc.connect(filter).connect(gain).connect(pan).connect(mixer);osc.start();spinVoices.push({osc,gain,filter,pan})}
 const now=musicCtx.currentTime;for(let i=0;i<spinVoices.length;i++){const v=spinVoices[i],p=match.players[i],rpm=p?.active?Math.abs(p.omega):0;v.gain.gain.setTargetAtTime(rpm?(.006+.014*Math.min(1,rpm/150)):0,now,.09);v.osc.frequency.setTargetAtTime(37+rpm*1.8,now,.10);v.filter.frequency.setTargetAtTime(110+rpm*8,now,.1);v.pan.pan.setTargetAtTime(p?Math.max(-.65,Math.min(.65,p.x/30)):0,now,.12)}
}
let lastSound=-100,voice=0;const lastElementSound=new Map();
function playElementAudio(element,ultimate=false,x=0,v=.7){
 if(!musicCtx||musicCtx.state!=='running'||(options.sfxVolume??1)<=0)return;const k=element+':'+ultimate,now=musicCtx.currentTime;if(now-(lastElementSound.get(k)??-100)<.16)return;lastElementSound.set(k,now);let buffer=skillAudio.get(k);if(!buffer){const data=elementalWave(musicCtx.sampleRate,element,ultimate);buffer=musicCtx.createBuffer(1,data.length,musicCtx.sampleRate);buffer.copyToChannel(data,0);skillAudio.set(k,buffer)}
 const src=musicCtx.createBufferSource(),gain=musicCtx.createGain(),pan=musicCtx.createStereoPanner();src.buffer=buffer;gain.gain.value=v;pan.pan.value=Math.max(-.65,Math.min(.65,x/30));src.connect(gain).connect(pan).connect(mixer);src.onended=()=>{src.disconnect();gain.disconnect();pan.disconnect()};src.start();
}
function clack(e){
 if(!musicCtx||musicCtx.state!=='running'||(options.sfxVolume??1)<=0)return;const now=musicCtx.currentTime;if(now-lastSound<.055&&e.strength<.65)return;lastSound=now;
 const src=musicCtx.createBufferSource(),gain=musicCtx.createGain(),pan=musicCtx.createStereoPanner();src.buffer=e.kind==='impact'&&e.strength>.32&&heavyImpact?heavyImpact:clips[(e.kind==='wall'?3:0)+(voice++%3)];src.playbackRate.value=.82+.32*e.strength+Math.random()*.08;gain.gain.value=.16+.95*Math.pow(e.strength,.85);pan.pan.value=Math.max(-.72,Math.min(.72,e.x/30));src.connect(gain).connect(pan).connect(mixer);src.onended=()=>{src.disconnect();gain.disconnect();pan.disconnect()};src.start()
}
const pulseGeo=new T.RingGeometry(.78,1,48);
function clearPulses(){for(const p of pulses){scene.remove(p.obj);p.obj.material.dispose()}pulses=[]}
function pulse(e){if(e.strength<.35)return;const obj=new T.Mesh(pulseGeo,new T.MeshBasicMaterial({color:e.color??(e.strength>.7?0xffe1a0:0xff8b33),transparent:true,opacity:.78,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));obj.rotation.x=-Math.PI/2;obj.position.set(e.x,h(e.x,e.y)+2.4,e.y);scene.add(obj);pulses.push({obj,t:0,power:e.strength});shake=Math.max(shake,Math.min(.65,e.strength*.48))}
const cap=1000,positions=new Float32Array(cap*3),vertexColors=new Float32Array(cap*3),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('color',new T.BufferAttribute(vertexColors,3));geometry.setDrawRange(0,0);const spark=new T.Points(geometry,new T.PointsMaterial({size:.52,vertexColors:true,transparent:true,opacity:.92,blending:T.AdditiveBlending,depthWrite:false}));spark.frustumCulled=false;scene.add(spark);
function effect(e){const n=Math.round(12+62*e.strength);for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,sp=10+Math.random()*e.strength*45;particles.push({x:e.x,y:h(e.x,e.y)+2.5,z:e.y,vx:Math.cos(a)*sp,vy:7+Math.random()*27*e.strength,vz:Math.sin(a)*sp,life:.25+Math.random()*.44})}if(particles.length>cap)particles.splice(0,particles.length-cap);pulse(e);clack(e)}
function frame(now){const dt=Math.min(.08,(now-last)/1000);last=now;if(cinematic&&now>=cinematic.end)finishCinematic();const elapsed=dt;if(match){if(running&&!match.done){acc+=elapsed;while(acc>=DT&&!match.done){step(match);captureFrame();acc-=DT}for(let e of match.events)if(e.seq>seen){if(e.kind==='impact'||e.kind==='wall'){effect(e);if(e.kind==='impact'&&e.strength>.83&&config.cinematics!=='off'&&(!shot||performance.now()>shot.until)){shot={x:e.x,z:e.y,until:performance.now()+360,mode:'impact'};}}if(['skill','skillHit','surge','boost'].includes(e.kind)){elementalVfx.handle(e.kind==='boost'?{...e,kind:'surge'}:e);if(e.kind==='boost'){playElementAudio(e.element,false,e.x,.65);banner='P'+(e.id+1)+' · SPIN BOOST';bannerUntil=performance.now()+900;pulse({...e,color:ELEMENTS[e.element].color});}if(e.kind==='surge'){playElementAudio(e.element,false,e.x,.58);banner='ELEMENTAL CLASH';bannerUntil=performance.now()+800;}if(e.kind==='skillHit'){shake=Math.max(shake,.75*e.strength);if(e.strength>.55)playElementAudio(e.element,false,e.x,.24);shot={x:e.x,z:e.y,until:performance.now()+500,mode:'skill'};}}if(e.kind==='skill'){const def=ELEMENTS[e.element];banner='P'+(e.id+1)+' · '+(e.ultimate?'ULTIMATE / ':'')+def.skill;bannerUntil=performance.now()+1200;pulse({...e,strength:Math.min(1,e.strength),color:def.color});if(!e.ultimate||config.cinematics==='off'||!cinematic)playElementAudio(e.element,e.ultimate,e.x,e.ultimate?1:.8);}if(e.kind==='result')recordRound(seriesState,match);if(e.kind==='impact')storeHit(e);seen=e.seq}if(match.done)running=false;}const rp=replayPose(now);for(let p of (rp??inspect?.pose??match.players)){const o=objects[p.id];if(!o)continue;if(inspect||rp){o.group.position.set(p.x,h(p.x,p.y),p.y);o.lean.rotation.set(p.tiltX,0,p.tiltY);o.root.rotation.y=p.theta;o.group.visible=!p.out;}else if(p.out){o.exitT=(o.exitT??0)+((running||match.done)?elapsed:0);const t=o.exitT,x=p.x+p.vx*t*.36,z=p.y+p.vy*t*.36;o.group.position.set(x,h(p.x,p.y)-16*t*t,z);o.root.rotation.y=p.theta+p.omega*t*.82;o.lean.rotation.x=p.tiltX+t*1.8;o.group.visible=t<.72}else{o.group.position.set(p.x,h(p.x,p.y),p.y);const tiltTargetX=p.stopped?.72:p.tiltX,tiltTargetY=p.stopped?.1:p.tiltY;o.lean.rotation.x+=(tiltTargetX-o.lean.rotation.x)*Math.min(1,elapsed*12);o.lean.rotation.z+=(tiltTargetY-o.lean.rotation.z)*Math.min(1,elapsed*12);o.root.rotation.y=p.theta;o.group.visible=true;}}}else if(previewMode==='top'&&objects.length){objects[0].root.rotation.y+=dt*.35;}
 if(!inspect&&(running||match?.done)){for(let p of particles){p.life-=elapsed;p.x+=p.vx*elapsed;p.y+=p.vy*elapsed;p.z+=p.vz*elapsed;p.vy-=60*elapsed}particles=particles.filter(p=>p.life>0&&p.y>h(p.x,p.z)-.1)}let j=0;for(let p of particles){positions.set([p.x,p.y,p.z],j*3);let f=Math.min(1,p.life/.24);vertexColors.set([f,f*.53,f*.12],j*3);j++}geometry.attributes.position.needsUpdate=true;geometry.attributes.color.needsUpdate=true;geometry.setDrawRange(0,j);
 if(!inspect&&(running||match?.done)){for(const p of pulses){p.t+=elapsed;const f=p.t/.3;p.obj.scale.setScalar(.8+f*(4+6*p.power));p.obj.material.opacity=Math.max(0,.7*(1-f));}pulses=pulses.filter(p=>{if(p.t<.3)return true;scene.remove(p.obj);p.obj.material.dispose();return false});shake*=Math.exp(-dt*14);}
 if(match)motionRender.update(match.players,(!inspect&&!replay&&running)?elapsed:0,match.rules.mode==='elemental',!cinematic&&!inspect&&!replay);elementalVfx.update(match,((running||match?.done)&&!inspect&&!replay)?elapsed:0,!inspect&&!replay);updateEnergyStage();updateSpin();battleCamera(cinematic?0:dt);controls.update();const vshake=!inspect&&(running||match?.done)?shake:0,sx=vshake*Math.sin(now*.074),sy=vshake*Math.sin(now*.097);camera.position.x+=sx;camera.position.y+=sy;let drawScene=scene,drawCamera=camera;if(cinematic?.guardian){const a=cinematic.guardian,span=cinematic.end-cinematic.start,progress=T.MathUtils.clamp((now-cinematic.start)/span,0,1);a.update((now-cinematic.start)/1000,progress,host.clientWidth/Math.max(1,host.clientHeight),cinematic.ultimate);drawScene=a.scene;drawCamera=a.camera;}
 if(!cinematic&&quality()==='ultra'&&!adaptive){renderPass.scene=drawScene;renderPass.camera=drawCamera;composer.render();}else renderer.render(drawScene,drawCamera);camera.position.x-=sx;camera.position.y-=sy}
let lastState=0,frameAverage=16.7,lowFrames=0,previousFrame=0;renderer.setAnimationLoop(now=>{if(previousFrame){const ms=now-previousFrame;frameAverage=frameAverage*.94+Math.min(100,ms)*.06;lowFrames=frameAverage>26?lowFrames+1:Math.max(0,lowFrames-1);if(!adaptive&&lowFrames>50){adaptive=true;renderer.setPixelRatio(Math.min(devicePixelRatio,1));composer.setPixelRatio(Math.min(devicePixelRatio,1));renderer.shadowMap.enabled=false;resize()}}previousFrame=now;frame(now);if(now-lastState>180){lastState=now;publish()}});
function disposeTree(tree){const gs=new Set(),ms=new Set();tree?.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of [].concat(o.material))ms.add(m)});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());}
previewArena();
return {
 configure(c,loadouts){config={...config,...c};settings=loadouts.map(x=>({...x}));if(c.arena&&c.arena!==arenaId)makeArena(c.arena);applyQuality();publish()},
 previewTop:preview,previewArena,phoneAction,state:publish,setVolume(v){options.sfxVolume=Math.max(0,Math.min(1,v));if(audioOutput&&musicCtx)audioOutput.gain.setTargetAtTime(options.sfxVolume,musicCtx.currentTime,.02)},
 start(phone,next=false){phoneEnabled=phone;if(phone)arm(next);else launch(next);},
 reset(){reset();previewArena();publish()},releaseSeat(slot){if(armed)readyShots.delete(slot);publish()},
 skill:useSkill,boost(id){if(running&&match)elementalControl(match,id,'boost',0,0);publish()},pause(){if(replay)stopReplay();else if(match&&!match.done&&!cinematic)running=!running;publish()},
 replay:startReplay,skipCinematic:finishCinematic,
 view(mode){viewMode=mode==='follow'?'battle':'manual';if(mode==='wide'){camera.position.set(35,45,57);controls.target.set(0,0,0);controls.update()}},
 dispose(){disposed=true;renderer.setAnimationLoop(null);observer.disconnect();listeners.abort();controls.dispose();clearModels();elementalVfx.dispose();clearPulses();for(const a of guardians.values())a.dispose();guardians.clear();disposeTree(scene);disposeTree(model);disposeTree(parts);scene.environment?.dispose();composer.dispose();bloom.dispose();renderer.dispose();renderer.forceContextLoss();void musicCtx?.close();renderer.domElement.remove();}
};
}
