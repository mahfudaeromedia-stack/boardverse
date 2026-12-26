import {approvedSnakeCurve,approvedSnakes} from './jungle-layout';
import {paintPropertyPhoto,paintSpecial,propertyArtRevision} from './property-art';
import {paintCartography,paintDeckStack,paintDeckFootprint} from './property-center';
import {type State,type Point} from '../game-core/types';
import {boardSize,track,safe,ludoPoint,playerSeat,square,ladders,snakes,propertyPoint,propertyRect,propertyTiles,money} from '../games/boards';
import {themeOf} from './themes';
import {legalMoves} from '../game-core/engine';
export const seatColors=['#d74d40','#3e90d6','#42a769','#e9b637'];
export const districtColors=['#368999','#c45b69','#daaa39','#5c9b75'];
export const playerColor=(s:State,id:number)=>s.config.game==='ludo'?seatColors[playerSeat(s.players.length,id)]:[...seatColors,'#9a68ce','#e38036'][s.players[id]?.paletteIndex??id];
export type Motion={player:number;piece:number;x:number;y:number;lift?:number};
export function piecePositions(s:State,motion?:Motion){return s.players.flatMap(p=>p.pieces.map((v,i)=>{const pos=s.config.game==='ludo'?ludoPoint(playerSeat(s.players.length,p.id),v,i):s.config.game==='snakes'?square(v):propertyPoint(v);return {...(motion?.player===p.id&&motion.piece===i?motion:pos),player:p.id,piece:i,color:playerColor(s,p.id)}}))}
export function snakeCurve(a:Point,b:Point):Point[]{const pts:Point[]=[];const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);for(let i=0;i<=50;i++){const t=i/50;const wave=Math.sin(t*Math.PI*(len>4?4.6:3.2))*Math.sin(t*Math.PI)*Math.min(.48,len*.15);pts.push({x:a.x+t*dx-dy/len*wave,y:a.y+t*dy+dx/len*wave})}return pts}
function rect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,fill:string,stroke='#74725c'){c.fillStyle=fill;c.fillRect(x,y,w,h);const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#ffffff25');g.addColorStop(.55,'#ffffff00');g.addColorStop(1,'#49351e20');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle=stroke;c.lineWidth=.018;c.strokeRect(x,y,w,h)}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,size=.23,color='#263143',weight='600'){c.fillStyle=color;c.font=weight+' '+size+'px Barlow, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)}
// Draw at a conventional pixel font size, then scale into board coordinates.
function printText(c:CanvasRenderingContext2D,value:string,x:number,y:number,size:number,ink:string,maxWidth=9,weight='700'){
 c.save();c.translate(x,y);c.fillStyle=ink;
 if(value==='✦'){c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,r=size*(i%2?.16:.42);const X=Math.cos(a)*r,Y=Math.sin(a)*r;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill();c.restore();return}
 const k=200;c.scale(1/k,1/k);c.font=weight+' '+Math.round(size*k)+'px Barlow, Arial, sans-serif';c.textAlign='center';c.textBaseline='alphabetic';
 const m=c.measureText(value),ascent=m.actualBoundingBoxAscent??size*k*.72,descent=m.actualBoundingBoxDescent??size*k*.18;
 c.fillText(value,0,(ascent-descent)/2,maxWidth*k);c.restore();
}
function printWidth(c:CanvasRenderingContext2D,value:string,size:number){c.save();c.font='700 '+Math.round(size*200)+'px Barlow, Arial, sans-serif';const width=c.measureText(value).width/200;c.restore();return width}
const staticBoards=new WeakMap<HTMLCanvasElement,{key:string;canvas:HTMLCanvasElement}>();
export function drawBoard(canvas:HTMLCanvasElement,s:State,pieces=true,paths=true,motion?:Motion,physicalCenter=false){
 const n=boardSize(s.config.game),c=canvas.getContext('2d')!,t=themeOf(s.config.theme),pad=pieces&&s.config.game==='snakes'?3.0:0,scale=canvas.width/(n+pad); c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(scale,0,0,scale,pad*scale/2,pad*scale/2);
 const key=JSON.stringify([s.config.game,s.config.theme,s.owners,s.buildings,canvas.width,canvas.height,paths,pieces,physicalCenter,s.config.game==='property'&&propertyArtRevision()]);const cached=pieces?staticBoards.get(canvas):undefined;
 if(cached?.key===key){c.setTransform(1,0,0,1,0,0);c.drawImage(cached.canvas,0,0);c.setTransform(scale,0,0,scale,pad*scale/2,pad*scale/2)}else{
 c.fillStyle=t.tile;c.fillRect(0,0,n,n);
 if(s.config.game==='ludo'){
  const corners=[[0,0],[9,0],[9,9],[0,9]];
  corners.forEach(([x,y],i)=>{rect(c,x,y,6,6,seatColors[i]);rect(c,x+.7,y+.7,4.6,4.6,s.config.theme==='galactic'?'#1d304c':s.config.theme==='classic-ludo'?'#ba8a57':'#d7c6a5');c.strokeStyle='#0002';c.lineWidth=.07;c.strokeRect(x+.85,y+.85,4.3,4.3);if(s.config.theme==='classic-ludo'){for(let k=0;k<12;k++){c.strokeStyle='#6d452b35';c.lineWidth=.04;c.beginPath();c.moveTo(x+.8,y+.9+k*.36);c.lineTo(x+5.2,y+.9+k*.36);c.stroke()}c.strokeStyle='#65452d';c.lineWidth=.10;c.strokeRect(x+.8,y+.8,4.4,4.4)}
  if(s.config.theme==='galactic'){for(let k=0;k<4;k++){const p=ludoPoint(i,-1,k);c.beginPath();c.arc(p.x+.5,p.y+.5,.60,0,Math.PI*2);c.strokeStyle='#6cdbfc';c.lineWidth=.07;c.stroke();c.strokeStyle='#26465e';c.lineWidth=.18;c.strokeRect(p.x-.16,p.y-.16,1.32,1.32)}label(c,'SECTOR '+String(i+1),x+3,y+1.2,.39,'#a8e8ff','700')}
  if(s.config.theme==='royal'){label(c,'♜',x+3,y+1.15,.72,seatColors[i]);label(c,'♜',x+3,y+4.85,.72,seatColors[i]);}for(let j=0;j<4;j++){const p=ludoPoint(i,-1,j);c.beginPath();c.arc(p.x+.5,p.y+.5,.43,0,Math.PI*2);c.fillStyle=seatColors[i]+'55';c.fill();c.strokeStyle=seatColors[i];c.stroke()}})
  track.forEach((p,i)=>{rect(c,p.x,p.y,1,1,i%13===0?seatColors[i/13]:t.tile);if(safe.has(i))label(c,'✦',p.x+.5,p.y+.5,.48,'#5d6e66')});
  for(let i=0;i<4;i++)for(let j=51;j<=55;j++){const p=ludoPoint(i,j,0);rect(c,p.x,p.y,1,1,seatColors[i]);}
  const tri=[[[6,6],[6,9],[7.5,7.5]],[[6,6],[9,6],[7.5,7.5]],[[9,6],[9,9],[7.5,7.5]],[[6,9],[9,9],[7.5,7.5]]];
  tri.forEach((a,i)=>{c.beginPath();a.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=seatColors[i];c.fill()});
  label(c,s.config.theme==='galactic'?'✦':s.config.theme==='classic-ludo'?'●':'♛',7.5,7.5,1,'#fff4bd');
 }else if(s.config.game==='snakes'){
  for(let i=1;i<=100;i++){const p=square(i);rect(c,p.x,p.y,1,1,i===100?'#ebd27c':(p.x+p.y)%2===0?(s.config.theme==='dragon'?'#e9d7bd':s.config.theme==='jungle'?'#eee4c7':t.tile):s.config.theme==='dragon'?'#82796b':s.config.theme==='classic-snakes'?'#c78f72':'#8eae78','#829470');}
  for(let i=1;i<=100;i++){const p=square(i);if(s.config.theme==='jungle'||s.config.theme==='dragon'){c.strokeStyle=s.config.theme==='jungle'?'#727b5140':'#f8e9aa40';c.lineWidth=.012;for(let j=0;j<5;j++){const a=((i*17+j*11)%71)/100,b=((i*23+j*29)%73)/100;c.beginPath();c.moveTo(p.x+a,p.y+b);c.lineTo(p.x+a+.12,p.y+b+.09);c.stroke()}}}
  if(paths){
   Object.entries(ladders).forEach(([a,b])=>{const x=square(+a),y=square(b),dx=y.x-x.x,dy=y.y-x.y,len=Math.hypot(dx,dy);const p={x:-dy/len*.12,y:dx/len*.12};c.strokeStyle='#754324';c.lineWidth=.1;c.lineCap='round';for(const k of [-1,1]){c.beginPath();c.moveTo(x.x+.5+p.x*k,x.y+.5+p.y*k);c.lineTo(y.x+.5+p.x*k,y.y+.5+p.y*k);c.stroke()}for(let i=0;i<=Math.floor(len*3);i++){let f=i/Math.floor(len*3);c.beginPath();c.moveTo(x.x+.5+dx*f-p.x,x.y+.5+dy*f-p.y);c.lineTo(x.x+.5+dx*f+p.x,x.y+.5+dy*f+p.y);c.stroke()}});
   (s.config.theme==='jungle'?approvedSnakes:Object.entries(snakes)).forEach(([a,b],i)=>{const pts=(s.config.theme==='jungle'?approvedSnakeCurve:snakeCurve)(square(+a),square(+b)),color=['#38834b','#b85d3e','#8060a3','#ce9637'][i%4];c.lineCap='round';c.lineJoin='round';for(const pass of [0,1,2])for(let j=pts.length-1;j>0;j--){const q=pts[j],p=pts[j-1],w=.24*(1-j/pts.length*.83);c.beginPath();c.moveTo(q.x+.5,q.y+.5);c.lineTo(p.x+.5,p.y+.5);c.strokeStyle=pass===0?'#263a29':pass===1?color:'#ffe7a455';c.lineWidth=pass===0?w+.045:pass===1?w:w*.23;c.stroke()}const h=pts[0],q=pts[2],angle=Math.atan2(q.y-h.y,q.x-h.x);c.save();c.translate(h.x+.5,h.y+.5);c.rotate(angle);c.fillStyle=color;c.strokeStyle='#263a29';c.lineWidth=.035;c.beginPath();c.ellipse(-.025,0,.22,.16,0,0,Math.PI*2);c.fill();c.stroke();for(const k of [-1,1]){c.fillStyle='#fff5cf';c.beginPath();c.arc(-.10,k*.078,.043,0,Math.PI*2);c.fill();c.fillStyle='#182a21';c.beginPath();c.arc(-.113,k*.078,.022,0,Math.PI*2);c.fill()}c.restore()})
  }
  for(let i=1;i<=100;i++){const p=square(i);c.fillStyle='#fff9e8';c.beginPath();c.roundRect(p.x+.035,p.y+.035,.43,.27,.06);c.fill();printText(c,String(i),p.x+.25,p.y+.17,.24,'#142c25',.36)}
  if(pieces){rect(c,-1.45,8.45,1.28,1.55,'#dec08a','#79552b');label(c,'START',-.81,9.77,.21,'#513a20')}
 }else{
  c.fillStyle='#e9e1ca';c.fillRect(0,0,n,n);
  const metro=s.config.theme==='metro';
  const linen=c.createLinearGradient?.(1.65,1.65,9.35,9.35);if(linen?.addColorStop){linen.addColorStop(0,'#f3ead4');linen.addColorStop(.55,'#e9dfc5');linen.addColorStop(1,'#dfd2b1');c.fillStyle=linen;c.fillRect(1.65,1.65,7.7,7.7)}
  // An understated etched surface: tiny repeatable fibers, with a restrained perimeter inlay.
  c.fillStyle='#7d77520c';for(let i=0;i<630;i++){const x=1.77+((i*131)%743)/100,y=1.77+((i*277)%743)/100;c.fillRect(x,y,.027,.007)}
  c.strokeStyle='#8a957968';c.lineWidth=.015;c.beginPath();c.roundRect(1.83,1.83,7.34,7.34,.075);c.stroke();
  c.strokeStyle='#b4a67a66';c.lineWidth=.009;c.beginPath();c.roundRect(1.92,1.92,7.16,7.16,.065);c.stroke();
  if(!metro)paintCartography(c,s.config.theme);
  else{
   // A printed urban plan: connected streets, landscaped public parks and varied building footprints.
   c.fillStyle='#c7cbbd';c.fillRect(2.12,3.23,6.76,3.02);c.fillStyle='#f7f1df';
   for(let i=0;i<=8;i++)c.fillRect(2.12+i*.84,3.23,.10,3.02);
   for(let j=0;j<=5;j++)c.fillRect(2.12,3.23+j*.59,6.76,.105);
   for(let i=0;i<8;i++)for(let j=0;j<5;j++){
    const x=2.25+i*.84,y=3.38+j*.59,park=(i===2&&j===1)||(i===5&&j===3)||(i===0&&j===4);
    if(park){c.fillStyle='#82a27b';c.fillRect(x,y,.66,.40);c.fillStyle='#dce1c0';c.fillRect(x+.30,y,.06,.40);for(const k of [0,1,2]){c.fillStyle='#537f61';c.beginPath();c.arc(x+.12+k*.23,y+.12,.055,0,Math.PI*2);c.fill()}}
    else {const style=(i*7+j*3)%4;c.fillStyle=['#66868e','#8da39c','#9a9e8d','#bda88b'][style];c.fillRect(x+.025,y+.025,.30+(style%2)*.13,.34);c.fillStyle='#a5b1ad';c.fillRect(x+.49,y+.04,.13,.29);c.fillStyle='#eef0e0';c.fillRect(x+.06,y+.065,.21,.04)}
   }
  }
  printText(c,'PROPERTY EMPIRE',5.5,2.38,.48,'#203e39',6.3);printText(c,t.name.toUpperCase(),5.5,2.85,.26,'#34574d',4);
  if(physicalCenter){paintDeckFootprint(c,3.875,7.66);paintDeckFootprint(c,7.125,7.66)}else{paintDeckStack(c,'fund',3.875,7.66);paintDeckStack(c,'chance',7.125,7.66)}
  propertyTiles(s.config.theme).forEach((tile,i)=>{const r=propertyRect(i),corner=i%10===0,w=corner?r.w:Math.min(r.w,r.h),h=corner?r.h:Math.max(r.w,r.h);c.save();c.translate(r.x+r.w/2,r.y+r.h/2);c.rotate(r.angle);c.translate(-w/2,-h/2);const color=tile.kind==='fund'?'#ac292e':tile.kind==='chance'?'#167a49':tile.kind==='jail'?'#35434a':'#fbf8ef';
   c.fillStyle=color;c.fillRect(0,0,w,h);
   // Full-bleed art with one shared surface, compact typography and a hairline only between cells.
   const fit=(value:string,y:number,size:number,ink='#1b322f',weight='700')=>printText(c,value,w/2,y,size,ink,w-.07,weight);
   const name=(value:string,y:number,size:number,ink='#1b322f')=>{const str=value.toUpperCase();const split=str.lastIndexOf(' ');const lines=split>0&&printWidth(c,str,size)>w-.07?[str.slice(0,split),str.slice(split+1)]:[str];lines.forEach((line,j)=>fit(line,y+(j-(lines.length-1)/2)*.16,size,ink))};
   if(tile.kind==='property'){
    c.fillStyle=districtColors[tile.district!];c.fillRect(0,0,w,.105);
    const ok=paintPropertyPhoto(c,s.config.theme,i,0,.105,w,.94);if(!ok){c.fillStyle='#c4c9bd';c.fillRect(0,.105,w,.94);fit(tile.name,.59,.16,'#263d38')}
    name(tile.name,1.22,.18);fit(money(s.config.theme,tile.price!),1.49,.177,'#233b35','600');
    if(s.owners[i]!==undefined){c.fillStyle=playerColor(s,s.owners[i]);c.fillRect(.025,.13,.14,.14);const b=s.buildings?.[i]||0;if(b){c.fillStyle='#173d30';c.fillRect(w-.20,.13,.17,.16);printText(c,b===5?'H':String(b),w-.115,.21,.13,'#fff',.14)}}
   }else{
    const ink=['fund','chance','jail'].includes(tile.kind)?'#fff':'#1b322f';
    if(tile.kind==='fund'||tile.kind==='chance'){
     fit(tile.kind==='chance'?'?':'✦',.50,.46,'#f9df9a');const words=tile.kind==='fund'?['DANA','UMUM']:['KESEM','PATAN'];words.forEach((word,j)=>fit(word,1.07+j*.22,.205,'white'));
    }else{
     const imageH=tile.price!=null?.94:1.04;
     if(!paintSpecial(c,tile.name,0,0,w,imageH))fit(tile.kind==='tax'?'%':tile.kind==='start'?'➜':tile.name,.48,.22,ink);
     name(tile.name,tile.price!=null?1.20:1.39,corner?.21:.177,ink);
     if(tile.price!=null)fit(money(s.config.theme,tile.price),1.49,.177,ink,'600');
    }
   }
   c.strokeStyle='#7b83795a';c.lineWidth=.008;c.strokeRect(.004,.004,w-.008,h-.008);
   c.restore()});

 }
 if(pieces){const backing=document.createElement('canvas');backing.width=canvas.width;backing.height=canvas.height;backing.getContext('2d')!.drawImage(canvas,0,0);staticBoards.set(canvas,{key,canvas:backing})}
 }
 if(pieces){
  const positions=piecePositions(s,motion);for(const p of positions){const overlapping=positions.filter(a=>a.x===p.x&&a.y===p.y);const order=overlapping.indexOf(p);const start=s.config.game==='snakes'&&p.x===square(0).x&&p.y===square(0).y;const dx=start?(order%2-.5)*.32:overlapping.length>1?(order-(overlapping.length-1)/2)*.18:0;const dy=start?(Math.floor(order/2)-Math.floor((overlapping.length-1)/2)/2)*.3:0;const r=start?.16:s.config.game==='ludo'?.24:.27;
  c.beginPath();c.arc(p.x+.5+dx,p.y+.5+dy,r,0,Math.PI*2);const grad=c.createRadialGradient(p.x+.5+dx-r*.35,p.y+.5+dy-r*.4,0,p.x+.5+dx,p.y+.5+dy,r);grad.addColorStop(0,'#fff3c8');grad.addColorStop(.3,p.color);grad.addColorStop(1,'#24312c');c.fillStyle=grad;c.shadowColor='#0007';c.shadowBlur=8;c.shadowOffsetY=3;c.fill();c.shadowBlur=0;c.shadowOffsetY=0;c.lineWidth=.055;c.strokeStyle=p.player===s.active&&(s.phase!=='select'||legalMoves(s).includes(p.piece))?'#fff5b8':'#253e36';c.stroke();label(c,String(p.player+1),p.x+.5+dx,p.y+.5+dy,start?.17:.23,'white')}
 }
}
