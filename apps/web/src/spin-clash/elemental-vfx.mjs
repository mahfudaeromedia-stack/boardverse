import * as T from 'three';
import {ELEMENTS} from './combat.mjs';
const TAU=Math.PI*2;
const ringGeo=new T.RingGeometry(.90,1,96);
const sphereGeo=new T.SphereGeometry(1,24,14);
const crystalGeo=new T.OctahedronGeometry(1,0);
const shardGeo=new T.ConeGeometry(.5,2.5,5);
const spriteGeo=new T.PlaneGeometry(1,1);
function glow(color,opacity=.9){return new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false})}
function solid(color){return new T.MeshStandardMaterial({color,metalness:.28,roughness:.32,emissive:color,emissiveIntensity:.38,transparent:true,opacity:.9})}
function ring(color,r,y=0){const m=new T.Mesh(ringGeo,glow(color,.75));m.rotation.x=-Math.PI/2;m.scale.setScalar(r);m.position.y=y;return m}
function terrainRing(color,r,y=.25,width=.35){const n=96,g=new T.BufferGeometry(),pos=new Float32Array((n+1)*6),ix=[];for(let i=0;i<n;i++){const k=2*i;ix.push(k,k+1,k+3,k,k+3,k+2)}g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(ix);const m=new T.Mesh(g,glow(color,.85));m.frustumCulled=false;m.userData.ownedGeo=true;m.userData.terrain={r,y,width,n};return m}
function shapeTerrain(m,x,z,h,r=m.userData.terrain.r){const {n,y,width}=m.userData.terrain,attr=m.geometry.attributes.position,base=h(x,z);for(let i=0;i<=n;i++){const a=i/n*TAU;for(let j=0;j<2;j++){const rad=Math.max(0,r-j*width),px=rad*Math.cos(a),pz=rad*Math.sin(a);attr.setXYZ(i*2+j,px,h(x+px,z+pz)-base+y,pz)}}attr.needsUpdate=true;}
function tube(points,color,r=.12,opacity=.9){const path=new T.CatmullRomCurve3(points),geo=new T.TubeGeometry(path,Math.max(24,points.length*2),r,5,false);const m=new T.Mesh(geo,glow(color,opacity));m.userData.ownedGeo=true;return m}
function spiral(color,turns,r0,r1,height,phase,thick=.13){
 const p=[];for(let i=0;i<=65;i++){const f=i/65,a=phase+TAU*turns*f,r=r0+(r1-r0)*f;p.push(new T.Vector3(r*Math.cos(a),height*f,r*Math.sin(a)))}return tube(p,color,thick,.84)
}
function bolt(color,angle,r=7,seed=0){const p=[];for(let j=0;j<=9;j++){const f=j/9,a=angle+.11*Math.sin(j*7.4+seed),rad=1.5+r*f;p.push(new T.Vector3(Math.cos(a)*rad,1.7+2.2*Math.abs(Math.sin(j*2.3+seed)),Math.sin(a)*rad))}return tube(p,color,.14,1)}
function makeAura(element,power){
 const color=ELEMENTS[element].color,group=new T.Group(),rotor=new T.Group(),decor=new T.Group();group.add(rotor,decor);
 const floor=terrainRing(color,5.3,.28,.44);floor.material.opacity=.9;group.add(floor);
 const inner=terrainRing(0xffffff,4.6,.33,.16);inner.material.opacity=.45;group.add(inner);
 const light=new T.PointLight(color,16,22,2);light.position.y=4;group.add(light);
 if(element==='inferno'){
  for(let i=0;i<8;i++){const a=i*TAU/8;const flame=new T.Mesh(shardGeo,glow(i%2?0xff4920:0xffc043,.84));flame.position.set(Math.cos(a)*4.9,2.15,Math.sin(a)*4.9);flame.rotation.z=Math.sin(a)*.55;flame.rotation.x=Math.cos(a)*.55;flame.scale.set(1.45,2.3,.95);rotor.add(flame)}
  for(let i=0;i<3;i++)rotor.add(spiral(i===0?0xffffff:color,.75,6.4,3.5,6.6,i*TAU/3,.20));
 }else if(element==='tempest'){
  for(let i=0;i<5;i++)rotor.add(spiral(i%2?0xc5ffff:color,1.65,3,7.3,10,i*TAU/5,.16));
  for(let i=0;i<3;i++){const r=ring(0xb5ffff,7-i*.9,2.1+i*2);r.material.opacity=.36;rotor.add(r)}
 }else if(element==='volt'){
  for(let i=0;i<7;i++)rotor.add(bolt(i%2?0xffffff:color,i*TAU/7,6.8,i));
  for(let i=0;i<2;i++){const r=ring(color,5.2+i*1.1,2.4+i*.5);r.material.opacity=.52;rotor.add(r)}
 }else if(element==='titan'){
  for(let i=0;i<8;i++){const a=i*TAU/8,m=new T.Mesh(crystalGeo,solid(i%2?0xbaa06b:color));m.scale.set(1.1,2.4,1.05);m.position.set(Math.cos(a)*5.8,2.4,Math.sin(a)*5.8);m.rotation.y=a;rotor.add(m)}
  const shield=new T.Mesh(sphereGeo,glow(0xffd985,.105));shield.scale.set(6.1,4.6,6.1);shield.position.y=1.5;decor.add(shield);
  for(let i=0;i<3;i++)decor.add(spiral(color,1,6,6,4.9,i*TAU/3,.15));
 }else if(element==='glacier'){
  for(let i=0;i<12;i++){const a=i*TAU/12,r=5+i%3*1.1,m=new T.Mesh(crystalGeo,solid(i%2?0x72ccff:0xc3f6ff));m.position.set(Math.cos(a)*r,1.3+(i%3)*.4,Math.sin(a)*r);m.scale.set(.55+(i%3)*.14,1.6+(i%3)*.45,.58);m.rotation.z=.25*Math.sin(a);m.rotation.x=.2*Math.cos(a);rotor.add(m)}
  const field=terrainRing(0xc6f3ff,12,.38,.45);field.material.opacity=.7;decor.add(field);
  for(let i=0;i<3;i++){const r=terrainRing(color,8+i*1.7,.3,.2);r.material.opacity=.28;decor.add(r)}
 }else{
  const hole=new T.Mesh(sphereGeo,new T.MeshBasicMaterial({color:0x10061b}));hole.scale.set(1.65,1.65,1.65);hole.position.y=5.4;decor.add(hole);
  for(let i=0;i<5;i++){const r=ring(i%2?0xfaadff:color,3.5+i*.85,4.8+i*.25);r.rotation.x=-Math.PI/2+i*.18;r.rotation.y=.26*Math.sin(i);r.material.opacity=.62;rotor.add(r);rotor.add(spiral(color,1.2,8-i*.8,1.8,5.1,i*TAU/5,.14))}
 }
 rotor.scale.setScalar(power>1?1.16:1);return {group,rotor,decor,floor,inner,light,element,power};
}
// Turbulent animated Fresnel envelope; real mesh shader rather than billboard cut-outs.
function reactionShell(color,kind){
 const mode=['inferno','tempest','volt','titan','glacier','eclipse'].indexOf(kind);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,
 uniforms:{uColor:{value:new T.Color(color)},uTime:{value:0},uPower:{value:1},uMode:{value:mode}},
 vertexShader:`varying vec3 vLocal;varying vec3 vNormal;varying vec3 vView;void main(){vLocal=position;vec4 p=modelViewMatrix*vec4(position,1.);vNormal=normalize(normalMatrix*normal);vView=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform vec3 uColor;uniform float uTime,uPower,uMode;varying vec3 vLocal;varying vec3 vNormal;varying vec3 vView;
 float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){vec3 p=vLocal;float fres=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),2.2);float n=noise(p*5.+vec3(0,-uTime*2.,0))*.7+noise(p*13.+uTime)*.3;float a=atan(p.z,p.x);float bands=sin(a*5.+p.y*10.-uTime*8.)*.5+.5;
 float mask=0.;if(uMode<.5){mask=pow(max(0.,n-.19),1.25)*(1.5-p.y*.42);}else if(uMode<1.5){mask=pow(bands,4.)*.85;}else if(uMode<2.5){mask=pow(1.-abs(sin(a*9.+n*3.+uTime*10.)),7.);}else if(uMode<3.5){mask=pow(abs(sin(p.x*12.)*sin(p.z*9.)),2.);}else if(uMode<4.5){mask=pow(n,1.5)+.25*pow(bands,6.);}else{mask=pow(bands,5.)*(.4+.6*n);}
 float alpha=clamp((fres*.6+mask*.38)*uPower,0.,.92);gl_FragColor=vec4(uColor*(1.0+mask*1.6),alpha);}`});
 const o=new T.Mesh(sphereGeo,mat);o.scale.set(5.0,3.5,5.0);o.position.y=2.7;return o;
}
function makeReaction(kind,power){
 const color=ELEMENTS[kind].color,group=new T.Group(),shell=reactionShell(color,kind),decor=new T.Group();group.add(shell,decor);
 const light=new T.PointLight(color,13,16,2);light.position.y=3;group.add(light);
 if(kind==='inferno'){for(let i=0;i<4;i++)decor.add(spiral(i%2?0xffe3a0:color,1.15,4.4,2.3,5.8,i*TAU/4,.18));}
 if(kind==='tempest'){for(let i=0;i<4;i++)decor.add(spiral(0xc8ffff,1.7,3.7,6.1,6.2,i*TAU/4,.17));}
 if(kind==='volt'){for(let i=0;i<6;i++)decor.add(bolt(i%2?0xffffff:color,i*TAU/6,4.4,i));}
 if(kind==='titan'){for(let i=0;i<8;i++){const a=i*TAU/8,r=new T.Mesh(crystalGeo,solid(0xf5bc78));r.position.set(5*Math.cos(a),1.3,5*Math.sin(a));r.scale.set(.6,1.15,.7);decor.add(r)}}
 if(kind==='glacier'){for(let i=0;i<10;i++){const a=i*TAU/10,r=new T.Mesh(crystalGeo,solid(i%2?0xd1f6ff:color));r.position.set(3.25*Math.cos(a),1.6,3.25*Math.sin(a));r.scale.set(.8,2.7,.75);r.rotation.z=.3*Math.sin(a);decor.add(r)}}
 if(kind==='eclipse'){for(let i=0;i<3;i++){const r=ring(color,4+i*.8,1.9+i*.6);r.rotation.y=i*.5;decor.add(r);decor.add(spiral(0xe2b4ff,1.3,6,2.0,4.3,i*TAU/3,.14));}}
 return {group,shell,decor,light,kind,power};
}
function disposeGroup(group){group.traverse(o=>{if(o.isMesh){if(o.userData.ownedGeo)o.geometry.dispose();o.material.dispose()}});group.removeFromParent()}
function spriteTexture(){
 // Radial particle texture generated directly as render data.
 const n=32,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot(x-15.5,y-15.5)/15.5,i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=Math.round(255*Math.max(0,1-r)**2.2)}const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.needsUpdate=true;return t;
}
export function makeElementVfx(scene,height){
 const root=new T.Group();scene.add(root);const auras=new Map(),reactions=new Map(),auraPool=[],reactionPool=[],waves=[],trail=[],cap=1300,pos=new Float32Array(cap*3),cols=new Float32Array(cap*3),geo=new T.BufferGeometry(),texture=spriteTexture();
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.setDrawRange(0,0);
 const cloud=new T.Points(geo,new T.PointsMaterial({size:1.03,map:texture,vertexColors:true,transparent:true,opacity:1,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));cloud.frustumCulled=false;root.add(cloud);
 let lastSpawn=0;
 const emit=(x,z,color,n=32,spread=16,y=2)=>{const c=new T.Color(color);for(let i=0;i<n;i++){const a=Math.random()*TAU,r=Math.random()*3;trail.push({x:x+Math.cos(a)*r,z:z+Math.sin(a)*r,y:height(x,z)+y,vx:Math.cos(a)*spread*Math.random(),vz:Math.sin(a)*spread*Math.random(),vy:3+Math.random()*9,life:.45+Math.random()*.45,max:.95,c})}};
 function wave(e){const color=ELEMENTS[e.element]?.color??0xf3d4ff;for(let i=0;i<(e.ultimate?5:3);i++){const m=terrainRing(i===1?0xffffff:color,1,.35+i*.14,.45);m.position.set(e.x,height(e.x,e.y),e.y);root.add(m);waves.push({m,x:e.x,z:e.y,t:-i*.075,max:e.ultimate?21:e.kind==='skill'?10:e.kind==='surge'?10:7})}emit(e.x,e.y,color,e.ultimate?155:e.kind==='skill'?74:49,e.ultimate?32:18,2.7)}
 function handle(e){if(['skill','skillHit','surge'].includes(e.kind))wave(e);if(e.kind==='skillHit')emit(e.x,e.y,ELEMENTS[e.element].color,115,29,3.1)}

 function prewarm(elements,compile){root.visible=true;for(const key of new Set(elements)){for(const power of [1,1.85]){if(!auraPool.some(a=>a.element===key&&a.power===power)){const a=makeAura(key,power);auraPool.push(a);root.add(a.group);a.group.visible=true;compile();a.group.visible=false;a.group.removeFromParent()}}if(!reactionPool.some(r=>r.kind===key)){const r=makeReaction(key,1);reactionPool.push(r);root.add(r.group);r.group.visible=true;compile();r.group.visible=false;r.group.removeFromParent()}}}
 function release(a,pool){a.group.visible=false;a.group.removeFromParent();pool.push(a)}
 function takeAura(key,power){const i=auraPool.findIndex(a=>a.element===key&&a.power===power),a=i>=0?auraPool.splice(i,1)[0]:makeAura(key,power);root.add(a.group);a.group.visible=true;return a}
 function takeReaction(key,power){const i=reactionPool.findIndex(a=>a.kind===key),r=i>=0?reactionPool.splice(i,1)[0]:makeReaction(key,power);root.add(r.group);r.group.visible=true;return r}
 function update(match,dt,visible=true){
  root.visible=visible;const elemental=match?.rules.mode==='elemental';
  if(!elemental){clear();return}
  for(const p of match.players){
   let re=reactions.get(p.id),r=p.reaction;
   if(!r||!p.active||match.resultLocked){if(re){release(re,reactionPool);reactions.delete(p.id)}}else{
    if(!re||re.kind!==r.kind){if(re)release(re,reactionPool);re=takeReaction(r.kind,r.power);reactions.set(p.id,re)}
    const age=Math.max(0,match.time-r.start),f=Math.min(1,Math.max(0,(r.until-match.time)/(r.until-r.start)));
    re.group.position.set(p.x,height(p.x,p.y),p.y);re.shell.material.uniforms.uTime.value=age;re.shell.material.uniforms.uPower.value=(.48+.52*f)*r.power;re.decor.rotation.y+=dt*(r.kind==='tempest'?6:r.kind==='eclipse'?-4:2.5);re.decor.scale.setScalar(.8+.3*f+.11*Math.sin(age*18));re.light.intensity=19*f*r.power;
    if(r.kind==='volt')re.decor.visible=Math.sin(age*57)>-.5;
   }
   let a=auras.get(p.id);if(!p.skill||!p.active||match.resultLocked){if(a){release(a,auraPool);auras.delete(p.id)}continue}
   if(!a){a=takeAura(p.skill.element,p.skill.power);auras.set(p.id,a)}
   a.group.position.set(p.x,height(p.x,p.y),p.y);a.rotor.rotation.y+=dt*(a.element==='tempest'?5.1:a.element==='volt'?4.4:2.2);shapeTerrain(a.floor,p.x,p.y,height,5.2+.55*Math.sin(match.time*11));shapeTerrain(a.inner,p.x,p.y,height,4.4+.27*Math.cos(match.time*13));for(const m of a.decor.children)if(m.userData.terrain)shapeTerrain(m,p.x,p.y,height);a.light.intensity=(13+8*Math.sin(match.time*12)**2)*(a.power>1?1.4:1);
   if(a.element==='volt')a.rotor.visible=Math.sin(match.time*47)>-.6;
  }
  lastSpawn+=dt;if(lastSpawn>.032){lastSpawn=0;for(const p of match.players){if(!p.active||match.resultLocked)continue;const speed=Math.hypot(p.vx,p.vy),color=ELEMENTS[p.element].color;if(p.reaction)emit(p.x,p.y,ELEMENTS[p.reaction.kind].color,9,5,2.8);if(p.skill||speed>8)emit(p.x,p.y,color,p.skill?12:2,p.skill?5:1.5,p.skill?3:1.4)}}
  for(const w of waves){w.t+=dt;const f=Math.max(0,w.t/.72);w.m.visible=w.t>=0;shapeTerrain(w.m,w.x,w.z,height,.4+f*w.max);w.m.material.opacity=Math.max(0,.95*(1-f))}for(let i=waves.length-1;i>=0;i--)if(waves[i].t>.72){disposeGroup(waves[i].m);waves.splice(i,1)}
  for(let i=trail.length-1;i>=0;i--){const p=trail[i];p.life-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.life<=0)trail.splice(i,1)}
  if(trail.length>cap)trail.splice(0,trail.length-cap);let j=0;
  for(const p of trail){pos.set([p.x,p.y,p.z],j*3);const f=Math.min(1,p.life/p.max);cols.set([p.c.r*f,p.c.g*f,p.c.b*f],j*3);j++}geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.setDrawRange(0,j);
 }
 function clear(){for(const r of reactions.values())release(r,reactionPool);reactions.clear();for(const a of auras.values())release(a,auraPool);auras.clear();for(const w of waves)disposeGroup(w.m);waves.length=0;trail.length=0;geo.setDrawRange(0,0)}
 function dispose(){clear();for(const a of [...auraPool,...reactionPool])disposeGroup(a.group);auraPool.length=0;reactionPool.length=0;texture.dispose()}
 return {handle,update,clear,prewarm,dispose};
}
