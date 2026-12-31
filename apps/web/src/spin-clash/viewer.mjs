import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createMatch,step,DT,R,activateSkill} from './physics.mjs';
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
export function mountSpinClash(root,options={}){
let disposed=false; const listeners=new AbortController();
const $=id=>root.querySelector('#'+id),host=$('viewport'),status=$('status'),colors=[0xf24d28,0x2eafff,0xebbc3e,0xa875fd],names=['Attack','Defense','Stamina','Balance'],typeKeys=names.map(x=>x.toLowerCase());
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true});}catch(e){status.textContent='WebGL unavailable. Physics tests are included in the source package.';throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;host.appendChild(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x111b28);scene.fog=new T.FogExp2(0x111b28,.008);
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.06).texture;room.dispose();pmrem.dispose();
const camera=new T.PerspectiveCamera(44,1,.1,300),controls=new OrbitControls(camera,renderer.domElement);camera.position.set(24,31,33);controls.target.set(0,1,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=8;controls.maxDistance=125;
const applyMetalFinish=createMetalFinish();const quality=()=>$('quality').value,composer=new EffectComposer(renderer),renderPass=new RenderPass(scene,camera),bloom=new UnrealBloomPass(new T.Vector2(1,1),.58,.55,1.05);composer.addPass(renderPass);composer.addPass(bloom);composer.addPass(new OutputPass());
function applyQuality(){const q=quality(),ratio={performance:1,balanced:1.25,high:1.65,ultra:2}[q];renderer.setPixelRatio(Math.min(devicePixelRatio,ratio));composer.setPixelRatio(Math.min(devicePixelRatio,ratio));renderer.shadowMap.enabled=q==='high'||q==='ultra';renderer.shadowMap.type=T.PCFSoftShadowMap;bloom.strength=q==='ultra'?.77:.51;bloom.radius=q==='ultra'?.66:.49;resize();}
const resize=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);composer.setSize(w,h);camera.aspect=w/h;camera.fov=camera.aspect<1.1?Math.min(75,44*1.1/camera.aspect):44;camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(host);resize();$('quality').onchange=applyQuality;applyQuality();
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
 const floorMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:.85,roughness:.35,side:T.DoubleSide});arenaGroup.add(mesh(vs,ix,floorMat,cs));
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
 arenaGroup.traverse(o=>{if(o.isMesh)o.receiveShadow=true}); $('arenaInfo').textContent=a.description; $('arenaName').textContent=a.name; 
}
makeArena(arenaId);
const key=new T.DirectionalLight(0xffddbf,2.7);key.position.set(26,42,-16);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:.5,far:125});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.055;key.shadow.bias=-.00015;scene.add(key);const fill=new T.DirectionalLight(0xb1edff,2);fill.position.set(-25,28,20);scene.add(fill);
let model,parts,previewId=0,match,objects=[],running=false,slow=false,last=performance.now(),acc=0,seen=0,particles=[],musicCtx=null,mixer=null,clips=[],shake=0,pulses=[];let viewMode="battle",inspect=null,wasRunning=false; 
let seriesState=null,bannerUntil=0;const playerCount=()=>$('count').value==='team'?4:Number($('count').value);
let settings=Array.from({length:4},(_,i)=>({type:typeKeys[i],...PRESETS[typeKeys[i]],element:Object.keys(ELEMENTS)[i],spin:i%2?"ccw":"cw",power:.78,angle:0}));
function selection(i,key,table){return '<label>'+key[0].toUpperCase()+key.slice(1)+' <select data-part="'+key+'" data-player="'+i+'">'+Object.entries(table).map(([v,data])=>'<option value="'+v+'" '+(settings[i][key]===v?'selected':'')+'>'+data[0]+'</option>').join('')+'</select></label>'}
function config(){const n=playerCount();let out='';for(let i=0;i<n;i++){const p=assemble(settings[i]);out+='<section class="player" style="--accent:#'+colors[i].toString(16).padStart(6,'0')+'"><strong>PLAYER '+(i+1)+'</strong>'+selection(i,'type',Object.fromEntries(typeKeys.map((k,j)=>[k,[names[j]]])))+selection(i,'ring',RINGS)+selection(i,'weight',WEIGHTS)+selection(i,'tip',TIPS)+selection(i,'spin',{cw:['Clockwise'],ccw:['Counterclockwise']})+($('rules').value==='elemental'?selection(i,'element',Object.fromEntries(Object.entries(ELEMENTS).map(([k,v])=>[k,[v.name+' · '+v.skill]]))):'')+'<small>'+p.mass+' g · '+Math.round(p.inertia)+' g·cm² · Ø '+(2*p.radius).toFixed(1)+' cm</small><small class="rating">'+Object.entries(profileStats(settings[i])).map(([k,v])=>k+' '+v).join(' · ')+'</small><label>Power <input type="range" min="15" max="100" value="'+Math.round(settings[i].power*100)+'" data-power="'+i+'"></label><label>Aim <input type="range" min="-35" max="35" value="'+settings[i].angle+'" data-angle="'+i+'"></label><button data-preview="'+i+'">Inspect assembly</button><div class="bar"><i id="meter'+i+'"></i></div><small id="state'+i+'">Ready</small></section>'}$('players').innerHTML=out;
 $('players').querySelectorAll('[data-part]').forEach(e=>e.onchange=()=>{const i=+e.dataset.player,k=e.dataset.part;settings[i][k]=e.value;if(k==='type')Object.assign(settings[i],PRESETS[e.value]);reset();config();preview(i)});
 $('players').querySelectorAll('[data-power]').forEach(e=>e.oninput=()=>settings[+e.dataset.power].power=+e.value/100);
 $('players').querySelectorAll('[data-angle]').forEach(e=>e.oninput=()=>settings[+e.dataset.angle].angle=+e.value);
 $('players').querySelectorAll('[data-preview]').forEach(e=>e.onclick=()=>{reset();preview(+e.dataset.preview)});
}
config();for(const id of ['count','rules','series','limit'])$(id).onchange=()=>{reset();config();preview(0)};$('arena').onchange=()=>{reset();makeArena($('arena').value);config();preview(0)};
function reset(){if(typeof readyShots!=='undefined'){armed=false;readyShots.clear();}replay=null;historyFrames=[];hitClip=null;lastCapture=-1;clearEnergyStage();silenceSpin();cinematic?.guardian?.dispose();cinematic=null;shot=null;$('cutscene').hidden=true;elementalVfx.clear();root.classList.remove('elemental-battle');seriesState=null;root.classList.remove('battle-focus','clean-battle');$('clean').textContent='Clean view';$('battleHud').hidden=true;$('arenaActions').hidden=true;$('skillBanner').hidden=true;$('explode').value=0;$('assembly').hidden=true;inspect=null;viewMode='battle';contactGroup.visible=false;spark.visible=true;$('inspect').disabled=true;$('inspect').textContent='Inspect last hit';$('contactInfo').textContent='';running=false;match=null;clearModels();clearPulses();shake=0;seen=0;particles=[];acc=0;$('clock').textContent='0.0 s · 0 hits';$('status').textContent=model&&parts?'Ready · configure and launch together':'Loading model…';$('launch').disabled=!(model&&parts);$('pause').disabled=true;$('pause').textContent='Pause';}
function load(id){return new GLTFLoader().loadAsync('/playverse/spin-clash/'+(id==='model-data'?'Inferno_Fang_R01':'Modular_Parts')+'.glb')}
Promise.all([load('model-data'),load('parts-data')]).then(([base,mod])=>{if(disposed){for(const g of [base.scene,mod.scene])disposeTree(g);return}model=base.scene.getObjectByName('INFERNO_FANG');model.scale.setScalar(1);parts=mod.scene.getObjectByName('MODULAR_PARTS');if(!model||!parts)throw Error('Missing model nodes');reset();preview(0)}).catch(e=>{if(disposed)return;status.textContent='Model load failed';console.error(e)});
function clone(i,config=settings[i]){const root=model.clone(true),p=assemble(config);for(const [slot,id,defaultId,prefix] of [['Impact_Ring',p.ring,'tri','ring'],['Weight_Disc',p.weight,'standard','weight'],['Drive_Tip',p.tip,'round','tip']]){if(id===defaultId)continue;const old=root.getObjectByName(slot),replacement=parts.getObjectByName(prefix+'_'+id).clone(true);old.parent.remove(old);replacement.name=slot;root.add(replacement)}root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();const set=m=>{applyMetalFinish(m,o.geometry);if(m.name.includes('copper')||m.name.includes('glacier')||m.name.includes('ceramic inlay')){m.color.setHex(colors[i]);if(m.emissiveIntensity>0)m.emissive.setHex(colors[i]);}};Array.isArray(o.material)?o.material.forEach(set):set(o.material)}});let group=new T.Group(),lean=new T.Group();group.add(lean);lean.add(root);scene.add(group);return {group,lean,root}}
function preview(i){if(!model||!parts)return;clearModels();previewId=i;viewMode='manual';const o=clone(i);objects=[o];o.group.position.set(0,h(0,0),0);camera.position.set(10,13,16);controls.target.set(0,2,0);controls.update();$('assembly').hidden=false;$('explode').value=0;$('status').textContent='PLAYER '+(i+1)+' · ASSEMBLY INSPECTION';$('clock').textContent='Drag to orbit · scroll to zoom';}
$('explode').oninput=()=>{if(match||!objects.length)return;const f=+$('explode').value/100,root=objects[0].root;for(const [name,y] of Object.entries({Energy_Core:7.2,Impact_Ring:5,Weight_Disc:3.2,Balance_Module:1.6,Drive_Tip:0})){const obj=root.getObjectByName(name);if(obj)obj.position.y=y*f;}controls.target.y=2+3*f;}
function clearModels(){motionRender.detach();for(let o of objects){scene.remove(o.group);o.root.traverse(n=>{if(n.isMesh){for(let m of [].concat(n.material))m.dispose()}})}objects=[]}
function rulesOptions(){return {mode:$('rules').value,format:$('count').value==='team'?'team':undefined,timeLimit:Number($('limit').value)}}
function groupName(id){return id===null?'Draw':match.rules.format==='team'?'Team '+(id===0?'A':'B'):'Player '+(id+1)}
function renderHud(){const elemental=match.rules.mode==='elemental';$('hudPlayers').innerHTML=match.players.map(p=>'<div class="hudPlayer" style="--accent:#'+colors[p.id].toString(16).padStart(6,'0')+'"><strong>P'+(p.id+1)+' '+(match.rules.format==='team'?(p.team===0?'· A':'· B'):'')+' · '+(elemental?ELEMENTS[p.element].name:p.type.toUpperCase())+'</strong><div class="hudTrack"><i id="hudSpin'+p.id+'"></i></div><small id="hudRpm'+p.id+'"></small>'+(elemental?'<div class="hudTrack hudEnergy"><i id="hudEnergy'+p.id+'"></i></div><small id="hudSkill'+p.id+'"></small><div><button data-skill="'+p.id+'">Skill</button><button data-ultimate="'+p.id+'">Ultimate</button></div>':'')+'</div>').join('');
 for(const e of $('hudPlayers').querySelectorAll('[data-skill]'))e.onclick=()=>useSkill(+e.dataset.skill,false);
 for(const e of $('hudPlayers').querySelectorAll('[data-ultimate]'))e.onclick=()=>useSkill(+e.dataset.ultimate,true);
 $('battleHud').hidden=false;$('arenaActions').hidden=false;$('nextRound').hidden=true;$('hudInspect').disabled=true;$('hudInspect').textContent='Last hit';$('replayHit').disabled=true;$('replayHit').textContent='Replay hit';
}
function captureFrame(){
 if(match.time-lastCapture<1/30)return;lastCapture=match.time;
 const f={time:match.time,pose:match.players.map(p=>({id:p.id,x:p.x,y:p.y,theta:p.theta,tiltX:p.tiltX,tiltY:p.tiltY,active:p.active,out:p.out,stopped:p.stopped,omega:p.omega}))};historyFrames.push(f);
 while(historyFrames.length&&historyFrames[0].time<match.time-2.1)historyFrames.shift();
 if(hitClip&&f.time>hitClip.hit.time&&f.time<=hitClip.hit.time+.55)hitClip.frames.push(f);
}
function storeHit(e){if(replay)return;hitClip={hit:e,frames:historyFrames.filter(f=>f.time<e.time&&f.time>=e.time-1.6)};hitClip.frames.push({time:e.time,pose:e.pose});$('replayHit').disabled=hitClip.frames.length<2;}
function startReplay(){if(!hitClip||hitClip.frames.length<2||cinematic)return;if(replay){stopReplay();return;}if(inspect)endInspect();const clip=hitClip;replay={clip,start:performance.now(),duration:Math.max(.25,clip.frames.at(-1).time-clip.frames[0].time),wasRunning:running};running=false;viewMode='manual';spark.visible=false;for(const p of pulses)p.obj.visible=false;const e=clip.hit,y=h(e.x,e.y)+2.8;controls.target.set(e.x,y,e.y);camera.position.set(e.x+12,y+13,e.y+16);controls.update();$('replayHit').textContent='Return live';}
function stopReplay(){if(!replay)return;const was=replay.wasRunning;replay=null;running=was&&!match?.done;viewMode='battle';spark.visible=true;for(const p of pulses)p.obj.visible=true;$('replayHit').textContent='Replay hit';}
function replayPose(now){if(!replay)return null;const f=replay.clip.frames,t=f[0].time+(now-replay.start)/1000*.55;if(t>f.at(-1).time+.35){stopReplay();return null;}let i=0;while(i+1<f.length&&f[i+1].time<=t)i++;return f[i].pose;}
$('replayHit').onclick=startReplay;
function useSkill(id,ultimate){
 if(!match||!running||inspect||replay||match.resultLocked||cinematic||match.rules.mode!=='elemental')return;
 const p=match.players[id],def=p&&ELEMENTS[p.element];if(!p?.active||!def||p.skill||match.time<p.cooldownUntil||p.charge+1e-8<(ultimate?100:def.cost))return;
 const level=$('cinematics').value;
 if(level==='off'){activateSkill(match,id,ultimate);return;}
 const duration=level==='short'?(ultimate?1050:520):(ultimate?2350:950),idx=Object.keys(ELEMENTS).indexOf(p.element);
 const started=performance.now();cinematic={id,ultimate,start:started,end:started+duration,guardian:createGuardianScene(p.element,scene.environment)};acc=0;
 $('cutscene').classList.remove('cut-out');$('cutscene').style.setProperty('--guardian-color','#'+def.color.toString(16).padStart(6,'0'));$('cutscene').style.setProperty('--scene-time',duration+'ms');

 $('guardianPlayer').textContent='PLAYER '+(id+1)+(ultimate?'  /  ULTIMATE AWAKENING':'  /  ELEMENTAL SKILL');
 $('guardianName').textContent=def.guardian;$('guardianSkill').textContent=def.skill;$('cutscene').hidden=false;
 // Re-trigger cinematic animation while keeping the physics clock completely frozen.

 playElementAudio(p.element,ultimate,p.x,.85);
}
function finishCinematic(){if(!cinematic)return;const c=cinematic;c.guardian?.dispose();cinematic=null;$('cutscene').hidden=true;acc=0;if(match&&!match.resultLocked){activateSkill(match,c.id,c.ultimate);const p=match.players[c.id];shot={x:p.x,z:p.y,until:performance.now()+950,mode:'skill'};}}
$('skipCutscene').onclick=finishCinematic;
window.addEventListener('keydown',e=>{if(e.repeat||e.target?.matches('input,select,textarea,button'))return;const k=e.code.match(/^Digit([1-4])$/);if(k&&match&&!phoneEnabled){e.preventDefault();useSkill(+k[1]-1,e.shiftKey)}},{signal:listeners.signal});
function updateHud(){
 if(!match)return;
 for(const p of match.players){$('hudSpin'+p.id).style.width=(100*remainingSpin(p))+'%';$('hudRpm'+p.id).textContent=p.out?'Ring out':p.stopped?'Stopped':Math.round(100*remainingSpin(p))+'% spin · '+Math.round(Math.abs(p.omega)*60/(2*Math.PI))+' RPM';
 if(match.rules.mode==='elemental'){$('hudSpin'+p.id).closest('.hudPlayer').classList.toggle('skill-active',!!p.skill);$('hudEnergy'+p.id).style.width=p.charge+'%';const c=Math.max(0,p.cooldownUntil-match.time),el=ELEMENTS[p.element];$('hudSkill'+p.id).textContent=Math.floor(p.charge)+'% energy · '+(p.skill?'ACTIVE':c>0?c.toFixed(1)+'s cooldown':p.charge>=el.cost?'READY':'Charging');
 for(const [attr,cost] of [['skill',el.cost],['ultimate',100]]){const b=$('hudPlayers').querySelector('[data-'+attr+'="'+p.id+'"]');b.disabled=phoneEnabled||!!cinematic||!p.active||match.resultLocked||!running||!!p.skill||c>0||p.charge+1e-8<cost;}}}
 const scores=Object.entries(seriesState.scores).map(([id,v])=>groupName(+id)+' '+v).join(' · ');
 $('roundText').textContent=armed?'WAITING FOR LAUNCHERS · '+readyShots.size+'/'+playerCount():replay?('REPLAY · P'+(replay.clip.hit.a+1)+' '+replay.clip.hit.partA+' ↔ P'+(replay.clip.hit.b+1)+' '+replay.clip.hit.partB):inspect?('P'+(inspect.a+1)+' '+inspect.partA+' ↔ P'+(inspect.b+1)+' '+inspect.partB+' · '+inspect.time.toFixed(2)+'s'):match.resultLocked?(groupName(match.winnerTeam)+(match.winnerTeam===null?'':' wins')+' · '+match.reason.toUpperCase()+(match.done?' · settled':' · spin continues')+(seriesState.done?' · SERIES: '+groupName(seriesState.winnerTeam):'')):'ROUND '+(seriesState.played+1)+' · '+Math.max(0,Math.ceil(match.rules.timeLimit-match.time))+'s' +(scores?' · '+scores:'');
 $('nextRound').hidden=!!replay||!(match.done&&!seriesState.done);
 $('arenaPause').disabled=match.done;$('arenaPause').textContent=running?'Pause':'Resume';
 if(performance.now()>bannerUntil)$('skillBanner').hidden=true;
}
function launch(next=false){if(!model||!parts)return;cinematic?.guardian?.dispose();cinematic=null;shot=null;replay=null;historyFrames=[];hitClip=null;lastCapture=-1;$('cutscene').hidden=true;elementalVfx.clear();$('assembly').hidden=true;inspect=null;viewMode='battle';contactGroup.visible=false;spark.visible=true;$('inspect').disabled=true;$('inspect').textContent='Inspect last hit';$('contactInfo').textContent='';clearModels();match=createMatch(settings.slice(0,playerCount()),arenaId,rulesOptions());root.classList.toggle('elemental-battle',match.rules.mode==='elemental');buildEnergyStage();if(!next)seriesState=createSeries(match.rules,+$('series').value);objects=match.players.map((p,i)=>clone(i,p));for(const p of match.players)motionRender.attach(objects[p.id],p.id,match.rules.mode==='elemental'?ELEMENTS[p.element].color:colors[p.id]);running=true;acc=0;seen=0;particles=[];clearPulses();shake=0;$('pause').disabled=false;$('pause').textContent='Pause';$('status').textContent='Battle in progress';root.classList.add('battle-focus');if(phoneEnabled)root.classList.add('clean-battle');$('skillBanner').hidden=true;renderHud();if($('sound').checked){try{initAudio();musicCtx.resume()}catch{}}}
let roundId=0,armed=false,readyShots=new Map(),phoneEnabled=false,nextPhoneRound=false;
function phoneStatus(){options.onState?.({roundId,armed,casting:!!cinematic,playing:!!match&&!match.resultLocked,finished:!!match?.done,count:playerCount(),mode:$('rules').value,ready:[...readyShots.keys()],players:match?.players.map(p=>({id:p.id,charge:p.charge??0,active:p.active,skill:!!p.skill,cooldown:Math.max(0,(p.cooldownUntil??0)-match.time),cost:ELEMENTS[p.element]?.cost??100}))??[]});}
function arm(next=false){if(!model||!parts)return;readyShots.clear();roundId++;armed=true;nextPhoneRound=next;$('status').textContent='Waiting for every launcher';phoneStatus();}
function phoneAction(slot,action,power,angle){if(!phoneEnabled||slot<0||slot>=playerCount())return;if(action==='launch'&&armed&&!readyShots.has(slot)){readyShots.set(slot,{power,angle});if(readyShots.size===playerCount()){for(const [i,v] of readyShots){settings[i].power=T.MathUtils.clamp(v.power,.15,1);settings[i].angle=T.MathUtils.clamp(v.angle,-35,35)}armed=false;launch(nextPhoneRound)}phoneStatus()}else if(action==='skill'||action==='ultimate'){useSkill(slot,action==='ultimate');phoneStatus()}}
$('launch').onclick=()=>phoneEnabled?arm(false):launch(false);$('nextRound').onclick=()=>{if(match?.done&&!seriesState.done){if(phoneEnabled)arm(true);else launch(true)}};
$('phoneMode').onchange=()=>{phoneEnabled=$('phoneMode').checked;armed=false;readyShots.clear();$('pairPanel').hidden=!phoneEnabled;options.onPhoneMode?.(phoneEnabled);$('launch').textContent=phoneEnabled?'Arm launchers':'Launch together';phoneStatus()};
$('back').onclick=()=>options.onBack?.();
$('pause').onclick=$('arenaPause').onclick=()=>{if(replay){stopReplay();return}if(inspect){endInspect();return}if(!match||match.done)return;running=!running;$('pause').textContent=running?'Pause':'Resume'};
$('clean').onclick=()=>{const on=root.classList.toggle('clean-battle');$('clean').textContent=on?'Test controls':'Clean view'};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(host.requestFullscreen)await host.requestFullscreen()}catch{root.classList.add('battle-focus')}};
$('exitMatch').onclick=()=>{if(match&&!match.done&&!confirm('End this match and return to setup?'))return;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});reset();config();preview(0)};
$('slow').onchange=()=>slow=$('slow').checked;$('sound').onchange=()=>{if($('sound').checked){try{initAudio();musicCtx.resume()}catch{}}};
const contactGroup=new T.Group();scene.add(contactGroup);contactGroup.visible=false;
const markerMatA=new T.MeshBasicMaterial({color:0xffc65b,depthTest:false}),markerMatB=new T.MeshBasicMaterial({color:0x6af5ff,depthTest:false});
const markA=new T.Mesh(new T.SphereGeometry(.22,16,10),markerMatA),markB=new T.Mesh(new T.SphereGeometry(.22,16,10),markerMatB);
markA.renderOrder=markB.renderOrder=100;contactGroup.add(markA,markB);
const contactLineGeo=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),contactLine=new T.Line(contactLineGeo,new T.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true,opacity:.7}));contactLine.renderOrder=99;contactGroup.add(contactLine);
function endInspect(){if(!inspect)return;inspect=null;contactGroup.visible=false;spark.visible=true;for(const p of pulses)p.obj.visible=true;running=wasRunning&&!match?.done;viewMode='battle';$('inspect').textContent='Inspect last hit';$('hudInspect').textContent='Last hit';$('pause').disabled=!!match?.done;$('pause').textContent=running?'Pause':'Resume';$('contactInfo').textContent='';$('status').textContent=match?.resultLocked?((match.winnerTeam===null?'Draw':groupName(match.winnerTeam)+' WINS')+(match.done?' · settled':' · spin continues')):'Battle in progress';}
$('inspect').onclick=()=>{
 if(inspect){endInspect();return}if(!match?.lastImpact)return;
 inspect=match.lastImpact;wasRunning=running;running=false;viewMode='inspect';contactGroup.visible=true;spark.visible=false;for(const p of pulses)p.obj.visible=false;
 $('inspect').textContent='Return to battle';$('hudInspect').textContent='Return to live';$('pause').disabled=false;$('pause').textContent='Return';$('contactInfo').textContent='P'+(inspect.a+1)+' · '+inspect.partA+'  ↔  P'+(inspect.b+1)+' · '+inspect.partB+' · '+inspect.time.toFixed(2)+'s';
 const y=h(inspect.x,inspect.y)+2.7;controls.target.set(inspect.x,y,inspect.y);camera.position.set(inspect.x+9,y+10,inspect.y+12);controls.update();
};
$('hudInspect').onclick=()=>{if(replay)stopReplay();$('inspect').click()};
$('top').onclick=()=>{endInspect();viewMode='manual';camera.position.set(0,64,.01);controls.target.set(0,0,0);controls.update()};
$('angle').onclick=()=>{endInspect();viewMode='manual';camera.position.set(24,31,33);controls.target.set(0,1,0);controls.update()};
$('battle').onclick=()=>{endInspect();viewMode='battle'};
controls.addEventListener('start',()=>{if(viewMode==='battle')viewMode='manual'});
function placeContact(e){
 const loc=(id,x,z)=>{let p=e.pose.find(v=>v.id===id),angle=Math.atan2(z-p.y,x-p.x)+p.theta,r=Math.hypot(x-p.x,z-p.y);let o=objects[id];o.root.updateWorldMatrix(true,false);return o.root.localToWorld(new T.Vector3(r*Math.cos(angle),3.14,r*Math.sin(angle)))};
 markA.position.copy(loc(e.a,e.ax,e.ay));markB.position.copy(loc(e.b,e.bx,e.by));
 const attr=contactLineGeo.attributes.position;attr.setXYZ(0,markA.position.x,markA.position.y,markA.position.z);attr.setXYZ(1,markB.position.x,markB.position.y,markB.position.z);attr.needsUpdate=true;contactLine.frustumCulled=false;
}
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
 if(musicCtx)return;musicCtx=new AudioContext();mixer=musicCtx.createDynamicsCompressor();mixer.threshold.value=-16;mixer.knee.value=11;mixer.ratio.value=5;mixer.attack.value=.002;mixer.release.value=.13;const output=musicCtx.createGain();output.gain.value=options.sfxVolume??1;mixer.connect(output).connect(musicCtx.destination);
 for(let wall=0;wall<2;wall++)for(let i=0;i<3;i++){const data=impactWave(musicCtx.sampleRate,i,!!wall),b=musicCtx.createBuffer(1,data.length,musicCtx.sampleRate);b.copyToChannel(data,0);clips.push(b)}
}
function silenceSpin(){for(const v of spinVoices){try{v.gain.gain.setTargetAtTime(0,musicCtx.currentTime,.025)}catch{}}}
function updateSpin(){if(!musicCtx||musicCtx.state!=='running'||!$('sound').checked||!match||!running||cinematic||inspect||replay||match.done){silenceSpin();return}
 while(spinVoices.length<match.players.length){const osc=musicCtx.createOscillator(),gain=musicCtx.createGain(),filter=musicCtx.createBiquadFilter(),pan=musicCtx.createStereoPanner();osc.type='sawtooth';filter.type='lowpass';filter.frequency.value=700;filter.Q.value=.85;gain.gain.value=0;osc.connect(filter).connect(gain).connect(pan).connect(mixer);osc.start();spinVoices.push({osc,gain,filter,pan})}
 const now=musicCtx.currentTime;for(let i=0;i<spinVoices.length;i++){const v=spinVoices[i],p=match.players[i],rpm=p?.active?Math.abs(p.omega):0;v.gain.gain.setTargetAtTime(rpm?(.006+.014*Math.min(1,rpm/150)):0,now,.09);v.osc.frequency.setTargetAtTime(37+rpm*1.8,now,.10);v.filter.frequency.setTargetAtTime(110+rpm*8,now,.1);v.pan.pan.setTargetAtTime(p?Math.max(-.65,Math.min(.65,p.x/30)):0,now,.12)}
}
let lastSound=-100,voice=0;
function playElementAudio(element,ultimate=false,x=0,v=.7){
 if(!musicCtx||musicCtx.state!=='running'||!$('sound').checked)return;const k=element+':'+ultimate;let buffer=skillAudio.get(k);if(!buffer){const data=elementalWave(musicCtx.sampleRate,element,ultimate);buffer=musicCtx.createBuffer(1,data.length,musicCtx.sampleRate);buffer.copyToChannel(data,0);skillAudio.set(k,buffer)}
 const src=musicCtx.createBufferSource(),gain=musicCtx.createGain(),pan=musicCtx.createStereoPanner();src.buffer=buffer;gain.gain.value=v;pan.pan.value=Math.max(-.65,Math.min(.65,x/30));src.connect(gain).connect(pan).connect(mixer);src.onended=()=>{src.disconnect();gain.disconnect();pan.disconnect()};src.start();
}
function clack(e){
 if(!musicCtx||musicCtx.state!=='running'||!$('sound').checked)return;const now=musicCtx.currentTime;if(now-lastSound<.055&&e.strength<.65)return;lastSound=now;
 const src=musicCtx.createBufferSource(),gain=musicCtx.createGain(),pan=musicCtx.createStereoPanner();src.buffer=clips[(e.kind==='wall'?3:0)+(voice++%3)];src.playbackRate.value=.87+.20*e.strength;gain.gain.value=.23+.78*Math.pow(e.strength,.7);pan.pan.value=Math.max(-.72,Math.min(.72,e.x/30));src.connect(gain).connect(pan).connect(mixer);src.onended=()=>{src.disconnect();gain.disconnect();pan.disconnect()};src.start()
}
const pulseGeo=new T.RingGeometry(.78,1,48);
function clearPulses(){for(const p of pulses){scene.remove(p.obj);p.obj.material.dispose()}pulses=[]}
function pulse(e){if(e.strength<.35)return;const obj=new T.Mesh(pulseGeo,new T.MeshBasicMaterial({color:e.color??(e.strength>.7?0xffe1a0:0xff8b33),transparent:true,opacity:.78,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));obj.rotation.x=-Math.PI/2;obj.position.set(e.x,h(e.x,e.y)+2.4,e.y);scene.add(obj);pulses.push({obj,t:0,power:e.strength});shake=Math.max(shake,Math.min(.65,e.strength*.48))}
const cap=1000,positions=new Float32Array(cap*3),vertexColors=new Float32Array(cap*3),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('color',new T.BufferAttribute(vertexColors,3));geometry.setDrawRange(0,0);const spark=new T.Points(geometry,new T.PointsMaterial({size:.52,vertexColors:true,transparent:true,opacity:.92,blending:T.AdditiveBlending,depthWrite:false}));spark.frustumCulled=false;scene.add(spark);
function effect(e){const n=Math.round(12+62*e.strength);for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,sp=10+Math.random()*e.strength*45;particles.push({x:e.x,y:h(e.x,e.y)+2.5,z:e.y,vx:Math.cos(a)*sp,vy:7+Math.random()*27*e.strength,vz:Math.sin(a)*sp,life:.25+Math.random()*.44})}if(particles.length>cap)particles.splice(0,particles.length-cap);pulse(e);clack(e)}
function frame(now){const dt=Math.min(.08,(now-last)/1000);last=now;if(cinematic&&now>=cinematic.end)finishCinematic();const elapsed=dt*(cinematic?0:slow?.25:(shot?.mode==='impact'&&now<shot.until)?0.55:1);if(match){if(running&&!match.done&&!cinematic){acc+=elapsed;while(acc>=DT&&!match.done){step(match);captureFrame();acc-=DT}for(let e of match.events)if(e.seq>seen){if(e.kind==='impact'||e.kind==='wall'){effect(e);if(e.kind==='impact'&&e.strength>.83&&$('cinematics').value!=='off'&&(!shot||performance.now()>shot.until)){shot={x:e.x,z:e.y,until:performance.now()+360,mode:'impact'};}}if(['skill','skillHit','surge'].includes(e.kind)){elementalVfx.handle(e);if(e.kind==='surge'){playElementAudio(e.element,false,e.x,.58);$('skillBanner').textContent='ELEMENTAL CLASH';$('skillBanner').hidden=false;bannerUntil=performance.now()+800;}if(e.kind==='skillHit'){shake=Math.max(shake,.75*e.strength);playElementAudio(e.element,false,e.x,.45);shot={x:e.x,z:e.y,until:performance.now()+500,mode:'skill'};}}if(e.kind==='skill'){const def=ELEMENTS[e.element];$('skillBanner').textContent='P'+(e.id+1)+' · '+(e.ultimate?'ULTIMATE / ':'')+def.skill;$('skillBanner').style.borderColor='#'+def.color.toString(16).padStart(6,'0');$('skillBanner').hidden=false;bannerUntil=performance.now()+1200;pulse({...e,strength:Math.min(1,e.strength),color:def.color});if($('cinematics').value==='off')playElementAudio(e.element,e.ultimate,e.x,.8);}if(e.kind==='result')recordRound(seriesState,match);if(e.kind==='impact'){storeHit(e);$('inspect').disabled=false;$('hudInspect').disabled=false;$('contactInfo').textContent='Last: P'+(e.a+1)+' '+e.partA+' ↔ P'+(e.b+1)+' '+e.partB}seen=e.seq}if(match.resultLocked){$('status').textContent=(match.winnerTeam===null?'Draw':groupName(match.winnerTeam)+' WINS')+(match.done?' · settled':' · spin continues')}if(match.done){running=false;$('pause').disabled=true}}const rp=replayPose(now);for(let p of (rp??inspect?.pose??match.players)){const o=objects[p.id];if(!o)continue;if(inspect||rp){o.group.position.set(p.x,h(p.x,p.y),p.y);o.lean.rotation.set(p.tiltX,0,p.tiltY);o.root.rotation.y=p.theta;o.group.visible=!p.out;}else if(p.out){o.exitT=(o.exitT??0)+((running||match.done)?elapsed:0);const t=o.exitT,x=p.x+p.vx*t*.36,z=p.y+p.vy*t*.36;o.group.position.set(x,h(p.x,p.y)-16*t*t,z);o.root.rotation.y=p.theta+p.omega*t*.82;o.lean.rotation.x=p.tiltX+t*1.8;o.group.visible=t<.72}else{o.group.position.set(p.x,h(p.x,p.y),p.y);const tiltTargetX=p.stopped?.72:p.tiltX,tiltTargetY=p.stopped?.1:p.tiltY;o.lean.rotation.x+=(tiltTargetX-o.lean.rotation.x)*Math.min(1,elapsed*12);o.lean.rotation.z+=(tiltTargetY-o.lean.rotation.z)*Math.min(1,elapsed*12);o.root.rotation.y=p.theta;o.group.visible=true;}const meter=$('meter'+p.id);if(meter)meter.style.width=Math.min(100,Math.abs(p.omega)/150*100)+'%';const st=$('state'+p.id);if(st)st.textContent=p.out?'Ring out':p.stopped?'Stopped':Math.round(Math.abs(p.omega)*60/(2*Math.PI))+' RPM';}if(replay){$('clock').textContent='INSTANT REPLAY · '+replay.clip.hit.time.toFixed(2)+'s';}else if(inspect){placeContact(inspect);$('clock').textContent='Impact · '+inspect.time.toFixed(2)+' s';$('status').textContent='IMPACT INSPECTION'}else $('clock').textContent=match.time.toFixed(1)+' s · '+match.players.reduce((a,p)=>a+p.contacts,0)/2+' hits'}
 if(!inspect&&(running||match?.done)){for(let p of particles){p.life-=elapsed;p.x+=p.vx*elapsed;p.y+=p.vy*elapsed;p.z+=p.vz*elapsed;p.vy-=60*elapsed}particles=particles.filter(p=>p.life>0&&p.y>h(p.x,p.z)-.1)}let j=0;for(let p of particles){positions.set([p.x,p.y,p.z],j*3);let f=Math.min(1,p.life/.24);vertexColors.set([f,f*.53,f*.12],j*3);j++}geometry.attributes.position.needsUpdate=true;geometry.attributes.color.needsUpdate=true;geometry.setDrawRange(0,j);
 if(!inspect&&(running||match?.done)){for(const p of pulses){p.t+=elapsed;const f=p.t/.3;p.obj.scale.setScalar(.8+f*(4+6*p.power));p.obj.material.opacity=Math.max(0,.7*(1-f));}pulses=pulses.filter(p=>{if(p.t<.3)return true;scene.remove(p.obj);p.obj.material.dispose();return false});shake*=Math.exp(-dt*14);}
 if(match)motionRender.update(match.players,(!cinematic&&!inspect&&!replay&&running)?elapsed:0,match.rules.mode==='elemental',!cinematic&&!inspect&&!replay);elementalVfx.update(match,((running||match?.done)&&!cinematic&&!inspect&&!replay)?elapsed:0,!inspect&&!replay);updateEnergyStage();updateSpin();if(match)updateHud();battleCamera(cinematic?0:dt);controls.update();const vshake=!inspect&&(running||match?.done)?shake:0,sx=vshake*Math.sin(now*.074),sy=vshake*Math.sin(now*.097);camera.position.x+=sx;camera.position.y+=sy;let drawScene=scene,drawCamera=camera;if(cinematic?.guardian){const a=cinematic.guardian,span=cinematic.end-cinematic.start,progress=T.MathUtils.clamp((now-cinematic.start)/span,0,1);a.update((now-cinematic.start)/1000,progress,host.clientWidth/Math.max(1,host.clientHeight));drawScene=a.scene;drawCamera=a.camera;}
 if(quality()==='high'||quality()==='ultra'){renderPass.scene=drawScene;renderPass.camera=drawCamera;composer.render();}else renderer.render(drawScene,drawCamera);camera.position.x-=sx;camera.position.y-=sy}
let lastState=0;renderer.setAnimationLoop(now=>{frame(now);if(phoneEnabled&&now-lastState>250){lastState=now;phoneStatus()}});
function disposeTree(tree){const gs=new Set(),ms=new Set();tree?.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of [].concat(o.material))ms.add(m)});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());}
return {phoneAction, state:phoneStatus, releaseSeat(slot){if(armed)readyShots.delete(slot)}, dispose(){disposed=true;renderer.setAnimationLoop(null);observer.disconnect();listeners.abort();controls.dispose();cinematic?.guardian?.dispose();clearModels();elementalVfx.clear();clearPulses();disposeTree(scene);disposeTree(model);disposeTree(parts);scene.environment?.dispose();composer.dispose();bloom.dispose();renderer.dispose();renderer.forceContextLoss();void musicCtx?.close();host.querySelector('canvas')?.remove();}};
}
