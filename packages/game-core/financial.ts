import type {State} from './types';
import type {Transaction} from './wallet';
import {propertyTiles} from '../games/boards';
export type LedgerEntry=Transaction & {turn:number};
export type WorthPoint={turn:number;values:number[]};
export function holdings(s:State,id:number){
 const tiles=propertyTiles(s.config.theme);
 let property=0,buildings=0,debt=0;
 const portfolio=tiles.flatMap((t,i)=>{
  if(s.owners[i]!==id)return [];
  const price=t.price??0,units=s.buildings?.[i]??0,construction=units*Math.floor(price/2),mortgage=s.mortgages?.[i]?Math.floor(price/2):0;
  property+=price;buildings+=construction;debt+=mortgage;
  return [{tile:i,name:t.name,price,units,construction,mortgage}];
 });
 if(s.active===id&&s.debt)debt+=s.debt.amount;
 const cash=s.players[id].cash;
 return {cash,property,buildings,debt,netWorth:cash+property+buildings-debt,portfolio};
}
export function financialRanking(s:State){
 return s.players.map(p=>p.id).sort((a,b)=>{
  const pa=s.players[a],pb=s.players[b];
  if(!!pa.bankrupt!==!!pb.bankrupt)return pa.bankrupt?1:-1;
  if(pa.bankrupt&&pb.bankrupt)return (s.eliminations?.indexOf(b)??-1)-(s.eliminations?.indexOf(a)??-1)||a-b;
  return holdings(s,b).netWorth-holdings(s,a).netWorth||a-b;
 });
}
export function operatingCategory(t:Transaction){
 const r=t.reason;
 if(/^(Pembelian|Pembangunan|Penjualan|Gadai|Penebusan|Perdagangan)/.test(r))return 'capital';
 if(r.startsWith('Sewa'))return 'rent';
 if(r.startsWith('Pendapatan putaran'))return 'start';
 if(/Pembayaran|pajak|penjara|denda/i.test(r))return 'penalty';
 return 'other';
}
export function recordFinance(before:State,after:State){
 const legacy=before.ledger===undefined;
 after.ledgerComplete=legacy?false:before.ledgerComplete!==false;
 after.ledger=[...(before.ledger??[]),...(after.transactions??[]).map(t=>({...t,turn:before.turn}))];
 after.openingWorth=before.openingWorth??before.players.map(p=>holdings(before,p.id).netWorth);
 const history=before.worthHistory??[{turn:before.turn,values:before.players.map(p=>holdings(before,p.id).netWorth)}];
 const point={turn:after.turn,values:after.players.map(p=>holdings(after,p.id).netWorth)};
 after.worthHistory=[...history];
 if(after.worthHistory.at(-1)?.turn===point.turn)after.worthHistory[after.worthHistory.length-1]=point;else after.worthHistory.push(point);
}
export function financialReport(s:State,id:number){
 const h=holdings(s,id),entries=(s.ledger??[]).filter(t=>t.from===id||t.to===id);
 let rentIncome=0,startIncome=0,otherIncome=0,rentExpense=0,penalties=0,otherExpense=0,cashIn=0,cashOut=0,capitalIn=0,capitalOut=0;
 for(const t of entries){const incoming=t.to===id,c=operatingCategory(t);if(incoming)cashIn+=t.amount;else cashOut+=t.amount;
 if(c==='capital'){if(incoming)capitalIn+=t.amount;else capitalOut+=t.amount;continue}
 if(incoming){if(c==='rent')rentIncome+=t.amount;else if(c==='start')startIncome+=t.amount;else otherIncome+=t.amount}
 else{if(c==='rent')rentExpense+=t.amount;else if(c==='penalty')penalties+=t.amount;else otherExpense+=t.amount}
 }
 const income=rentIncome+startIncome+otherIncome,expense=rentExpense+penalties+otherExpense,profit=income-expense;
 return {...h,entries,rentIncome,startIncome,otherIncome,rentExpense,penalties,otherExpense,income,expense,profit,cashIn,cashOut,capitalIn,capitalOut,complete:s.ledgerComplete===true,wealthChange:h.netWorth-(s.openingWorth?.[id]??h.netWorth),assetAdjustment:h.netWorth-(s.openingWorth?.[id]??h.netWorth)-profit};
}
export function financialAwards(s:State){
 const reports=s.players.map(p=>({id:p.id,...financialReport(s,p.id)}));
 const highest=(metric:(r:typeof reports[number])=>number)=>reports.slice().sort((a,b)=>metric(b)-metric(a)||a.id-b.id)[0];
 const awards=[{name:'Property Tycoon',metric:(r:typeof reports[number])=>r.property+r.buildings},{name:'Rental King',metric:(r:typeof reports[number])=>r.rentIncome},{name:'Master Builder',metric:(r:typeof reports[number])=>r.portfolio.reduce((n,p)=>n+p.units,0)},{name:'Cash Master',metric:(r:typeof reports[number])=>r.cash}];
 const result=awards.filter(a=>s.ledgerComplete||a.name==='Property Tycoon'||a.name==='Cash Master').map(a=>({name:a.name,id:highest(a.metric).id,value:a.metric(highest(a.metric))})).filter(a=>a.value>0);
 if(s.ledgerComplete&&s.worthHistory?.length){const metrics=reports.map(r=>({id:r.id,value:r.netWorth-Math.min(...s.worthHistory!.map(p=>p.values[r.id]))})).sort((a,b)=>b.value-a.value||a.id-b.id);if(metrics[0].value>0)result.push({name:'Comeback Champion',...metrics[0]})}
 return result;
}
