import {OUTLINE} from './outline.mjs';
import {RING_OUTLINES} from './ring_outlines.mjs';
export const outlines={tri:OUTLINE,...RING_OUTLINES};
export const RINGS={tri:['Inferno Fang',24,.68,.16],twin:['Twin Fang',27,.73,.18],quad:['Quad Strike',30,.63,.15],hex:['Hex Guard',35,.38,.10],cyclone:['Cyclone Vane',23,.55,.12],orbit:['Smooth Orbit',31,.42,.08],hybrid:['Hybrid Wing',32,.51,.13]};
export const WEIGHTS={standard:['Bronze Standard',16,2.25],outer:['Tungsten Outer',25,2.50],light:['Aluminium Light',9,1.72]};
export const TIPS={round:['Rounded Grip',.60,.038],flat:['Flat Traction',.85,.050],point:['Precision Point',.35,.026]};
export const PRESETS={attack:{ring:'tri',weight:'standard',tip:'flat'},defense:{ring:'hex',weight:'outer',tip:'round'},stamina:{ring:'orbit',weight:'outer',tip:'point'},balance:{ring:'hybrid',weight:'standard',tip:'round'}};
export function assemble(c={}){
 const defaults=PRESETS[c.type]||PRESETS.attack,ring=RINGS[c.ring]?c.ring:defaults.ring,weight=WEIGHTS[c.weight]?c.weight:defaults.weight,tip=TIPS[c.tip]?c.tip:defaults.tip;
 const [,rm,restitution,lean]=RINGS[ring],[,wm,wr]=WEIGHTS[weight],[,traction,spinDrag]=TIPS[tip];
 const rs=outlines[ring].map(x=>x[0]),m2=rs.reduce((a,b)=>a+b*b,0)/rs.length,m4=rs.reduce((a,b)=>a+b**4,0)/rs.length;
 // Projected uniform annular mass moment, nominal component masses, core/chassis approximate.
 const mass=14+rm+wm,inertia=rm*(m4-1.42**4)/(2*(m2-1.42**2))+wm*wr**2+26;
 return {ring,weight,tip,mass,inertia,radius:Math.max(...rs),traction,spinDrag,restitution,lean};
}
// UI-only comparative ratings, derived from each assembled parameter, not independent buffs.
export function profileStats(c={}){
 const p=assemble(c),clip=x=>Math.round(Math.max(1,Math.min(99,x)));
 return {Attack:clip(25+70*p.restitution+26*p.traction),Defense:clip(22+1.25*(p.mass-40)+70*(.75-p.restitution)),Stamina:clip(20+70*(.069-p.spinDrag)/.048+Math.min(18,p.inertia/50)),Speed:clip(24+75*p.traction-0.4*(p.mass-40)),Stability:clip(24+260*(.25-p.lean)+.65*(p.mass-40)),Impact:clip(20+65*p.restitution+0.65*(p.mass-40)+5*(p.radius-3))};
}
