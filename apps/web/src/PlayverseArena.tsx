import React from 'react';
import {arrows,cueColors,directionOrder,type Gesture,type MotionRound} from '../../../packages/games/playverse-motion';
import type {MotionCue,MotionGameId,MotionDirection} from '../../../packages/games/motion';
const lead=2.8;
const cls=(d:MotionDirection)=>'pv-dir-'+d;
const xy:Record<MotionDirection,[number,number]>={left:[22,48],right:[78,48],up:[50,23],down:[50,75]};
const pct=(x:number)=>x+'%';
export function LiveProp({mode,pose}:{mode:MotionGameId;pose:Gesture}){
 if(mode==='rhythm')return <div className="pv-tilt-device" style={{transform:'rotate('+pose.x*28+'deg) translateY('+pose.y*18+'px)'}}><span/><i/></div>;
 if(mode==='saber')return <div className={'pv-runtime-blade'+(pose.swing?' pv-runtime-swing':'')} style={{transform:'translate('+pose.x*16+'vw, '+pose.y*14+'vh) rotate('+(-12+pose.x*72+pose.y*35)+'deg)'}} aria-label="Energy blade"><i/><b/></div>;
 return <img className={'pv-prop '+('pv-instrument')+(pose.swing||pose.shake?' pv-action':'')} src={'/playverse/'+'instrument'+'.webp'} alt="" draggable={false} style={{transform:'translateX('+pose.x*22+'%) rotate('+pose.x*12+'deg)'}}/>
}
export function DirectionTargets({active,pose,guide=true}:{active:MotionDirection|null;pose:Gesture;guide?:boolean}){
 return <div className="pv-direction-cross">{directionOrder.map(d=><span key={d} className={'pv-direction '+cls(d)+(active===d?' pv-lit':'')+(pose.held===d||pose.direction===d?' pv-detected':'')} style={{'--cue':cueColors[d]} as React.CSSProperties}>{guide?arrows[d]:''}</span>)}</div>
}
function Note({cue,time,bpm,mode,guide}:{cue:MotionCue;time:number;bpm:number;mode:MotionGameId;guide:boolean}){
 // Perspective: far notes are smaller, while the head of a long note reaches the same hit line as a tap.
 const progress=(cue.at-time)/lead,tail=(cue.at+cue.holdBeats*60/bpm-time)/lead;
 const pos=(p:number)=>100-Math.min(1.05,Math.max(0,p))*100;
 const y=pos(progress),tailY=pos(tail);
 return <div className="pv-note-group" style={{'--cue':cueColors[cue.direction]} as React.CSSProperties}>
 {cue.holdBeats>0&&<span className="pv-hold" style={{top:pct(tailY),height:pct(Math.max(0,y-tailY))}}/>}
 <span className="pv-note" style={{top:pct(y),transform:'translate(-50%,-50%) scale('+(.55+.45*y/100)+')'}}>{mode==='angklung'?'♫':guide?arrows[cue.direction]:''}</span>
 </div>
}
export function PlayverseArena({mode,round,time,pose,bpm,guide=true}:{mode:MotionGameId;round:MotionRound;time:number;pose:Gesture;bpm:number;guide?:boolean}){
 const visible=round.cues.filter(c=>!round.outcomes.has(c.id)&&c.at-time<=lead&&c.at+c.holdBeats*60/bpm-time>=-.5);
 const recent=[...round.outcomes.values()].filter(o=>time-o.time<.55&&o.grade!=='miss');
 if(mode==='saber')return <div className="pv-saber-field" aria-label="Crystal arena">
 {visible.map(c=>{const d=Math.max(0,Math.min(1,1-(c.at-time)/lead)),[x,y]=xy[c.direction];return <div className="pv-crystal" key={c.id} style={{left:pct(50+(x-50)*d),top:pct(49+(y-49)*d),transform:'translate(-50%,-50%) scale('+(.22+d*.96)+')','--cue':cueColors[c.direction]} as React.CSSProperties}><i/><b>{arrows[c.direction]}</b></div>})}
 {recent.map(o=><div className="pv-shards" key={o.cue.id} style={{left:pct(xy[o.cue.direction][0]),top:pct(xy[o.cue.direction][1]),'--cue':cueColors[o.cue.direction]} as React.CSSProperties}><b className="pv-slash-streak" style={{'--slash-angle':(['up','down'].includes(o.cue.direction)?90:0)+'deg'} as React.CSSProperties}/>{Array.from({length:8},(_,i)=><i key={i} style={{'--angle':i*45+'deg'} as React.CSSProperties}/>)}</div>)}
 <div className="pv-arena-prop"><LiveProp mode={mode} pose={pose}/></div></div>;
 const lanes=mode==='angklung'?(['left'] as MotionDirection[]):directionOrder;
 return <div className={'pv-lanes '+(mode==='angklung'?'pv-single-lane':'')} aria-label="Music note lanes">
 {lanes.map(d=><div key={d} className="pv-lane" style={{'--cue':cueColors[d]} as React.CSSProperties}>
 {visible.filter(c=>mode==='angklung'||c.direction===d).map(c=><Note key={c.id} cue={c} time={time} bpm={bpm} mode={mode} guide={guide}/>)}
 <div className={'pv-hit-target '+((mode==='angklung'?pose.shake:pose.held===d)?'pv-hit-active':'')}>{mode==='angklung'?'♫':guide?arrows[d]:''}</div>
 </div>)}
 <i className="pv-hit-line"/>
 {mode==='angklung'&&<div className="pv-orchestra-prop"><LiveProp mode={mode} pose={pose}/></div>}
 </div>
}
