import {indonesia,world} from '../games/map-data';
import {type State,type Point} from '../game-core/types';
import {boardSize,track,safe,ludoPoint,playerSeat,square,ladders,snakes,propertyPoint,propertyRect,propertyTiles,money} from '../games/boards';
import {themeOf} from './themes';
import {legalMoves} from '../game-core/engine';
export const seatColors=['#d74d40','#3e90d6','#42a769','#e9b637'];
export const districtColors=['#368999','#c45b69','#daaa39','#5c9b75'];
export const playerColor=(s:State,id:number)=>s.config.game==='ludo'?seatColors[playerSeat(s.players.length,id)]:[...seatColors,'#9a68ce','#e38036'][id];
export type Motion={player:number;piece:number;x:number;y:number;lift?:number};
export function piecePositions(s:State,motion?:Motion){return s.players.flatMap(p=>p.pieces.map((v,i)=>{const pos=s.config.game==='ludo'?ludoPoint(playerSeat(s.players.length,p.id),v,i):s.config.game==='snakes'?square(v):propertyPoint(v);return {...(motion?.player===p.id&&motion.piece===i?motion:pos),player:p.id,piece:i,color:playerColor(s,p.id)}}))}
export function snakeCurve(a:Point,b:Point):Point[]{const pts:Point[]=[];const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);for(let i=0;i<=50;i++){const t=i/50;const wave=Math.sin(t*Math.PI*(len>4?4.6:3.2))*Math.sin(t*Math.PI)*Math.min(.48,len*.15);pts.push({x:a.x+t*dx-dy/len*wave,y:a.y+t*dy+dx/len*wave})}return pts}
function rect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,fill:string,stroke='#74725c'){c.fillStyle=fill;c.fillRect(x,y,w,h);const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#ffffff25');g.addColorStop(.55,'#ffffff00');g.addColorStop(1,'#49351e20');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle=stroke;c.lineWidth=.018;c.strokeRect(x,y,w,h)}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,size=.23,color='#263143',weight='600'){c.fillStyle=color;c.font=weight+' '+size+'px Georgia, serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)}
const staticBoards=new WeakMap<HTMLCanvasElement,{key:string;canvas:HTMLCanvasElement}>();
export function drawBoard(canvas:HTMLCanvasElement,s:State,pieces=true,paths=true,motion?:Motion){
 const n=boardSize(s.config.game),c=canvas.getContext('2d')!,t=themeOf(s.config.theme),pad=pieces&&s.config.game==='snakes'?3.0:0,scale=canvas.width/(n+pad); c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(scale,0,0,scale,pad*scale/2,pad*scale/2);
 const key=JSON.stringify([s.config.game,s.config.theme,s.owners,s.buildings,canvas.width,canvas.height,paths,pieces]);const cached=pieces?staticBoards.get(canvas):undefined;
 if(cached?.key===key){c.setTransform(1,0,0,1,0,0);c.drawImage(cached.canvas,0,0);c.setTransform(scale,0,0,scale,pad*scale/2,pad*scale/2)}else{
 c.fillStyle=t.tile;c.fillRect(0,0,n,n);
 if(s.config.game==='ludo'){
  const corners=[[0,0],[9,0],[9,9],[0,9]];
  corners.forEach(([x,y],i)=>{rect(c,x,y,6,6,seatColors[i]);rect(c,x+.7,y+.7,4.6,4.6,t.tile);c.strokeStyle='#0002';c.lineWidth=.07;c.strokeRect(x+.85,y+.85,4.3,4.3);if(s.config.theme==='royal'){label(c,'♜',x+3,y+1.15,.72,seatColors[i]);label(c,'♜',x+3,y+4.85,.72,seatColors[i]);}for(let j=0;j<4;j++){const p=ludoPoint(i,-1,j);c.beginPath();c.arc(p.x+.5,p.y+.5,.43,0,Math.PI*2);c.fillStyle=seatColors[i]+'55';c.fill();c.strokeStyle=seatColors[i];c.stroke()}})
  track.forEach((p,i)=>{rect(c,p.x,p.y,1,1,i%13===0?seatColors[i/13]:t.tile);if(safe.has(i))label(c,'✦',p.x+.5,p.y+.5,.48,'#5d6e66')});
  for(let i=0;i<4;i++)for(let j=51;j<=55;j++){const p=ludoPoint(i,j,0);rect(c,p.x,p.y,1,1,seatColors[i]);}
  const tri=[[[6,6],[6,9],[7.5,7.5]],[[6,6],[9,6],[7.5,7.5]],[[9,6],[9,9],[7.5,7.5]],[[6,9],[9,9],[7.5,7.5]]];
  tri.forEach((a,i)=>{c.beginPath();a.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=seatColors[i];c.fill()});
  label(c,'♛',7.5,7.5,1,'#fff4bd');
 }else if(s.config.game==='snakes'){
  for(let i=1;i<=100;i++){const p=square(i);rect(c,p.x,p.y,1,1,i===100?'#ebd27c':(p.x+p.y)%2===0?t.tile:s.config.theme==='dragon'?'#91a69d':s.config.theme==='classic-snakes'?'#e2b9a5':'#a6c69c','#829470');}
  if(paths){
   Object.entries(ladders).forEach(([a,b])=>{const x=square(+a),y=square(b),dx=y.x-x.x,dy=y.y-x.y,len=Math.hypot(dx,dy);const p={x:-dy/len*.12,y:dx/len*.12};c.strokeStyle='#754324';c.lineWidth=.1;c.lineCap='round';for(const k of [-1,1]){c.beginPath();c.moveTo(x.x+.5+p.x*k,x.y+.5+p.y*k);c.lineTo(y.x+.5+p.x*k,y.y+.5+p.y*k);c.stroke()}for(let i=0;i<=Math.floor(len*3);i++){let f=i/Math.floor(len*3);c.beginPath();c.moveTo(x.x+.5+dx*f-p.x,x.y+.5+dy*f-p.y);c.lineTo(x.x+.5+dx*f+p.x,x.y+.5+dy*f+p.y);c.stroke()}});
   Object.entries(snakes).forEach(([a,b],i)=>{const pts=snakeCurve(square(+a),square(b)),color=['#38834b','#b85d3e','#8060a3','#ce9637'][i%4];c.lineCap='round';c.lineJoin='round';for(let j=pts.length-1;j>0;j--){const q=pts[j],p=pts[j-1],w=.24*(1-j/pts.length*.83);c.beginPath();c.moveTo(q.x+.5,q.y+.5);c.lineTo(p.x+.5,p.y+.5);c.strokeStyle='#263a29';c.lineWidth=w+.045;c.stroke();c.strokeStyle=color;c.lineWidth=w;c.stroke();c.strokeStyle='#ffe7a46b';c.lineWidth=w*.23;c.stroke()}const h=pts[0],q=pts[2],angle=Math.atan2(q.y-h.y,q.x-h.x);c.save();c.translate(h.x+.5,h.y+.5);c.rotate(angle);c.fillStyle=color;c.strokeStyle='#263a29';c.lineWidth=.035;c.beginPath();c.ellipse(-.025,0,.22,.16,0,0,Math.PI*2);c.fill();c.stroke();for(const k of [-1,1]){c.fillStyle='#fff5cf';c.beginPath();c.arc(-.10,k*.078,.043,0,Math.PI*2);c.fill();c.fillStyle='#182a21';c.beginPath();c.arc(-.113,k*.078,.022,0,Math.PI*2);c.fill()}c.restore()})
  }
  for(let i=1;i<=100;i++){const p=square(i);c.fillStyle='#fff8deeb';c.beginPath();c.roundRect(p.x+.035,p.y+.035,.43,.27,.06);c.fill();label(c,String(i),p.x+.25,p.y+.17,.24,'#243c36','bold')}
  if(pieces){rect(c,-1.45,8.45,1.28,1.55,'#dec08a','#79552b');label(c,'START',-.81,9.77,.21,'#513a20')}
 }else{
  c.fillStyle='#e7e6d6';c.fillRect(0,0,n,n);
  const isId=s.config.theme==='indonesia',metro=s.config.theme==='metro';
  c.fillStyle='#cfe1df';c.fillRect(1.7,1.7,7.6,7.6);
  if(!metro){c.fillStyle='#789e88';for(const ring of isId?indonesia:world){c.beginPath();ring.forEach(([x,y],j)=>{const X=isId?2+(x-94)/48*7:2+(x+180)/360*7,Y=isId?4.7-(y+2)*.20:2.4+(85-y)/180*4.3;j?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()}}else{for(let i=0;i<9;i++)for(let j=0;j<6;j++){c.fillStyle=(i+j)%3===0?'#87a99a':'#a1b2b5';c.fillRect(2+i*.78,2+j*.68,.56,.43)}}
  label(c,'PROPERTY EMPIRE',5.5,6.1,.45,'#203e39','bold');label(c,t.name.toUpperCase(),5.5,6.6,.24,'#34574d');
  rect(c,2.65,7.05,2.45,1.05,'#ad302f','#7d2020');rect(c,5.9,7.05,2.45,1.05,'#218451','#165b37');label(c,'DANA UMUM',3.875,7.58,.25,'white');label(c,'KESEMPATAN',7.125,7.58,.25,'white');
  propertyTiles(s.config.theme).forEach((tile,i)=>{const r=propertyRect(i),corner=i%10===0,w=corner?r.w:Math.min(r.w,r.h),h=corner?r.h:Math.max(r.w,r.h);c.save();c.translate(r.x+r.w/2,r.y+r.h/2);c.rotate(r.angle);c.translate(-w/2,-h/2);const color=tile.kind==='fund'?'#ac292e':tile.kind==='chance'?'#167a49':tile.kind==='jail'?'#35434a':'#faf8ea';rect(c,0,0,w,h,color,'#566862');
   if(tile.kind==='property'){const accent=districtColors[tile.district!];c.fillStyle=accent;c.fillRect(0,0,w,.18);
    // Original architectural miniature; no unlicensed photographs are embedded.
    c.fillStyle='#bdced2';c.fillRect(.055,.25,w-.11,.69);c.fillStyle='#779b82';c.fillRect(.055,.78,w-.11,.16);
    for(let k=0;k<3;k++){const width=(w-.14)/3,xx=.07+k*width,hh=.21+((i*7+k*3)%5)*.067;c.fillStyle=['#d3b18a','#a8b7bc','#ded0ae'][k];c.fillRect(xx,.80-hh,width*.84,hh);c.fillStyle='#506e7e';for(let z=0;z<3;z++)c.fillRect(xx+.04,.83-hh+z*.065,width*.45,.033)}
    label(c,tile.name,w/2,1.09,Math.min(.17,(w-.035)/(tile.name.length*.54)),'#233d3a','bold');label(c,money(s.config.theme,tile.price!),w/2,1.41,.145,'#243934');
    if(s.owners[i]!==undefined){c.fillStyle=playerColor(s,s.owners[i]);c.fillRect(.04,.21,.16,.16);const b=s.buildings?.[i]||0;if(b)label(c,b===5?'HOTEL':String(b)+' RUMAH',w/2,1.26,.105,'#213f36')}
   }else{const dark=['fund','chance','jail'].includes(tile.kind),ink=dark?'#fff':'#263d38';const icon=({start:'➜',chance:'?',fund:'✦',transport:'▰',tax:'%',utility:'ϟ',pass:'↗',free:'✥',jail:'▥'} as Record<string,string>)[tile.kind];label(c,icon,w/2,h*.31,corner?.49:.37,ink,'bold');tile.name.split(' ').forEach((word,j)=>label(c,word,w/2,h*.62+j*.20,Math.min(.18,w/(word.length*.52)),ink,'bold'));if(tile.price)label(c,money(s.config.theme,tile.price),w/2,h*.89,.13,ink)}
   c.restore()});

 }
 if(pieces){const backing=document.createElement('canvas');backing.width=canvas.width;backing.height=canvas.height;backing.getContext('2d')!.drawImage(canvas,0,0);staticBoards.set(canvas,{key,canvas:backing})}
 }
 if(pieces){
  const positions=piecePositions(s,motion);for(const p of positions){const overlapping=positions.filter(a=>a.x===p.x&&a.y===p.y);const order=overlapping.indexOf(p);const start=s.config.game==='snakes'&&p.x===square(0).x&&p.y===square(0).y;const dx=start?(order%2-.5)*.32:overlapping.length>1?(order-(overlapping.length-1)/2)*.18:0;const dy=start?(Math.floor(order/2)-Math.floor((overlapping.length-1)/2)/2)*.3:0;const r=start?.16:s.config.game==='ludo'?.24:.27;
  c.beginPath();c.arc(p.x+.5+dx,p.y+.5+dy,r,0,Math.PI*2);const grad=c.createRadialGradient(p.x+.5+dx-r*.35,p.y+.5+dy-r*.4,0,p.x+.5+dx,p.y+.5+dy,r);grad.addColorStop(0,'#fff3c8');grad.addColorStop(.3,p.color);grad.addColorStop(1,'#24312c');c.fillStyle=grad;c.shadowColor='#0007';c.shadowBlur=8;c.shadowOffsetY=3;c.fill();c.shadowBlur=0;c.shadowOffsetY=0;c.lineWidth=.055;c.strokeStyle=p.player===s.active&&(s.phase!=='select'||legalMoves(s).includes(p.piece))?'#fff5b8':'#253e36';c.stroke();label(c,String(p.player+1),p.x+.5+dx,p.y+.5+dy,start?.17:.23,'white')}
 }
}
