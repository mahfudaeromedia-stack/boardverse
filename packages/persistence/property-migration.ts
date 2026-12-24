import type {State} from '../game-core/types';
import {propertyLayoutSwaps} from '../games/boards';
import {walletFor} from '../game-core/wallet';
export function migratePropertySave(input:State):State{
 if(input.config.game!=='property')return input;
 const s=structuredClone(input);
 if(s.config.layoutVersion!==2){const remap=(n:number)=>{for(const [a,b] of propertyLayoutSwaps){if(n===a)return b;if(n===b)return a}return n};const map=<V>(r:Record<number,V>|undefined)=>Object.fromEntries(Object.entries(r??{}).map(([k,v])=>[remap(+k),v]));
 s.owners=map(s.owners);s.buildings=map(s.buildings);s.mortgages=map(s.mortgages);for(const p of s.players)p.pieces=p.pieces.map(remap);if(s.pending!==null)s.pending=remap(s.pending);if(s.auction)s.auction.tile=remap(s.auction.tile);if(s.debt?.tile!==undefined)s.debt.tile=remap(s.debt.tile);s.travel=[];s.transactions=[];s.config.layoutVersion=2;s.log=['Papan diperbarui: kepemilikan dan posisi dipertahankan berdasarkan identitas petak.',...s.log].slice(0,100)}
 for(const p of s.players)p.wallet=walletFor(p);
 return s;
}
