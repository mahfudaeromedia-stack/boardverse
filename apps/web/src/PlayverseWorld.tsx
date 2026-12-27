import React from 'react';
import {gameNames} from '../../../packages/games/playverse-motion';
import type {MotionGameId} from '../../../packages/games/motion';
export function WorldMenu({mode,onClassic,onMotion,onChoose,onBack,onSettings,onFullscreen,onLab}:{mode:'home'|'lobby';onClassic?:()=>void;onMotion?:()=>void;onChoose?:(game:MotionGameId)=>void;onBack?:()=>void;onSettings:()=>void;onFullscreen:()=>void;onLab?:()=>void}){
 return <section className={'pv-portal-world '+mode}>
 <header><div>{mode==='lobby'&&<button onClick={onBack} aria-label="Back">‹</button>}<img src="/playverse/logo.webp" alt="Playverse"/></div><nav><button onClick={onFullscreen} aria-label="Fullscreen">⛶</button><button onClick={onSettings} aria-label="Settings">⚙</button></nav></header>
 <div className="pv-spatial-portals">{mode==='home'?<><button style={{backgroundImage:'url(/posters/ludo.webp)'}} onClick={onClassic}><span>Classic Games</span></button><button style={{backgroundImage:'url(/posters/rhythm.webp)'}} onClick={onMotion}><span>Motion Games</span></button></>:(['rhythm','saber','angklung'] as const).map(m=><button key={m} style={{backgroundImage:'url(/posters/'+m+'.webp)'}} onClick={()=>onChoose?.(m)}><span>{gameNames[m]}</span><small>Play prototype →</small></button>)}</div>
 {mode==='lobby'&&<button className="pv-lab-entry" onClick={onLab}>Motion Lab · Foundation test →</button>}
 </section>
}
