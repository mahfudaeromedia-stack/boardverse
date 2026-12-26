import * as T from 'three';
import type {ThemeId} from '../game-core/types';
import {propertyPoint,propertyRect,playerSeat} from '../games/boards';

const material=(color:string,metal=0,rough=.65)=>new T.MeshStandardMaterial({color,metalness:metal,roughness:rough});
function mesh(parent:T.Group,geo:T.BufferGeometry,mat:T.Material,x=0,y=0,z=0,name=''){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;m.name=name;parent.add(m);return m}
const box=(g:T.Group,w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,name='')=>mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z,name);
const sphere=(g:T.Group,r:number,m:T.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1,name='')=>{const o=mesh(g,new T.SphereGeometry(r,12,8),m,x,y,z,name);o.scale.set(sx,sy,sz);return o};
const cyl=(g:T.Group,r1:number,r2:number,h:number,m:T.Material,x:number,y:number,z:number,segments=16,name='')=>mesh(g,new T.CylinderGeometry(r1,r2,h,segments),m,x,y,z,name);
function curved(g:T.Group,points:T.Vector3[],radius:number,m:T.Material,name=''){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(8,points.length*3),radius,6,false),m,0,0,0,name)}
/** Distinct dragon geometry follows the same authoritative snake centerline and endpoints. */
export function dragonRoute(curve:T.CatmullRomCurve3,index:number){
 const g=new T.Group();g.name='Dragon route '+index;
 const palette=[['#a82e24','#e48339'],['#147452','#d8b85c'],['#693aa3','#e7ab78'],['#a66d12','#e4be56']];
 const [color,crest]=palette[index%palette.length],skin=material(color,.12,.48),horn=material('#e8d6ad',.05),fin=material(crest,.1),dark=material('#33231e'),eye=material('#f9d469'),teeth=material('#f5eedc');
 const segments=120,radial=16,geo=new T.TubeGeometry(curve,segments,.173,radial,false),pos=geo.attributes.position,colors:number[]=[];
 for(let i=0;i<=segments;i++){const t=i/segments,c=curve.getPointAt(t),width=(1+.16*Math.sin(t*Math.PI*2))*(1-.92*t*t);for(let k=0;k<=radial;k++){const j=i*(radial+1)+k,v=new T.Vector3().fromBufferAttribute(pos,j).sub(c).multiplyScalar(width);v.y*=.8;pos.setXYZ(j,c.x+v.x,c.y+v.y,c.z+v.z);const shade=new T.Color(color);if(Math.cos(i*.65+Math.sin(k/radial*Math.PI*2)*1.7)>.38)shade.multiplyScalar(.48);else shade.lerp(new T.Color(crest),.09);shade.multiplyScalar(.87+.13*Math.cos(i*Math.PI*.5+k*Math.PI*.5)**2);colors.push(shade.r,shade.g,shade.b)}}
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();mesh(g,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.08}),0,0,0,'Scaled serpentine body');
 // Head points back toward the beginning of the route, with angular jaw, antlers, beard and claws.
 const h=new T.Group(),tangent=curve.getTangentAt(0);h.position.copy(curve.getPointAt(0));h.rotation.y=Math.atan2(-tangent.x,-tangent.z);g.add(h);
 sphere(h,.225,skin,0,.07,0,1,.83,1.22,'Dragon skull');
 sphere(h,.15,skin,0,.065,.22,1.05,.65,1.1,'Long muzzle');
 sphere(h,.128,dark,0,-.04,.22,1.22,.32,1.05,'Open mouth');
 sphere(h,.13,fin,0,-.077,.19,1.1,.3,1.15,'Lower jaw');
 for(const sign of [-1,1]){
  sphere(h,.075,fin,sign*.16,.15,.065,1.2,.76,1.55,'Brow');
  sphere(h,.052,eye,sign*.195,.139,.11,.79,1,1,'Eye');
  sphere(h,.022,dark,sign*.231,.141,.12,.36,1.3,1,'Pupil');
  sphere(h,.023,dark,sign*.071,.116,.335,1,.65,1,'Nostril');
  const tooth=mesh(h,new T.ConeGeometry(.023,.092,7),teeth,sign*.103,-.014,.30,'Fang');tooth.rotation.z=Math.PI;
  curved(h,[new T.Vector3(sign*.13,.20,-.10),new T.Vector3(sign*.20,.36,-.18),new T.Vector3(sign*.26,.43,-.30)],.043,horn,'Curved horn');
  curved(h,[new T.Vector3(sign*.21,.32,-.19),new T.Vector3(sign*.30,.34,-.13),new T.Vector3(sign*.36,.39,-.20)],.024,horn,'Horn branch');
  curved(h,[new T.Vector3(sign*.11,.065,.28),new T.Vector3(sign*.30,.09,.34),new T.Vector3(sign*.40,.19,.23)],.013,horn,'Whisker');
  const ear=mesh(h,new T.ConeGeometry(.095,.18,3),fin,sign*.21,.13,-.085,'Ear fin');ear.rotation.z=-sign*.85;
 }
 for(let i=5;i<segments-8;i+=5){const t=i/segments,p=curve.getPointAt(t),r=(1-t*t);const spike=mesh(g,new T.ConeGeometry(.072*r,.19*r,3),fin,p.x,p.y+.13*r,p.z,'Dorsal ridge');spike.rotation.y=Math.atan2(curve.getTangentAt(t).x,curve.getTangentAt(t).z)}
 for(const t of [.15,.43]){const p=curve.getPointAt(t),d=curve.getTangentAt(t),side=new T.Vector3(-d.z,0,d.x).normalize();for(const s of [-1,1]){const end=p.clone().addScaledVector(side,s*.24);end.y=.09;curved(g,[p.clone(),p.clone().addScaledVector(side,s*.17).add(new T.Vector3(0,.06,0)),end],.048,skin,'Foreleg');for(let j=-1;j<=1;j++){const claw=mesh(g,new T.ConeGeometry(.025,.075,5),horn,end.x+j*.033,end.y+.015,end.z,'Claw');claw.rotation.z=-s*.8}}}
 return g
}
export function volcanicValley(n:number){
 const g=new T.Group();g.name='Volcanic Valley';const rock=material('#51443d'),basalt=material('#6b564d'),soil=material('#3b332f'),lava=new T.MeshStandardMaterial({color:'#ff661d',emissive:'#ff4810',emissiveIntensity:1.35,roughness:.9}),hot=new T.MeshStandardMaterial({color:'#ffc048',emissive:'#ff7c19',emissiveIntensity:1.4,roughness:.8});
 const groundGeo=new T.PlaneGeometry(84,84,46,46);groundGeo.rotateX(-Math.PI/2);const a=groundGeo.attributes.position,cols:number[]=[];
 for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),d=Math.max(Math.abs(x),Math.abs(z));a.setY(i,-.72+(d>8?(.2*Math.sin(x*1.2)*Math.cos(z*.83)+.1*Math.sin(x*2.8+z))*Math.min(2,(d-8)*.12):0));const c=new T.Color(d<8?'#635750':'#493d35').multiplyScalar(.84+.16*Math.sin(x*2.9+z*1.4)**2);cols.push(c.r,c.g,c.b)}groundGeo.setAttribute('color',new T.Float32BufferAttribute(cols,3));groundGeo.computeVertexNormals();mesh(g,groundGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:1})).castShadow=false;
 // Cratered ridgelines outside the playing and dice areas; surrounding horizon is real geometry.
 const smokeOrigins:T.Vector3[]=[];
 for(const [i,[x,z,r,height]] of [[-10.5,-10.5,4.6,5.0],[10.5,-11,4.3,3.9],[-15,7,4.2,3.1],[15,8,4.6,3.8],[0,19,5.0,3.0]].entries()){
  const mountain=new T.Group();mountain.position.set(x,-.73,z);g.add(mountain);const points=[new T.Vector2(0,0),new T.Vector2(r,0),new T.Vector2(r*.78,height*.21),new T.Vector2(r*.51,height*.52),new T.Vector2(r*.27,height*.92),new T.Vector2(r*.17,height),new T.Vector2(r*.12,height*.79),new T.Vector2(0,height*.72)];const geo=new T.LatheGeometry(points,26);const p=geo.attributes.position;for(let j=0;j<p.count;j++){const v=p.getY(j),angle=Math.atan2(p.getX(j),p.getZ(j)),noise=1+.085*Math.sin(angle*7+i)+.055*Math.cos(angle*11+v);p.setX(j,p.getX(j)*noise);p.setZ(j,p.getZ(j)*noise)}geo.computeVertexNormals();mesh(mountain,geo,i%2?basalt:rock,0,0,0,'Cratered mountain').castShadow=false;
  if(i<2){cyl(mountain,r*.118,r*.118,.05,lava,0,height*.78,0,24,'Lava crater').castShadow=false;smokeOrigins.push(new T.Vector3(x,height-.7,z));const pts=[new T.Vector3(r*.20,height*.92,0),new T.Vector3(r*.50,height*.53,.45),new T.Vector3(r*.81,height*.19,.75),new T.Vector3(r*1.05,.025,1.45)];curved(mountain,pts,.12,lava,'Lava flow').castShadow=false;curved(mountain,pts.map(v=>v.clone().add(new T.Vector3(0,.03,.025))),.035,hot,'Lava core').castShadow=false}
 }
 for(let i=0;i<52;i++){const a=i*Math.PI*2/52,r=8.0+Math.sin(i*9.3)*.65;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<6.8&&Math.abs(z)<6.8)continue;const m=mesh(g,new T.DodecahedronGeometry(.18+(i%5)*.075,0),i%2?basalt:soil,x,-.4,z,'Basalt outcrop');m.scale.set(1.2,.83,1);m.rotation.set(i*.4,i*.72,i*.23)}
 const smokeGeo=new T.BufferGeometry(),smokePositions=new Float32Array(smokeOrigins.length*14*3);smokeGeo.setAttribute('position',new T.BufferAttribute(smokePositions,3));const smoke=new T.Points(smokeGeo,new T.PointsMaterial({color:'#bdaa93',size:.22,transparent:true,opacity:.32,depthWrite:false}));smoke.name='Light crater smoke';smoke.frustumCulled=false;g.add(smoke);
 const tick=(time:number)=>{lava.emissiveIntensity=1.10+.25*Math.sin(time*.0015);let k=0;for(const o of smokeOrigins){for(let i=0;i<14;i++){const f=(time*.00016+i/14)%1;smokePositions[k++]=o.x+Math.sin(f*5+i)*f*.40;smokePositions[k++]=o.y+f*3.0;smokePositions[k++]=o.z+f*.85+Math.cos(i*2.2)*f*.3}}smokeGeo.attributes.position.needsUpdate=true};tick(0);return {group:g,tick}
}
/** Finish sculptures remain inside the central vacancy, never on a route cell. */
export function finishSculpture(theme:ThemeId){
 const g=new T.Group();g.name='Finish sculpture';const stone=material('#c3b7a3'),gold=material('#be8a38',.72,.33),silver=material('#d0dce0',.55,.30);const glow=new T.MeshStandardMaterial({color:theme==='galactic'?'#74e4ef':'#f3c768',emissive:'#000000',emissiveIntensity:0,metalness:.35,roughness:.32});
 cyl(g,.38,.43,.075,theme==='galactic'?silver:stone,0,.04,0,32,'Central plinth');
 if(theme==='royal'){
  const band=new T.LatheGeometry([new T.Vector2(.30,.10),new T.Vector2(.36,.12),new T.Vector2(.36,.21),new T.Vector2(.33,.28),new T.Vector2(.29,.28),new T.Vector2(.29,.12),new T.Vector2(.30,.10)],40);mesh(g,band,gold,0,0,0,'Crown band');
  for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.cos(a),z=Math.sin(a);const shape=new T.Shape();shape.moveTo(-.09,.19);shape.lineTo(-.07,.36);shape.lineTo(0,.53+(i%2)*.06);shape.lineTo(.07,.36);shape.lineTo(.09,.19);shape.closePath();const point=mesh(g,new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:1,steps:1}),gold,x*.31,0,z*.31,'Crown point');point.rotation.y=Math.PI/2-a;const gem=mesh(g,new T.OctahedronGeometry(.067),glow,x*.351,.25,z*.351,'Crown gem');gem.scale.y=1.25;sphere(g,.034,gold,x*.32,.54+(i%2)*.06,z*.32)}
 }else if(theme==='classic-ludo'){cyl(g,.16,.20,.09,gold,0,.12,0);cyl(g,.07,.10,.22,gold,0,.25,0);const cup=new T.LatheGeometry([new T.Vector2(.06,0),new T.Vector2(.18,.05),new T.Vector2(.24,.20),new T.Vector2(.26,.25),new T.Vector2(.22,.25),new T.Vector2(.15,.10),new T.Vector2(.06,.03)],32);mesh(g,cup,gold,0,.33,0,'Trophy cup');for(const sign of [-1,1]){const h=mesh(g,new T.TorusGeometry(.105,.025,8,16),gold,sign*.24,.46,0,'Trophy handle');h.scale.y=1.3}sphere(g,.07,glow,0,.50,0)}
 else{cyl(g,.29,.34,.14,silver,0,.14,0,16,'Reactor pedestal');mesh(g,new T.OctahedronGeometry(.24),glow,0,.40,0,'Energy crystal');for(let i=0;i<3;i++){const o=mesh(g,new T.TorusGeometry(.29,.035,8,32),silver,0,.40,0,'Reactor ring');o.rotation.set(Math.PI/3,i*Math.PI/3,Math.PI/4)}}
 return {group:g,glow}
}
export function finishPawnPosition(count:number,player:number,piece:number){
 const seat=playerSeat(count,player),angle=Math.PI+seat*Math.PI/2,r=piece===0?.76:1.18,side=piece===0?0:(piece-2)*.43;
 return {x:7+Math.cos(angle)*r-Math.sin(angle)*side,y:7+Math.sin(angle)*r+Math.cos(angle)*side};
}
export function propertyDevelopment(theme:ThemeId,tile:number,level:number,ownerColor:string){
 const g=new T.Group();g.name='Development '+tile;const paint=material(theme==='metro'?'#bdcbd1':'#e8d7bd'),roof=material(theme==='indonesia'?'#a64c31':theme==='world'?(tile%2?'#6f6961':'#946343'):'#465965'),glass=material('#335c74',.21,.34),door=material('#514435'),trim=material(ownerColor,.12);
 const p=propertyPoint(tile),r=propertyRect(tile);g.position.set(p.x+.5-5.5+Math.sin(r.angle)*.46,.018,p.y+.5-5.5-Math.cos(r.angle)*.46);g.rotation.y=-r.angle;
 if(level===5){
  const hotel=new T.Group();hotel.name='Hotel';g.add(hotel);box(hotel,.59,.065,.43,trim,0,.033,0,'Ownership foundation');box(hotel,.49,.61,.34,paint,0,.37,0,'Hotel building');
  for(let f=0;f<3;f++)for(let col=0;col<3;col++){box(hotel,.08,.095,.014,glass,(col-1)*.135,.23+f*.15,.179,'Window');box(hotel,.08,.095,.014,glass,(col-1)*.135,.23+f*.15,-.179)}
  box(hotel,.12,.15,.025,door,0,.14,.188,'Entrance');box(hotel,.28,.042,.13,trim,0,.25,.22,'Canopy');box(hotel,.56,.05,.40,roof,0,.69,0,'Hotel roof');if(theme==='indonesia'){const upper=mesh(hotel,new T.ConeGeometry(.34,.15,4),roof,0,.79,0,'Pavilion roof');upper.rotation.y=Math.PI/4}
 }else for(let i=0;i<Math.min(level,4);i++){
  const house=new T.Group();house.name='House '+(i+1);g.add(house);house.position.set((i%2-.5)*.32,0,(Math.floor(i/2)-.5)*.29);
  box(house,.28,.045,.25,trim,0,.025,0,'Ownership foundation');
  const h=theme==='metro'?.31:.18;box(house,.23,h,.19,paint,0,.045+h/2,0,'House walls');box(house,.065,.103,.014,door,0,.10,.102,'Door');
  for(const x of [-.072,.072]){box(house,.052,.063,.013,glass,x,.10,.104,'Window');if(theme==='metro')box(house,.052,.063,.013,glass,x,.24,.104,'Upper window')}
  if(theme==='metro'){box(house,.27,.045,.23,roof,0,.38,0,'Flat roof');box(house,.11,.055,.10,glass,.045,.43,0,'Roof detail')}else{
   // Two sloped roof panels and triangular gables, recognizably residential even at small scale.
   const pitch=theme==='indonesia'?.70:.50;for(const sign of [-1,1]){const panel=box(house,.17,.035,.25,roof,sign*.075,.27,0,'Sloped roof');panel.rotation.z=-sign*pitch}
   const shape=new T.Shape();shape.moveTo(-.115,0);shape.lineTo(0,.09);shape.lineTo(.115,0);shape.closePath();for(const z of [-.095,.095])mesh(house,new T.ExtrudeGeometry(shape,{depth:.009,bevelEnabled:false}),paint,0,.225,z,'Gable');
   if(theme==='world')box(house,.035,.085,.04,roof,.065,.34,-.06,'Chimney');
  }
 }
 return g
}
