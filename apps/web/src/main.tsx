import {GameSettings} from './GameSettings';
import type {MotionGameId} from '../../../packages/games/motion';
import {useFlatCamera} from './flat-camera';
import {DiceTray,DiceResult} from './DiceTray';
import {REVEAL_MS} from '../../../packages/engines/dice-tray';
import {physicalRoll,preparePhysics,type RollReplay} from '../../../packages/engines/physical-roll';
import {ControllerApp,HostPanel,useHostRoom} from './Connected';
import type {PaymentRequest,RoomCommand} from './room-client';
import {TransactionReceipt,PlayerSetup,initialProfiles,type Receipt} from './BankUI';
import {type Wallet} from '../../../packages/game-core/wallet';
import {type CaptureFrame} from '../../../packages/engines/cinematic';
import {approvedSnakeCurve} from '../../../packages/engines/jungle-layout';
import {recoveryAssets} from '../../../packages/engines/recovery-assets';
import {configurePropertyArt} from '../../../packages/engines/property-art';
import React,{lazy,Suspense,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {type GameId,type ThemeId,type State,type Config,type Action} from '../../../packages/game-core/types';
import {createGame,applyAction,legalMoves,sum} from '../../../packages/game-core/engine';
import {themes,themeOf,games} from '../../../packages/engines/themes';
import {drawBoard,piecePositions,playerColor,snakeCurve,type Motion} from '../../../packages/engines/board-render';
import {boardSize,propertyTiles} from '../../../packages/games/boards';
import {mountScene,type CameraMemory} from '../../../packages/engines/scene';
import {save,load} from '../../../packages/persistence/save';
import {planTurn,applyVisualStep} from '../../../packages/engines/turn-presentation';
import {animateVisible,holdVisible,smoothstep} from '../../../packages/engines/animation-clock';
import {ludoSeatView,relativeLudoSeat} from '../../../packages/engines/ludo-presentation';
import {PropertyUI} from './PropertyUI';
import {ModelIcon,LiveDie,LivePreview,ArtPhoto} from './GameArt';
import {money} from '../../../packages/games/boards';
import {preloadPropertyArt,preloadSpecialArt} from '../../../packages/engines/property-art';
import {landingEffects} from '../../../packages/game-core/classic-events';
import {gameAudio,readAudio} from './audio';
import {readQuality,fitCanvas,type GraphicsQuality} from '../../../packages/engines/graphics';
import {VictoryScene,captureTheme} from './Celebrations';
import './style.css';
import './playverse.css';
import './foundation.css';
import {UniversalHost,UniversalPhone,publishControllerRoute} from './UniversalConsole';
import {WorldMenu} from './PlayverseWorld';

import {isAdventure,type AdventureId} from '../../../packages/games/motion-adventure';
import {isSport,type SportGameId} from '../../../packages/games/motion-sports';

import type {ExpansionGame} from '../../../packages/games/classic-expansion';
import {motionWorld} from '../../../packages/games/living-worlds';
const Fighter=lazy(()=>import('./StickmanFighter').then(m=>({default:m.StickmanFighter})));
const SpinClash=lazy(()=>import('./SpinClash').then(m=>({default:m.SpinClash})));
const SpinController=lazy(()=>import('./SpinClash').then(m=>({default:m.SpinController})));
const MotionGame=lazy(()=>import('./MotionGames').then(m=>({default:m.MotionGame})));
const MotionControllerApp=lazy(()=>import('./MotionGames').then(m=>({default:m.MotionControllerApp})));
const MotionSport=lazy(()=>import('./MotionSports').then(m=>({default:m.MotionSport})));
const SportsController=lazy(()=>import('./MotionSports').then(m=>({default:m.SportsController})));
const MotionAdventure=lazy(()=>import('./MotionAdventure').then(m=>({default:m.MotionAdventure})));
const ClassicController=lazy(()=>import('./ClassicSession').then(m=>({default:m.ClassicController})));
const ClassicExpansion=lazy(()=>import('./ClassicExpansion').then(m=>({default:m.ClassicExpansion})));
class RouteBoundary extends React.Component<{children:React.ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<div className="pv-route-loading" role="alert"><strong>Unable to load this game</strong><p>Reconnect or reload Playverse to restore the game files.</p><button onClick={()=>location.reload()}>Reload Playverse</button></div>:this.props.children}
}
const pause=holdVisible;
configurePropertyArt(recoveryAssets);
const sceneArt=(id:ThemeId)=>recoveryAssets[id+'-scene.png']?'url('+recoveryAssets[id+'-scene.png']+')':'none';

const defaultTheme:Record<GameId,ThemeId>={ludo:'royal',snakes:'jungle',property:'indonesia'};
type VisualSink=(s:State,m?:Motion,c?:CaptureFrame)=>void;
function GameBoard({state,view,onMove,onFallback,onReady,onAssetError,onTurnCamera,onRoll,reset,rolling,dice,sink,shake,trayActive,quality}:{state:State;quality:GraphicsQuality;view:'2D'|'3D';onMove:(i:number)=>void;onFallback:()=>void;onReady:(ready:boolean)=>void;onAssetError:(msg:string)=>void;onTurnCamera:(moving:boolean)=>void;onRoll:()=>void;reset:number;rolling:boolean;dice:number[];sink:React.MutableRefObject<VisualSink|null>;shake:number;trayActive:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null),host=useRef<HTMLDivElement>(null),[fallback,setFallback]=useState(false),[loading,setLoading]=useState(true);const memory=useRef<CameraMemory|null>(null),lastReset=useRef(reset),scene=useRef<ReturnType<typeof mountScene>|null>(null);
 const targetAngle=state.config.game==='ludo'?ludoSeatView(state.players.length,state.config.camera==='player'?0:state.active).flatBearing:state.config.camera==='player'?0:(state.config.theme==='jungle'?1:-1)*state.active*Math.PI*2/state.players.length;
 const flatStyle=useFlatCamera(canvas,fallback,targetAngle,reset,pos=>{const n=boardSize(state.config.game),pad=state.config.game==='snakes'?3:0,x=pos.x*(n+pad)-pad/2-.5,y=pos.y*(n+pad)-pad/2-.5;const p=piecePositions(state).filter(p=>p.player===state.active).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(p&&Math.hypot(p.x-x,p.y-y)<.7)onMove(p.piece)},onTurnCamera);
 const callbacks=useRef({onMove,onReady,onFallback,onAssetError,onTurnCamera,onRoll});callbacks.current={onMove,onReady,onFallback,onAssetError,onTurnCamera,onRoll};const activeRef=useRef(state.active);activeRef.current=state.active;const stateRef=useRef(state);stateRef.current=state;
 useEffect(()=>{if(fallback||!host.current)return;callbacks.current.onReady(false);callbacks.current.onTurnCamera(false);setLoading(true);
  if(lastReset.current!==reset){memory.current=null;lastReset.current=reset}
  const fail=()=>{setFallback(true);setLoading(false);callbacks.current.onFallback();callbacks.current.onReady(true);if(stateRef.current.config.game==='property')void Promise.allSettled([preloadPropertyArt(stateRef.current.config.theme),preloadSpecialArt()]).then(()=>{if(canvas.current)drawBoard(canvas.current,stateRef.current,true,true)})};
  try{const instance=mountScene(host.current,stateRef.current,(p,i)=>{if(p===activeRef.current)callbacks.current.onMove(i)},memory,{view,onReady:()=>{setLoading(false);callbacks.current.onReady(true)},onAssetError:msg=>callbacks.current.onAssetError(msg),onTurnCamera:m=>callbacks.current.onTurnCamera(m),onRoll:()=>callbacks.current.onRoll(),onLoadFailure:fail});scene.current=instance;return()=>{instance.dispose();scene.current=null}}
  catch(e){console.warn(e);fail()}
 },[state.config.game,state.config.theme,reset,fallback]);

 useEffect(()=>{if(!fallback||!canvas.current)return;const node=canvas.current;const resize=()=>{if(fitCanvas(node))drawBoard(node,stateRef.current,true,true)};const ro=new ResizeObserver(resize);ro.observe(node);resize();return()=>ro.disconnect()},[fallback,reset,quality]);
 useLayoutEffect(()=>{const paint:VisualSink=(s,m,c)=>{if(fallback&&canvas.current){fitCanvas(canvas.current);const victim=c&&piecePositions(s).find(p=>p.player===c.victim&&p.piece===c.victimPiece);const reaction=c&&victim?{player:c.victim,piece:c.victimPiece,x:victim.x+.28*Math.sin(c.progress*Math.PI*3),y:victim.y-.25*Math.sin(c.progress*Math.PI),lift:0}:undefined;drawBoard(canvas.current,s,true,true,m??reaction)}else scene.current?.update(s,m,c)};sink.current=paint;paint(state);return()=>{if(sink.current===paint)sink.current=null}},[state,fallback,reset,sink]);
 useEffect(()=>{if(fallback&&view==='3D')callbacks.current.onFallback()},[fallback,view]);
 useLayoutEffect(()=>{scene.current?.refreshGraphics()},[quality]);
 useLayoutEffect(()=>{scene.current?.setView(view)},[view,reset]);useLayoutEffect(()=>{scene.current?.setDice(dice,rolling)},[dice,rolling,reset]);useEffect(()=>scene.current?.setShake(shake),[shake,reset]);useLayoutEffect(()=>scene.current?.setTrayActive(trayActive),[trayActive,reset]);
 return <div className={'board-stage '+(fallback?'flat':'three')} aria-busy={loading}>{!fallback?<div ref={host} className="scene"/>:<canvas ref={canvas} width={1200} height={1200} aria-label="2D compatibility board" style={flatStyle}/>}{loading&&<div className="board-loading"><span>Menyiapkan papan…</span></div>}{fallback&&<><span className="compat-label">Mode kompatibilitas 2D</span><button className="fallback-dice" disabled={state.phase!=='roll'||state.players[state.active].bot||rolling} onClick={onRoll}><LiveDie/><span>Lempar dadu</span></button></>}</div>
}

function App(){
 const [receipt,setReceipt]=useState<Receipt|null>(null),[roomRequest,setRoomRequest]=useState<PaymentRequest|null>(null),[remotePayment,setRemotePayment]=useState<RoomCommand|null>(null),[shake,setShake]=useState(0),[revealing,setRevealing]=useState(false);const shakeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const receiptConfirm=useRef<((w:Wallet[])=>void)|null>(null);
 const [profiles,setProfiles]=useState(initialProfiles),[payment,setPayment]=useState<'manual'|'auto'>('manual'),[cinematic,setCinematic]=useState<'full'|'quick'|'off'>('full');
 const [adventureMode,setAdventureMode]=useState<AdventureId>('punch');
 const [sportMode,setSportMode]=useState<SportGameId>('strike');
 const [screen,setScreen]=useState<'home'|'lobby'|'setup'|'game'|'modern'|'music'|'motion'|'tabletop'|'playground'|'strategy'|'expansion'|'sports'|'sport'|'adventure'|'challenge'|'spin'|'fighter'>('home');
 const [expansionGame,setExpansionGame]=useState<ExpansionGame>('congklak');
 const [motionMode,setMotionMode]=useState<MotionGameId>('rhythm');
 const [game,setGame]=useState<GameId>('ludo'),[theme,setTheme]=useState<ThemeId>('royal'),[players,setPemain]=useState(4),[mode,setMode]=useState<'local'|'ai'>('ai'),[view,setView]=useState<'2D'|'3D'>('3D'),[cycles,setCycles]=useState(1),[rules,setRules]=useState<'basic'|'advanced'>('basic'),[auction,setAuction]=useState(false),[camera,setCamera]=useState<'player'|'all'>('all');
 const [state,setState]=useState<State|null>(null),[saved,setSaved]=useState<State|undefined>(),[settings,setSettings]=useState(false),[history,setHistory]=useState(false),[rolling,setRolling]=useState(false),[reset,setReset]=useState(0),[notice,setNotice]=useState(''),[audioLevels,setAudioLevels]=useState(readAudio),[quality,setQuality]=useState(readQuality),[captureNotice,setCaptureNotice]=useState<{title:string;detail:string}|null>(null);
 const actionEpoch=useRef(0);const busyRef=useRef(false),[busy,setBusy]=useState(false),[visual,setVisual]=useState<State|null>(null),[ready,setReady]=useState(false),[result,setResult]=useState<{actor:string;dice:number[];message:string}|null>(null);
 const [cameraMoving,setCameraMoving]=useState(false);const cameraMovingRef=useRef(false);const onTurnCamera=(m:boolean)=>{cameraMovingRef.current=m;setCameraMoving(m)};
 const motionSink=useRef<VisualSink|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{load().then(setSaved).catch(()=>setNotice('Penyimpanan permainan tidak tersedia di browser ini.'));return()=>{if(timer.current)clearTimeout(timer.current)}},[]);
 useEffect(()=>{if(state){setSaved(state);save(state).catch(()=>setNotice('Gagal menyimpan permainan.'))}},[state]);
 useEffect(()=>{window.addEventListener('pointerdown',gameAudio.unlock);document.addEventListener('visibilitychange',gameAudio.sync);return()=>{window.removeEventListener('pointerdown',gameAudio.unlock);document.removeEventListener('visibilitychange',gameAudio.sync)}},[]);
 useEffect(()=>gameAudio.setLevels(audioLevels),[audioLevels]);
 const qualityChange=(q:GraphicsQuality)=>{setQuality(q);try{localStorage.setItem('bv-graphics',q)}catch{}};

 const [replay,setReplay]=useState<RollReplay|null>(null);
 useEffect(()=>{if(screen==='game')void preparePhysics().catch(()=>{})},[screen]);
 const dispatch=async(input:Action|{type:'physical-roll';power?:number;direction?:[number,number]})=>{
  if(!state||busyRef.current||cameraMovingRef.current||!ready)return;
  if(input.type!=='finish'&&document.querySelector('.pv-end-consent'))return;
  const before=state;
  if(input.type==='physical-roll'&&before.phase!=='roll')return;
  if(input.type!=='physical-roll'&&applyAction(before,input)===before)return;
  actionEpoch.current++;busyRef.current=true;setBusy(true);
  const actor=before.players[before.active].name;let dice=before.dice;
  const report=(message:string,shown=dice)=>setResult({actor,dice:shown,message});
  try{
   let a:Action;
   if(input.type==='physical-roll'){
    setReplay(null);setRolling(true);report('Rolling dice…',[]);
    const official=await physicalRoll(before.config.game==='property'?2:1,{power:input.power,direction:input.direction});setReplay(official.replay);
    await pause(official.replay.durationMs+550);dice=official.values;a={type:'roll',dice};
    setRolling(false);setRevealing(true);report('Dice result '+dice.join(' + ')+(dice.length>1?' = '+sum(dice):''));await pause(REVEAL_MS);setRevealing(false)
   }else{a=input;setReplay(null)}
   const next=applyAction(before,a);if(next===before)return;
   let frame=before;setVisual(frame);
   for(const step of planTurn(before,a,next)){
    const target=applyVisualStep(frame,step),from=piecePositions(frame).find(p=>p.player===step.player&&p.piece===step.piece)!,to=piecePositions(target).find(p=>p.player===step.player&&p.piece===step.piece)!;
    report(step.message);
    if(step.kind==='capture')gameAudio.play('capture');
    if(step.kind==='capture'&&before.config.cinematic!=='off'&&a.type==='move'){
     const mode=before.config.cinematic==='quick'?'quick':'full';setCaptureNotice({title:captureTheme(before.config.theme),detail:actor+' memulangkan pion '+before.players[step.player].name});await animateVisible(mode==='full'?1800:650,f=>motionSink.current?.(frame,undefined,{attacker:before.active,attackerPiece:a.piece,victim:step.player,victimPiece:step.piece,progress:f,mode}));motionSink.current?.(frame);setCaptureNotice(null);
    }
    const route=step.kind==='snake'?(before.config.theme==='jungle'?approvedSnakeCurve:snakeCurve)(from,to):[from,to];
    if(step.kind==='ladder'||step.kind==='snake'){gameAudio.play(step.kind);await pause(350);}
    await animateVisible(step.duration,f=>{const t=smoothstep(f),index=t*(route.length-1),i=Math.floor(index),j=Math.min(i+1,route.length-1),u=index-i,lift=step.kind==='snake'||step.kind==='ladder'?.32*Math.sin(f*Math.PI)**.35:(step.kind==='capture'?.85:.21)*Math.sin(f*Math.PI);motionSink.current?.(frame,{player:step.player,piece:step.piece,x:route[i].x+(route[j].x-route[i].x)*u,y:route[i].y+(route[j].y-route[i].y)*u,lift})});
    frame=target;motionSink.current?.(frame);setVisual(frame);if(step.kind==='step'){if(before.config.game==='ludo'&&a.type==='move'&&before.players[before.active].pieces[a.piece]===-1&&step.position===0)gameAudio.play('launch');else gameAudio.play('step');}
    await pause(step.kind==='step'?95:300);
   }
   for(const effect of landingEffects(before,a,next))if(effect!=='launch')gameAudio.play(effect);
   const stepped=planTurn(before,a,next);
   const firstOld=next.log.indexOf(before.log[0]);const events=next.log.slice(0,firstOld<0?3:firstOld).filter(v=>!v.includes(' melempar '));
   const latest=events[0];
   const finish=before.config.game==='snakes'?'Petak '+next.players[before.active].pieces[0]:before.config.game==='property'?propertyTiles(before.config.theme)[next.players[before.active].pieces[0]].name:'';
   const last=stepped[stepped.length-1];
   const summary=before.config.game==='snakes'&&a.type==='roll'&&before.players[before.active].pieces[0]+sum(dice)>100?'Harus tepat di garis akhir · tetap di petak '+before.players[before.active].pieces[0]:next.phase==='select'?'Select highlighted pawn':last&&(last.kind==='ladder'||last.kind==='snake')?last.message:latest|| (finish?'Tiba · '+finish:!stepped.length&&a.type==='roll'?'Tidak ada langkah sah':'Langkah selesai');
   report(summary+(next.phase==='roll'&&next.active===before.active?' · Lempar lagi':''));
   await pause(a.type==='roll'||stepped.length?750:300);
   if(before.config.game==='property'&&next.transactions?.length){setReceipt({before,after:next,transactions:next.transactions,id:Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(36)).join("-")});const wallets=await new Promise<Wallet[]>(resolve=>{receiptConfirm.current=resolve});next.players.forEach((p,i)=>p.wallet=wallets[i]);receiptConfirm.current=null;setReceipt(null);setRoomRequest(null);setRemotePayment(null)}
   setState(next);setVisual(null);if(next.active!==before.active)setResult(null);if(next.phase==='done')gameAudio.play('victory');
  }catch(e){setReplay(null);setResult(null);setNotice(e instanceof Error?e.message:'Lemparan tidak dapat diproses. Coba kembali.')}finally{setCaptureNotice(null);setRolling(false);setRevealing(false);busyRef.current=false;setBusy(false)}
 };
 const roll=(power?:number,direction?:[number,number])=>{if(!state||state.phase!=='roll'||busyRef.current||cameraMovingRef.current||!ready)return;if(shakeTimer.current)clearTimeout(shakeTimer.current);setShake(0);void dispatch({type:'physical-roll',power,direction})};
 const host=useHostRoom(screen==='game'&&state?{state,visual,busy,epoch:actionEpoch.current,ready:ready&&!cameraMoving&&!settings&&!history,rolling,revealing,result,receipt:roomRequest,shake,replay}:null,c=>{
  if(!state||screen!=='game')return;const actor=state.phase==='auction'?state.auction?.bidder:state.active;
  if(c.kind==='payment'){if(roomRequest&&roomRequest.id===c.paymentId&&roomRequest.actor===c.seat)setRemotePayment(c);return}
  if(busyRef.current||cameraMovingRef.current||!ready||settings||history||c.seat!==actor||state.players[c.seat]?.bot)return;
  if(c.turn!==state.turn||c.phase!==state.phase||c.epoch!==actionEpoch.current)return;
  if(c.kind==='shake'&&state.phase==='roll'){host.setOpen(false);setShake(c.power??0);if(shakeTimer.current)clearTimeout(shakeTimer.current);shakeTimer.current=setTimeout(()=>setShake(0),1100);return}
  if(c.kind==='roll'){host.setOpen(false);roll(c.power,c.direction)}else if(c.kind==='action'&&c.action&&c.action.type!=='roll'&&c.action.type!=='trade'&&c.action.type!=='finish')void dispatch(c.action)
 });
 useEffect(()=>{if(!state||screen!=='game'||!(state.phase==='auction'?state.players[state.auction!.bidder].bot:state.players[state.active].bot)||busy||cameraMoving||settings||history||!ready)return;const id=setTimeout(()=>{if(state.phase==='roll'){const p=state.players[state.active];if(p.jailed&&p.held?.length)void dispatch({type:'jail',method:'card'});else roll()}else if(state.phase==='select'){const m=legalMoves(state);if(m.length)void dispatch({type:'move',piece:m[0]})}else if(state.phase==='buy')void dispatch({type:'buy',accept:state.players[state.active].cash>500});else if(state.phase==='develop')void dispatch({type:'develop',accept:false});else if(state.phase==='card')void dispatch({type:'ack',keep:true});else if(state.phase==='free')void dispatch({type:'access',tile:1});else if(state.phase==='auction')void dispatch({type:'bid',amount:state.auction!.bid<80&&state.players[state.auction!.bidder].cash>state.auction!.bid+10?state.auction!.bid+10:0});else if(state.phase==='debt'){const candidates:Action[]=Object.keys(state.owners).map(Number).filter(i=>state.owners[i]===state.active).flatMap(tile=>[{type:'asset',tile,operation:'sellBuilding'},{type:'asset',tile,operation:'mortgage'},{type:'asset',tile,operation:'sell'}] as Action[]);const action=candidates.find(a=>applyAction(state,a)!==state);void dispatch(action??{type:'bankrupt'})}},state.phase==='card'?3000:800);return()=>clearTimeout(id)},[state,screen,busy,cameraMoving,settings,history,ready]);
 const choose=(g:GameId)=>{setGame(g);setTheme(defaultTheme[g]);setPemain(4);setScreen('setup')};
 const start=()=>{host.close();setShake(0);setReplay(null);setRevealing(false);setReady(false);if(timer.current)clearTimeout(timer.current);setRolling(false);setResult(null);setVisual(null);setHistory(false);setNotice('');setState(createGame({game,theme,players,mode,view,purchaseCycles:rules==='advanced'?0:cycles,rules,auction,camera,profiles,payment,cinematic}));setScreen('game')};
 const resume=()=>{if(saved){setReplay(null);setReady(false);setResult(null);setVisual(null);setState(saved);setView(saved.config.view);setCamera(saved.config.camera??'all');setCinematic(saved.config.cinematic??'full');setPayment(saved.config.payment??'manual');setScreen('game');host.resume()}};
 useEffect(()=>{if(screen==='game'&&state&&(state.config.view!==view||state.config.camera!==camera))setState(s=>s?{...s,config:{...s.config,view,camera}}:s)},[screen,view,camera,state?.config.view,state?.config.camera]);
 const fullscreen=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else setNotice('Mode layar penuh tidak didukung browser ini.')}catch{setNotice('Aktifkan layar penuh melalui browser.')}};
 const back=()=>{if(busyRef.current)return;gameAudio.stopVictory();host.close();setShake(0);setReplay(null);setRevealing(false);if(shakeTimer.current)clearTimeout(shakeTimer.current);if(timer.current)clearTimeout(timer.current);setRolling(false);setScreen('home');setHistory(false)};
 useEffect(()=>{publishControllerRoute(screen==='game'&&host.room?'?join='+host.room.code:'');return()=>{if(screen==='game')publishControllerRoute('')}},[screen==='game',host.room?.code]);
 const activeTheme=themeOf(screen==='game'&&state?state.config.theme:theme);const p=state?.players[state.active];
 useEffect(()=>gameAudio.setTheme(screen==='expansion'?'jungle':screen==='sport'||screen==='sports'||screen==='adventure'||screen==='challenge'||screen==='spin'||screen==='fighter'?'galactic':activeTheme.id,screen==='game'||screen==='home'||screen==='modern'||screen==='music'||screen==='expansion'||screen==='sport'||screen==='sports'||screen==='adventure'||screen==='challenge'&&adventureMode!=='drum'||screen==='spin'||screen==='fighter',screen==='fighter'?'stickman-fighter':screen==='spin'?'spin-clash-menu':undefined),[activeTheme.id,screen,adventureMode]);
 const canAct=!!state&&!p?.bot&&!busy&&!cameraMoving&&ready;
 useEffect(()=>{if(screen!=='game'||!canAct||state?.phase!=='roll'||settings||history||receipt||shake>0)return;const handler=(e:KeyboardEvent)=>{if(e.code==='Space'&&!e.repeat&&!(e.target instanceof HTMLElement&&e.target.closest('input,select,button,textarea'))){e.preventDefault();roll()}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[screen,canAct,state,settings,history,receipt,shake]);
 const move=(i:number)=>{if(canAct&&state?.phase==='select'&&legalMoves(state).includes(i))dispatch({type:'move',piece:i})};
 let pending=state&&state.pending!==null?propertyTiles(state.config.theme)[state.pending]:null;
 return <main className={'app '+screen+' theme-'+activeTheme.id+(screen==='game'&&state?.config.game==='ludo'?' ludo-table':'')} style={{'--theme-accent':activeTheme.accent,'--theme-dark':activeTheme.dark,'--theme-ground':activeTheme.ground,'--theme-sky':activeTheme.sky,'--scene-art':sceneArt(activeTheme.id)} as React.CSSProperties}>
 <UniversalHost screen={screen} title={screen==='fighter'?'Stickman Fighter':screen==='sport'?sportMode:screen==='motion'?motionMode:screen==='expansion'?expansionGame:screen==='game'?games[game].name:'Playverse'} onHome={()=>{if(screen==='game'){if(!busy&&!rolling)back()}else setScreen('home')}} onMenu={()=>setSettings(v=>!v)}/>
 {screen==='fighter'&&<Fighter onBack={()=>setScreen('adventure')}/>}
 {screen==='home'&&<WorldMenu mode="home" onWorld={world=>setScreen(world==='classic'?'lobby':world==='motion'?'modern':'music')} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {(screen==='modern'||screen==='music')&&<WorldMenu mode={screen==='modern'?'motion':'music'} onBack={()=>setScreen('home')} onChoose={m=>{setMotionMode(m);setScreen('motion')}} onSpin={screen==='modern'?()=>setScreen('spin'):undefined} onSports={screen==='modern'?()=>setScreen('sports'):undefined} onDrum={screen==='music'?()=>{setAdventureMode('drum');setScreen('challenge')}:undefined} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='sports'&&<WorldMenu mode="sports" onAdventure={()=>setScreen('adventure')} onBack={()=>setScreen('modern')} onSportChoose={g=>{setSportMode(g);setScreen('sport')}} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='adventure'&&<WorldMenu mode="adventure" onBack={()=>setScreen('sports')} onFighter={()=>setScreen('fighter')} onAdventureChoose={g=>{setAdventureMode(g);setScreen('challenge')}} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='challenge'&&<MotionAdventure key={adventureMode} game={adventureMode} onBack={()=>setScreen(adventureMode==='drum'?'music':'adventure')} onHome={()=>setScreen('home')}/>}
 {screen==='sport'&&<MotionSport key={sportMode} game={sportMode} onBack={()=>setScreen('sports')} onHome={()=>setScreen('home')}/>}
 {screen==='spin'&&<SpinClash onBack={()=>setScreen('modern')} sfxVolume={audioLevels.sfx*audioLevels.master}/>}
 {screen==='motion'&&<MotionGame mode={motionMode} onBack={()=>setScreen(motionWorld(motionMode)==='motion'?'modern':'music')} onHome={()=>setScreen('home')} musicVolume={audioLevels.music*audioLevels.master} sfxVolume={audioLevels.sfx*audioLevels.master} ambientVolume={audioLevels.ambient*audioLevels.master} victoryVolume={audioLevels.victory*audioLevels.master}/>}
 {screen==='lobby'&&<WorldMenu mode="classic" onBack={()=>setScreen('home')} onClassicChoose={choose} onClassicWorld={()=>setScreen('lobby')} onMore={()=>setScreen('tabletop')} onPlayground={()=>setScreen('playground')} onStrategy={()=>setScreen('strategy')} onResume={saved&&saved.phase!=='done'?resume:undefined} onJoin={()=>location.assign("?join=")} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='tabletop'&&<WorldMenu mode="tabletop" onClassicWorld={()=>setScreen('lobby')} onMore={()=>setScreen('tabletop')} onPlayground={()=>setScreen('playground')} onStrategy={()=>setScreen('strategy')} onBack={()=>setScreen('lobby')} onExpansionChoose={g=>{setExpansionGame(g);setScreen('expansion')}} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='playground'&&<WorldMenu mode="playground" onClassicWorld={()=>setScreen('lobby')} onMore={()=>setScreen('tabletop')} onPlayground={()=>setScreen('playground')} onStrategy={()=>setScreen('strategy')} onBack={()=>setScreen('lobby')} onExpansionChoose={g=>{setExpansionGame(g);setScreen('expansion')}} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='strategy'&&<WorldMenu mode="strategy" onClassicWorld={()=>setScreen('lobby')} onMore={()=>setScreen('tabletop')} onPlayground={()=>setScreen('playground')} onStrategy={()=>setScreen('strategy')} onBack={()=>setScreen('lobby')} onExpansionChoose={g=>{setExpansionGame(g);setScreen('expansion')}} onFullscreen={fullscreen} onSettings={()=>setSettings(true)}/>}
 {screen==='expansion'&&<ClassicExpansion game={expansionGame} paused={settings} onBack={()=>{gameAudio.stopVictory();setScreen(['dam','chess','tower','carrom'].includes(expansionGame)?'strategy':['bekel','gasing','marbles','engklek'].includes(expansionGame)?'playground':'tabletop')}} onSettings={()=>setSettings(true)} onFullscreen={fullscreen}/>}
 {screen==='setup'&&<><header className="page-header"><button className="icon-carved" onClick={()=>setScreen('lobby')} aria-label="Back">‹</button><div className="game-name"><strong>{games[game].name}</strong><small>{activeTheme.name}</small></div><div className="utility"><button className="icon-carved" onClick={fullscreen} aria-label="Fullscreen">⛶</button><button className="icon-carved" onClick={()=>setSettings(true)} aria-label="Settings">⚙</button></div></header>
 <div className="setup-layout"><div className="setup-players">{Array.from({length:players},(_,i)=><div key={i} style={{'--player-color':['#d74d40','#3e90d6','#42a769','#e9b637','#9a68ce','#e38036'][game==='property'?profiles[i].color:game==='ludo'&&players===2?i*2:i]} as React.CSSProperties}><ModelIcon kind="pawn" theme={theme} color={['#d74d40','#3e90d6','#42a769','#e9b637','#9a68ce','#e38036'][game==='property'?profiles[i].color:game==='ludo'&&players===2?i*2:i]} id={game==='property'?profiles[i].token:i}/><span>{game==='property'&&profiles[i].name.trim()?profiles[i].name:(mode==='ai'&&i===0?'Anda':'Pemain '+(i+1))}</span></div>)}</div><section className={'theme-preview preview-'+game}><div className="preview-art"><LivePreview game={game} theme={theme} players={players} view={view} quality={quality} profiles={game==='property'?profiles:undefined}/></div><div className="preview-caption"><h2>{activeTheme.name}</h2><p>{activeTheme.sub}</p></div></section>
 <section className="setup-panel"><div className="setup-scroll"><h2>Game setup</h2>
 <label>World theme</label><div className="theme-options">{themes.filter(t=>t.game===game).map(t=><button key={t.id} aria-pressed={theme===t.id} className={'miniature-choice '+(theme===t.id?'chosen':'')} onClick={()=>setTheme(t.id)}><ModelIcon kind="theme" theme={t.id}/><span>{t.name}</span></button>)}</div>
 <label>Game mode</label><div className="choice-row">{(['ai','local'] as const).map(v=><button key={v} className={'miniature-choice '+(mode===v?'chosen':'')} aria-pressed={mode===v} onClick={()=>setMode(v)}><ModelIcon kind={v==='ai'?'pawn':'group'} theme={theme}/><span>{v==='ai'?'Against computer':'Local multiplayer'}</span></button>)}</div>
 <label>Number of players</label><div className="number-row">{Array.from({length:games[game].max-1},(_,i)=>i+2).map(n=><button key={n} aria-pressed={n===players} className={'number-token '+(n===players?'chosen':'')} onClick={()=>setPemain(n)}>{n}</button>)}</div>
 <label>Board view</label><div className="choice-row">{(['2D','3D'] as const).map(v=><button key={v} aria-pressed={view===v} className={'miniature-choice compact '+(view===v?'chosen':'')} onClick={()=>setView(v)}><ModelIcon kind={v} theme={theme}/><span>{v}</span></button>)}</div>
 {game==='property'&&<><PlayerSetup profiles={profiles} update={setProfiles} count={players} theme={theme} mode={mode}/><label>Payment</label><div className="choice-row">{(['auto','manual'] as const).map(m=><button key={m} aria-pressed={payment===m} className={'miniature-choice payment-choice '+(payment===m?'chosen':'')} onClick={()=>setPayment(m)}><ModelIcon kind={m==='auto'?'bank-auto':'bank-manual'} theme={theme}/><span>{m==='auto'?'Automatic':'Manual'}</span><small>{m==='auto'?'Bank selects bills':'Choose bills manually'}</small></button>)}</div><label>Game rules</label><div className="choice-row">{(['basic','advanced'] as const).map(r=><button key={r} aria-pressed={rules===r} className={'miniature-choice compact '+(rules===r?'chosen':'')} onClick={()=>setRules(r)}><ModelIcon kind={r} theme={theme}/><span>{r==='basic'?'Basic':'Advanced'}</span></button>)}</div>{rules==='basic'&&<><label>Purchase after laps</label><div className="number-row">{[1,2].map(n=><button key={n} className={'number-token '+(cycles===n?'chosen':'')} onClick={()=>setCycles(n)}>{n}</button>)}<button className={'toggle-carved '+(auction?'chosen':'')} aria-pressed={auction} onClick={()=>setAuction(!auction)}>Lelang {auction?'aktif':'nonaktif'}</button></div></>}</>}
 </div><button className="launch-die" onClick={start}><LiveDie/><span>Start game</span></button></section></div></>}
 {screen==='game'&&state&&<><header className="game-header"><button className="icon-carved" disabled={busy} onClick={back} aria-label="Back to Home">‹</button><div className="game-name"><strong>{games[state.config.game].name}</strong><small>{activeTheme.name}</small></div><div className="utility">{<button className="icon-carved room-control" disabled={busy} aria-label="Connect device" title={host.room?'Ruang '+host.room.code:'Connect device'} onClick={()=>host.setOpen(!host.open)}><span className="room-device-symbol" aria-hidden="true">HP</span>{host.room&&<small>{host.room.code}</small>}</button>}<button className="icon-carved" disabled={busy} title="Game history" onClick={()=>setHistory(!history)}>≡</button><button className="icon-carved" onClick={fullscreen} aria-label="Fullscreen" title="Fullscreen">⛶</button><button className="icon-carved" disabled={busy} onClick={()=>setSettings(true)} aria-label="Settings">⚙</button></div></header>
 <div className="game-body"><div className="player-rail">{(visual??state).players.map(pl=><div key={pl.id} className={'player-ticket '+(pl.id===state.active?'active':'')+(state.config.game==='ludo'?' seat-'+relativeLudoSeat(state.players.length,pl.id,camera==='player'?0:state.active):' seat-other-'+(state.players.length===2?pl.id*2:pl.id))} style={{'--player-color':playerColor(state,pl.id)} as React.CSSProperties}><span className="token-avatar"><ModelIcon kind="pawn" theme={activeTheme.id} color={playerColor(state,pl.id)} id={pl.token??pl.id}/></span><div><strong>{pl.name}</strong><small>{state.config.game==='property'?money(state.config.theme,pl.cash):state.config.game==='snakes'?'Petak '+pl.pieces[0]:pl.pieces.filter(n=>n===56).length+' / 4 sampai'}</small></div>{pl.id===state.active&&<span className="turn-arrow">●</span>}</div>)}</div>
 <section className="play-area"><GameBoard key={state.config.game+state.config.theme} state={visual??state} view={view} quality={quality} onMove={move} onFallback={()=>{setView('2D');setState(s=>s&&s.config.view!=='2D'?{...s,config:{...s.config,view:'2D'}}:s);setNotice('WebGL tidak tersedia; papan 2D digunakan.')}} onReady={setReady} onAssetError={setNotice} onTurnCamera={onTurnCamera} onRoll={()=>{if(canAct&&shake===0)roll()}} reset={reset} rolling={rolling} dice={result?.dice??[]} sink={motionSink} shake={0} trayActive={shake>0||rolling||revealing}/>{!receipt&&pending&&state.phase==='buy'&&<aside className="property-deed parchment"><small>SURAT KEPEMILIKAN</small>{pending.kind==="property"?<ArtPhoto theme={state.config.theme} tile={state.pending!}/>:<ArtPhoto name={pending.name}/>}<h2>{pending.name}</h2><strong>{money(state.config.theme,pending.price!)}</strong><p>{p?.name} dapat membeli aset ini.</p><div className="choice-row"><button disabled={!canAct} onClick={()=>dispatch({type:'buy',accept:false})}>Lewat</button><button className="chosen" disabled={!canAct||p!.cash<pending.price!} onClick={()=>dispatch({type:'buy',accept:true})}>Beli</button></div></aside>}
 {state.config.game==='property'&&!receipt&&<PropertyUI state={state} dispatch={dispatch} canAct={canAct} busy={busy} privateWallet={host.clients.some(c=>c.online&&(c.seat===-1||c.seat===state.active))}/>}{state.phase==='done'&&state.winner!==null&&<VictoryScene state={state} onClose={back}/>}{captureNotice&&<div className="capture-banner" role="status"><strong>{captureNotice.title}</strong><span>{captureNotice.detail}</span></div>}{receipt&&<TransactionReceipt receipt={receipt} onDone={w=>receiptConfirm.current?.(w)} onRequest={setRoomRequest} remotePayment={remotePayment} remoteSeats={host.clients.filter(c=>c.online).map(c=>c.seat)}/>}</section></div>
 {(shake>0||rolling||revealing)&&<section className="host-dice-reveal" aria-label="Arena lempar dadu"><div className="host-tray-title">{p?.name} · {rolling?'Rolling dice':revealing?'Hasil lemparan':'Mengocok dadu'}</div><DiceTray theme={state.config.theme} count={state.config.game==='property'?2:1} stage={rolling?'rolling':revealing?'result':'shaking'} values={result?.dice??[]} power={shake} serial={actionEpoch.current} replay={replay}/>{revealing&&!!result?.dice.length&&<DiceResult values={result.dice}/>}</section>}
 <footer className="game-toolbar"><div className="turn-info"><strong>{state.config.game==='property'?(state.phase==='done'?'Game complete':'Giliran '+p?.name):state.phase==='done'?'Game complete':p?.name==='Anda'?'Giliran Anda':'Giliran '+p?.name}</strong><small>{!ready?'Loading board':cameraMoving?'Moving camera…':rolling?'Rolling dice':revealing?'Dice result':busy?'Moving pawn':state.phase==='select'?'Select highlighted pawn':state.phase==='buy'?'Purchase decision':state.phase==='develop'?'Development options':p?.bot?'Waiting for computer':'Ready to roll'}</small></div>
 <div className={'dice-tray '+(rolling?'rolling':'')} aria-live="polite"><span className="dice-actor">{result?result.actor==='Anda'?'Dadu Anda':'Dadu '+result.actor:'Dadu'}</span><strong className="dice-value">{rolling?'Rolling dice…':result?.dice.length?result.dice.join(' + ')+(result.dice.length>1?' = '+sum(result.dice):''):'—'}</strong><span className="move-message">{result?.message??'Roll to start'}</span></div>
 {state.phase==='select'&&canAct&&<div className="piece-buttons">{legalMoves(state).map(i=><button className="mini-token" key={i} onClick={()=>move(i)} aria-label={'Move piece '+(i+1)}>{i+1}</button>)}</div>}
 </footer>
 {history&&<aside className="history-sheet parchment"><button className="close" onClick={()=>setHistory(false)}>×</button><h2>Game history</h2>{state.log.map((v,i)=><p key={i}>{v}</p>)}</aside>}</>}
 {host.open&&state&&screen==='game'&&<HostPanel host={host} state={state}/>}
 {notice&&<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
 {settings&&<GameSettings theme={activeTheme} screen={screen==='home'||screen==='modern'||screen==='music'||screen==='motion'||screen==='tabletop'||screen==='playground'||screen==='strategy'||screen==='expansion'||screen==='sports'||screen==='sport'||screen==='adventure'||screen==='challenge'||screen==='spin'||screen==='fighter'?'lobby':screen} view={view} camera={camera} quality={quality} audio={audioLevels} cinematic={cinematic} showCinematic={screen==='lobby'||(screen==='game'?state?.config.game==='ludo':game==='ludo')} roomCode={host.room?.code} connected={host.clients.filter(c=>c.online).length}
 onView={v=>{setView(v);if(screen==='game')setState(s=>s?{...s,config:{...s.config,view:v}}:s)}} onCamera={v=>{setCamera(v);setState(s=>s?{...s,config:{...s.config,camera:v}}:s);setReset(n=>n+1)}} onReset={()=>{setReset(n=>n+1);setSettings(false)}} onFullscreen={fullscreen} onQuality={qualityChange} onAudio={(key,value)=>setAudioLevels(v=>({...v,[key]:value}))} onCinematic={m=>{setCinematic(m);setState(s=>s?{...s,config:{...s.config,cinematic:m}}:s)}} onDevice={()=>{setSettings(false);if(screen==='game')host.setOpen(true);else location.assign('?join=')}} onClose={()=>setSettings(false)}/>}
 </main>
}
const query=new URLSearchParams(location.search);createRoot(document.getElementById('root')!).render(<RouteBoundary><Suspense fallback={<div className="pv-route-loading" role="status"><i/><strong>Preparing your game…</strong></div>}>{query.has('console')?<UniversalPhone/>:query.has('classic')?<ClassicController/>:query.has('motion')?(query.get('game')==='spin-clash'?<SpinController/>:isSport(query.get('game'))||isAdventure(query.get('game'))?<SportsController/>:<MotionControllerApp/>):query.has('join')?<ControllerApp/>:<App/>}</Suspense></RouteBoundary>);
if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(console.warn));
