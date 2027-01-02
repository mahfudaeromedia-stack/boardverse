import type {GameId} from '../game-core/types';
import type {MotionGameId} from './motion';
export type LivingWorld='classic'|'motion'|'music';
import type {ExpansionGame} from './classic-expansion';
import type {SportGameId} from './motion-sports';
import type {AdventureId} from './motion-adventure';
export type SceneId='home'|'classic'|'motion'|'music'|'tabletop'|'playground'|'strategy'|'sports'|'adventure';
export type PortalTarget=LivingWorld|MotionGameId|GameId|ExpansionGame|SportGameId|AdventureId|'spin-clash'|'sports';
export type ScenePortal={id:PortalTarget;name:string;detail:string;x:number;y:number;width:number;height:number;sign?:boolean;accent:string};
export const livingScenes:Record<SceneId,{title:string;image:string;portals:readonly ScenePortal[]}>={
 home:{title:'Playverse',image:'/playverse/living/home.webp',portals:[
  {id:'classic',name:'Classic World',detail:'Board & tabletop games',x:18.2,y:40.0,width:18,height:27,sign:true,accent:'#ffcb80'},
  {id:'motion',name:'Motion Arena',detail:'Motion-powered challenges',x:50.0,y:47.4,width:22,height:24,sign:true,accent:'#80eeff'},
  {id:'music',name:'Music Stage',detail:'Play, perform & keep the beat',x:83.6,y:49.2,width:19,height:24,sign:true,accent:'#ffc5fa'},
 ]},
 classic:{title:'Classic World',image:'/playverse/living/classic.webp',portals:[
  {id:'ludo',name:'Ludo',detail:'Race to the finish',x:20,y:38,width:29,height:55,accent:'#ffdb83'},
  {id:'snakes',name:'Snakes & Ladders',detail:'Climb the board',x:50,y:32,width:30,height:61,accent:'#b8ff9b'},
  {id:'property',name:'Property Empire',detail:'Build your fortune',x:80.5,y:38,width:30,height:55,accent:'#ffdb83'},
 ]},
 tabletop:{title:'Tabletop Pavilion',image:'/playverse/living/tabletop.webp',portals:[
  {id:'congklak',name:'Congklak',detail:'Sow & collect seeds',x:13,y:35,width:25,height:60,accent:'#ffdb83'},
  {id:'checkers',name:'Checkers',detail:'Capture & crown',x:37.5,y:35,width:24,height:60,accent:'#b8ff9b'},
  {id:'domino',name:'Domino',detail:'Match the open ends',x:62.5,y:35,width:24,height:60,accent:'#ffdb83'},
  {id:'labyrinth',name:'Labyrinth',detail:'Find the golden gate',x:87,y:35,width:25,height:60,accent:'#a3eeff'},
 ]},
 playground:{title:'Heritage Playground',image:'/playverse/living/playground.webp',portals:[
  {id:'bekel',name:'Bekel',detail:'Toss, collect & catch',x:13,y:36,width:25,height:60,accent:'#ffd891'},
  {id:'gasing',name:'Gasing Battle',detail:'Spin to survive',x:38,y:36,width:24,height:60,accent:'#b8ff9b'},
  {id:'marbles',name:'Marble Arena',detail:'Aim & clear the ring',x:62.5,y:36,width:24,height:60,accent:'#a3eeff'},
  {id:'engklek',name:'Engklek',detail:'Throw & hop',x:87,y:36,width:25,height:60,accent:'#ffdb83'},
 ]},
 strategy:{title:'Strategy Garden',image:'/playverse/living/strategy.webp',portals:[
  {id:'dam',name:'Dam-Daman',detail:'Capture along the lines',x:13,y:36,width:25,height:60,accent:'#ffd891'},
  {id:'chess',name:'Chess',detail:'Think ahead & checkmate',x:38,y:36,width:24,height:60,accent:'#b8ff9b'},
  {id:'tower',name:'Tower Balance',detail:'Pull without toppling',x:62.5,y:36,width:24,height:60,accent:'#a3eeff'},
  {id:'carrom',name:'Carrom',detail:'Strike & pocket coins',x:87,y:36,width:25,height:60,accent:'#ffdb83'},
 ]},
 motion:{title:'Motion Arena',image:'/playverse/living/motion-v072.webp',portals:[
  {id:'saber',name:'Starblade',detail:'Slice incoming targets',x:17,y:36,width:32,height:60,accent:'#8feaff'},
  {id:'spin-clash',name:'Spin Clash',detail:'Launch & battle',x:50,y:36,width:32,height:60,accent:'#ffc16b'},
  {id:'sports',name:'Sports Arena',detail:'Play motion sports',x:83,y:36,width:32,height:60,accent:'#b8ff9b'},
 ]},
 sports:{title:'Sports Arena',image:'/playverse/living/sports.webp',portals:[
  {id:'strike',name:'Strike Arena',detail:'Roll & knock down the pins',x:13,y:36,width:25,height:60,accent:'#ffdb83'},
  {id:'arrow',name:'Arrow Quest',detail:'Draw, aim & release',x:38,y:36,width:24,height:60,accent:'#b8ff9b'},
  {id:'hoop',name:'Hoop Rush',detail:'Arc the ball into the hoop',x:62.5,y:36,width:24,height:60,accent:'#ffab8d'},
  {id:'ocean',name:'Ocean Catch',detail:'Cast, hook & reel',x:87,y:36,width:25,height:60,accent:'#a3eeff'},
 ]},
 adventure:{title:'Adventure Park',image:'/playverse/living/adventure.webp',portals:[
  {id:'punch',name:'Punch Rush',detail:'Strike the glowing training pads',x:17,y:36,width:31,height:60,accent:'#f0a8f9'},
  {id:'racer',name:'Island Racer',detail:'Steer the coastal circuit',x:50,y:36,width:32,height:60,accent:'#81f5ea'},
  {id:'shuttle',name:'Shuttle Clash',detail:'Time your return',x:83,y:36,width:31,height:60,accent:'#ffe49d'},
 ]},
 music:{title:'Music Stage',image:'/playverse/living/music.webp',portals:[
  {id:'rhythm',name:'Rhythm Quest',detail:'Match the beat & hold the notes',x:16,y:35,width:31,height:60,accent:'#8feaff'},
  {id:'angklung',name:'Angklung Orchestra',detail:'Shake & perform',x:50,y:35,width:33,height:60,accent:'#ffdb83'},
  {id:'drum',name:'Drum Nation',detail:'Play four drums in time',x:83.5,y:35,width:31,height:60,accent:'#f1a2eb'},
 ]},
};
export function motionWorld(game:MotionGameId):'motion'|'music'{return game==='saber'?'motion':'music'}
