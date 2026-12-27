import type {State,Action} from './types';
import type {Transaction} from './wallet';
export function transactionEffect(t:Transaction){
 if(/Pembangunan/.test(t.reason))return 'build' as const;
 if(t.from===null)return 'income' as const;
 if(/pajak|denda|Pembayaran|Biaya keluar|Pelanggaran|tilang/i.test(t.reason))return 'penalty' as const;
 return 'payment' as const;
}
export function landingEffects(before:State,action:Action,after:State){
 const effects:('launch'|'finish'|'chance'|'fund'|'jail'|'release'|'bankrupt'|'penalty'|'six')[]=[];
 if(before.config.game==='ludo'&&action.type==='roll'&&action.dice[0]===6)effects.push('six');
 if(before.config.game==='ludo'&&action.type==='move'){
 const a=before.players[before.active],b=after.players[before.active];
 if(a.pieces[action.piece]<0&&b.pieces[action.piece]===0)effects.push('launch');
 if(a.pieces[action.piece]!==56&&b.pieces[action.piece]===56)effects.push('finish');
 }
 if(after.card&&(before.card?.index!==after.card.index||before.card?.deck!==after.card.deck))effects.push(after.card.deck==='chance'?'chance':'fund');
 if(before.config.game==='property'){
 const a=before.players[before.active],b=after.players[before.active];
 if(!a.jailed&&b.jailed)effects.push('jail');if(a.jailed&&!b.jailed)effects.push('release');if(!a.bankrupt&&b.bankrupt)effects.push('bankrupt');
 if(after.phase==='debt'&&before.phase!=='debt')effects.push('penalty');
 }
 return effects;
}
