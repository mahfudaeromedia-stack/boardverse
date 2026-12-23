import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {type GameId,type ThemeId,type State,type Config,type Action} from '../../../packages/game-core/types';
import {createGame,applyAction,legalMoves,randomDice,sum} from '../../../packages/game-core/engine';
import {themes,themeOf,games} from '../../../packages/engines/themes';
import {drawBoard,piecePositions,playerColor,snakeCurve,type Motion} from '../../../packages/engines/board-render';
import {boardSize,propertyTiles} from '../../../packages/games/boards';
import {mountScene,type CameraMemory} from '../../../packages/engines/scene';
import {save,load} from '../../../packages/persistence/save';
import {planTurn,applyVisualStep} from '../../../packages/engines/turn-presentation';
import {animateVisible,holdVisible,smoothstep} from '../../../packages/engines/animation-clock';
import {ludoSeatView,relativeLudoSeat,shortestAngle} from '../../../packages/engines/ludo-presentation';
import {PropertyUI} from './PropertyUI';
import {money} from '../../../packages/games/boards';
import './style.css';
const pause=holdVisible;
const sceneArt=(id:ThemeId)=>['royal','jungle','indonesia'].includes(id)?'url(/'+id+'-scene.png)':'none';

const gameIds:GameId[]=['ludo','snakes','property'];
const defaultTheme:Record<GameId,ThemeId>={ludo:'royal',snakes:'jungle',property:'indonesia'};
function Dice({n}:{n:number}){const pattern:Record<number,number[]>={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};return <span className="die" aria-label={'Die '+n}>{Array.from({length:9},(_,i)=><i key={i} className={pattern[n]?.includes(i)?'pip':'empty'}/>)}</span>}
function DiceFace({n,rolling,index}:{n:number;rolling:boolean;index:number}){
 const [face,setFace]=useState(1);
 useEffect(()=>{if(!rolling)return;const id=setInterval(()=>setFace(v=>(v+index+1)%6+1),92);return()=>clearInterval(id)},[rolling,index]);
 return <Dice n={rolling?face:n}/>;
}

type VisualSink=(s:State,m?:Motion)=>void;
function GameBoard({state,view,onMove,onFallback,onReady,onAssetError,onTurnCamera,onRoll,reset,rolling,dice,sink}:{state:State;view:'2D'|'3D';onMove:(i:number)=>void;onFallback:()=>void;onReady:(ready:boolean)=>void;onAssetError:(msg:string)=>void;onTurnCamera:(moving:boolean)=>void;onRoll:()=>void;reset:number;rolling:boolean;dice:number[];sink:React.MutableRefObject<VisualSink|null>}){
 const canvas=useRef<HTMLCanvasElement>(null),host=useRef<HTMLDivElement>(null),[fallback,setFallback]=useState(false),[loading,setLoading]=useState(true);const memory=useRef<CameraMemory|null>(null),lastReset=useRef(reset),scene=useRef<ReturnType<typeof mountScene>|null>(null);
 const flatAngle=useRef(0);const targetAngle=state.config.game==='ludo'?ludoSeatView(state.players.length,state.active).flatBearing:0;flatAngle.current+=shortestAngle(flatAngle.current,targetAngle);const flatBearing=flatAngle.current;
 const callbacks=useRef({onMove,onReady,onFallback,onAssetError,onTurnCamera,onRoll});callbacks.current={onMove,onReady,onFallback,onAssetError,onTurnCamera,onRoll};const activeRef=useRef(state.active);activeRef.current=state.active;const stateRef=useRef(state);stateRef.current=state;
 useLayoutEffect(()=>{if(fallback||!host.current)return;callbacks.current.onReady(false);callbacks.current.onTurnCamera(false);setLoading(true);
  if(lastReset.current!==reset){memory.current=null;lastReset.current=reset}
  try{const instance=mountScene(host.current,stateRef.current,(p,i)=>{if(p===activeRef.current)callbacks.current.onMove(i)},memory,{view,onReady:()=>{setLoading(false);callbacks.current.onReady(true)},onAssetError:msg=>callbacks.current.onAssetError(msg),onTurnCamera:m=>callbacks.current.onTurnCamera(m),onRoll:()=>callbacks.current.onRoll()});scene.current=instance;return()=>{instance.dispose();scene.current=null}}
  catch(e){console.warn(e);setFallback(true);setLoading(false);callbacks.current.onFallback();callbacks.current.onReady(true)}
 },[state.config.game,state.config.theme,reset,fallback]);
 useLayoutEffect(()=>{const paint:VisualSink=(s,m)=>{if(fallback&&canvas.current)drawBoard(canvas.current,s,true,true,m);else scene.current?.update(s,m)};sink.current=paint;paint(state);return()=>{if(sink.current===paint)sink.current=null}},[state,fallback,reset,sink]);
 useLayoutEffect(()=>{scene.current?.setView(view)},[view,reset]);useLayoutEffect(()=>{scene.current?.setDice(dice,rolling)},[dice,rolling,reset]);
 return <div className={'board-stage '+(fallback?'flat':'three')} aria-busy={loading}>{!fallback?<div ref={host} className="scene"/>:<canvas ref={canvas} width={1200} height={1200} aria-label="2D compatibility board" style={{transform:`rotate(${flatBearing}rad)`}} onClick={e=>{const rect=e.currentTarget.getBoundingClientRect(),n=boardSize(state.config.game),pad=state.config.game==='snakes'?3:0,u=(e.clientX-rect.left)/rect.width-.5,v=(e.clientY-rect.top)/rect.height-.5,x=(u*Math.cos(flatBearing)+v*Math.sin(flatBearing)+.5)*(n+pad)-pad/2-.5,y=(-u*Math.sin(flatBearing)+v*Math.cos(flatBearing)+.5)*(n+pad)-pad/2-.5;const p=piecePositions(state).filter(p=>p.player===state.active).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(p&&Math.hypot(p.x-x,p.y-y)<.7)onMove(p.piece)}}/>}{loading&&<div className="board-loading"><span>Menyiapkan papan…</span></div>}{fallback&&<span className="compat-label">Mode kompatibilitas 2D</span>}</div>
}

function LivePreview({game,theme,players}:{game:GameId;theme:ThemeId;players:number}){const ref=useRef<HTMLCanvasElement>(null);useLayoutEffect(()=>{if(ref.current)drawBoard(ref.current,createGame({game,theme,players,mode:'local',view:'2D',purchaseCycles:1}),false,true)},[game,theme,players]);return <canvas ref={ref} width={960} height={960} aria-label='Board preview'/>}
function App(){
 const [homeSelection,setHomeSelection]=useState<GameId>('snakes');
 const [screen,setScreen]=useState<'lobby'|'setup'|'game'>('lobby');
 const [game,setGame]=useState<GameId>('ludo'),[theme,setTheme]=useState<ThemeId>('royal'),[players,setPemain]=useState(4),[mode,setMode]=useState<'local'|'ai'>('ai'),[view,setView]=useState<'2D'|'3D'>('3D'),[cycles,setCycles]=useState(1),[rules,setRules]=useState<'basic'|'advanced'>('basic'),[auction,setAuction]=useState(false),[camera,setCamera]=useState<'player'|'all'>('all');
 const [state,setState]=useState<State|null>(null),[saved,setSaved]=useState<State|undefined>(),[settings,setPengaturan]=useState(false),[history,setHistory]=useState(false),[rolling,setRolling]=useState(false),[reset,setReset]=useState(0),[notice,setNotice]=useState(''),[sound,setSound]=useState(true);
 const busyRef=useRef(false),[busy,setBusy]=useState(false),[visual,setVisual]=useState<State|null>(null),[ready,setReady]=useState(false),[result,setResult]=useState<{actor:string;dice:number[];message:string}|null>(null);
 const [cameraMoving,setCameraMoving]=useState(false);const cameraMovingRef=useRef(false);const onTurnCamera=(m:boolean)=>{cameraMovingRef.current=m;setCameraMoving(m)};
 const motionSink=useRef<VisualSink|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|null>(null),audio=useRef<AudioContext|null>(null);
 useEffect(()=>{load().then(setSaved).catch(()=>setNotice('Penyimpanan permainan tidak tersedia di browser ini.'));return()=>{if(timer.current)clearTimeout(timer.current)}},[]);
 useEffect(()=>{if(state){setSaved(state);save(state).catch(()=>setNotice('Gagal menyimpan permainan.'))}},[state]);
 const tone=()=>{if(!sound)return;try{const a=audio.current??new AudioContext();audio.current=a;void a.resume();const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(380,a.currentTime);o.frequency.exponentialRampToValueAtTime(160,a.currentTime+.12);g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.15);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.16)}catch{}};
 const dispatch=async(a:Action)=>{
  if(!state||busyRef.current||cameraMovingRef.current||!ready)return;
  const before=state,next=applyAction(before,a);
  if(next===before)return;
  busyRef.current=true;setBusy(true);
  const actor=before.players[before.active].name,dice=a.type==='roll'?a.dice:before.dice;
  const report=(message:string,shown=dice)=>setResult({actor,dice:shown,message});
  try{
   if(a.type==='roll'){setRolling(true);report('Dadu berputar…',[]);tone();await pause(900);setRolling(false);report('Hasil dadu '+dice.join(' + ')+(dice.length>1?' = '+sum(dice):''));await pause(1050)}
   let frame=before;setVisual(frame);
   for(const step of planTurn(before,a,next)){
    const target=applyVisualStep(frame,step),from=piecePositions(frame).find(p=>p.player===step.player&&p.piece===step.piece)!,to=piecePositions(target).find(p=>p.player===step.player&&p.piece===step.piece)!;
    report(step.message);
    const route=step.kind==='snake'?snakeCurve(from,to):[from,to];
    if(step.kind==='ladder'||step.kind==='snake')await pause(350);
    await animateVisible(step.duration,f=>{const t=smoothstep(f),index=t*(route.length-1),i=Math.floor(index),j=Math.min(i+1,route.length-1),u=index-i,lift=step.kind==='snake'||step.kind==='ladder'?.32*Math.sin(f*Math.PI)**.35:.21*Math.sin(f*Math.PI);motionSink.current?.(frame,{player:step.player,piece:step.piece,x:route[i].x+(route[j].x-route[i].x)*u,y:route[i].y+(route[j].y-route[i].y)*u,lift})});
    frame=target;motionSink.current?.(frame);setVisual(frame);tone();
    await pause(step.kind==='step'?95:300);
   }
   const stepped=planTurn(before,a,next);
   const firstOld=next.log.indexOf(before.log[0]);const events=next.log.slice(0,firstOld<0?3:firstOld).filter(v=>!v.includes(' melempar '));
   const latest=events[0];
   const finish=before.config.game==='snakes'?'Petak '+next.players[before.active].pieces[0]:before.config.game==='property'?propertyTiles(before.config.theme)[next.players[before.active].pieces[0]].name:'';
   const last=stepped[stepped.length-1];
   const summary=before.config.game==='snakes'&&a.type==='roll'&&before.players[before.active].pieces[0]+sum(dice)>100?'Harus tepat di garis akhir · tetap di petak '+before.players[before.active].pieces[0]:next.phase==='select'?'Pilih pion yang menyala':last&&(last.kind==='ladder'||last.kind==='snake')?last.message:latest|| (finish?'Tiba · '+finish:!stepped.length&&a.type==='roll'?'Tidak ada langkah sah':'Langkah selesai');
   report(summary+(next.phase==='roll'&&next.active===before.active?' · Lempar lagi':''));
   await pause(a.type==='roll'||stepped.length?750:300);
   setState(next);setVisual(null);if(next.active!==before.active)setResult(null);tone();
  }finally{setRolling(false);busyRef.current=false;setBusy(false)}
 };
 const roll=()=>{if(!state||state.phase!=='roll'||busyRef.current||cameraMovingRef.current||!ready)return;void dispatch({type:'roll',dice:randomDice(state)})};
 useEffect(()=>{if(!state||screen!=='game'||!(state.phase==='auction'?state.players[state.auction!.bidder].bot:state.players[state.active].bot)||busy||cameraMoving||settings||history||!ready)return;const id=setTimeout(()=>{if(state.phase==='roll')roll();else if(state.phase==='select'){const m=legalMoves(state);if(m.length)void dispatch({type:'move',piece:m[0]})}else if(state.phase==='buy')void dispatch({type:'buy',accept:state.players[state.active].cash>500});else if(state.phase==='card')void dispatch({type:'ack',keep:true});else if(state.phase==='free')void dispatch({type:'access',tile:1});else if(state.phase==='auction')void dispatch({type:'bid',amount:state.auction!.bid<80&&state.players[state.auction!.bidder].cash>state.auction!.bid+10?state.auction!.bid+10:0});else if(state.phase==='debt'){const candidates:Action[]=Object.keys(state.owners).map(Number).filter(i=>state.owners[i]===state.active).flatMap(tile=>[{type:'asset',tile,operation:'sellBuilding'},{type:'asset',tile,operation:'mortgage'},{type:'asset',tile,operation:'sell'}] as Action[]);const action=candidates.find(a=>applyAction(state,a)!==state);void dispatch(action??{type:'bankrupt'})}},state.phase==='card'?3000:800);return()=>clearTimeout(id)},[state,screen,busy,cameraMoving,settings,history,ready]);
 const choose=(g:GameId)=>{setHomeSelection(g);setGame(g);setTheme(defaultTheme[g]);setPemain(4);setScreen('setup')};
 const start=()=>{setReady(false);if(timer.current)clearTimeout(timer.current);setRolling(false);setResult(null);setVisual(null);setHistory(false);setNotice('');setState(createGame({game,theme,players,mode,view,purchaseCycles:rules==='advanced'?0:cycles,rules,auction,camera}));setScreen('game')};
 const resume=()=>{if(saved){setReady(false);setResult(null);setVisual(null);setState(saved);setView(saved.config.view);setCamera(saved.config.camera??'all');setScreen('game')}};
 useEffect(()=>{if(screen==='game'&&state&&(state.config.view!==view||state.config.camera!==camera))setState(s=>s?{...s,config:{...s.config,view,camera}}:s)},[screen,view,camera,state?.config.view,state?.config.camera]);
 const back=()=>{if(busyRef.current)return;if(timer.current)clearTimeout(timer.current);setRolling(false);setScreen('lobby');setHistory(false)};
 const activeTheme=themeOf(screen==='game'&&state?state.config.theme:theme);const p=state?.players[state.active];
 const canAct=!!state&&!p?.bot&&!busy&&!cameraMoving&&ready;
 const move=(i:number)=>{if(canAct&&state?.phase==='select'&&legalMoves(state).includes(i))dispatch({type:'move',piece:i})};
 let pending=state&&state.pending!==null?propertyTiles(state.config.theme)[state.pending]:null;
 return <main className={'app '+screen+' theme-'+activeTheme.id+(screen==='game'&&state?.config.game==='ludo'?' ludo-table':'')} style={{'--theme-accent':activeTheme.accent,'--theme-dark':activeTheme.dark,'--theme-ground':activeTheme.ground,'--theme-sky':activeTheme.sky,'--scene-art':sceneArt(activeTheme.id)} as React.CSSProperties}>
 {screen==='lobby'&&<><header className="lobby-header"><div className="brand">BOARD<span>VERSE</span><small>TABLETOP WORLDS</small></div><button className="utility" onClick={()=>setPengaturan(true)} aria-label="Pengaturan">⚙︎</button></header>
 <section className="world-picker" aria-label="Select game">
 <img className="world-art" src="/worlds.png" alt="" />
 <div className="world-selectors">{gameIds.map(g=><button key={g} aria-pressed={homeSelection===g} className={'world-gate gate-'+g+(homeSelection===g?' selected':'')} onClick={()=>setHomeSelection(g)}><span>{games[g].name}</span><small>{g==='property'?'Indonesia':g==='snakes'?'Jungle Expedition':'Royal Kingdom'}</small></button>)}</div>
 </section>
 <div className="lobby-dock"><div className="dock-left">{saved&&saved.phase!=='done'&&<button className="text-action" onClick={resume}>↻ Lanjutkan permainan</button>}</div><button className="physical-button home-play" onClick={()=>choose(homeSelection)} aria-label={'Play '+games[homeSelection].name}><Dice n={5}/><span className="roll-label">MULAI</span></button><span className="build-stamp">0.2.0</span></div></>}
 {screen==='setup'&&<><header className="page-header"><button className="icon-carved" onClick={back} aria-label="Back">‹</button><h1>{games[game].name}</h1><button className="icon-carved" onClick={()=>setPengaturan(true)} aria-label="Pengaturan">⚙︎</button></header>
 <div className="setup-layout"><section className={'theme-preview preview-'+game}><div className="preview-art"><LivePreview game={game} theme={theme} players={players}/></div><div className="preview-caption"><h2>{activeTheme.name}</h2><p>{activeTheme.sub}</p></div></section>
 <section className="setup-scroll parchment"><h2>Siapkan permainan</h2><label>Mode bermain</label><div className="choice-row">{(['ai','local'] as const).map(v=><button key={v} className={mode===v?'chosen':''} onClick={()=>setMode(v)}>{v==='ai'?'Lawan komputer':'Bermain bersama'}</button>)}</div>
 <label>Pemain</label><div className="choice-row">{Array.from({length:games[game].max-1},(_,i)=>i+2).map(n=><button key={n} className={n===players?'chosen':''} onClick={()=>setPemain(n)}>{n}</button>)}</div>
 <label>Tema dunia</label><div className="theme-options">{themes.filter(t=>t.game===game).map(t=><button key={t.id} className={theme===t.id?'chosen':''} style={{'--swatch':t.ground,'--swatch-art':sceneArt(t.id)} as React.CSSProperties} onClick={()=>setTheme(t.id)}><span className="theme-swatch"/>{t.name}</button>)}</div>
 <label>Tampilan</label><div className="choice-row">{(['2D','3D'] as const).map(v=><button key={v} className={view===v?'chosen':''} onClick={()=>setView(v)}>{v}</button>)}</div>
 {game==='property'&&<><label>Aturan permainan</label><div className="choice-row">{(['basic','advanced'] as const).map(r=><button key={r} className={rules===r?'chosen':''} onClick={()=>setRules(r)}>{r==='basic'?'Dasar':'Lanjutan'}</button>)}</div>{rules==='basic'&&<><label>Pembelian setelah putaran</label><div className="choice-row">{[1,2].map(n=><button key={n} className={cycles===n?'chosen':''} onClick={()=>setCycles(n)}>{n}</button>)}</div><label className="sound-line">Lelang opsional<input type="checkbox" checked={auction} onChange={e=>setAuction(e.target.checked)}/></label></>}</>}
 <p className="hint">Permainan lokal</p>
 <button className="launch-die" onClick={start}><Dice n={5}/><span>Mulai bermain</span></button></section></div></>}
 {screen==='game'&&state&&<><header className="game-header"><button className="icon-carved" disabled={busy} onClick={back} aria-label="Kembali ke beranda">‹</button><div className="game-name"><strong>{games[state.config.game].name}</strong><small>{activeTheme.name}</small></div><div className="view-switch"><button className={view==='2D'?'chosen':''} disabled={busy} onClick={()=>setView('2D')}>2D</button><button className={view==='3D'?'chosen':''} disabled={busy} onClick={()=>setView('3D')}>3D</button></div><div className="view-switch"><button className={camera==='player'?'chosen':''} disabled={busy} onClick={()=>{setCamera('player');setState(s=>s?{...s,config:{...s.config,camera:'player'}}:s);setReset(n=>n+1)}}>POV</button><button className={camera==='all'?'chosen':''} disabled={busy} onClick={()=>{setCamera('all');setState(s=>s?{...s,config:{...s.config,camera:'all'}}:s);setReset(n=>n+1)}}>ALL</button></div><button className="icon-carved" title="Atur ulang kamera" disabled={busy} onClick={()=>setReset(n=>n+1)}>↻</button><button className="icon-carved" disabled={busy} onClick={()=>setPengaturan(true)} aria-label="Pengaturan">⚙︎</button></header>
 <div className="player-rail">{(visual??state).players.map(pl=><div key={pl.id} className={'player-ticket '+(pl.id===state.active?'active':'')+(state.config.game==='ludo'?' seat-'+relativeLudoSeat(state.players.length,pl.id,state.active):'')} style={{'--player-color':playerColor(state,pl.id)} as React.CSSProperties}><span className="token-avatar"><span className="avatar-pawn">♟</span></span><div><strong>{pl.name}</strong><small>{state.config.game==='property'?money(state.config.theme,pl.cash):state.config.game==='snakes'?'Petak '+pl.pieces[0]:pl.pieces.filter(n=>n===56).length+' / 4 sampai'}</small></div>{pl.id===state.active&&<span className="turn-arrow">●</span>}</div>)}</div>
 <section className="play-area"><GameBoard key={state.config.game+state.config.theme} state={visual??state} view={view} onMove={move} onFallback={()=>{setView('2D');setNotice('WebGL tidak tersedia; papan 2D digunakan.')}} onReady={setReady} onAssetError={setNotice} onTurnCamera={onTurnCamera} onRoll={()=>{if(canAct)roll()}} reset={reset} rolling={rolling} dice={result?.dice??[]} sink={motionSink}/>{pending&&state.phase==='buy'&&<aside className="property-deed parchment"><small>SURAT KEPEMILIKAN</small><h2>{pending.name}</h2><strong>{money(state.config.theme,pending.price!)}</strong><p>{p?.name} dapat membeli aset ini.</p><div className="choice-row"><button disabled={!canAct} onClick={()=>dispatch({type:'buy',accept:false})}>Lewat</button><button className="chosen" disabled={!canAct||p!.cash<pending.price!} onClick={()=>dispatch({type:'buy',accept:true})}>Beli</button></div></aside>}
 {state.config.game==='property'&&<PropertyUI state={state} dispatch={dispatch} canAct={canAct} busy={busy}/>}{state.phase==='done'&&<aside className="property-deed parchment"><small>PEMENANG</small><h2>{state.players[state.winner!].name} menang!</h2><button className="carved" onClick={back}>Kembali ke beranda</button></aside>}</section>
 <footer className="game-toolbar"><div className="turn-info"><small className="turn-caption">GILIRAN</small><strong>{state.config.game==='property'?(state.phase==='done'?'Permainan selesai':'Giliran '+p?.name):state.phase==='done'?'Permainan selesai':p?.name==='Anda'?'Giliran Anda':'Giliran '+p?.name}</strong><small>{!ready?'Memuat papan':cameraMoving?'Memutar papan…':busy?'Pion bergerak':state.phase==='select'?'Pilih pion yang menyala':state.phase==='buy'?'Keputusan pembelian':p?.bot?'Menunggu komputer':'Siap lempar dadu'}</small></div>
 <div className={'dice-tray '+(rolling?'rolling':'')} aria-live="polite"><span className="dice-actor">{result?result.actor==='Anda'?'Dadu Anda':'Dadu '+result.actor:'Dadu'}</span><span className="dice-set">{Array.from({length:state.config.game==='property'?2:1},(_,i)=><DiceFace key={i} index={i} rolling={rolling} n={result?.dice[i]??1}/>)}</span><strong className="dice-value">{rolling?'Dadu berputar…':result?.dice.length?result.dice.join(' + ')+(result.dice.length>1?' = '+sum(result.dice):''):'—'}</strong><span className="move-message">{result?.message??'Lempar untuk mulai'}</span></div>
 {state.phase==='select'&&canAct&&<div className="piece-buttons">{legalMoves(state).map(i=><button className="mini-token" key={i} onClick={()=>move(i)} aria-label={'Move piece '+(i+1)}>{i+1}</button>)}</div>}
 <button className="physical-button roll-control" disabled={!canAct||state.phase!=='roll'} onClick={roll} aria-label="Roll dice"><Dice n={result?.dice[0]??5}/><span className="roll-label">LEMPAR</span></button><button className="history-button" disabled={busy} onClick={()=>setHistory(!history)}>Riwayat permainan</button></footer>
 {history&&<aside className="history-sheet parchment"><button className="close" onClick={()=>setHistory(false)}>×</button><h2>Riwayat permainan</h2>{state.log.map((v,i)=><p key={i}>{v}</p>)}</aside>}</>}
 {notice&&<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
 {settings&&<div className="modal-shade"><section className="settings parchment"><button className="close" onClick={()=>setPengaturan(false)}>×</button><h2>Pengaturan</h2><label>Tampilan papan</label><div className="choice-row">{(['2D','3D'] as const).map(v=><button key={v} className={v===view?'chosen':''} onClick={()=>setView(v)}>{v}</button>)}</div><label className="sound-line"><span>Efek suara</span><input type="checkbox" checked={sound} onChange={e=>setSound(e.target.checked)}/></label><p className="hint">Aturan tetap selama permainan berlangsung.</p><button className="carved" onClick={()=>setPengaturan(false)}>Selesai</button></section></div>}
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>);
if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(console.warn));
