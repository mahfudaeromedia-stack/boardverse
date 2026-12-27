import {themeOf} from '../../../packages/engines/themes';
import {drawBoard} from '../../../packages/engines/board-render';
import {propertyPhoto,preloadPropertyArt,preloadSpecialArt} from '../../../packages/engines/property-art';
import {propertyTiles} from '../../../packages/games/boards';
import type {State} from '../../../packages/game-core/types';
import {financialRanking,financialReport} from '../../../packages/game-core/financial';
import {money} from '../../../packages/games/boards';
export type PosterKind='ludo'|'snakes'|'property'|'rhythm'|'saber'|'angklung';
export type PosterFormat='story'|'portrait'|'landscape';
export type Poster={kind:PosterKind;title:string;hero:string;value:string;caption:string;rows:{label:string;value:string;accent?:boolean}[];footer:string;name:string;financial?:boolean;assetParts?:number[];match?:State;playerId?:number};
const games:Record<PosterKind,string>={ludo:'Ludo',snakes:'Snakes & Ladders',property:'Property Empire',rhythm:'Rhythm Quest',saber:'Starblade',angklung:'Angklung Orchestra'};
export function resultRanking(s:State){
 if(s.config.game==='property')return financialRanking(s);
 const progress=(id:number)=>s.players[id].pieces.reduce((a,p)=>a+Math.max(0,p+1),0);
 return s.players.map(p=>p.id).sort((a,b)=>a===s.winner?-1:b===s.winner?1:progress(b)-progress(a)||a-b);
}
export function rankingPoster(s:State):Poster{
 const order=resultRanking(s),winner=s.players[order[0]],fmt=(n:number)=>money(s.config.theme,n);
 return {kind:s.config.game,match:s,playerId:winner.id,title:'FINAL RANKING',hero:winner.name,value:s.config.game==='property'?fmt(financialReport(s,winner.id).netWorth):'WINNER',caption:s.config.game==='property'?'TOTAL NET WORTH':'FIRST PLACE',rows:order.map((id,i)=>({label:String(i+1).padStart(2,'0')+'  '+s.players[id].name,value:s.config.game==='property'?fmt(financialReport(s,id).netWorth):s.config.game==='ludo'?s.players[id].pieces.filter(p=>p===56).length+' home · '+(s.statistics?.[id]?.captures??0)+' captures':'Square '+s.players[id].pieces[0]+' · '+(s.statistics?.[id]?.ladders??0)+' ↑ '+(s.statistics?.[id]?.snakes??0)+' ↓',accent:i===0})),footer:(s.config.game==='property'?(s.finishReason==='bankruptcy'?'LAST PLAYER STANDING':'EARLY FINISH'):'PROGRESS AT FINISH')+'  ·  '+s.turn+' TURNS',name:'Playverse-'+s.config.game+'-ranking'};
}
export function financePoster(s:State,id:number):Poster{
 const r=financialReport(s,id),fmt=(n:number)=>money(s.config.theme,n);
 return {kind:'property',match:s,playerId:id,title:'FINANCIAL REPORT',hero:s.players[id].name,value:fmt(r.netWorth),caption:'NET WORTH',financial:true,assetParts:[r.cash,r.property,r.buildings],rows:[{label:'Cash',value:fmt(r.cash)},{label:'Properties',value:fmt(r.property)},{label:'Buildings',value:fmt(r.buildings)},{label:'Debt / mortgage',value:fmt(r.debt)},{label:'Operating income',value:fmt(r.income)},{label:'Operating expenses',value:fmt(r.expense)},{label:'Operating profit',value:fmt(r.profit),accent:true},{label:'Asset / debt adjustment',value:fmt(r.assetAdjustment)}],footer:r.complete?'FULL MATCH  ·  BOARD VALUE BASIS':'PARTIAL LEDGER  ·  RESUMED LEGACY SAVE',name:'Playverse-finance-player-'+(id+1)};
}
export function motionPoster(kind:'rhythm'|'saber'|'angklung',score:number,accuracy:number,combo:number,track:string,level:number):Poster{
 return {kind,title:'PERFORMANCE',hero:games[kind],value:score.toLocaleString('en-US'),caption:'TOTAL SCORE',rows:[{label:'Accuracy',value:accuracy+'%',accent:true},{label:'Best combo',value:'×'+combo},{label:'Difficulty',value:['Easy','Normal','Hard','Expert'][level-1]??String(level)},{label:'Track',value:track}],footer:'PLAYVERSE  ·  MOTION GAMES',name:'Playverse-'+kind+'-performance'};
}
export const posterSizes:Record<PosterFormat,[number,number]>={story:[1080,1920],portrait:[1080,1350],landscape:[1920,1080]};
const accent:Record<PosterKind,string>={ludo:'#ffdb85',snakes:'#e1f9a1',property:'#f1d08a',rhythm:'#eac2ff',saber:'#a4ecff',angklung:'#ffe2a0'};
function image(url:string):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Poster artwork unavailable'));i.src=url})}
function fit(ctx:CanvasRenderingContext2D,str:string,x:number,y:number,width:number,size:number,weight=700,family='Arial'){
 ctx.font=weight+' '+size+'px '+family;while(ctx.measureText(str).width>width&&size>19){size-=2;ctx.font=weight+' '+size+'px '+family}ctx.fillText(str,x,y,width);
}
// Artwork comes from the actual completed match, not an unrelated generic world.
export function featuredTiles(s:State,playerId?:number){
 if(s.config.game!=='property')return [];
 const candidates=propertyTiles(s.config.theme).map((t,i)=>({i,t})).filter(({t})=>t.kind==='property');
 const owned=candidates.filter(({i})=>playerId!==undefined&&s.owners[i]===playerId).sort((a,b)=>(b.t.price??0)-(a.t.price??0));
 // Never present a representative location as an owned asset.
 return (owned.length?owned.slice(0,3):[candidates[0],candidates[Math.floor(candidates.length/2)],candidates.at(-1)!]).map(({i,t})=>({i,name:t.name,owned:playerId!==undefined&&s.owners[i]===playerId}));
}
async function matchArtwork(ctx:CanvasRenderingContext2D,p:Poster,w:number,h:number,wide:boolean){
 const s=p.match!,theme=themeOf(s.config.theme),aw=wide?w*.48:w,ah=wide?h:Math.round(h*(p.financial?.30:.40));
 ctx.save();ctx.beginPath();ctx.rect(0,0,aw,ah+30);ctx.clip();
 const bg=ctx.createLinearGradient(0,0,aw,ah);bg.addColorStop(0,theme.ground);bg.addColorStop(1,theme.dark);ctx.fillStyle=bg;ctx.fillRect(0,0,aw,ah+30);
 const scene=({royal:'/royal-scene.png',jungle:'/jungle-scene.png',indonesia:'/indonesia-scene.png'} as Partial<Record<State['config']['theme'],string>>)[s.config.theme];
 if(scene)try{const art=await image(scene);const ratio=Math.max(aw/art.width,(ah+30)/art.height);ctx.drawImage(art,(aw-art.width*ratio)/2,0,art.width*ratio,art.height*ratio);ctx.fillStyle='#05131d55';ctx.fillRect(0,0,aw,ah+30)}catch{}
 if(s.config.game==='property')await Promise.allSettled([preloadPropertyArt(s.config.theme),preloadSpecialArt()]);
 const b=document.createElement('canvas');b.width=b.height=1280;drawBoard(b,s,true,true);
 const pad=wide?62:64,by=wide?150:142,areaH=Math.max(200,ah-by-34),photos=featuredTiles(s,p.playerId);
 const side=photos.length>0,boardSize=Math.min(areaH,side?aw*.53:aw-pad*2),bx=side?pad:(aw-boardSize)/2,boardY=by+(areaH-boardSize)/2;
 ctx.save();ctx.translate(bx+boardSize/2,boardY+boardSize/2);ctx.rotate(-.045);ctx.shadowBlur=26;ctx.shadowColor='#0009';ctx.shadowOffsetY=12;ctx.fillStyle=theme.accent;ctx.fillRect(-boardSize/2-5,-boardSize/2-5,boardSize+10,boardSize+10);ctx.shadowBlur=0;ctx.drawImage(b,-boardSize/2,-boardSize/2,boardSize,boardSize);ctx.restore();
 if(side){const px=bx+boardSize+35,pw=aw-px-pad,ph=Math.min(areaH/photos.length,190),photoY=by+(areaH-photos.length*ph)/2;for(const [j,tile] of photos.entries()){const ref=propertyPhoto(s.config.theme,tile.i),py=photoY+j*ph;
   if(!ref)continue;try{const a=await image(ref.url);const sw=a.width/(ref.direct?1:5),sh=a.height/(ref.direct?1:4),cut=Math.min(sw/pw,sh/(ph-7)),cw=pw*cut,ch=(ph-7)*cut;ctx.drawImage(a,(ref.direct?0:ref.column*sw)+(sw-cw)/2,(ref.direct?0:ref.row*sh)+(sh-ch)/2,cw,ch,px,py,pw,ph-7);ctx.fillStyle='#06131bd9';ctx.fillRect(px,py+ph-35,pw,28);ctx.fillStyle='#fff';ctx.textAlign='left';fit(ctx,tile.name.toUpperCase(),px+9,py+ph-15,pw-18,20,700)}catch{}}
   ctx.fillStyle='#e8f3f7';ctx.textAlign='left';fit(ctx,photos[0].owned?'SELECTED OWNED PROPERTIES':'FEATURED LOCATIONS',px,photoY-12,pw,16,700);
 }
 const fade=ctx.createLinearGradient(0,Math.max(0,ah-42),0,ah+30);fade.addColorStop(0,'#06131b00');fade.addColorStop(1,'#06131b');ctx.fillStyle=fade;ctx.fillRect(0,ah-42,aw,72);
 ctx.restore();
}
export async function renderPoster(p:Poster,format:PosterFormat):Promise<File>{
 const [w,h]=posterSizes[format],c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d')!;
 try{await document.fonts.load('700 44px Barlow');await document.fonts.load('700 44px DM')}catch{}
 ctx.fillStyle='#06131b';ctx.fillRect(0,0,w,h);const wide=format==='landscape';
 const artW=wide?w*.48:w,artH=h;
 if(p.match){await matchArtwork(ctx,p,w,h,wide)}else{const art=await image('/posters/'+p.kind+'.webp');
 const scale=wide?Math.max(artW/art.width,artH/art.height):artW/art.width;
 const ih=art.height*scale,iw=art.width*scale;ctx.save();ctx.beginPath();ctx.rect(0,0,artW,h);ctx.clip();ctx.drawImage(art,(artW-iw)/2,wide?(h-ih)*.16:0,iw,ih);ctx.restore();}
 const g=wide?ctx.createLinearGradient(artW*.65,0,artW,0):ctx.createLinearGradient(0,h*.27,0,h*.54);g.addColorStop(0,'#06131b00');g.addColorStop(1,'#06131bf5');if(!p.match){ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
 const x=wide?artW+55:64,right=w-64,available=right-x, gold=p.match?themeOf(p.match.config.theme).accent:accent[p.kind];ctx.fillStyle=gold;ctx.textAlign='left';fit(ctx,'P L A Y V E R S E',x,66,available,30,700,'DM, Arial, sans-serif');ctx.fillRect(x,89,available,2);
 const top=wide?160:Math.round(h*(p.financial?.31:.41));
 ctx.fillStyle='#c8dee5';fit(ctx,(games[p.kind]+(p.match?' · '+themeOf(p.match.config.theme).name:'')).toUpperCase(),x,top,available,28,700,'DM, Arial, sans-serif');
 ctx.fillStyle=gold;fit(ctx,p.title,x,top+58,available,52,700,'Barlow, Arial, sans-serif');ctx.fillStyle='#fff9ed';fit(ctx,p.hero,x,top+128,available,76,700,'Barlow, Arial, sans-serif');
 ctx.fillStyle=gold;fit(ctx,p.value,x,top+207,available,84,700,'Barlow, Arial, sans-serif');ctx.fillStyle='#b6cbd2';fit(ctx,p.caption,x,top+245,available,25,600,'DM, Arial, sans-serif');
 const start=top+(p.assetParts?325:285),bottom=h-115,rowH=(bottom-start)/Math.max(1,p.rows.length);
 if(p.assetParts){const total=p.assetParts.reduce((a,b)=>a+Math.max(0,b),0)||1;let bx=x;for(const [i,v] of p.assetParts.entries()){const bw=available*Math.max(0,v)/total;ctx.fillStyle=['#72cfad','#eac679','#71b7e8'][i];ctx.fillRect(bx,top+268,bw,12);bx+=bw}ctx.fillStyle='#a8bdc5';fit(ctx,'CASH  ·  PROPERTY  ·  BUILDINGS',x,top+302,available,22,500,'DM, Arial, sans-serif')}
 for(const [i,r] of p.rows.entries()){const y=start+i*rowH;ctx.strokeStyle='#b0c9d137';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(right,y);ctx.stroke();ctx.fillStyle=r.accent?gold:'#e6eef1';ctx.textAlign='left';fit(ctx,r.label,x,y+rowH*.67,available*.52,Math.min(p.financial?40:52,rowH*.50),r.accent?700:500,'DM, Arial, sans-serif');ctx.textAlign='right';fit(ctx,r.value,right,y+rowH*.67,available*.44,Math.min(p.financial?42:52,rowH*.50),700,'DM, Arial, sans-serif')}
 ctx.textAlign='left';ctx.fillStyle=gold;ctx.fillRect(x,h-81,available,2);ctx.fillStyle='#c8dee5';fit(ctx,p.footer,x,h-43,available,24,600,'DM, Arial, sans-serif');
 const blob=await new Promise<Blob>((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('JPEG export failed')),'image/jpeg',.94));return new File([blob],p.name+'-'+format+'.jpg',{type:'image/jpeg'});
}
export function downloadPoster(file:File){const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}
