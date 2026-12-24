import {articulatedLudo} from './character-rig';
import * as T from 'three';
import {approvedExplorer} from './approved-jungle';
import type {ThemeId} from '../game-core/types';
const mat=(color:string,metalness=0)=>new T.MeshStandardMaterial({color,roughness:.55,metalness});
function mesh(g:T.Group,geo:T.BufferGeometry,c:string,x:number,y:number,z:number,sx=1,sy=1,sz=1,m=0){const o=new T.Mesh(geo,mat(c,m));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
const box=(g:T.Group,w:number,h:number,d:number,c:string,x:number,y:number,z:number,m=0)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z,1,1,1,m);
const ball=(g:T.Group,r:number,c:string,x:number,y:number,z:number,sx=1,sy=1,sz=1)=>mesh(g,new T.SphereGeometry(r,14,10),c,x,y,z,sx,sy,sz);
const cylinder=(g:T.Group,a:number,b:number,h:number,c:string,x:number,y:number,z:number)=>mesh(g,new T.CylinderGeometry(a,b,h,16),c,x,y,z);
export function miniature(theme:ThemeId,color:string,id:number){
 if(theme==='jungle')return approvedExplorer(color);
 if(theme==='royal'||theme==='galactic')return articulatedLudo(theme,color);
 const g=new T.Group();cylinder(g,.24,.29,.10,color,0,.05,0);
 if(theme==='dragon'){const soldier=false;for(const k of [-1,1]){box(g,.13,.20,.20,'#4f4535',k*.09,.20,.02);ball(g,.085,color,k*.20,.45,.015,.75,1.4,.76)}ball(g,.19,color,0,.42,0,1,1.10,.72);box(g,.28,.06,.18,'#544535',0,.31,0);ball(g,.15,'#dbab83',0,.68,0,1,1.12,1);for(const k of [-1,1])ball(g,.018,'#252a26',k*.055,.69,.135);if(soldier){ball(g,.16,'#c1ced0',0,.75,-.015,1,.87,1);box(g,.12,.23,.045,color,-.22,.37,.14);cylinder(g,.04,.04,.23,'#b0bbc0',.24,.50,.02)}else{ball(g,.169,'#514a3e',0,.742,-.031,1,.95,1);box(g,.235,.064,.045,'#353a3b',0,.71,.125);for(const k of [-1,1])ball(g,.055,'#db984f',k*.059,.713,.153,1,.67,.4);cylinder(g,.16,.16,.055,'#c86e38',0,.565,0);box(g,.25,.26,.15,'#665247',0,.43,-.19);box(g,.28,.07,.16,'#9b8262',0,.58,-.19)}return g}
 if(theme==='indonesia'||theme==='world'||theme==='metro'){
 const token=((id%6)+6)%6;
 const wheel=(x:number,z:number,r=.08)=>{const w=cylinder(g,r,r,.065,'#29302f',x,.17,z);w.rotation.z=Math.PI/2};
 if(token===0){box(g,.34,.14,.50,color,0,.20,0);box(g,.27,.14,.29,'#c7dfe4',0,.33,-.045);for(const x of [-1,1])for(const z of [-1,1])wheel(x*.175,z*.15)}
 if(token===1){box(g,.12,.15,.34,color,0,.24,0);for(const z of [-1,1])wheel(0,z*.15,.105);box(g,.15,.04,.08,'#302e29',0,.35,-.07);box(g,.20,.025,.055,'#b5c1c4',0,.41,.16)}
 if(token===2){box(g,.32,.14,.43,color,0,.22,0);ball(g,.18,color,0,.23,.16, .88,.5,1.1);box(g,.22,.15,.21,'#e5eddb',0,.36,-.07);box(g,.08,.12,.08,color,0,.49,-.08)}
 if(token===3){ball(g,.14,color,0,.29,0,.55,.62,1.8);box(g,.49,.045,.15,color,0,.29,.01);box(g,.24,.035,.10,'#cdd7db',0,.30,-.19);box(g,.05,.12,.10,color,0,.36,-.19)}
 if(token===4){box(g,.28,.22,.42,color,0,.28,0);cylinder(g,.052,.065,.13,'#393b39',0,.47,.12);box(g,.29,.065,.20,'#c9d5d4',0,.43,-.10);for(const x of [-1,1])for(const z of [-1,1])wheel(x*.15,z*.13)}
 if(token===5){ball(g,.16,color,0,.30,.05,1,.83,1.25);ball(g,.115,'#c6dfe0',0,.33,.14,.85,.71,.6);box(g,.06,.06,.27,color,0,.28,-.20);box(g,.47,.025,.06,'#394343',0,.49,0);box(g,.055,.025,.43,'#394343',0,.49,0);for(const x of [-1,1])box(g,.04,.03,.39,'#515758',x*.13,.135,0)}
 return g}
 cylinder(g,.13,.22,.22,color,0,.22,0);ball(g,.145,color,0,.46,0);return g
}
export function themedScenery(theme:ThemeId,n:number){const g=new T.Group();const edges=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const [i,[x,z]] of edges.entries()){const node=new T.Group();node.position.set(x*(n/2+.87),-.50,z*(n/2+.87));g.add(node);if(theme==='galactic'){cylinder(node,.55,.65,.23,'#7895a3',0,.2,0);cylinder(node,.31,.43,.40,'#2b4159',0,.51,0);ball(node,.30,'#78d6ea',0,.79,0,1,.5,1);for(const k of [-1,1])box(node,.16,.12,.85,'#48648c',k*.50,.26,0,.55)}else if(theme==='dragon'){for(let j=0;j<3;j++)box(node,1.05-j*.23,.14,1.05-j*.23,'#78958b',0,.14+j*.14,0);box(node,.50,.53,.50,'#b8aca0',0,.63,0);mesh(node,new T.ConeGeometry(.62,.33,4),'#3d7967',0,1.07,0).rotation.y=Math.PI/4}else if(theme==='world'||theme==='metro'){for(let j=0;j<3;j++){const h=.45+((i*3+j*7)%5)*.24;box(node,.33,h,.40,theme==='metro'?'#728f9e':'#c3b9a0',j*.38-.38,h/2+.05,0,.1);for(let f=0;f<Math.floor(h/.17);f++)box(node,.24,.055,.018,'#304d60',j*.38-.38,.14+f*.17,.207)}}else if(theme==='classic-ludo'||theme==='classic-snakes'){cylinder(node,.25,.45,.11,'#9c7d50',0,.12,0);cylinder(node,.31,.31,.06,'#e1cc9f',0,.20,0)}}return g}
