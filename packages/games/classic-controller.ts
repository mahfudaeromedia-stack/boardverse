export type ClassicButton={id:string;label:string;disabled?:boolean;selected?:boolean;tone?:'light'|'dark'|'accent'};
export type ClassicField={id:string;label:string;min:number;max:number;step:number;value:number};
export type ClassicView={message:string;columns?:number;buttons:ClassicButton[];fields?:ClassicField[]};
export type ClassicAction={id:number;seat:number;revision:number;action:string;values:Record<string,number>};
export const emptyClassicView=(message:string):ClassicView=>({message,buttons:[]});
export function classicSeatViews(count:number,turn:number|null,view:ClassicView,privateViews?:(ClassicView|null)[]):(ClassicView|null)[]{
 if(privateViews)return Array.from({length:count},(_,i)=>privateViews[i]??emptyClassicView('Waiting'));
 return Array.from({length:count},(_,i)=>i===turn?view:emptyClassicView(turn===null?view.message:'Waiting for Player '+(turn+1)));
}
export function classicActionAllowed(views:(ClassicView|null)[],a:ClassicAction):boolean{
 const v=views[a.seat];if(!v||!v.buttons.some(b=>b.id===a.action&&!b.disabled))return false;
 return (v.fields??[]).every(f=>Number.isFinite(a.values?.[f.id])&&a.values[f.id]>=f.min&&a.values[f.id]<=f.max);
}
