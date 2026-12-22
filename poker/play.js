// Đánh cả ván (flop → river) với bot theo kiểu người chơi + huấn luyện viên. Chạy trong Worker, cần PK, MATCH
(function(G){'use strict';const P=G.PK,R=Math.random;
// xác suất theo loại bài: strong=hai đôi+, top=top pair/overpair, pair, draw, gut, ace, air
const TY={
 call:{n:'Hay call',vr:0.8,cont:{strong:1,top:1,pair:.9,draw:1,gut:.7,ace:.5,air:.12},rz:{strong:.35},bet:{strong:.6,top:.35,pair:.1,draw:.08,gut:.05,ace:.05,air:.05},sz:.5},
 nit:{n:'Siêu chặt',vr:0.25,cont:{strong:1,top:.75,pair:.3,draw:.6,gut:.1,ace:.05,air:0},rz:{strong:.5},bet:{strong:.8,top:.5,pair:.05,draw:.15,gut:.03,ace:.03,air:.02},sz:.6},
 mani:{n:'Điên',vr:0.8,cont:{strong:1,top:1,pair:.7,draw:1,gut:.7,ace:.45,air:.25},rz:{strong:.6,top:.3,draw:.4,gut:.25,air:.4},bet:{strong:.9,top:.85,pair:.5,draw:.8,gut:.7,ace:.6,air:.55},sz:1},
 reg:{n:'Reg giỏi',vr:0.55,cont:{strong:1,top:.95,pair:.6,draw:.95,gut:.4,ace:.25,air:.04},rz:{strong:.45,draw:.25,gut:.15},bet:{strong:.85,top:.7,pair:.15,draw:.55,gut:.4,ace:.25,air:.22},sz:.66}};
const cont=(T,c,z)=>Math.pow(T.cont[c],Math.min(2.4,Math.max(.45,z/.55)));
// bị raise (đã cược mà gặp raise): bỏ nhiều hơn hẳn trừ khi có bài mạnh
const face=(T,c,z,canR,rs)=>{const k=cont(T,c,z)*(rs&&c!=='strong'?T.vr:1),r=canR?k*(T.rz[c]||0):0;return[1-k,k-r,r]};
const cat=(V,bd)=>V.forEach(q=>q.c=P.strength(q.a,q.b,bd));
const raiseTo=(b,pot,st)=>{const x=+Math.min(st,b*3).toFixed(1);return x>=st*.8?st:x};
// equity bài mình với từng combo của đối thủ
function eqs(h,V,bd){const n=5-bd.length,E=new Float64Array(V.length),W=new Float64Array(V.length),dead=new Set([...h,...bd]),run=(ex)=>{const b=bd.concat(ex),x=P.evalCards([...h,...b]);for(let i=0;i<V.length;i++){const q=V[i];if(ex.includes(q.a)||ex.includes(q.b))continue;const y=P.evalCards([q.a,q.b,...b]);E[i]+=x>y?1:x===y?.5:0;W[i]++}};
  if(!n)run([]);else if(n===1){for(let c=0;c<52;c++)if(!dead.has(c))run([c])}else for(let k=0;k<220;k++){let a,b;do a=R()*52|0;while(dead.has(a));do b=R()*52|0;while(dead.has(b)||b===a);run([a,b])}
  return E.map((e,i)=>W[i]?e/W[i]:0)}
// pot: đã gồm cược của đối thủ (nếu có); b: số phải theo; st: stack của mình (đối thủ bằng mình trước khi cược)
function coach(o){const{hero,board,V,pot,b,st,type,ip}=o,T=TY[type];cat(V,board);const E=eqs(hero,V,board);let t=0,eq=0;V.forEach((q,i)=>{t+=q.w;eq+=q.w*E[i]});eq/=t;
  const sum=f=>{let s=0;V.forEach((q,i)=>s+=q.w*f(E[i],q.c));return s/t};
  // mình đặt X (tổng), đối thủ đã đặt b
  const agg=(X)=>{const z=(X-b)/(pot+b),can=!b&&X<st*.8,R2=can?raiseTo(X,pot,st):0;let rf=0,rc=0,a=0;V.forEach((q,i)=>{const[f,c,r]=face(T,q.c,z,can,b>0),e=E[i],w=q.w/t;a+=w*(f*pot+c*(e*(pot-b+2*X)-X));if(r){rf+=w*r*-X;rc+=w*r*(e*(pot+2*R2)-R2)}});return a+Math.max(rf,rc)};
  const A=[];if(b){A.push({k:'fold',ev:0},{k:'call',amt:b,ev:sum(e=>e*(pot+b)-b)});const x=raiseTo(b,pot,st);if(x>b*1.05)A.push({k:x>=st?'allin':'raise',amt:x,ev:agg(x)})}
  else{const vb=Math.min(st,T.sz*pot);let ch;if(ip)ch=eq*pot;else{let a=0,c=0;V.forEach((q,i)=>{const p=T.bet[q.c],w=q.w/t;a+=w*(1-p)*E[i]*pot;c+=w*p*(E[i]*(pot+2*vb)-vb)});ch=a+Math.max(0,c)}
    A.push({k:'check',ev:ch});for(const z of[.33,.75]){const x=+(pot*z).toFixed(1);if(x<st*.8)A.push({k:'bet',amt:x,z,ev:agg(x)})}if(st<=pot*1.6)A.push({k:'allin',amt:st,ev:agg(st)})}
  const M={};V.forEach(q=>M[q.c]=(M[q.c]||0)+q.w/t);let fe=null;if(!b)fe=sum((e,c)=>face(T,c,.75,false)[0]);
  return{A,eq,mix:M,need:b?b/(pot+b):null,fe}}
let g=null;
const pickW=L=>{let t=0;for(const q of L)t+=q.w;t*=R();for(const q of L){t-=q.w;if(t<=0)return q}return L[L.length-1]};
const bd=()=>g.full.slice(0,g.s);
const up=f=>{g.V.forEach(q=>q.w*=Math.max(1e-4,f(q.c)));const m=Math.max(...g.V.map(q=>q.w));g.V=g.V.filter(q=>q.w>m*1e-3||q.a===g.vil.a&&q.b===g.vil.b)};
const log=(w,k,a)=>g.log.push({s:g.s,w,k,a});
function start(fmt,type){const m=G.MATCH[fmt][R()*G.MATCH[fmt].length|0],ag=R()<.5,full=G.deal(5),HA=P.expand(ag?m.A():m.D(),full),VA=P.expand(ag?m.D():m.A(),full);const h=pickW(HA),L=VA.filter(q=>q.a!==h.a&&q.a!==h.b&&q.b!==h.a&&q.b!==h.b),v=pickW(L);
  const VR=P.expand(ag?m.D():m.A(),[...full.slice(0,3),h.a,h.b]);
  g={type,m,full,s:3,hero:[h.a,h.b],vil:v,V:VR,pot:m.pot,st:m.st,ip:ag?!!m.ip:!m.ip,me:ag?m.ag:m.df,op:ag?m.df:m.ag,log:[],inH:0,inV:0,st0:m.st,over:null};
  cat(g.V,bd());return go(g.ip?'v':'h')}
const vc=()=>P.strength(g.vil.a,g.vil.b,bd());
function vAct(){cat(g.V,bd());const T=TY[g.type],c=vc();if(R()<T.bet[c]&&g.st>0){let x=+Math.min(g.st,T.sz*g.pot).toFixed(1);if(x>g.st*.8)x=g.st;up(k=>T.bet[k]);g.pot+=x;g.inV+=x;g.b=x;log('v',x>=g.st?'allin':'bet',x);return true}up(k=>1-T.bet[k]);log('v','check');return false}
function vFace(X){cat(g.V,bd());const z=(X-g.b0)/(g.pot-X+g.b0),can=!g.b0&&X<g.st1*.8,T=TY[g.type],rs=g.b0>0,[f,c,r]=face(T,vc(),z,can,rs),u=R();
  if(u<f){up(k=>face(T,k,z,can,rs)[0]);log('v','fold');return'fold'}if(u<f+c){up(k=>face(T,k,z,can,rs)[1]);log('v','call',X-g.b0);g.pot+=X-g.b0;g.inV+=X-g.b0;return'call'}
  const Y=raiseTo(X,g.pot,g.st1);up(k=>face(T,k,z,can,rs)[2]);g.pot+=Y;g.inV+=Y;g.b=Y-X;log('v',Y>=g.st1?'allin':'raise',Y);return'raise'}
function end(w){const net=w==='h'?g.pot-g.inH:w==='v'?-g.inH:g.pot/2-g.inH;const pre=(g.m.pot)/2;g.over={w,net:+(net-(pre)).toFixed(1),vil:[g.vil.a,g.vil.b],show:!g.log.some(l=>l.k==='fold'),full:g.full};return view()}
function show(){const x=P.evalCards([...g.hero,...g.full]),y=P.evalCards([g.vil.a,g.vil.b,...g.full]);g.s=5;g.names=[P.catName(x),P.catName(y)];return end(x>y?'h':x<y?'v':'t')}
function nextS(){if(g.st<=.05||g.s===5)return show();g.s++;const c=g.full[g.s-1];g.V=g.V.filter(q=>q.a!==c&&q.b!==c);g.b=0;return go(g.ip?'v':'h')}
function go(who){g.b=0;if(who==='v')vAct();return view()}
function view(){const o={board:bd(),hero:g.hero,pot:g.pot,st:g.st,vst:+(g.st0-g.inV).toFixed(1),b:g.b||0,me:g.me,op:g.op,ip:g.ip,title:g.m.t,log:g.log.slice(),over:g.over,names:g.names,s:g.s,tn:TY[g.type].n};
  if(!g.over){const c=g.again?null:coach({hero:g.hero,board:bd(),V:g.V,pot:g.pot,b:Math.min(g.b||0,g.st),st:g.st,type:g.type,ip:g.ip});
    if(c)o.c=c;else{const k=coach({hero:g.hero,board:bd(),V:g.V,pot:g.pot,b:Math.min(g.b,g.st),st:g.st,type:g.type,ip:g.ip});k.A=k.A.slice(0,2);o.c=k}}
  return o}
function act(k,amt){const wasB=g.b||0;log('h',k,amt);g.again=false;
  if(k==='fold')return end('v');
  if(k==='check'){if(g.ip)return nextS();if(vAct()){return view()}return nextS()}
  if(k==='call'){const x=Math.min(wasB,g.st);g.pot+=x;g.inH+=x;g.st=+(g.st-x).toFixed(2);return nextS()}
  g.st1=g.st;g.b0=wasB;g.pot+=amt;g.inH+=amt;g.st=+(g.st-amt).toFixed(2);const r=vFace(amt);if(r==='fold')return end('h');if(r==='call')return nextS();g.again=true;return view()}
// soi ván: dựng range đối thủ từ % preflop và cách họ chơi các vòng trước
function analyze(o){let V=P.expand(P.topRange(o.pct),[...o.hero,...o.board]);const T=TY[o.type];for(let s=3;s<o.board.length+(o.b?1:0);s++){const b=o.board.slice(0,s);cat(V,b);const cur=s===o.board.length;V.forEach(q=>q.w*=Math.max(.002,cur||o.line==='bet'?T.bet[q.c]:o.line==='call'?cont(T,q.c,.6):1-T.bet[q.c]*.6))}
  return coach({hero:o.hero,board:o.board,V,pot:o.pot+o.b,b:o.b,st:o.st,type:o.type,ip:o.ip})}
G.PLAY={start,act,analyze,TY,coach};
})(self);
