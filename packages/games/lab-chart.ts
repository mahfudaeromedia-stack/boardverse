import type {MotionCue,MotionGameId,MotionDirection} from './motion';
// Original 25-second Sound track. Spectral-flux peaks measured at 0.971, 1.973,
// 2.971... Strong kick transients ~27 ms before integer seconds; authored phrase map.
const sequence:MotionDirection[]=['left','right','up','down','left','up','right','down','right','left','up','down'];
export function labChart(mode:MotionGameId):MotionCue[]{
 const times=[1.973,3.973,5.973,7.973,10.971,12.971,14.971,16.971,19.472,20.971,22.971];
 return times.map((at,id)=>({id,beat:Math.round(at*2),at,direction:sequence[id],holdBeats:mode!=='saber'&&(id===3||id===7)?2:0,instrument:mode==='angklung'?'Angklung':'',inputWindowMs:380}));
}
