import {useEffect,useRef,type CSSProperties} from 'react';
import {livingScenes,type SceneId,type PortalTarget,type LivingWorld} from '../../../packages/games/living-worlds';
import type {GameId} from '../../../packages/game-core/types';
import type {MotionGameId} from '../../../packages/games/motion';
import './living-worlds.css';
import type {ExpansionGame} from '../../../packages/games/classic-expansion';

import type {SportGameId} from '../../../packages/games/motion-sports';
import type {AdventureId} from '../../../packages/games/motion-adventure';
type WorldMenuProps={mode:SceneId;onWorld?:(world:LivingWorld)=>void;onChoose?:(game:MotionGameId)=>void;onClassicChoose?:(game:GameId)=>void;onClassicWorld?:()=>void;onMore?:()=>void;onPlayground?:()=>void;onStrategy?:()=>void;onSports?:()=>void;onSpin?:()=>void;onAdventure?:()=>void;onDrum?:()=>void;onFighter?:()=>void;onAdventureChoose?:(game:AdventureId)=>void;onSportChoose?:(game:SportGameId)=>void;onExpansionChoose?:(game:ExpansionGame)=>void;onResume?:()=>void;onJoin?:()=>void;onBack?:()=>void;onSettings:()=>void;onFullscreen:()=>void};
export function WorldMenu({mode,onWorld,onChoose,onClassicChoose,onClassicWorld,onMore,onPlayground,onStrategy,onSports,onSpin,onAdventure,onDrum,onFighter,onAdventureChoose,onSportChoose,onExpansionChoose,onResume,onJoin,onBack,onSettings,onFullscreen}:WorldMenuProps){
 const scene=livingScenes[mode],scroll=useRef<HTMLDivElement>(null);const classicHub=['classic','tabletop','playground','strategy'].includes(mode);
 const activate=(id:PortalTarget)=>{if(mode==='home')onWorld?.(id as LivingWorld);else if(mode==='classic')onClassicChoose?.(id as GameId);else if((mode==='tabletop'||mode==='playground'||mode==='strategy'))onExpansionChoose?.(id as ExpansionGame);else if(mode==='sports')onSportChoose?.(id as SportGameId);else if(mode==='adventure')onAdventureChoose?.(id as AdventureId);else if(mode==='motion'&&id==='spin-clash')onSpin?.();else if(mode==='motion'&&id==='sports')onSports?.();else if(mode==='music'&&id==='drum')onDrum?.();else onChoose?.(id as MotionGameId)};
 useEffect(()=>{
  const el=scroll.current;if(!el)return;
  const center=()=>{if(el.scrollWidth>el.clientWidth)el.scrollLeft=(el.scrollWidth-el.clientWidth)/2};
  center();window.addEventListener('resize',center);return()=>window.removeEventListener('resize',center);
 },[mode]);
 return <section className={'living-world living-'+mode} aria-label={scene.title}>
  <div className="living-fill" style={{backgroundImage:'url('+scene.image+')'}} aria-hidden="true"/>
  <div className="living-viewport" ref={scroll} tabIndex={-1}>
   <div className="living-scene">
    <img className="living-art" src={scene.image} draggable={false} alt="" fetchPriority="high"/>
    <div className="living-atmosphere" aria-hidden="true">
      {mode==='home'?<><div className="living-water left"/><div className="living-water right"/><div className="living-falls"/><div className="living-stage-glow"/></>:<><div className="living-light first"/><div className="living-light second"/></>}
    </div>
    <div className="living-portals">
      {scene.portals.map(p=><button key={p.id} className={'living-portal '+(p.sign?'entrance':'attraction')} onClick={()=>activate(p.id)} aria-label={'Enter '+p.name} style={{'--px':p.x+'%','--py':p.y+'%','--pw':p.width+'%','--ph':p.height+'%','--portal-accent':p.accent} as CSSProperties}><span className="living-portal-title">{p.name}</span>{!p.sign&&<span className="living-portal-detail">{p.detail}</span>}<span className="living-enter" aria-hidden="true">→</span></button>)}
    </div>
   </div>
  </div>
  <header className="living-header">
    <div className="living-brand">{mode!=='home'&&<button type="button" className="living-icon" aria-label={mode==='adventure'?'Back to Sports Arena':mode==='sports'?'Back to Motion Arena':classicHub&&mode!=='classic'?'Back to Classic World':'Back to Home'} title={mode==='adventure'?'Back to Sports Arena':mode==='sports'?'Back to Motion Arena':classicHub&&mode!=='classic'?'Back to Classic World':'Back to Home'} onClick={onBack}>‹</button>}<img src="/playverse/logo.webp" alt="Playverse"/>{mode!=='home'&&<h1>{scene.title}</h1>}</div>
    <nav aria-label="Display settings">{mode==='home'&&<small className="living-release">v0.7.6</small>}<button type="button" className="living-icon" onClick={onFullscreen} aria-label="Fullscreen" title="Fullscreen">⛶</button><button type="button" className="living-icon" onClick={onSettings} aria-label="Settings" title="Settings">⚙</button></nav>
  </header>
  {classicHub&&<nav className="living-classic-destinations" aria-label="Classic World destinations">{([['classic','Board Games',onClassicWorld],['tabletop','Tabletop Pavilion',onMore],['playground','Heritage Playground',onPlayground],['strategy','Strategy Garden',onStrategy]] as const).map(([id,name,go])=><button key={id} aria-current={mode===id?'page':undefined} onClick={go} disabled={!go&&mode!==id}>{name}</button>)}</nav>}
  {(mode==='classic'||mode==='sports')&&<div className="living-classic-actions">{onResume&&<button onClick={onResume}>Resume game</button>}{onJoin&&<button onClick={onJoin}>Join room</button>}{mode==='classic'&&<button onClick={()=>{location.href="?classic="}}>Join tabletop room</button>}{onAdventure&&<button onClick={onAdventure}>Adventure Park →</button>}</div>}
  {mode==='adventure'&&<button className="fighter-entrance" onClick={onFighter}>Stickman Fighter <span>›</span></button>}
  <nav className="living-mobile-nav" aria-label={mode==='home'?'Choose a world':'Choose a game'}>{scene.portals.map(p=><button key={p.id} onClick={()=>activate(p.id)} style={{'--portal-accent':p.accent} as CSSProperties}><span>{p.name}</span><span aria-hidden="true">→</span></button>)}</nav>
 </section>
}
