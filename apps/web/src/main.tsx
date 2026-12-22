import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {type GameId,type ThemeId,type State,type Config,type Action} from '../../../packages/game-core/types';
import {createGame,applyAction,legalMoves,randomDice} from '../../../packages/game-core/engine';
import {themes,themeOf,games} from '../../../packages/engines/themes';
import {drawBoard,piecePositions,playerColor} from '../../../packages/engines/board-render';
import {boardSize,propertyTiles} from '../../../packages/games/boards';
import {mountScene,type CameraMemory} from '../../../packages/engines/scene';
import {save,load} from '../../../packages/persistence/save';
import './style.css';

const gameIds:GameId[]=['ludo','snakes','property'];
const defaultTheme:Record<GameId,ThemeId>={ludo:'royal',snakes:'jungle',property:'indonesia'};
function Dice({n}:{n:number}){const pattern:Record<number,number[]>={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};return <span className="die" aria-label={'Die '+n}>{Array.from({length:9},(_,i)=><i key={i} className={pattern[n]?.includes(i)?'pip':'empty'}/>)}</span>}
function GameBoard({state,view,onMove,onFallback,reset}:{state:State;view:'2D'|'3D';onMove:(i:number)=>void;onFallback:()=>void;reset:number}){
 const canvas=useRef<HTMLCanvasElement>(null),host=useRef<HTMLDivElement>(null);const memory=useRef<CameraMemory|null>(null),lastReset=useRef(reset);const moveRef=useRef(onMove);moveRef.current=onMove;
 useEffect(()=>{if(view==='2D'&&canvas.current)drawBoard(canvas.current,state);if(view==='3D'&&host.current){if(lastReset.current!==reset){memory.current=null;lastReset.current=reset}try{return mountScene(host.current,state,(p,i)=>{if(p===state.active)moveRef.current(i)},memory)}catch(e){console.warn(e);onFallback()}}},[state,view,reset]);
 return <div className={'board-stage '+(view==='3D'?'three':'flat')}>{view==='3D'?<div ref={host} className="scene"/>:<canvas ref={canvas} width={1200} height={1200} aria-label="Interactive game board" onClick={e=>{const rect=e.currentTarget.getBoundingClientRect(),n=boardSize(state.config.game),x=(e.clientX-rect.left)/rect.width*n-.5,y=(e.clientY-rect.top)/rect.height*n-.5;const p=piecePositions(state).filter(p=>p.player===state.active).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(p&&Math.hypot(p.x-x,p.y-y)<.7)onMove(p.piece)}}/>}</div>
}
function App(){
 const [screen,setScreen]=useState<'lobby'|'setup'|'game'>('lobby');
 const [game,setGame]=useState<GameId>('ludo'),[theme,setTheme]=useState<ThemeId>('royal'),[players,setPlayers]=useState(4),[mode,setMode]=useState<'local'|'ai'>('ai'),[view,setView]=useState<'2D'|'3D'>('3D'),[cycles,setCycles]=useState(1);
 const [state,setState]=useState<State|null>(null),[saved,setSaved]=useState<State|undefined>(),[settings,setSettings]=useState(false),[history,setHistory]=useState(false),[rolling,setRolling]=useState(false),[reset,setReset]=useState(0),[notice,setNotice]=useState(''),[sound,setSound]=useState(true);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null),audio=useRef<AudioContext|null>(null);
 useEffect(()=>{load().then(setSaved).catch(()=>setNotice('Saved games unavailable in this browser.'));return()=>{if(timer.current)clearTimeout(timer.current)}},[]);
 useEffect(()=>{if(state){setSaved(state);save(state).catch(()=>setNotice('Unable to save locally.'))}},[state]);
 const tone=()=>{if(!sound)return;try{const a=audio.current??new AudioContext();audio.current=a;void a.resume();const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(380,a.currentTime);o.frequency.exponentialRampToValueAtTime(160,a.currentTime+.12);g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.15);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.16)}catch{}};
 const dispatch=(a:Action)=>{setState(s=>s?applyAction(s,a):s);tone()};
 const roll=()=>{if(!state||state.phase!=='roll'||rolling)return;const dice=randomDice(state);setRolling(true);tone();timer.current=setTimeout(()=>{setState(s=>s?applyAction(s,{type:'roll',dice}):s);setRolling(false)},420)};
 useEffect(()=>{if(!state||screen!=='game'||!state.players[state.active].bot||rolling||settings||history)return;const id=setTimeout(()=>{if(state.phase==='roll')roll();else if(state.phase==='select'){const m=legalMoves(state);if(m.length)dispatch({type:'move',piece:m[0]})}else if(state.phase==='buy')dispatch({type:'buy',accept:state.players[state.active].cash>500})},620);return()=>clearTimeout(id)},[state,screen,rolling,settings,history]);
 const choose=(g:GameId)=>{setGame(g);setTheme(defaultTheme[g]);setPlayers(4);setScreen('setup')};
 const start=()=>{if(timer.current)clearTimeout(timer.current);setRolling(false);setHistory(false);setNotice('');setState(createGame({game,theme,players,mode,view,purchaseCycles:cycles}));setScreen('game')};
 const resume=()=>{if(saved){setState(saved);setView(saved.config.view);setScreen('game')}};
 useEffect(()=>{if(screen==='game'&&state&&state.config.view!==view)setState(s=>s?{...s,config:{...s.config,view}}:s)},[screen,view,state?.config.view]);
 const back=()=>{if(timer.current)clearTimeout(timer.current);setRolling(false);setScreen('lobby');setHistory(false)};
 const activeTheme=themeOf(screen==='game'&&state?state.config.theme:theme);const p=state?.players[state.active];
 const canAct=!!state&&!p?.bot&&!rolling;
 const move=(i:number)=>{if(canAct&&state?.phase==='select'&&legalMoves(state).includes(i))dispatch({type:'move',piece:i})};
 let pending=state&&state.pending!==null?propertyTiles(state.config.theme)[state.pending]:null;
 return <main className={'app '+screen+' theme-'+activeTheme.id} style={{'--theme-accent':activeTheme.accent,'--theme-dark':activeTheme.dark,'--theme-ground':activeTheme.ground,'--theme-sky':activeTheme.sky} as React.CSSProperties}>
 {screen==='lobby'&&<><header className="lobby-header"><div className="brand">BOARD<span>VERSE</span><small>TABLETOP WORLDS</small></div><button className="icon-carved" onClick={()=>setSettings(true)} aria-label="Settings">⚙</button></header>
 <section className="world-picker" aria-label="Select game">
 <div className="world-art" aria-hidden="true"/>
 {gameIds.map((g,i)=><button key={g} className={'world-gate gate-'+g} onClick={()=>choose(g)}><span className="world-name">{games[g].name}</span><small>{games[g].desc}</small><span className="world-arrow">▶</span></button>)}
 </section><footer className="lobby-foot">{saved&&saved.phase!=='done'?<button className="carved secondary" onClick={resume}>↻ Continue Match</button>:<span/>}<span className="build-stamp">FOUNDATION BUILD · 0.1.0</span></footer></>}
 {screen==='setup'&&<><header className="page-header"><button className="icon-carved" onClick={back} aria-label="Back">‹</button><h1>{games[game].name}</h1><button className="icon-carved" onClick={()=>setSettings(true)} aria-label="Settings">⚙</button></header>
 <div className="setup-layout"><section className={'theme-preview preview-'+game}><div className="preview-art"/><div className="preview-caption"><h2>{activeTheme.name}</h2><p>{activeTheme.sub}</p></div></section>
 <section className="setup-scroll parchment"><h2>Prepare the table</h2><label>Play mode</label><div className="choice-row">{(['ai','local'] as const).map(v=><button key={v} className={mode===v?'chosen':''} onClick={()=>setMode(v)}>{v==='ai'?'🤖  vs AI':'Local Multiplayer'}</button>)}</div>
 <label>Players</label><div className="choice-row">{Array.from({length:games[game].max-1},(_,i)=>i+2).map(n=><button key={n} className={n===players?'chosen':''} onClick={()=>setPlayers(n)}>{n}</button>)}</div>
 <label>World theme</label><div className="theme-options">{themes.filter(t=>t.game===game).map(t=><button key={t.id} className={theme===t.id?'chosen':''} style={{'--swatch':t.ground} as React.CSSProperties} onClick={()=>setTheme(t.id)}><span className="theme-swatch"/>{t.name}</button>)}</div>
 <label>View</label><div className="choice-row">{(['2D','3D'] as const).map(v=><button key={v} className={view===v?'chosen':''} onClick={()=>setView(v)}>{v}</button>)}</div>
 {game==='property'&&<><label>Purchase after board cycles</label><div className="choice-row">{[0,1,2].map(n=><button key={n} className={cycles===n?'chosen':''} onClick={()=>setCycles(n)}>{n===0?'Immediate':n}</button>)}</div><p className="hint">Economy prototype: purchase, rent and cycle income. Full card, auction, and development rules follow in JOB 03.</p></>}
 <p className="hint">Foundation ruleset · local play. Online rooms and additional rule modes are not enabled in this build.</p>
 <button className="carved play" onClick={start}>▶  Start Game</button></section></div></>}
 {screen==='game'&&state&&<><header className="game-header"><button className="icon-carved" onClick={back} aria-label="Return to lobby">‹</button><div className="game-name"><strong>{games[state.config.game].name}</strong><small>{activeTheme.name}</small></div><div className="view-switch"><button className={view==='2D'?'chosen':''} onClick={()=>setView('2D')}>2D</button><button className={view==='3D'?'chosen':''} onClick={()=>setView('3D')}>3D</button></div><button className="icon-carved" title="Reset camera" onClick={()=>setReset(n=>n+1)}>↻</button><button className="icon-carved" onClick={()=>setSettings(true)} aria-label="Settings">⚙</button></header>
 <div className="player-rail">{state.players.map(pl=><div key={pl.id} className={'player-ticket '+(pl.id===state.active?'active':'')} style={{'--player-color':playerColor(state,pl.id)} as React.CSSProperties}><span className="token-avatar">{pl.bot?'♟':pl.name[0]}</span><div><strong>{pl.name}</strong><small>{state.config.game==='property'?pl.cash+' CR':state.config.game==='snakes'?'Square '+pl.pieces[0]:pl.pieces.filter(n=>n===56).length+' / 4 Home'}</small></div>{pl.id===state.active&&<span className="turn-arrow">◀</span>}</div>)}</div>
 <section className="play-area"><GameBoard key={state.config.game+state.config.theme} state={state} view={view} onMove={move} onFallback={()=>{setView('2D');setNotice('3D unavailable. Switched to 2D.')}} reset={reset}/>{pending&&state.phase==='buy'&&<aside className="property-deed parchment"><small>PROPERTY DEED</small><h2>{pending.name}</h2><strong>{pending.price} CR</strong><p>{p?.name} may purchase this property.</p><div className="choice-row"><button disabled={!canAct} onClick={()=>dispatch({type:'buy',accept:false})}>Decline</button><button className="chosen" disabled={!canAct} onClick={()=>dispatch({type:'buy',accept:true})}>Purchase</button></div></aside>}
 {state.phase==='done'&&<aside className="property-deed parchment"><small>VICTORY</small><h2>{state.players[state.winner!].name} wins!</h2><button className="carved" onClick={back}>Return to lobby</button></aside>}</section>
 <footer className="game-toolbar"><button className="icon-carved history-button" onClick={()=>setHistory(!history)} title="Match history">☰</button><div className="turn-info"><strong>{state.phase==='done'?'Match complete':p?.name+(p?.bot?' is thinking…':"'s turn")}</strong><small>{state.phase==='select'?'Choose a highlighted legal piece':state.phase==='buy'?'Purchase decision':state.log[0]}</small></div>
 {state.phase==='select'&&canAct&&<div className="piece-buttons">{legalMoves(state).map(i=><button className="mini-token" key={i} onClick={()=>move(i)} aria-label={'Move piece '+(i+1)}>{i+1}</button>)}</div>}
 <button className={'roll-control '+(rolling?'rolling':'')} disabled={!canAct||state.phase!=='roll'} onClick={roll}><span className="dice-set">{Array.from({length:state.config.game==='property'?2:1},(_,i)=><Dice key={i} n={state.dice[i]??6}/>)}</span><strong>ROLL</strong></button></footer>
 {history&&<aside className="history-sheet parchment"><button className="close" onClick={()=>setHistory(false)}>×</button><h2>Match history</h2>{state.log.map((v,i)=><p key={i}>{v}</p>)}</aside>}</>}
 {notice&&<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
 {settings&&<div className="modal-shade"><section className="settings parchment"><button className="close" onClick={()=>setSettings(false)}>×</button><h2>Settings</h2><label>Board view</label><div className="choice-row">{(['2D','3D'] as const).map(v=><button key={v} className={v===view?'chosen':''} onClick={()=>setView(v)}>{v}</button>)}</div><label className="sound-line"><span>Sound effects</span><input type="checkbox" checked={sound} onChange={e=>setSound(e.target.checked)}/></label><p className="hint">Foundation build · game rules are fixed for the active match.</p><button className="carved" onClick={()=>setSettings(false)}>Done</button></section></div>}
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>);
if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(console.warn));
