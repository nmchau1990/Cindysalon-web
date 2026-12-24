importScripts('eq.js?v=1','engine.js?v=2','charts.js?v=2');
const P=PK,R=Math.random,pick=a=>a[R()*a.length|0];
const deal=n=>{const s=[];while(s.length<n){const c=R()*52|0;if(!s.includes(c))s.push(c)}return s};
const ch=id=>CHARTS.find(c=>c.id===id);
const w2=(a,wa,b,wb)=>{const x=P.parseRange(a),y=P.parseRange(b||'');return x.map((v,i)=>v?wa:y[i]?wb:0)};
const openR=id=>{const c=ch(id);return w2(c.R,1,c.mix,.5)};
const callR=id=>{const c=ch(id);const r=P.parseRange(c.C),m=P.parseRange(c.mixRC||''),n=P.parseRange(c.mixCF||'');return r.map((v,i)=>v?1:m[i]?.5:n[i]?.5:0)};
const raiseR=id=>{const c=ch(id);const r=P.parseRange(c.R),m=P.parseRange(c.mixRC||''),n=P.parseRange(c.mixRF||'');return r.map((v,i)=>v?1:m[i]?.5:n[i]?.4:0)};
// các thế trận: pot sau flop, stack còn, range người tấn công / phòng thủ, ai có vị trí
const MATCH={cash:[
 {t:'BTN mở, BB call',ag:'BTN',df:'BB',A:()=>openR('c-btn'),D:()=>callR('c-bb-btn'),pot:5.5,st:97.5,ip:1},
 {t:'CO mở, BB call',ag:'CO',df:'BB',A:()=>openR('c-co'),D:()=>callR('c-bb-co'),pot:5.5,st:97.5,ip:1},
 {t:'UTG mở, BB call',ag:'UTG',df:'BB',A:()=>openR('c-utg'),D:()=>callR('c-bb-utg'),pot:5.5,st:97.5,ip:1},
 {t:'BB 3-bet, BTN call',ag:'BB',df:'BTN',A:()=>raiseR('c-bb-btn'),D:()=>callR('c-btn-3b'),pot:22.5,st:89,ip:0}],
mtt:[
 {t:'BTN mở, BB call (40bb)',ag:'BTN',df:'BB',A:()=>openR('m-btn'),D:()=>callR('m-bb-btn'),pot:5.7,st:37.9,ip:1},
 {t:'UTG mở, BB call (40bb)',ag:'UTG',df:'BB',A:()=>openR('m-utg'),D:()=>callR('m-bb-utg'),pot:5.7,st:37.9,ip:1},
 {t:'BTN mở, BB call (25bb)',ag:'BTN',df:'BB',A:()=>openR('m20-btn'),D:()=>callR('m-bb-btn'),pot:5.5,st:23,ip:1}]};
function trim(L,n){if(L.length<=n)return L;const a=[...L];for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
function riverSpot(fmt){for(let tr=0;tr<12;tr++){
  const m=pick(MATCH[fmt]),bd=deal(5),f=bd.slice(0,3),t4=bd.slice(0,4),line=pick(m.pot>20?['cb','cx']:['cb','cx','cb']);
  let A=P.narrow(P.expand(m.A(),bd),f,'cbet'),D=P.narrow(P.expand(m.D(),bd),f,'callF');const cf=.33;let pot=m.pot*(1+2*cf),st=m.st-m.pot*cf;
  if(line==='cb'){A=P.narrow(A,t4,'barrel');D=P.narrow(D,t4,'callT');const b=pot*.66;pot+=2*b;st-=b}else A=P.narrow(A,t4,'xback');
  if(st<pot*.25||A.length<15||D.length<15)continue;A=trim(A,210);D=trim(D,210);
  const oop=m.ip?D:A,ip=m.ip?A:D,sz=st<pot*1.05?[.4,st/pot]:[.5,1];const s=P.river({board:bd,pot,stack:st,oop,ip,sizes:sz,iters:160});
  const rt=s.root,xi=rt.acts.findIndex(a=>a.n==='check');
  // các điểm quyết định: OOP đầu, IP sau check, IP gặp cược, OOP check rồi gặp cược
  const nodes=[{k:rt,L:oop,p:0,h:[]},{k:rt.kids[xi],L:ip,p:1,h:['check']}];
  rt.acts.forEach((a,i)=>{if(a.n==='bet'){nodes.push({k:rt.kids[i],L:ip,p:1,h:['bet',a.amt],r:i});nodes.push({k:rt.kids[xi].kids[i],L:oop,p:0,h:['check','bet',a.amt],r:i})}});
  const nd=pick(nodes),k=nd.k,n=nd.L.length;if(!k.acts)continue;
  if(nd.h.length){const src=nd.h[0]==='bet'?rt.S:nd.h[1]==='bet'?rt.kids[xi].S:null;if(src){const nn=nd.h[0]==='bet'?oop.length:ip.length;let q=0;for(let i=0;i<nn;i++)q+=src[nd.r*nn+i];if(q/nn<.03)continue}}
  const cand=[];for(let i=0;i<n;i++){const ev=k.E.map(e=>e[i]),o=[...ev].sort((a,b)=>b-a);let reach=nd.L[i].w;if(nd.h[1]==='bet'&&nd.p===0)reach*=rt.S[xi*n+i];if(reach<.08)continue;const gap=(o[0]-o[o.length-1])/pot;if(gap<.03)continue;const mid=(o[0]-o[1])/pot;cand.push({i,z:reach*(mid<.35?1:.15)})}
  if(!cand.length)continue;let tot=cand.reduce((a,c)=>a+c.z,0)*R(),c=cand[0];for(c of cand){tot-=c.z;if(tot<=0)break}
  const i=c.i,h=nd.L[i];let agg=k.acts.map((_,a)=>{let s=0,t=0;for(let j=0;j<n;j++){const w=nd.L[j].w;s+=w*k.S[a*n+j];t+=w}return s/t});
  const opp=nd.p?oop:ip;
  return{board:bd,hero:[h.a,h.b],pot,stack:st,title:m.t,line,ag:m.ag,df:m.df,heroPos:(nd.p===1)===!!m.ip?m.ag:m.df,vilPos:(nd.p===1)===!!m.ip?m.df:m.ag,heroIP:nd.p===1,hist:nd.h,
   acts:k.acts,ev:k.E.map(e=>e[i]),freq:k.acts.map((_,a)=>k.S[a*n+i]),agg,expl:s.expl,made:P.catName(P.evalCards([h.a,h.b,...bd])),
   rawEq:P.equity([{...h,w:1}],opp,bd,1e9)}}
 return null}
function flopSpot(fmt){for(let k=0;k<30;k++){const m=pick(MATCH[fmt]),bd=deal(3),A=P.expand(m.A(),bd),D=P.expand(m.D(),bd),e=P.equity(A,D,bd,25000);
  if((e>.522&&e<.538)||(e>.478&&e<.482))continue;const s=L=>{let t=0,g=0;for(const z of L){t+=z.w;if(P.strength(z.a,z.b,bd)==='strong')g+=z.w}return g/t};
  const z={board:bd,title:m.t,ag:m.ag,df:m.df,ip:!!m.ip,eq:e,nutA:s(A),nutD:s(D)};if(Math.abs(e-.53)<.03&&R()<.45)continue;return z}return null}
function eqSpot(){const bd=deal(pick([0,3,3,4])),dead=bd,rs=[['Top 5%',5],['Top 10%',10],['Top 20%',20],['Top 35%',35],['Top 50%',50]],r=pick(rs);
  const w=P.topRange(r[1]),mine=P.topRange(30),L=P.expand(mine,dead),h=pick(L),V=P.expand(w,[...bd,h.a,h.b]);
  const up=[],dn=[];for(let i=0;i<169;i++)if(w[i]){const o=V.filter(q=>q.h===i);if(!o.length)continue;(P.equity([{...h,w:1}],o,bd,1500)>=.5?up:dn).push([i,o.length])}
  return{board:bd,hero:[h.a,h.b],p:r[1],rw:Array.from(w),up,dn,eq:P.equity([{...h,w:1}],V,bd,40000)}}
self.MATCH=MATCH;self.deal=deal;importScripts('play.js?v=5','sng.js?v=1');
self.onmessage=e=>{const{id,fn,a}=e.data;let r,err;try{
  if(fn==='river')r=riverSpot(a);else if(fn==='flop')r=flopSpot(a);else if(fn==='eqspot')r=eqSpot();else if(fn==='pstart')r=PLAY.start(a.f,a.t);else if(fn==='pact')r=PLAY.act(a.k,a.amt);else if(fn==='sstart')r=SNG.start();else if(fn==='sact')r=SNG.act(a.k,a.amt);else if(fn==='analyze')r=PLAY.analyze(a);
  else if(fn==='pushfold')r=P.pushfold(a);else if(fn==='reshove')r=P.reshove(a);
  else if(fn==='equity'){const D=a.board||[];const X=a.h1?[{a:a.h1[0],b:a.h1[1],w:1}]:P.expand(a.r1,D),Y=a.h2?[{a:a.h2[0],b:a.h2[1],w:1}]:P.expand(a.r2,[...D,...(a.h1||[])]);r=X.length&&Y.length?P.equity(X,Y,D,a.iters||120000):null}
 }catch(x){err=String(x&&x.stack||x)}postMessage({id,r,err})};
