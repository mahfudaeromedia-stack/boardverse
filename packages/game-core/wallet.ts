/** Virtual game currency only; integer credits, 1 credit = Rp1,000 in Indonesia. */
export const denominations=[500,100,50,20,10,5,1] as const;
export type Wallet=number[];
export type Transaction={from:number|null;to:number|null;amount:number;reason:string;tile?:number;detail?:string;beforeFrom?:number;afterFrom?:number;beforeTo?:number;afterTo?:number;};
export const startingWallet=():Wallet=>[2,2,3,5,3,3,5];
export function walletValue(w:Wallet){return denominations.reduce((s,d,i)=>s+d*(w[i]??0),0)}
export function makeWallet(amount:number):Wallet{if(!Number.isSafeInteger(amount)||amount<0)throw new Error('Invalid cash');return denominations.map(d=>{const n=Math.floor(amount/d);amount-=n*d;return n})}
export function validWallet(w:Wallet|undefined,cash:number):w is Wallet{return !!w&&w.length===denominations.length&&w.every(n=>Number.isSafeInteger(n)&&n>=0)&&walletValue(w)===cash}
export function walletFor(p:{cash:number;wallet?:Wallet}):Wallet{return validWallet(p.wallet,p.cash)?p.wallet.slice():makeWallet(p.cash)}
export function autoTender(w:Wallet,amount:number):Wallet{if(amount>walletValue(w)||amount<0)throw new Error('Insufficient funds');let rem=amount;const picked=w.map((n,i)=>{const v=Math.min(n,Math.floor(rem/denominations[i]));rem-=v*denominations[i];return v});if(rem){for(let i=w.length-1;i>=0;i--)if(w[i]>picked[i]&&denominations[i]>=rem){picked[i]++;rem=0;break}}if(rem)throw new Error('Payment unavailable');return picked}
export function validTender(w:Wallet,t:Wallet,amount:number){return t.length===w.length&&t.every((n,i)=>Number.isSafeInteger(n)&&n>=0&&n<=w[i])&&walletValue(t)>=amount}
export function payWallet(w:Wallet,amount:number,tender=autoTender(w,amount)){if(!validTender(w,tender,amount))throw new Error('Invalid notes');const change=makeWallet(walletValue(tender)-amount);return w.map((n,i)=>n-tender[i]+change[i])}
export function receiveWallet(w:Wallet,amount:number,exactNotes?:Wallet){const b=exactNotes&&walletValue(exactNotes)===amount?exactNotes:makeWallet(amount);return w.map((n,i)=>n+b[i])}
export function replayWallets(players:{cash:number;wallet?:Wallet}[],transactions:Transaction[],manual:Record<number,Wallet>={}):Wallet[]{const wallets=players.map(walletFor);transactions.forEach((t,i)=>{const tender=t.from===null?undefined:(manual[i]??autoTender(wallets[t.from],t.amount));if(t.from!==null)wallets[t.from]=payWallet(wallets[t.from],t.amount,tender);if(t.to!==null)wallets[t.to]=receiveWallet(wallets[t.to],t.amount,tender)});return wallets}
