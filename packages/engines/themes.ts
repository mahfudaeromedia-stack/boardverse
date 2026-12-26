import type {GameId,ThemeId} from '../game-core/types';
export type Theme={id:ThemeId;game:GameId;name:string;sub:string;ground:string;accent:string;sky:string;tile:string;dark:string;material:string};
export const themes:Theme[]=[
{id:'royal',game:'ludo',name:'Royal Kingdom',sub:'Empat kerajaan. Satu mahkota.',ground:'#587e5e',accent:'#d6aa65',sky:'#a2c8cc',tile:'#f4e7cf',dark:'#334d37',material:'stone'},
{id:'classic-ludo',game:'ludo',name:'Classic',sub:'Tantangan klasik.',ground:'#754e3a',accent:'#e6bb76',sky:'#b4a385',tile:'#f6e8ce',dark:'#3d2920',material:'wood'},
{id:'galactic',game:'ludo',name:'Galactic Race',sub:'Melintasi empat sistem bintang.',ground:'#1b2648',accent:'#78e2fa',sky:'#263060',tile:'#d9f4ff',dark:'#111b3d',material:'metal'},
{id:'jungle',game:'snakes',name:'Jungle Expedition',sub:'Jelajahi rimba.',ground:'#43734e',accent:'#e4a855',sky:'#a0caa8',tile:'#e6ecc7',dark:'#254b32',material:'wood'},
{id:'classic-snakes',game:'snakes',name:'Classic',sub:'Perlombaan klasik.',ground:'#896446',accent:'#e3b86d',sky:'#ad9573',tile:'#fff1d2',dark:'#543722',material:'wood'},
{id:'dragon',game:'snakes',name:'Dragon Valley',sub:'Petualangan di lembah naga.',ground:'#8e7161',accent:'#edc77e',sky:'#c3a8a0',tile:'#f0dfc8',dark:'#592f36',material:'stone'},
{id:'indonesia',game:'property',name:'Indonesia',sub:'Jelajahi Nusantara.',ground:'#238a8b',accent:'#dfb45e',sky:'#96d2d1',tile:'#fff1d6',dark:'#254e59',material:'wood'},
{id:'world',game:'property',name:'World Cities',sub:'Bangun aset di berbagai kota.',ground:'#698eaa',accent:'#f5cf7b',sky:'#c0d8e9',tile:'#f9edcc',dark:'#294864',material:'wood'},
{id:'metro',game:'property',name:'Metropolitan',sub:'Kembangkan sebuah kota.',ground:'#6d8994',accent:'#f0cd78',sky:'#aebfca',tile:'#eaf0e9',dark:'#263d49',material:'metal'}];
export const games={ludo:{name:'Ludo',desc:'Bring every pawn home',max:4},snakes:{name:'Snakes & Ladders',desc:'Reach the final square',max:6},property:{name:'Property Empire',desc:'Build your property portfolio',max:6}};
export const themeOf=(id:ThemeId)=>themes.find(t=>t.id===id)!;
