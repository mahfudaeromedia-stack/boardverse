import * as T from 'three';
import {themeOf} from './themes';
import type {ThemeId} from '../game-core/types';
/** Original low-poly scenic surrounds; never occupy a board cell. */
export function deepScenery(theme:ThemeId,n:number){
 const g=new T.Group(),t=themeOf(theme),space=theme==='galactic',classic=theme.startsWith('classic'),city=['world','metro','indonesia'].includes(theme),forest=theme==='jungle',dragon=theme==='dragon';
 let seed=177;const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2**32};
 const mats=new Map<string,T.MeshStandardMaterial>();const mat=(color:string)=>{let m=mats.get(color);if(!m){m=new T.MeshStandardMaterial({color,roughness:.9});mats.set(color,m)}return m};
 const make=(geo:T.BufferGeometry,c:string,x:number,y:number,z:number)=>{const mesh=new T.Mesh(geo,mat(c));mesh.position.set(x,y,z);g.add(mesh);return mesh};
 if(!space){make(new T.CircleGeometry(n*4,64),classic?'#5a3928':city?'#718a82':dragon?'#59423b':forest?'#344f32':'#75855a',0,-1.18,0).rotation.x=-Math.PI/2}
 if(classic){for(let i=-18;i<=18;i++){make(new T.BoxGeometry(.035,.011,n*5),'#372019',i*n/12,-1.15,0)}for(let i=0;i<5;i++){const a=i*1.26+.4,r=n*1.0;make(new T.CylinderGeometry(.65,.56,.95,24),'#b09068',Math.cos(a)*r,-.65,Math.sin(a)*r);make(new T.CylinderGeometry(.55,.55,.03,24),'#4c2b19',Math.cos(a)*r,-.16,Math.sin(a)*r)}}
 else if(space){const points=[];for(let i=0;i<650;i++){const a=rnd()*Math.PI*2,r=n*(1.65+rnd()*4);points.push(Math.cos(a)*r,-2+rnd()*20,Math.sin(a)*r)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));g.add(new T.Points(geo,new T.PointsMaterial({color:'#c5ebff',size:.12,sizeAttenuation:true})));for(let i=0;i<4;i++){const a=i*Math.PI/2+.4,r=n*1.6,p=make(new T.SphereGeometry(n*(.10+i*.014),24,16),['#705ac2','#407aab','#a77c4a','#467e81'][i],Math.cos(a)*r,1+i*.5,Math.sin(a)*r);if(i===0){const ring=make(new T.TorusGeometry(n*.17,.075,8,48),'#85b8c7',p.position.x,p.position.y,p.position.z);ring.rotation.x=1.04}}}
 else if(city){for(let i=0;i<48;i++){const a=2*Math.PI*i/48,r=n*(.94+rnd()*.38),x=Math.cos(a)*r,z=Math.sin(a)*r,h=(theme==='indonesia'?.5:1.6)+rnd()*(theme==='metro'?5:2.5),w=.5+rnd()*.65;make(new T.BoxGeometry(w,h,w),['#b8bcae','#7a9aaa','#d5c4a7','#89968c'][i%4],x,h/2-1.12,z);if(theme==='indonesia')make(new T.ConeGeometry(w*.8,.55,4),'#83573b',x,h-.86,z);else for(let k=0;k<Math.floor(h/.55);k++){const window=make(new T.BoxGeometry(w*.7,.10,w+.018),'#e1d4a7',x,-.85+k*.52,z);window.castShadow=false}}}
 else if(!forest&&!dragon){for(let i=0;i<30;i++){const a=2*Math.PI*i/30,r=n*(.87+rnd()*.28),x=Math.cos(a)*r,z=Math.sin(a)*r;make(new T.CylinderGeometry(.13,.19,1.1,8),'#634c30',x,-.6,z);make(new T.IcosahedronGeometry(.7+rnd()*.4,1),'#426c39',x,.25,z)}for(let i=0;i<14;i++){const a=i*2*Math.PI/14;make(new T.ConeGeometry(n*.3,n*.35+rnd()*2,5),'#657d65',Math.cos(a)*n*2,-.1,Math.sin(a)*n*2)}}
 else if(dragon){for(let i=0;i<10;i++){const a=i*2*Math.PI/10;make(new T.ConeGeometry(n*.31,n*.44+rnd()*2,7),'#57443e',Math.cos(a)*n*1.55,.2,Math.sin(a)*n*1.55)}}
 const lights=Array.from({length:space?10:forest||dragon?9:0},(_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.06,8,6),new T.MeshBasicMaterial({color:dragon?'#ff9250':space?'#8bdfff':'#e9dc86'}));g.add(m);return m});
 return {group:g,tick:(time:number)=>{lights.forEach((m,i)=>{const a=i*2.399+time*.00008,r=n*.95;m.position.set(Math.cos(a)*r,.5+Math.sin(time*.001+i)*.6,Math.sin(a)*r)})}}
}
