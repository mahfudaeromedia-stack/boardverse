export type MotionGameId='rhythm'|'saber'|'angklung';
export type MotionDirection='left'|'right'|'up'|'down';
export type MotionCue={id:number;beat:number;at:number;direction:MotionDirection;holdBeats:0|4;instrument:string};
export type MotionGrade='perfect'|'good'|'miss';

export const motionBpm:Record<MotionGameId,number>={rhythm:128,saber:142,angklung:126};
const patterns:Record<MotionGameId,MotionDirection[]>={
 rhythm:['left','up','right','down','left','right','up','down','right','up','left','down','up','right','down','left'],
 saber:['left','right','up','down','right','left','down','up','left','down','right','up','down','right','up','left'],
 angklung:['left','right','up','left','down','right','up','down','right','left','down','up','left','up','right','down']
};
const instruments:Record<MotionDirection,string>={left:'Angklung rendah',right:'Angklung tinggi',up:'Kendang',down:'Gong'};

export function motionBeatMap(mode:MotionGameId,duration=60):MotionCue[]{
 const beatSeconds=60/motionBpm[mode],firstBeat=6,spacing=2,total=Math.floor(duration/beatSeconds);
 const cues:MotionCue[]=[];
 for(let beat=firstBeat,index=0;beat<total-1;beat+=spacing,index++){
  const holdBeats=(index>0&&index%10===7)?4:0;
  cues.push({id:index,beat,at:beat*beatSeconds,direction:patterns[mode][index%patterns[mode].length],holdBeats,instrument:instruments[patterns[mode][index%patterns[mode].length]]});
 }
 return cues;
}

export function classifyMotion(dx:number,dy:number,threshold=.075):MotionDirection|null{
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<threshold)return null;
 if(Math.abs(dx)>Math.abs(dy))return dx<0?'left':'right';
 return dy<0?'up':'down';
}

export function gradeMotionCue(cue:MotionCue,direction:MotionDirection|null,offsetMs:number,heldMs=0,bpm=120):MotionGrade{
 if(direction!==cue.direction||Math.abs(offsetMs)>380)return 'miss';
 if(cue.holdBeats>0&&heldMs<(cue.holdBeats*60_000/bpm)*.78)return 'miss';
 return Math.abs(offsetMs)<=155?'perfect':'good';
}
