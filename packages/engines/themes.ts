import type {GameId,ThemeId} from '../game-core/types';
export type Theme={id:ThemeId;game:GameId;name:string;sub:string;ground:string;accent:string;sky:string;tile:string;dark:string;material:string};
export const themes:Theme[]=[
{id:'royal',game:'ludo',name:'Royal Kingdom',sub:'Four realms. One crown.',ground:'#587e5e',accent:'#d6aa65',sky:'#a2c8cc',tile:'#f4e7cf',dark:'#334d37',material:'stone'},
{id:'classic-ludo',game:'ludo',name:'Classic',sub:'The timeless challenge',ground:'#754e3a',accent:'#e6bb76',sky:'#b4a385',tile:'#f6e8ce',dark:'#3d2920',material:'wood'},
{id:'galactic',game:'ludo',name:'Galactic Race',sub:'Across four star systems',ground:'#1b2648',accent:'#78e2fa',sky:'#263060',tile:'#d9f4ff',dark:'#111b3d',material:'metal'},
{id:'jungle',game:'snakes',name:'Jungle Expedition',sub:'Climb through the canopy',ground:'#43734e',accent:'#e4a855',sky:'#a0caa8',tile:'#e6ecc7',dark:'#254b32',material:'wood'},
{id:'classic-snakes',game:'snakes',name:'Classic',sub:'The original race',ground:'#896446',accent:'#e3b86d',sky:'#ad9573',tile:'#fff1d2',dark:'#543722',material:'wood'},
{id:'dragon',game:'snakes',name:'Dragon Valley',sub:'A mountain of surprises',ground:'#8e7161',accent:'#edc77e',sky:'#c3a8a0',tile:'#f0dfc8',dark:'#592f36',material:'stone'},
{id:'indonesia',game:'property',name:'Indonesia',sub:'Explore the archipelago',ground:'#238a8b',accent:'#dfb45e',sky:'#96d2d1',tile:'#fff1d6',dark:'#254e59',material:'wood'},
{id:'world',game:'property',name:'World Cities',sub:'Build a global portfolio',ground:'#698eaa',accent:'#f5cf7b',sky:'#c0d8e9',tile:'#f9edcc',dark:'#294864',material:'wood'},
{id:'metro',game:'property',name:'Metropolitan',sub:'Develop a city',ground:'#6d8994',accent:'#f0cd78',sky:'#aebfca',tile:'#eaf0e9',dark:'#263d49',material:'metal'}];
export const games={ludo:{name:'Ludo',desc:'Race your pieces home',max:4},snakes:{name:'Snakes & Ladders',desc:'Climb to the finish',max:6},property:{name:'Property Empire',desc:'Build your empire',max:6}};
export const themeOf=(id:ThemeId)=>themes.find(t=>t.id===id)!;
