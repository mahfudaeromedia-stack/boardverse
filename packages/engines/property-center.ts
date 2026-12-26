import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {indonesia,world} from '../games/map-data';
import type {ThemeId} from '../game-core/types';
export type MapPoint={x:number;y:number};
export const deckLayout=[{kind:'fund',x:3.875,y:7.66,color:'#ae3033',dark:'#77262b',name:'DANA UMUM'},{kind:'chance',x:7.125,y:7.66,color:'#20804e',dark:'#145438',name:'KESEMPATAN'}] as const;
export const deckWidth=2.26,deckHeight=1.13;
export function propertyMap(theme:ThemeId):MapPoint[][]{
 if(theme==='metro')return [];
 const id=theme==='indonesia';
 return (id?indonesia:world).map(r=>r.map(([lon,lat])=>({x:id?2+(lon-94)/48*7:2+(lon+180)/360*7,y:id?4.82-(lat+2)*.16:3.43+(85-lat)/180*3.13})));
}
function symbol(c:CanvasRenderingContext2D,kind:'fund'|'chance',x:number,y:number,size:number){
 c.fillStyle='#f6d995';
 if(kind==='chance'){c.save();c.translate(x,y);c.scale(.005,.005);c.textAlign='center';c.textBaseline='middle';c.font='700 '+Math.round(size*200)+'px Arial';c.fillText('?',0,0);c.restore();return}
 c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,r=size*(i%2?.15:.43);const X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill();
}
export function paintDeckFace(c:CanvasRenderingContext2D,kind:'fund'|'chance',x:number,y:number,w:number,h:number){
 const d=deckLayout.find(d=>d.kind===kind)!;c.save();c.translate(x,y);c.scale(w/2.26,h/1.13);
 const grad=c.createLinearGradient?c.createLinearGradient(0,0,2.26,1.13):null;if(grad?.addColorStop){grad.addColorStop(0,d.color);grad.addColorStop(1,d.dark);c.fillStyle=grad}else c.fillStyle=d.color;
 c.beginPath();c.roundRect(0,0,2.26,1.13,.085);c.fill();
 c.strokeStyle='#f6d9958c';c.lineWidth=.015;c.beginPath();c.roundRect(.08,.08,2.10,.97,.055);c.stroke();
 symbol(c,kind,1.13,.36,.46);
 c.save();c.translate(1.13,.79);c.scale(.005,.005);c.font='700 39px Barlow,Arial';c.fillStyle='#fff4da';c.textAlign='center';c.textBaseline='middle';c.fillText(d.name,0,0,400);c.restore();c.restore();
}
export function paintDeckFootprint(c:CanvasRenderingContext2D,x:number,y:number){c.fillStyle='#302d261c';c.beginPath();c.roundRect(x-deckWidth/2+.04,y-deckHeight/2+.065,deckWidth,deckHeight,.10);c.fill()}
export function paintDeckStack(c:CanvasRenderingContext2D,kind:'fund'|'chance',x:number,y:number){
 const w=deckWidth,h=deckHeight;const left=x-w/2,top=y-h/2;
 paintDeckFootprint(c,x+.03,y+.095);
 for(let i=6;i>=1;i--){c.fillStyle=i%2?'#e5d8ba':'#b6a98c';c.beginPath();c.roundRect(left+i*.012,top+i*.022,w,h,.085);c.fill()}
 paintDeckFace(c,kind,left,top,w,h);
}
function polygon(c:CanvasRenderingContext2D,ring:MapPoint[],dx=0,dy=0){if(ring.length<3)return;c.beginPath();ring.forEach((p,i)=>i?c.lineTo(p.x+dx,p.y+dy):c.moveTo(p.x+dx,p.y+dy));c.closePath();c.fill()}
/** Printed cartography and inked relief cues remain readable even on a compatibility device. */
export function paintCartography(c:CanvasRenderingContext2D,theme:ThemeId){
 const rings=propertyMap(theme);
 if(!rings.length)return;
 // Decorative subtle graticule stays inside the map area.
 c.strokeStyle='#80968a20';c.lineWidth=.009;
 for(let x=2;x<=9.001;x+=.5){c.beginPath();c.moveTo(x,3.35);c.lineTo(x,6.65);c.stroke()}
 for(let y=3.35;y<=6.65;y+=.55){c.beginPath();c.moveTo(2,y);c.lineTo(9,y);c.stroke()}
 c.fillStyle='#38574d55';rings.forEach(r=>polygon(c,r,.035,.055));
 c.fillStyle='#46735c';rings.forEach(r=>polygon(c,r,.014,.025));
 const grad=c.createLinearGradient?c.createLinearGradient(2,3.35,9,6.5):null;if(grad?.addColorStop){grad.addColorStop(0,'#769d7a');grad.addColorStop(.48,'#4b8875');grad.addColorStop(1,'#326a61');c.fillStyle=grad}else c.fillStyle='#588d75';rings.forEach(r=>polygon(c,r));
 // Fine compass rose, outside the primary landmass.
 const x=8.75,y=6.78;c.strokeStyle='#7a846b';c.lineWidth=.013;c.beginPath();c.arc(x,y,.17,0,Math.PI*2);c.stroke();c.fillStyle='#54796c';c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.05:.145;i?c.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r):c.moveTo(x+Math.sin(a)*r,y-Math.cos(a)*r)}c.closePath();c.fill();
}
function area(points:MapPoint[]){let sum=0;for(let i=0;i<points.length;i++){const p=points[i],q=points[(i+1)%points.length];sum+=p.x*q.y-q.x*p.y}return Math.abs(sum)/2}
/** Use original board map coastline, not an invented shape. Batch relief to one geometry. */
export function makeMapRelief(theme:ThemeId){
 const pieces:T.BufferGeometry[]=[];
 for(const ring of propertyMap(theme)){const pts:MapPoint[]=[];for(const p of ring){const last=pts[pts.length-1];if(!last||Math.hypot(p.x-last.x,p.y-last.y)>.013)pts.push(p)}
  if(pts.length<3||area(pts)<.0009)continue;const shape=new T.Shape();pts.forEach((p,i)=>i?shape.lineTo(p.x-5.5,5.5-p.y):shape.moveTo(p.x-5.5,5.5-p.y));shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth:.048,bevelEnabled:false});geo.rotateX(-Math.PI/2);geo.translate(0,.008,0);pieces.push(geo)
 }
 if(!pieces.length)return null;
 const combined=mergeGeometries(pieces);pieces.forEach(g=>g.dispose());if(!combined)return null;
 const pos=combined.getAttribute('position'),colors:number[]=[],a=new T.Color('#779d7a'),b=new T.Color('#326a61');for(let i=0;i<pos.count;i++){const c=a.clone().lerp(b,Math.min(1,Math.max(0,(pos.getX(i)+3.5)/7)));if(pos.getY(i)<.03)c.multiplyScalar(.72);colors.push(c.r,c.g,c.b)}combined.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const mesh=new T.Mesh(combined,new T.MeshStandardMaterial({vertexColors:true,roughness:.67,metalness:.05}));mesh.name='Raised map relief';mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
}
export function propertyCenter(theme:ThemeId){
 const group=new T.Group();group.name='Property tabletop center';const relief=makeMapRelief(theme);if(relief)group.add(relief);
 if(theme==='metro'){
  // Shallow architectural relief of the already-printed plan, separate from playable property developments.
  const city=new T.Group();city.name='Metropolitan city relief';group.add(city);
  const tower=new T.BoxGeometry(1,1,1),mat=['#66868e','#8da39c','#9a9e8d','#bda88b','#a5b1ad','#537f61'].map(color=>new T.MeshStandardMaterial({color,roughness:.7}));
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){const x=2.25+i*.84-5.5,z=3.38+j*.59-5.5,park=(i===2&&j===1)||(i===5&&j===3)||(i===0&&j===4);
   if(park){for(let k=0;k<3;k++){const tree=new T.Mesh(new T.SphereGeometry(.046,8,6),mat[5]);tree.position.set(x+.12+k*.23,.055,z+.12);tree.castShadow=true;city.add(tree)}}
   else {const style=(i*7+j*3)%4,w=.30+(style%2)*.13,h=.09+style*.035;for(const [cx,cz,width,depth,height,index] of [[x+.025+w/2,z+.195,w,.34,h,style],[x+.555,z+.185,.13,.29,.065,4]]){const b=new T.Mesh(tower,mat[index]);b.position.set(cx,height/2+.005,cz);b.scale.set(width,height,depth);b.castShadow=true;b.receiveShadow=true;city.add(b)}}
  }
 }
 const geometry=new RoundedBoxGeometry(deckWidth,.025,deckHeight,2,.011),paper=new T.MeshStandardMaterial({color:'#e7d8b8',roughness:.8}),edge=new T.MeshStandardMaterial({color:'#bcae93',roughness:.8});
 for(const d of deckLayout){const stack=new T.Group();stack.name=d.name+' physical deck';stack.position.set(d.x-5.5,0,d.y-5.5);group.add(stack);
  for(let j=0;j<7;j++){const card=new T.Mesh(geometry,j%2?paper:edge);card.position.set((6-j)*.009,.018+j*.024,(6-j)*.013);card.castShadow=true;card.receiveShadow=true;stack.add(card)}
  const top=new T.Mesh(geometry,new T.MeshStandardMaterial({color:d.color,roughness:.66}));top.position.y=.19;top.castShadow=true;top.receiveShadow=true;stack.add(top);
  if(typeof document!=='undefined'){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;const c=canvas.getContext('2d')!;c.scale(512/deckWidth,256/deckHeight);paintDeckFace(c,d.kind,0,0,deckWidth,deckHeight);
   const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const face=new T.Mesh(new T.PlaneGeometry(deckWidth-.018,deckHeight-.018),new T.MeshBasicMaterial({map:tex,toneMapped:false,transparent:true}));face.rotation.x=-Math.PI/2;face.position.y=.204;stack.add(face)
  }
 }
 return group
}
export function propertyFrame(n:number,theme:ThemeId){
 const group=new T.Group(),accent=theme==='indonesia'?'#c2a477':theme==='world'?'#7cabc2':'#9aafad',body=theme==='indonesia'?'#4b6558':theme==='world'?'#36556a':'#455e65';
 const material=new T.MeshStandardMaterial({color:body,roughness:.48,metalness:.12}),trim=new T.MeshStandardMaterial({color:accent,roughness:.35,metalness:.23});
 for(const side of [-1,1]){
  for(const axis of ['x','z'] as const){const outer=new T.Mesh(new RoundedBoxGeometry(axis==='x'?.33:n+.76,.21,axis==='z'?.33:n+.76,2,.035),material),inlay=new T.Mesh(new RoundedBoxGeometry(axis==='x'?.045:n+.63,.025,axis==='z'?.045:n+.63,2,.008),trim);
   outer.position[axis]=side*(n/2+.17);outer.position.y=-.03;inlay.position[axis]=side*(n/2+.23);inlay.position.y=.089;outer.castShadow=true;outer.receiveShadow=true;group.add(outer,inlay)
  }
 }
 group.name='Property inlaid frame';return group
}
