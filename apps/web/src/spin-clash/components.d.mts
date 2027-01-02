import type {Loadout} from './battle-view.mjs';
export const RINGS:Record<string,[string,...number[]]>,WEIGHTS:Record<string,[string,...number[]]>,TIPS:Record<string,[string,...number[]]>;
export const PRESETS:Record<string,Pick<Loadout,'ring'|'weight'|'tip'>>;
export function profileStats(c:Loadout):Record<string,number>;
