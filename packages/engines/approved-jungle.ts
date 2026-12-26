// @ts-nocheck — directly lifted from the approved interactive Forest visual.
import * as T from 'three';
import {printShadow} from './board-lighting';
import {square} from '../games/boards';
import {material,beam,cyl,put,ball,rod,stone,tree,batchStatic,rnd,resetGeometry} from './approved-jungle-geometry';
import {approvedSnakes as SNAKES,approvedLadders as LADDERS,approvedSnakeCurve} from './jungle-layout';
export function buildApprovedJungle(renderer,players=4){
 resetGeometry();
 const W=12,step=W/10,scene=new T.Group(),board=new T.Group();scene.add(board);
 const dockPoints=Array.from({length:players},(_,i)=>{const a=i*2*Math.PI/players;return [-2.8*Math.cos(a)-7.35*Math.sin(a),7.35*Math.cos(a)-2.8*Math.sin(a)]});
 const point=(n)=>{if(n===0)return new T.Vector3(-7.08,.04,5.28);let row=Math.floor((n-1)/10),c=(n-1)%10,x=row%2?9-c:c;return new T.Vector3((x+.5)*step-W/2,.055,(9-row+.5)*step-W/2)};
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function makeBoard(){
 const c=canvas(2000,2000),ctx=c.getContext('2d'),s=200, palette=['#f1e6c8','#8eae78'];let seed=124;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 for(let n=1;n<=100;n++){let p=point(n),x=Math.floor((p.x+6)/step)*s,z=Math.floor((p.z+6)/step)*s,row=Math.floor((n-1)/10),col=Math.floor(x/s);ctx.fillStyle=n===100?'#d1dbac':n===1?'#d8cf9d':palette[(row+col)%2];ctx.fillRect(x,z,s,s);for(let i=0;i<82;i++){let v=rand();ctx.fillStyle=v<.5?'rgba(44,61,39,.045)':'rgba(255,249,219,.16)';let r=rand()*2.2+1;ctx.fillRect(x+rand()*s,z+rand()*s,r*2,r)}ctx.strokeStyle='#475c44';ctx.lineWidth=3.2;ctx.strokeRect(x+1.5,z+1.5,s-3,s-3);ctx.strokeStyle='rgba(255,255,230,.35)';ctx.lineWidth=2;ctx.strokeRect(x+4,z+4,s-8,s-8);
 // Shift a label only when its normal corner would be obscured by a route.
 const candidates=[[.065,.05],[.61,.05],[.065,.69],[.61,.69]],labelW=n===100?.43:n<10?.20:.30;
 let best=0,bestD=-1;
 for(let k=0;k<candidates.length;k++){let [u,v]=candidates[k];u=Math.min(u,.94-labelW);let X=x/200*step-6+(u+labelW/2)*step,Z=z/200*step-6+(v+.15)*step,dist=99;
 for(const [start,curve] of curves){for(let j=0;j<=60;j++){let p=curve.getPointAt(j/60);dist=Math.min(dist,Math.hypot(X-p.x,Z-p.z))}}
 if(k===0&&dist>=.32){best=0;break}if(dist>bestD){bestD=dist;best=k}}
 let [u,v]=candidates[best];u=Math.min(u,.94-labelW);ctx.font='700 55px Georgia, serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillStyle='#23372b';ctx.fillText(n,x+u*s,z+v*s);

 if(n===1||n===100){ctx.font='800 26px system-ui';ctx.textAlign='center';ctx.fillStyle='#304a2d';ctx.fillText(n===1?'START':'FINISH',x+100,z+135)}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();const surface=new T.Mesh(new T.PlaneGeometry(W,W),new T.MeshBasicMaterial({map:t,toneMapped:false,fog:false}));surface.rotation.x=-Math.PI/2;put(board,surface,0,.023,0);surface.castShadow=false;surface.receiveShadow=false;board.add(printShadow(W,.023));
 put(board,beam(W+.35,.38,W+.35,'#5a4e36'),0,-.19,0);
 const frame=new T.Group();for(let sign of [-1,1]){put(frame,beam(W+.55,.22,.26,'#827050'),0,.025,sign*6.23);put(frame,beam(.26,.22,W+.12,'#827050'),sign*6.23,.025,0);for(let i=0;i<12;i++){const d=-5.75+i*1.045;put(frame,beam(.075,.045,.24,'#4f5944'),d,.15,sign*6.23);put(frame,beam(.24,.045,.075,'#4f5944'),sign*6.23,.15,d)}}
 for(let i=0;i<8;i++){let a=(i%4)*3.5-5.25;ball(frame,.07,'#355b42',a,.18,i<4?6.23:-6.23,1,.75,1)}
 batchStatic(frame);board.add(frame);
}
// A continuous scale-patterned 3D mesh, tapered head to tail, with the exact path used by the pawn.
const species=[
 ['#4a9149','#1f452c','#c5d17c'],['#be7138','#713323','#e8bb75'],['#258f85','#194e43','#badbaf'],['#bb8334','#674324','#e6ca81'],
 ['#73a34a','#2e6333','#d8d58c'],['#bf7145','#733626','#edb87e'],['#477c99','#27465e','#b9d6cf'],['#9a7d43','#5d4830','#e0c884']
];
const curves=new Map(), routes=new Map(), endpoints=new Map();
function snakeTexture(base,mark,belly){
 const cv=canvas(768,384),c=cv.getContext('2d');c.fillStyle=base;c.fillRect(0,0,768,384);
 // saddles across the body, and a fine diamond scale lattice
 for(let i=0;i<13;i++){let x=i*64+16;c.fillStyle=mark;c.beginPath();c.ellipse(x,185,25,104,.18,0,Math.PI*2);c.fill();c.strokeStyle=belly;c.lineWidth=3;c.stroke()}
 c.globalAlpha=.39;c.strokeStyle='#172e21';c.lineWidth=1.5;for(let y=0;y<384;y+=18)for(let x=-18;x<768;x+=29){let u=x+(y/18%2)*14;c.beginPath();c.moveTo(u,y);c.lineTo(u+14,y+9);c.lineTo(u,y+18);c.lineTo(u-14,y+9);c.closePath();c.stroke()}c.globalAlpha=1;
 const g=c.createLinearGradient(0,0,0,384);g.addColorStop(0,'#e4dcab');g.addColorStop(.14,'#e4dcab00');g.addColorStop(.85,'#e4dcab00');g.addColorStop(1,'#e4dcab');c.fillStyle=g;c.fillRect(0,0,768,384);let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
function snake(a,b,i){
 const A=point(a),B=point(b),d=B.clone().sub(A),len=d.length(),normal=new T.Vector3(-d.z,0,d.x).normalize(),freq=[2.3,1.6,1.25,1.8,1.45,1.15,1.4,1.55][i],amp=[.47,.44,.40,.33,.37,.38,.40,.36][i],sign=i%2?1:-1;
 let points=approvedSnakeCurve(square(a),square(b)).map((p,j)=>new T.Vector3((p.x+.5)*step-W/2,.13+Math.sin(Math.PI*j/40)*.08,(p.y+.5)*step-W/2));let curve=new T.CatmullRomCurve3(points);curves.set(a,curve);routes.set(a,{dest:b,type:'snake'});
 const N=120,R=16,g=new T.TubeGeometry(curve,N,.135,R,false),p=g.attributes.position;for(let j=0;j<=N;j++){const t=j/N,center=curve.getPointAt(t),r=(.95+.28*Math.sin(t*Math.PI))*(1-.90*Math.pow(t,2.3));for(let k=0;k<=R;k++){let idx=j*(R+1)+k,v=new T.Vector3().fromBufferAttribute(p,idx).sub(center);v.multiplyScalar(r);v.y*=.67;p.setXYZ(idx,center.x+v.x,center.y+v.y,center.z+v.z)}}g.computeVertexNormals();
 const [base,mark,belly]=species[i],col=[],baseC=new T.Color(base),markC=new T.Color(mark),bellyC=new T.Color(belly);
 for(let j=0;j<=N;j++){const t=j/N,center=curve.getPointAt(t),repeat=Math.max(5,Math.round(len*2.8));for(let k=0;k<=R;k++){let idx=j*(R+1)+k,v=new T.Vector3().fromBufferAttribute(p,idx).sub(center),top=v.y/Math.max(.001,v.length()),c=baseC.clone(),band=Math.cos(t*repeat*Math.PI*2+Math.sin(k/R*Math.PI*2)*.9);if(top>.12&&band>.32){c.lerp(markC,Math.min(1,(band-.32)*2.8));}else if(top< -.15){c.lerp(bellyC,Math.min(.9,(-top-.15)*1.2))}c.multiplyScalar(.90+.1*Math.sin(j*1.8+k*2.7));col.push(c.r,c.g,c.b)}}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.43,metalness:.0}));put(board,mesh);
 // Head directed toward the route's destination. Snakes have eyes, cheek ridges, nostrils and a small forked tongue.
 const head=new T.Group(),tangent=curve.getTangentAt(0);head.rotation.y=Math.atan2(-tangent.x,-tangent.z);
 ball(head,.24,base,0,.015,0,1.0,.50,1.36);ball(head,.15,belly,0,-.065,-.17,1.3,.32,1.0);ball(head,.105,mark,0,.095,.035,.82,.20,1.34);
 for(let side of [-1,1]){ball(head,.065,'#e7d777',side*.16,.07,-.095,.78,1.04,1.0);ball(head,.035,'#19291f',side*.160,.119,-.112,.84,.63,1.0);ball(head,.011,'#faf5d4',side*.157,.137,-.122);ball(head,.025,'#324027',side*.095,.039,-.269,.72,.48,1.0)}
 const mouth=new T.CatmullRomCurve3([new T.Vector3(-.17,-.033,-.18),new T.Vector3(0,-.055,-.292),new T.Vector3(.17,-.033,-.18)]);put(head,new T.Mesh(new T.TubeGeometry(mouth,12,.012,5),material('#463f2e',.75)));
 const tongueA=new T.Vector3(0,-.029,-.30),tongueB=new T.Vector3(0,-.01,-.39);rod(head,tongueA,tongueB,.012,'#8e4138');for(let side of [-1,1])rod(head,tongueB,new T.Vector3(side*.045,-.005,-.45),.009,'#9b453b');put(board,head,A.x,.16,A.z);
}
function ladder(a,b,i){
 const A=point(a),B=point(b),d=B.clone().sub(A),len=d.length(),side=new T.Vector3(-d.z,0,d.x).normalize(),width=.34+(i%3)*.028,g=new T.Group(),shade=['#84572e','#977343','#9f7446','#7a4e2c'][i%4];A.y=.145;B.y=.16;
 for(let k of [-1,1]){let start=A.clone().addScaledVector(side,k*width/2),end=B.clone().addScaledVector(side,k*width/2);rod(g,start,end,.049,shade);rod(g,start.clone().add(new T.Vector3(0,.032,0)),end.clone().add(new T.Vector3(0,.032,0)),.021,'#c39d5b');}
 const count=Math.max(5,Math.round(len/.33));for(let j=0;j<=count;j++){let p=A.clone().lerp(B,j/count);const sides=[p.clone().addScaledVector(side,-width/2),p.clone().addScaledVector(side,width/2)];rod(g,sides[0],sides[1],.038,'#c19a60');for(let e of sides){ball(g,.056,'#726044',e.x,e.y+.006,e.z,1,.60,1);}}
 batchStatic(g);board.add(g);routes.set(a,{dest:b,type:'ladder'});curves.set(a,new T.LineCurve3(A,B));
}
SNAKES.forEach(([a,b],i)=>snake(a,b,i));LADDERS.forEach(([a,b],i)=>ladder(a,b,i));makeBoard();
function jungle(){
 const bg=new T.Group();scene.add(bg);
 // Forest clearing, gravel paths, layered canopy and moss-covered ruined stonework.
 const floorGeo=new T.PlaneGeometry(85,85,80,80);floorGeo.rotateX(-Math.PI/2);const p=floorGeo.attributes.position,cs=[];for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),r=Math.max(Math.abs(x),Math.abs(z)),y=-.57+(r>8?Math.min(1.0,(r-8)*.12)*(.26*Math.sin(x*.67)*Math.cos(z*.72)+.11*Math.sin(x*1.6+z)) : 0);p.setY(i,y);let c=new T.Color(r<8.8?'#6f8050':'#3f633e');c.multiplyScalar(.87+rnd()*.21);cs.push(c.r,c.g,c.b)}floorGeo.setAttribute('color',new T.Float32BufferAttribute(cs,3));floorGeo.computeVertexNormals();let land=new T.MeshStandardMaterial({vertexColors:true,roughness:1});land.onBeforeCompile=shader=>{shader.vertexShader='varying vec3 lp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlp=position;');shader.fragmentShader='varying vec3 lp;\nfloat h(vec3 p){return fract(sin(dot(p,vec3(17.4,73.8,129.8)))*43758.5453);}\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.93+.13*h(floor(lp*35.0))+.11*sin(lp.x*3.4+sin(lp.z*3.8))*cos(lp.z*2.8);')};put(scene,new T.Mesh(floorGeo,land));
 for(let i=0;i<42;i++){let a=i*Math.PI*2/42,r=(i%3?8.6:9.5)/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));let x=Math.sin(a)*r,z=Math.cos(a)*r;stone(bg,x,-.38,z,.31+rnd()*.63,['#858a6b','#80866e','#697961','#aaac91'][i%4]);if(i%2===0)tree(bg,x,z,.54+rnd()*.35,i%4!==0)}
 for(let i=0;i<40;i++){let a=i*Math.PI*2/40,r=12+rnd()*6;tree(bg,Math.cos(a)*r,Math.sin(a)*r,1.1+rnd()*1.25,i%3===0)}
 for(let i=0;i<38;i++){let a=rnd()*Math.PI*2,r=(8.45+rnd()*1.4)/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),x=Math.cos(a)*r,z=Math.sin(a)*r;for(let k=0;k<4;k++){const leaf=new T.Mesh(new T.IcosahedronGeometry(.19+rnd()*.19,1),material(['#52783f','#416f35','#77934e'][k%3],.95));leaf.scale.set(1.3,.51,1);put(bg,leaf,x+(rnd()-.5)*.65,-.24,z+(rnd()-.5)*.65)}if(i%4===0)for(let j=0;j<3;j++)ball(bg,.065,['#e6bd63','#e7b2a0','#f2ebd5'][i%3],x+(rnd()-.5)*.35,-.13,z+(rnd()-.5)*.35,1,.75,1)}
 // Two small temple ruins rather than identical repeated decorations.
 for(let i=0;i<2;i++){let x=i?-7.7:7.7,z=i?-7.4:7.6;const g=new T.Group();for(let k=0;k<4;k++){let width=1.66-k*.30;put(g,beam(width,.18,width*.8,'#949981'),0,k*.19+.08,0)}for(let a of [-1,1])put(g,beam(.28,.86,.37,'#858d72'),a*.37,1.05,0);put(g,beam(1.28,.23,.58,'#9ba088'),0,1.57,0);put(g,beam(.84,.23,.48,'#6f8060'),0,1.80,0);g.rotation.y=i?.45:-.65;put(bg,g,x,-.5,z)}
 // Small seat-side stone platforms let the die rest in the world.
 for(let i=0;i<dockPoints.length;i++){let [x,z]=dockPoints[i];put(bg,cyl(.81,.94,.25,'#717a60',12),x,-.315,z);put(bg,cyl(.74,.83,.12,'#a5a988',12),x,-.13,z);for(let j=0;j<8;j++){let a=j*Math.PI/4;ball(bg,.055,'#84906a',x+Math.sin(a)*.65,-.055,z+Math.cos(a)*.65,1,.44,1)}}
 batchStatic(bg);
}
jungle();

 scene.scale.setScalar(10/12);return scene;
}
export function approvedExplorer(color){
 resetGeometry();let g=new T.Group();g.scale.setScalar(.66/1.2);put(g,cyl(.28,.33,.12,color),0,.06,0);put(g,cyl(.25,.28,.06,'#e2d5b0'),0,.145,0);
 // sculpted expedition token, with boots, jacket, backpack, eyes and brimmed hat
 for(let k of [-1,1]){put(g,beam(.15,.15,.25,'#3c3629'),k*.10,.24,.035);put(g,beam(.135,.19,.16,'#796649'),k*.10,.35,0);ball(g,.093,color,k*.24,.57,.02,.78,1.30,.78);ball(g,.061,'#c79466',k*.27,.42,.055,1,1.15,.9)}
 ball(g,.20,color,0,.54,0,1.03,1.17,.69);put(g,beam(.35,.07,.22,'#59492d'),0,.42,0);put(g,beam(.09,.06,.032,'#d4b875'),0,.42,.125);put(g,beam(.29,.32,.15,'#735c40'),0,.57,-.18);for(let i of [-1,1])put(g,beam(.035,.27,.035,'#d8c49a'),i*.12,.56,.13);
 ball(g,.18,'#d7a47b',0,.84,.018,.96,1.12,1);for(let k of [-1,1]){ball(g,.021,'#292b20',k*.059,.86,.177);ball(g,.038,'#d7a47b',k*.17,.82,.024,.60,1,1)}
 put(g,cyl(.245,.25,.065,'#b6a37b',24),0,.97,.018);put(g,cyl(.145,.165,.135,'#d1bf94',24),0,1.065,.018);put(g,cyl(.169,.172,.038,color,24),0,1.015,.018);return g
}
