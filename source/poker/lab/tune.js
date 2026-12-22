// node tune.js <street> <secs> <tabIn|-> <tabOut> : tim bang choi it bi khai thac nhat
const fs=require('fs'),vm=require('vm'),D=require('path').join(__dirname,'../../../poker')+'/';const[,,S_,secs,tin,tout]=process.argv,S=+S_;
let s=1;const seed=x=>s=x;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
globalThis.self=globalThis;globalThis.importScripts=(...f)=>f.forEach(x=>vm.runInThisContext(fs.readFileSync(D+x.split('?')[0],'utf8')));globalThis.postMessage=()=>{};importScripts('worker.js');
PLAY.rec=true;const T=PLAY.TY.reg,cl=x=>JSON.parse(JSON.stringify(x));const b0={cont:T.cont,rz:{strong:.45,top:0,pair:0,draw:.25,gut:.15,ace:0,air:0},bet:T.bet,sz:T.sz,vr:T.vr};
T.st=tin!=='-'?JSON.parse(fs.readFileSync(tin)):{3:cl(b0),4:cl(b0),5:cl(b0)};
// thu thap trang thai dau vong S
const need={3:[260,200],4:[260,200],5:[1500,1500]}[S],dep=S===5?0:1;const st=[];seed(99+S);
const orig=PLAY.coach;let guard=0;while(st.length<need[0]+need[1]&&guard++<60000){let v=PLAY.start(guard%2?'cash':'mtt','reg',0),last=0;while(!v.over){const g=PLAY.peek();if(g.s===S&&last!==S&&g.fresh){st.push(cl({hero:g.hero,board:g.board,V:g.V0,pot:g.pot0,st:g.stk0,type:'reg',ip:g.ip}));break}last=v.s;
  const A=v.c.A,a=Math.random()<.75?A.reduce((x,y)=>y.ev>x.ev?y:x):A[Math.random()*A.length|0];if(a.k==='fold')break;v=PLAY.act(a.k,a.amt)}}
const tr=st.slice(0,need[0]),te=st.slice(need[0]);const ev=L=>{let t=0;L.forEach((o,i)=>{seed(i*7+1);t+=PLAY.street({...o,V:o.V},dep,S===3?6:10)/o.pot});return t/L.length};
const t0=Date.now();let best=ev(tr),h0=ev(te),b_=best,n=0;console.log('vong',S,'mau',tr.length,te.length,'dau',best.toFixed(4),'kiem tra',h0.toFixed(4),(Date.now()-t0)/1000);
let rs=12345;const rnd=()=>{rs=rs*1103515245+12345&0x7fffffff;return rs/0x7fffffff};
const cats=S===5?['strong','top','pair','ace','air']:['strong','top','pair','draw','gut','ace','air'];let step=.3;
while(Date.now()-t0<secs*1000){const o=cl(T.st[S]),k=1+(rnd()*3|0);for(let i=0;i<k;i++){const g=rnd(),c=cats[rnd()*cats.length|0],d=(rnd()*2-1)*step,cp=x=>Math.min(1,Math.max(0,x));if(g<.38)o.bet[c]=cp(o.bet[c]+d);else if(g<.7)o.cont[c]=cp(o.cont[c]+d);else if(g<.82)o.rz[c]=cp((o.rz[c]||0)+d);else if(g<.92)o.sz=Math.min(1.5,Math.max(.25,o.sz+d));else o.vr=Math.min(1,Math.max(.1,o.vr+d))}
  const old=T.st[S];T.st[S]=o;const e=ev(tr);n++;if(e<best-1e-5)best=e;else T.st[S]=old;step=Math.max(.06,.3*(1-(Date.now()-t0)/secs/1000))}
const R2=x=>JSON.parse(JSON.stringify(x,(k,v)=>typeof v==='number'?+v.toFixed(2):v));T.st[S]=R2(T.st[S]);
console.log('thu',n,'tap',b_.toFixed(4),'->',ev(tr).toFixed(4),'| kiem tra',h0.toFixed(4),'->',ev(te).toFixed(4));console.log(JSON.stringify(T.st[S]));fs.writeFileSync(tout,JSON.stringify(T.st));
