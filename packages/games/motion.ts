export type MotionGameId='rhythm'|'saber'|'angklung';
export type MotionDirection='left'|'right'|'up'|'down';
export type MotionLevel=1|2|3|4;
export type MotionCue={id:number;beat:number;at:number;direction:MotionDirection;holdBeats:0|2|4|6;instrument:string;inputWindowMs:number};
export type MotionGrade='perfect'|'good'|'miss';

export const motionBpm:Record<MotionGameId,number>={rhythm:128,saber:142,angklung:126};
export const motionTracks:Record<MotionGameId,Record<MotionLevel,{title:string;bpm:number;src:string}>>={
 rhythm:{1:{title:'Langkah Ceria',bpm:92,src:'/audio/motion-rhythm-l1.mp3'},2:{title:'Warna Berpacu',bpm:110,src:'/audio/motion-rhythm-l2.mp3'},3:{title:'Neon Steps',bpm:128,src:'/audio/motion-rhythm.mp3'},4:{title:'Langit Sprint',bpm:154,src:'/audio/motion-rhythm-l4.mp3'}},
 saber:{1:{title:'Latihan Penjaga',bpm:96,src:'/audio/motion-saber-l1.mp3'},2:{title:'Neon Guard',bpm:116,src:'/audio/motion-saber-l2.mp3'},3:{title:'Starforge',bpm:142,src:'/audio/motion-saber.mp3'},4:{title:'Serbu Bintang',bpm:158,src:'/audio/motion-saber-l4.mp3'}},
 angklung:{1:{title:'Bambu Bersemi',bpm:92,src:'/audio/motion-angklung-l1.mp3'},2:{title:'Pesta Warna',bpm:112,src:'/audio/motion-angklung-l2.mp3'},3:{title:'Orkes Nusantara',bpm:126,src:'/audio/motion-angklung.mp3'},4:{title:'Pesta Nusantara',bpm:152,src:'/audio/motion-angklung-l4.mp3'}}
};
export const motionLeadSeconds=2.15;
const difficulty:Record<MotionLevel,{spacing:number;holdEvery:number;holdBeats:0|2|4|6;window:number}>={1:{spacing:4,holdEvery:0,holdBeats:0,window:520},2:{spacing:3,holdEvery:8,holdBeats:2,window:460},3:{spacing:2,holdEvery:10,holdBeats:4,window:380},4:{spacing:2,holdEvery:8,holdBeats:6,window:320}};
const patterns:Record<MotionGameId,MotionDirection[]>={
 rhythm:['left','up','right','down','left','right','up','down','right','up','left','down','up','right','down','left'],
 saber:['left','right','up','down','right','left','down','up','left','down','right','up','down','right','up','left'],
 angklung:['left','right','up','left','down','right','up','down','right','left','down','up','left','up','right','down']
};
const instruments:Record<MotionDirection,string>={left:'Angklung rendah',right:'Angklung tinggi',up:'Kendang',down:'Gong'};

export function motionBeatMap(mode:MotionGameId,duration=60,level:MotionLevel=3):MotionCue[]{
 const config=difficulty[level],beatSeconds=60/motionTracks[mode][level].bpm,firstBeat=4,total=Math.floor(duration/beatSeconds);
 const cues:MotionCue[]=[];
 for(let beat=firstBeat,index=0;beat<total-1;index++){
  const holdBeats=config.holdEvery&&index>0&&index%config.holdEvery===config.holdEvery-3?config.holdBeats:0,direction=patterns[mode][index%patterns[mode].length];
  cues.push({id:index,beat,at:beat*beatSeconds,direction,holdBeats,instrument:instruments[direction],inputWindowMs:config.window});
  beat+=config.spacing+holdBeats;
 }
 return cues;
}

export function classifyMotion(dx:number,dy:number,threshold=.075):MotionDirection|null{
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<threshold)return null;
 if(Math.abs(dx)>Math.abs(dy))return dx<0?'left':'right';
 return dy<0?'up':'down';
}

export function gradeMotionCue(cue:MotionCue,direction:MotionDirection|null,offsetMs:number,heldMs=0,bpm=120):MotionGrade{
 if(direction!==cue.direction||Math.abs(offsetMs)>cue.inputWindowMs)return 'miss';
 if(cue.holdBeats>0&&heldMs<(cue.holdBeats*60_000/bpm)*.78)return 'miss';
 return Math.abs(offsetMs)<=Math.min(230,cue.inputWindowMs*.42)?'perfect':'good';
}
