import React,{useEffect,useRef,useState} from 'react';
import {gameNames} from '../../../packages/games/playverse-motion';
import type {MotionGameId} from '../../../packages/games/motion';
export function WorldMenu({mode,onClassic,onMotion,onChoose,onBack,onSettings,onFullscreen}:{mode:'home'|'lobby';onClassic?:()=>void;onMotion?:()=>void;onChoose?:(game:MotionGameId)=>void;onBack?:()=>void;onSettings:()=>void;onFullscreen:()=>void}){
 const [enter,setEnter]=useState(''),timer=useRef<number>(0);useEffect(()=>()=>window.clearTimeout(timer.current),[]);const enterPortal=(where:string,action?:()=>void)=>{if(enter)return;setEnter(where);timer.current=window.setTimeout(()=>action?.(),380)};
 return <section className="pv-world"><div className={'pv-world-frame '+(enter?'pv-enter pv-enter-'+enter:'')}><img src={'/playverse/'+mode+'.webp'} alt={mode==='home'?'Playverse – Classic Games and Motion Games':'Playverse – Motion Games'} draggable={false}/>
 {mode==='home'?<><button className="pv-portal pv-classic" onClick={()=>enterPortal("left",onClassic)} aria-label="Classic Games"/><button className="pv-portal pv-motion" onClick={()=>enterPortal("right",onMotion)} aria-label="Motion Games"/></>:<>{(['rhythm','saber','angklung'] as const).map(m=><button key={m} className={'pv-portal pv-'+m} onClick={()=>enterPortal(m==="rhythm"?"left":m==="angklung"?"right":"center",()=>onChoose?.(m))} aria-label={gameNames[m]}/>)}<button className="pv-menu-icon pv-back" onClick={onBack} aria-label="Back"/></>}
 <button className="pv-menu-icon pv-fs" onClick={onFullscreen} aria-label="Fullscreen"/><button className="pv-menu-icon pv-settings" onClick={onSettings} aria-label="Settings"/>
 <div className="pv-dust" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{left:(i*19+11)%100+'%',top:(i*29+17)%100+'%',animationDelay:-i*.42+'s'}}/>)}</div>
 </div></section>
}
