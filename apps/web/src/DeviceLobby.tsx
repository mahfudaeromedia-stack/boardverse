import {useEffect,useRef} from 'react';
import {roomQR} from './qr';
export function DeviceLobby({phone,online,code,status,game,names,connected,onName,onPhone}:{phone:boolean;online:boolean;code?:string;status:string;game:string;names:string[];connected:boolean[];onName:(i:number,name:string)=>void;onPhone:(phone:boolean)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const url=code?new URL(location.pathname,location.origin):null;
 if(url){url.searchParams.set('motion',code!);url.searchParams.set('game',game)}
 const link=url?.href??'';
 useEffect(()=>{const el=canvas.current;if(!el||!link)return;try{const qr=roomQR(link);el.width=el.height=qr.length+8;const ctx=el.getContext('2d')!;ctx.fillStyle='#fff';ctx.fillRect(0,0,el.width,el.height);ctx.fillStyle='#091222';qr.forEach((r,y)=>r.forEach((v,x)=>{if(v)ctx.fillRect(x+4,y+4,1,1)}))}catch{el.width=el.height=0}},[link]);
 return <div className="sc-lobby"><div className="sc-control-mode"><button aria-pressed={!phone} onClick={()=>onPhone(false)}>Local play</button><button aria-pressed={phone} onClick={()=>onPhone(true)}>Phone controllers</button></div>
 <div className="sc-seats">{names.map((name,i)=><label key={i}><span className="sc-seat-number">{i+1}</span><input aria-label={'Player '+(i+1)+' name'} maxLength={20} value={name} onChange={e=>onName(i,e.target.value)}/><span className={phone&&!connected[i]?'pending':'connected'}>{!phone?'Local player':connected[i]?'Connected':'Waiting'}</span></label>)}</div>
 {phone&&<div className="sc-pair"><div>{link&&<canvas ref={canvas} aria-label="Scan to connect phone"/>}</div><div><h3>{code?'ROOM '+code:'Opening room…'}</h3><p>{online?'Scan with each phone, then choose a player.':status}</p>{link&&<><a href={link} target="_blank" rel="noreferrer">Open controller</a><button onClick={()=>void navigator.clipboard?.writeText(link)}>Copy link</button></>}</div></div>}
 </div>
}
