import * as T from 'three';
import type {ThemeId} from '../game-core/types';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {seatColors} from './board-render';
const mat=(color:string,metalness=0,roughness=.72)=>new T.MeshStandardMaterial({color,metalness,roughness});
function add(g:T.Group,geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number){const m=new T.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
const block=(g:T.Group,w:number,h:number,d:number,c:string,x:number,y:number,z:number,m=0)=>add(g,new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.12),mat(c,m),x,y,z);
const cylinder=(g:T.Group,a:number,b:number,h:number,c:string,x:number,y:number,z:number)=>add(g,new T.CylinderGeometry(a,b,h,20),mat(c),x,y,z);
const ring=(g:T.Group,r:number,t:number,c:string,x:number,y:number,z:number)=>{const o=add(g,new T.TorusGeometry(r,t,8,32),mat(c,.38),x,y,z);o.rotation.x=-Math.PI/2;return o};
const roof=(g:T.Group,r:number,h:number,c:string,x:number,y:number,z:number)=>{const m=add(g,new T.ConeGeometry(r,h,4),mat(c),x,y,z);m.rotation.y=Math.PI/4;return m};
export function boardDetail(theme:ThemeId,n:number){const g=new T.Group();
 if(theme==='royal'){for(const [seat,[x,z]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const node=new T.Group();node.position.set(x*4.5,0,z*4.5);g.add(node);const col=seatColors[seat];
 // Low stone courtyard walls on exterior edge only, no track occupancy.
 for(let k=0;k<12;k++){const t=(k-5.5)*.45;block(node,.42,.22,.24,k%3?'#b6a68e':'#d0bda0',t,.12,z*2.69);block(node,.24,.22,.42,k%3?'#b6a68e':'#d0bda0',x*2.69,.12,t);if(k%2===0){block(node,.21,.17,.27,'#dac9ae',t,.30,z*2.69);block(node,.27,.17,.21,'#dac9ae',x*2.69,.30,t)}}
 for(const [a,b] of [[-1,-1],[1,1]]){const xx=a*2.48,zz=b*2.48;if(a!==x&&b!==z)continue;cylinder(node,.24,.28,.55,'#d2c6ad',xx,.27,zz);add(node,new T.ConeGeometry(.32,.45,16),mat(col),xx,.76,zz);cylinder(node,.035,.035,.23,'#d5b05c',xx,1.05,zz)}
 for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ring(node,.44,.035,'#ad9671',a*.75,.02,b*.75);ring(node,.50,.027,'#cfb06a',a*.75,.025,b*.75)}
 }}
 if(theme==='galactic'){for(const [i,[x,z]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const node=new T.Group();node.position.set(x*4.5,0,z*4.5);g.add(node);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){cylinder(node,.52,.58,.08,'#364d66',a*.75,.05,b*.75);ring(node,.49,.05,'#40d1ee',a*.75,.12,b*.75)}for(let k=0;k<8;k++){const t=(k-3.5)*.63;block(node,.58,.12,.25,'#586d84',t,.07,z*2.72,.65);block(node,.25,.12,.58,'#586d84',x*2.72,.07,t,.65);block(node,.19,.026,.22,k%2?'#17c4df':'#d7e4e8',t,.145,z*2.72,.3)}
 for(const [a,b] of [[-1,-1],[1,1]]){const s=new T.Group();s.position.set(a*2.2,0,b*2.2);node.add(s);cylinder(s,.25,.35,.32,'#4d617a',0,.16,0);cylinder(s,.20,.20,.40,'#8ebbd1',0,.50,0);ring(s,.26,.044,'#42dbfe',0,.75,0)}
 }}
 if(theme==='classic-ludo'){for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const node=new T.Group();node.position.set(x*4.5,0,z*4.5);g.add(node);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){cylinder(node,.46,.52,.06,'#80532d',a*.75,.02,b*.75);ring(node,.47,.03,'#d1ad76',a*.75,.07,b*.75)}for(let k=0;k<8;k++){block(node,.46,.035,.09,'#a17242',(k-3.5)*.58,.025,z*2.73);block(node,.09,.035,.46,'#a17242',x*2.73,.025,(k-3.5)*.58)}}}
 if(theme==='jungle'||theme==='dragon'){for(const [i,[x,z]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const node=new T.Group();node.position.set(x*(n/2+1.35),-.48,z*(n/2+1.35));g.add(node);const dragon=theme==='dragon';for(let j=0;j<4;j++){block(node,1.42-j*.24,.16,1.42-j*.24,dragon?'#8f9d8b':'#9b9471',0,j*.14+.07,0)}
 if(dragon){for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])cylinder(node,.055,.07,.66,'#9f4738',a*.34,.92,b*.34);roof(node,.76,.28,'#467768',0,1.40,0);roof(node,.49,.24,'#a76642',0,1.67,0);cylinder(node,.02,.04,.21,'#d7b363',0,1.88,0)}else {for(const k of [-1,1])block(node,.23,.72,.29,'#9d9777',k*.36,.94,0);block(node,.98,.16,.37,'#c2b58c',0,1.35,0);for(let k=0;k<5;k++){const o=add(node,new T.IcosahedronGeometry(.17+(k%3)*.055,1),mat('#527a3c'),(k-2)*.23,.34,k%2?.46:-.42);o.scale.y=.6}}}}
 if(theme==='world'||theme==='metro'){const modern=theme==='metro';for(const [i,[x,z]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const node=new T.Group();node.position.set(x*(n/2+1.32),-.48,z*(n/2+1.32));g.add(node);block(node,1.45,.18,1.39,'#73796d',0,.08,0);if(!modern&&i===0){for(let j=0;j<4;j++){const d=.65-j*.16;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])cylinder(node,.026,.035,.4,'#a58b65',a*d/2,.30+j*.32,b*d/2);block(node,d,.10,d,'#bb9c70',0,.46+j*.32,0)}cylinder(node,.012,.03,.37,'#ad936b',0,1.79,0)}else if(!modern&&i===1){block(node,.70,.52,.70,'#bda481',0,.42,0);cylinder(node,.25,.35,.25,'#73a9ba',0,.82,0);add(node,new T.SphereGeometry(.29,20,12,0,Math.PI*2,0,Math.PI/2),mat('#4f8797'),0,.97,0)}else{for(let k=0;k<3;k++){const h=.65+((i+k*3)%4)*.28;block(node,.34,h,.45,modern?'#6c96ae':'#c5b79a',(k-1)*.40,h/2+.18,0,.4);for(let f=0;f<Math.floor(h/.16);f++)for(const a of [-1,1])block(node,.10,.065,.018,'#dbe4c7',(k-1)*.40+a*.079,.26+f*.16,.236)}}}}
 return g
}
