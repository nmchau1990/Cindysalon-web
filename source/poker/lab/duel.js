// node duel.js <play.js> <type> <dep> <n> <seed>
const fs=require('fs'),vm=require('vm'),D=require('path').join(__dirname,'../../../poker')+'/';const[,,pf,type,dep,n,seed,tab]=process.argv;let s=+seed||1;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
globalThis.self=globalThis;globalThis.importScripts=(...f)=>f.forEach(x=>{x=x.split('?')[0];vm.runInThisContext(fs.readFileSync(x==='play.js'?pf:D+x,'utf8'))});globalThis.postMessage=()=>{};importScripts('worker.js');
if(tab)PLAY.TY[type].st=JSON.parse(fs.readFileSync(tab));
let pre=0,cal=0,net=0,sq=0,mx=0,T0=Date.now();for(let i=0;i<+n;i++){let v=PLAY.start(i%2?'cash':'mtt',type,+dep);const p0=PLAY.peek2();let fst=1;while(!v.over){const a=v.c.A.reduce((x,y)=>y.ev>x.ev?y:x);if(fst){pre+=a.ev-p0.adj;fst=0}const t=Date.now();v=PLAY.act(a.k,a.amt);mx=Math.max(mx,Date.now()-t)}net+=v.over.net;sq+=v.over.net**2}
console.log(tab?'TAP':'GOC',pf.includes('old')?'CU ':'MOI',type,'dep',dep,'lai/van',(net/n).toFixed(2),'+-',(Math.sqrt(sq/n)/Math.sqrt(n)).toFixed(2),'du doan',(pre/n).toFixed(2),'max',mx,'ms','tb',((Date.now()-T0)/n).toFixed(0));
