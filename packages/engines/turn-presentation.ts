import type {Action,State} from '../game-core/types';
import {sum} from '../game-core/engine';
import {ladders,snakes,propertyTiles} from '../games/boards';
export type TurnStep={player:number;piece:number;position:number;message:string;kind:'step'|'ladder'|'snake'|'capture';duration:number};
export function planTurn(before:State,action:Action,after:State):TurnStep[]{
 if(before===after)return [];
 const player=before.active,p=before.players[player],game=before.config.game,steps:TurnStep[]=[];
 const add=(piece:number,position:number,message:string,kind:TurnStep['kind']='step',duration=390)=>steps.push({player,piece,position,message,kind,duration});
 if(game==='property'){for(const [i,pos] of (after.travel??[]).entries())add(0,pos,propertyTiles(before.config.theme)[pos].name,'step',350);return steps}
 if(action.type==='roll'&&game!=='ludo'){
  const d=sum(action.dice),old=p.pieces[0];
  if(game==='snakes'&&old+d>100)return [];
  for(let i=1;i<=d;i++){const pos=old+i;add(0,pos,`Langkah ${i}/${d} · ${game==='snakes'?'Petak '+pos:propertyTiles(before.config.theme)[pos].name}`)}
  if(game==='snakes'){const landed=old+d,target=ladders[landed]??snakes[landed];if(target!==undefined)add(0,target,`${target>landed?'Naik tangga':'Turun ular'} · ${landed} → ${target}`,target>landed?'ladder':'snake',1800)}
 }
 if(action.type==='move'&&game==='ludo'){
  const old=p.pieces[action.piece],d=sum(before.dice);
  if(old<0)add(action.piece,0,'Keluar dari rumah dengan angka enam', 'step',550);
  else for(let i=1;i<=d;i++)add(action.piece,old+i,`Pion ${action.piece+1} · langkah ${i}/${d}`);
  for(const q of before.players)if(q.id!==player)q.pieces.forEach((v,i)=>{if(v>=0&&after.players[q.id].pieces[i]<0)steps.push({player:q.id,piece:i,position:-1,message:`Pion ${q.name} kembali ke rumah`,kind:'capture',duration:680})});
 }
 return steps;
}
export function applyVisualStep(state:State,step:TurnStep):State{
 return {...state,players:state.players.map(p=>p.id===step.player?{...p,pieces:p.pieces.map((v,i)=>i===step.piece?step.position:v)}:p)};
}
