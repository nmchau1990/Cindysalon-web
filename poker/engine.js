// Bộ máy tính toán: equity, ICM, push/fold Nash, solver river. Chạy trong Worker, trang và Node (test).
(function(G){'use strict';
const RK='23456789TJQKA',SU='cdhs';
const N=169;
// ---------- tên bài ----------
const row=h=>h/13|0,col=h=>h%13;
const nameOf=h=>{const r=row(h),c=col(h),a=RK[12-r],b=RK[12-c];return r===c?a+a:r<c?a+b+'s':b+a+'o'};
const NAMES=[],IDX={};for(let i=0;i<N;i++){NAMES.push(nameOf(i));IDX[NAMES[i]]=i}
const NC=NAMES.map(n=>n.length===2?6:n[2]==='s'?4:12);
const classOf=(a,b)=>{let x=a>>2,y=b>>2;if(x<y){const t=x;x=y;y=t}const s=(a&3)===(b&3);return s&&x!==y?(12-x)*13+(12-y):(12-y)*13+(12-x)};
const cardStr=c=>RK[c>>2]+SU[c&3];
const parseCard=s=>RK.indexOf(s[0].toUpperCase())*4+SU.indexOf(s[1].toLowerCase());
const combosOf=h=>{const x=12-row(h),y=12-col(h),o=[];
  if(x===y){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)o.push([x*4+i,x*4+j])}
  else if(row(h)<col(h)){for(let i=0;i<4;i++)o.push([x*4+i,y*4+i])}
  else for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)o.push([y*4+i,x*4+j]);
  return o};
const COMB=NAMES.map((_,i)=>combosOf(i));
// ---------- range ----------
function parseRange(str){const w=new Float64Array(N);if(!str)return w;
  for(let t of str.split(',')){t=t.trim();if(!t)continue;let v=1;const k=t.indexOf(':');if(k>0){v=+t.slice(k+1);t=t.slice(0,k)}
    const set=n=>{if(!(n in IDX))throw Error('range? '+t);w[IDX[n]]=v};
    const plus=t.endsWith('+');if(plus)t=t.slice(0,-1);
    const one=(q)=>{const a=RK.indexOf(q[0]),b=RK.indexOf(q[1]);return[a,b,q[2]||'']};
    if(t.includes('-')){const[p,q]=t.split('-').map(one);
      if(p[0]===p[1]){for(let i=Math.min(p[0],q[0]);i<=Math.max(p[0],q[0]);i++)set(RK[i]+RK[i])}
      else for(let i=Math.min(p[1],q[1]);i<=Math.max(p[1],q[1]);i++)set(RK[p[0]]+RK[i]+p[2]);
    }else{const[a,b,s]=one(t);
      if(a===b){for(let i=a;i<=(plus?12:a);i++)set(RK[i]+RK[i])}
      else for(let i=b;i<=(plus?a-1:b);i++)set(RK[a]+RK[i]+s)}
  }return w}
const pct=w=>{let s=0;for(let i=0;i<N;i++)s+=w[i]*NC[i];return s/1326*100};
// ---------- bảng equity ----------
let EQ=null,W=null;
function load(){if(EQ)return;const bin=typeof atob!=='undefined'?atob(G.EQ64):Buffer.from(G.EQ64,'base64').toString('binary');
  EQ=new Float32Array(N*N);W=new Float32Array(N*N);let p=0;
  for(let a=0;a<N;a++)for(let b=a;b<N;b++){const v=(bin.charCodeAt(p)<<8|bin.charCodeAt(p+1))/1e4;p+=2;EQ[a*N+b]=v;EQ[b*N+a]=1-v}
  for(let a=0;a<N;a++)for(let b=0;b<N;b++){let n=0;for(const x of COMB[a])for(const y of COMB[b])if(x[0]!==y[0]&&x[0]!==y[1]&&x[1]!==y[0]&&x[1]!==y[1])n++;W[a*N+b]=n}}
function eqVsRange(h,r){load();let s=0,t=0;for(let b=0;b<N;b++)if(r[b]){const w=r[b]*W[h*N+b];s+=w*EQ[h*N+b];t+=w}return t?s/t:0}
let ORDER=null;
function order(){if(ORDER)return ORDER;load();let r=new Float64Array(N).fill(1);
  for(let k=0;k<3;k++){const e=NAMES.map((_,h)=>eqVsRange(h,r)*.6+eqVsRange(h,new Float64Array(N).fill(1))*.4);ORDER=[...e.keys()].sort((a,b)=>e[b]-e[a]);r=topRange(35,ORDER)}
  return ORDER}
function topRange(p,ord){ord=ord||order();const w=new Float64Array(N);let left=p/100*1326;for(const h of ord){if(left<=0)break;const f=Math.min(1,left/NC[h]);w[h]=f>.5?1:0;left-=NC[h]}return w}
// ---------- so bài 7 lá ----------
const TOP=new Uint16Array(8192),ST=new Uint8Array(8192),PC=new Uint8Array(8192);
const hi=x=>31-Math.clz32(x);
for(let m=0;m<8192;m++){let r=m,t=0,n=0;while(r&&n<5){const k=hi(r);t|=1<<k;r&=~(1<<k);n++}TOP[m]=t;let c=0;for(let q=m;q;q&=q-1)c++;PC[m]=c;
  for(let h=12;h>=4;h--)if(((m>>(h-4))&31)===31){ST[m]=h;break}if(!ST[m]&&(m&0x100F)===0x100F)ST[m]=3}
function evalMasks(a,b,d,e){
  const f=PC[a]>4?a:PC[b]>4?b:PC[d]>4?d:PC[e]>4?e:0;
  if(f)return ST[f]?8<<20|ST[f]:5<<20|TOP[f];
  const g1=a|b|d|e,g2=(a&b)|(d&e)|((a|b)&(d|e)),g3=((a&b)&(d|e))|((d&e)&(a|b)),g4=a&b&d&e;
  if(g4){const q=hi(g4);return 7<<20|q<<4|hi(g1&~(1<<q))}
  if(g3){const t=hi(g3),r=g2&~(1<<t);if(r)return 6<<20|t<<4|hi(r)}
  if(ST[g1])return 4<<20|ST[g1];
  const k=(m,n)=>{let v=0;while(n--){if(m){const x=hi(m);v=v<<4|x;m&=~(1<<x)}else v<<=4}return v};
  if(g3){const t=hi(g3);return 3<<20|t<<8|k(g1&~(1<<t),2)}
  if(g2){const p=hi(g2),r=g2&~(1<<p);if(r){const q=hi(r);return 2<<20|p<<8|q<<4|k(g1&~(1<<p)&~(1<<q),1)}return 1<<20|p<<12|k(g1&~(1<<p),3)}
  return TOP[g1]}
const M=[0,0,0,0];
function evalCards(cs){M[0]=M[1]=M[2]=M[3]=0;for(const c of cs)M[c&3]|=1<<(c>>2);return evalMasks(M[0],M[1],M[2],M[3])}
const CAT=['Mậu thầu','Một đôi','Hai đôi','Sám','Sảnh','Thùng','Cù lũ','Tứ quý','Thùng phá sảnh'];
const catName=v=>CAT[v>>20];
// ---------- combo + equity trên board ----------
function expand(r,dead){const o=[];const D=new Set(dead);for(let h=0;h<N;h++)if(r[h]>0)for(const c of COMB[h])if(!D.has(c[0])&&!D.has(c[1]))o.push({a:c[0],b:c[1],w:r[h],h});return o}
function equity(A,B,board,iters,rnd){rnd=rnd||Math.random;let s=0,t=0;const need=5-board.length;
  const run=(x,y,extra,w)=>{const bd=extra?board.concat(extra):board;const e=evalCards([x.a,x.b,...bd]),f=evalCards([y.a,y.b,...bd]);s+=w*(e>f?1:e===f?.5:0);t+=w};
  const clash=(x,y)=>x.a===y.a||x.a===y.b||x.b===y.a||x.b===y.b;
  const rest=(x,y)=>{const o=[];for(let c=0;c<52;c++)if(c!==x.a&&c!==x.b&&c!==y.a&&c!==y.b&&!board.includes(c))o.push(c);return o};
  const boards=need===0?1:need===1?44:need===2?990:1.7e6;
  if(A.length*B.length*boards<iters*1.5){
    for(const x of A)for(const y of B){if(clash(x,y))continue;const w=x.w*y.w;if(!need){run(x,y,null,w);continue}const d=rest(x,y);
      if(need===1)for(const c of d)run(x,y,[c],w);else for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++)run(x,y,[d[i],d[j]],w)}
  }else{const cum=L=>{let z=0;return L.map(q=>z+=q.w)};const ca=cum(A),cb=cum(B);
    const pick=(L,c)=>{const v=rnd()*c[c.length-1];let l=0,h=c.length-1;while(l<h){const m=l+h>>1;c[m]>v?h=m:l=m+1}return L[l]};
    let guard=0;for(let k=0;k<iters&&guard<iters*20;guard++){const x=pick(A,ca),y=pick(B,cb);if(clash(x,y))continue;k++;const ex=[];
      while(ex.length<need){const c=rnd()*52|0;if(c===x.a||c===x.b||c===y.a||c===y.b||board.includes(c)||ex.includes(c))continue;ex.push(c)}run(x,y,ex,1)}}
  return t?s/t:null}
// ---------- ICM (Malmuth-Harville) ----------
function icm(st,pay){const n=st.length,T=st.reduce((a,b)=>a+b,0),e=new Array(n).fill(0);const live=[];st.forEach((s,i)=>s>1e-9&&live.push(i));
  const L=live.length,P=new Float64Array(1<<L),S=new Float64Array(1<<L);P[0]=1;
  for(let m=0;m<1<<L;m++){if(!P[m])continue;const pl=PC[m&8191];if(pl>=pay.length)continue;let left=T;for(let i=0;i<L;i++)if(m>>i&1)left-=st[live[i]];
    for(let i=0;i<L;i++)if(!(m>>i&1)){const p=P[m]*st[live[i]]/left;e[live[i]]+=p*pay[pl];P[m|1<<i]+=p}}
  const dead=n-L;if(dead){let s=0;for(let k=L;k<n;k++)s+=pay[k]||0;st.forEach((x,i)=>{if(x<=1e-9)e[i]=s/dead})}
  return e}
// bubble factor / risk premium khi i call all-in với j
function bubble(st,pay,i,j){const e=Math.min(st[i],st[j]),c=icm(st,pay)[i],w=st.slice(),l=st.slice();w[i]+=e;w[j]-=e;l[i]-=e;l[j]+=e;
  const W1=icm(w,pay)[i],L1=icm(l,pay)[i],bf=(c-L1)/(W1-c);return{bf,req:bf/(1+bf),rp:bf/(1+bf)-.5,cur:c,win:W1,lose:L1}}
// ---------- Push/fold Nash (người đầu tiên vào pot; bỏ qua trường hợp 2 người cùng call) ----------
// stacks theo thứ tự hành động, 2 ghế cuối là SB, BB. pusher = chỉ số. ante = tổng ante (BB trả). pay=null → chipEV
function pushfold(o){load();const st=o.stacks,n=st.length,i=o.pusher,sb=.5,bb=1,ante=o.ante||0,pay=o.pay||null,IT=o.iters||160;
  const post=st.map((_,k)=>k===n-1?bb:k===n-2?sb:0),A=st.map((_,k)=>k===n-1?Math.min(ante,Math.max(0,st[k]-bb)):0);
  const base=st.map((s,k)=>s-post[k]-A[k]),pot=post.reduce((a,b)=>a+b,0)+A.reduce((a,b)=>a+b,0);
  const U=v=>pay?icm(v,pay):v;
  const fold=base.slice();fold[i===n-1?i:n-1]+=pot;           // gần đúng: fold thì BB ăn blind
  const uFold=U(fold)[i],steal=base.slice();steal[i]+=pot;const uS=U(steal);
  const cs=[];for(let j=i+1;j<n;j++){const si=base[i]+post[i],sj=base[j]+post[j],e=Math.min(si,sj),p=pot-post[i]-post[j]+2*e;
    const w=base.slice(),l=base.slice();w[i]=si-e+p;w[j]=sj-e;l[i]=si-e;l[j]=sj-e+p;const uw=U(w),ul=U(l);
    const B=o.bty||0,bi=si>=sj?B:0,bj=sj>=si?B:0;// tiền thưởng loại người, quy ra bb, chỉ có khi che stack
    cs.push({j,iw:uw[i]+bi,il:ul[i],jw:ul[j]+bj,jl:uw[j],jf:uS[j],risk:e,pot:p})}
  const push=new Float64Array(N).fill(1),call=cs.map(()=>new Float64Array(N).fill(.3));
  const evP=new Float64Array(N),evC=cs.map(()=>new Float64Array(N));
  const doCall=()=>{for(let k=0;k<cs.length;k++){const q=cs[k];for(let c=0;c<N;c++){let t=0,s=0;for(let h=0;h<N;h++){const w=push[h]*W[c*N+h];t+=w;s+=w*EQ[c*N+h]}const e=t?s/t:.5;evC[k][c]=e*q.jw+(1-e)*q.jl-q.jf}}};
  const doPush=()=>{for(let h=0;h<N;h++){let r=1,v=0;const tot=1225*NC[h];for(let k=0;k<cs.length;k++){const q=cs[k],cl=call[k];let t=0,s=0;for(let c=0;c<N;c++)if(cl[c]){const w=cl[c]*W[h*N+c];t+=w;s+=w*EQ[h*N+c]}
      const p=t/tot,e=t?s/t:0;v+=r*p*(e*q.iw+(1-e)*q.il);r*=1-p}evP[h]=v+r*uS[i]-uFold}};
  for(let t=1;t<=IT;t++){const a=2/(t+1);doCall();for(let k=0;k<cs.length;k++)for(let c=0;c<N;c++)call[k][c]+=a*((evC[k][c]>0?1:0)-call[k][c]);
    doPush();for(let h=0;h<N;h++)push[h]+=a*((evP[h]>0?1:0)-push[h])}
  doCall();doPush();
  return{push,evP,callers:cs.map((q,k)=>({seat:q.j,call:call[k],ev:evC[k],risk:q.risk,pot:q.pot,need:(q.jf-q.jl)/(q.jw-q.jl)})),uFold}}
// ---------- 3-bet all-in (resteal) vs 1 người mở ----------
function reshove(o){load();const{open,size,stack,posted,dead}=o,IT=160;// posted: hero đã bỏ, dead: tiền chết (không tính hero & người mở)
  const sh=new Float64Array(N).fill(.3),cl=new Float64Array(N).fill(.5),evS=new Float64Array(N),evC=new Float64Array(N),pot=2*stack+dead;
  const C=()=>{for(let c=0;c<N;c++){let t=0,s=0;for(let h=0;h<N;h++){const w=sh[h]*W[c*N+h];t+=w;s+=w*EQ[c*N+h]}evC[c]=(t?s/t:.5)*pot-(stack-size)}};
  const S=()=>{for(let h=0;h<N;h++){let all=0,t=0,s=0;for(let c=0;c<N;c++)if(open[c]){const w=open[c]*W[h*N+c];all+=w;const z=w*cl[c];t+=z;s+=z*EQ[h*N+c]}
      const p=t/all,e=t?s/t:0;evS[h]=(1-p)*(size+dead+posted)+p*(e*pot-(stack-posted))-0}};
  for(let t=1;t<=IT;t++){const a=2/(t+1);C();for(let c=0;c<N;c++)cl[c]+=a*((evC[c]>0?1:0)-cl[c]);S();for(let h=0;h<N;h++)sh[h]+=a*((evS[h]>0?1:0)-sh[h])}
  C();S();const callR=cl.map((v,i)=>open[i]?v:0);return{shove:sh,ev:evS,call:callR,evC}}
// ---------- phân loại bài theo board (để thu hẹp range) ----------
function strength(a,b,bd){const v=evalCards([a,b,...bd]),bv=bd.length>=5?evalCards(bd):0,cat=v>>20,x=a>>2,y=b>>2,br=bd.map(c=>c>>2),top=Math.max(...br);
  const cnt={};br.forEach(r=>cnt[r]=(cnt[r]||0)+1);const bp=Object.values(cnt).some(k=>k>1);
  const hit=(br.includes(x)?1:0)+(br.includes(y)?1:0);
  if(cat>=3&&!(bv&&v===bv)){if(cat===3&&Object.values(cnt).some(k=>k>2))return x===y?'strong':'air';return'strong'}
  if(cat===2&&((hit===2&&x!==y)))return'strong';
  if(x===y)return x>top?'top':'pair';
  if(hit)return Math.max(br.includes(x)?x:-1,br.includes(y)?y:-1)===top?'top':'pair';
  if(bd.length<5){const s=[0,0,0,0];[a,b,...bd].forEach(c=>s[c&3]++);if((s[a&3]===4)||(s[b&3]===4))return'draw';
    let m=0,mb=0;[a,b,...bd].forEach(c=>m|=1<<(c>>2));bd.forEach(c=>mb|=1<<(c>>2));let outs=0;for(let r=0;r<13;r++)if(!(m>>r&1)&&ST[m|1<<r]&&!ST[mb|1<<r])outs++;
    if(outs>=2)return'draw';if(outs===1)return'gut'}
  return Math.max(x,y)===12?'ace':'air'}
const F={ // tần suất giữ lại (giả định, công khai trong app)
  cbet:{strong:1,top:1,pair:.6,draw:1,gut:.8,ace:.6,air:.55},callF:{strong:.8,top:1,pair:.95,draw:.95,gut:.6,ace:.25,air:0},
  barrel:{strong:1,top:.85,pair:.15,draw:.8,gut:.55,ace:.25,air:.3},callT:{strong:.85,top:1,pair:.55,draw:.9,gut:.2,ace:.05,air:0},
  xback:{strong:.25,top:.5,pair:1,draw:.4,gut:.7,ace:1,air:.7},all:{strong:1,top:1,pair:1,draw:1,gut:1,ace:1,air:1}};
function narrow(L,bd,key){const f=F[key];return L.map(q=>({...q,w:q.w*f[strength(q.a,q.b,bd)]})).filter(q=>q.w>.02)}
// ---------- Solver river (CFR+), 2 cỡ cược + raise ----------
function river(o){const{board,pot}=o,stack=o.stack,IT=o.iters||300,sizes=o.sizes||[.5,1];
  const X=o.oop,Y=o.ip,n=X.length,m=Y.length;
  const sx=X.map(q=>evalCards([q.a,q.b,...board])),sy=Y.map(q=>evalCards([q.a,q.b,...board]));
  const S=new Int8Array(n*m),V=new Uint8Array(n*m);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=X[i],q=Y[j];if(p.a===q.a||p.a===q.b||p.b===q.a||p.b===q.b)continue;V[i*m+j]=1;S[i*m+j]=sx[i]>sy[j]?1:sx[i]<sy[j]?-1:0}
  // cây
  const bets=[...new Set(sizes.map(s=>Math.min(stack,+(s*pot).toFixed(2))))];
  const raise=b=>{const r=Math.min(stack,+(b*3+pot*.25).toFixed(2));return r>b*1.6?r:stack>b*1.05?stack:0};
  const T=(kind,x,y)=>({t:kind,x,y});// x,y: tiền mỗi bên đã bỏ ở river
  const node=(pl,acts)=>({pl,acts,kids:acts.map(a=>a.to),R:null,Z:null});
  const facing=(pl,b,mine)=>{const xy=(p,q)=>pl===0?[p,q]:[q,p];const ac=[{n:'fold',to:T(pl===0?'fx':'fy',...xy(mine,b))},{n:'call',to:T('sd',...xy(b,b))}];
    const r=mine===0?raise(b):0;if(r)ac.push({n:'raise',amt:r,to:facing(1-pl,r,b)});return node(pl,ac)};
  const ipx=node(1,[{n:'check',to:T('sd',0,0)},...bets.map(b=>({n:'bet',amt:b,to:facing(0,b,0)}))]);
  const root=node(0,[{n:'check',to:ipx},...bets.map(b=>({n:'bet',amt:b,to:facing(1,b,0)}))]);
  const sz=[n,m],all=[];const init=k=>{if(k.t)return;const L=sz[k.pl]*k.acts.length;k.R=new Float64Array(L);k.Z=new Float64Array(L);all.push(k);k.kids.forEach(init)};init(root);
  const strat=(k,src)=>{const s=sz[k.pl],A=k.acts.length,o=new Float64Array(s*A);for(let i=0;i<s;i++){let t=0;for(let a=0;a<A;a++)t+=Math.max(0,src[a*s+i]);for(let a=0;a<A;a++)o[a*s+i]=t>0?Math.max(0,src[a*s+i])/t:1/A}return o};
  // giá trị cho người p, rq = reach đối thủ
  const term=(k,p,rq)=>{const s=sz[p],v=new Float64Array(s);
    if(k.t==='sd'){const half=pot/2+k.x;// thắng +pot+đối thủ bỏ ; quy về chip ròng so với đầu river
      if(p===0)for(let i=0;i<n;i++){let a=0;for(let j=0,z=i*m;j<m;j++,z++)if(V[z])a+=rq[j]*(S[z]*half+pot/2);v[i]=a}
      else for(let i=0;i<n;i++){const r=rq[i];if(r)for(let j=0,z=i*m;j<m;j++,z++)if(V[z])v[j]+=r*(-S[z]*half+pot/2)}}
    else{const lose=(k.t==='fx')===(p===0),g=lose?-(p===0?k.x:k.y):pot+(p===0?k.y:k.x);
      if(p===0)for(let i=0;i<n;i++){let a=0;for(let j=0,z=i*m;j<m;j++,z++)if(V[z])a+=rq[j];v[i]=a*g}
      else for(let i=0;i<n;i++){const r=rq[i];if(r)for(let j=0,z=i*m;j<m;j++,z++)if(V[z])v[j]+=r*g}}
    return v};
  const walk=(k,p,rp,rq,t)=>{if(k.t)return term(k,p,rq);const s=sz[k.pl],A=k.acts.length,sg=strat(k,k.R);
    if(k.pl===p){const v=new Float64Array(s),cv=[];for(let a=0;a<A;a++){const q=new Float64Array(s);for(let i=0;i<s;i++)q[i]=rp[i]*sg[a*s+i];const u=walk(k.kids[a],p,q,rq,t);cv.push(u);for(let i=0;i<s;i++)v[i]+=sg[a*s+i]*u[i]}
      for(let a=0;a<A;a++)for(let i=0;i<s;i++){const z=a*s+i;k.R[z]=Math.max(0,k.R[z]+cv[a][i]-v[i]);k.Z[z]+=t*rp[i]*sg[z]}return v}
    const v=new Float64Array(sz[p]);for(let a=0;a<A;a++){const q=new Float64Array(s);for(let i=0;i<s;i++)q[i]=rq[i]*sg[a*s+i];const u=walk(k.kids[a],p,rp,q,t);for(let i=0;i<v.length;i++)v[i]+=u[i]}return v};
  const w0=Float64Array.from(X,q=>q.w),w1=Float64Array.from(Y,q=>q.w);
  for(let t=1;t<=IT;t++){walk(root,0,w0,w1,t);walk(root,1,w1,w0,t)}
  // kết quả: chiến lược trung bình + EV từng hành động (đối thủ chơi chiến lược trung bình)
  all.forEach(k=>k.S=strat(k,k.Z));
  const val=(k,p,rq,best)=>{if(k.t)return term(k,p,rq);const s=sz[k.pl],A=k.acts.length;
    if(k.pl===p){const v=new Float64Array(s).fill(best?-1e18:0);const E=[];for(let a=0;a<A;a++){const u=val(k.kids[a],p,rq,best);E.push(u);for(let i=0;i<s;i++)v[i]=best?Math.max(v[i],u[i]):v[i]+k.S[a*s+i]*u[i]}
      if(!best){k.rq=rq;k.E=E.map(u=>u.map((x,i)=>{let t=0;if(p===0)for(let j=0;j<m;j++)t+=V[i*m+j]*rq[j];else for(let j=0;j<n;j++)t+=V[j*m+i]*rq[j];return t>1e-9?x/t:0}))}return v}
    const v=new Float64Array(sz[p]);for(let a=0;a<A;a++){const q=new Float64Array(s);for(let i=0;i<s;i++)q[i]=rq[i]*k.S[a*s+i];const u=val(k.kids[a],p,q,best);for(let i=0;i<v.length;i++)v[i]+=u[i]}return v};
  const dot=(v,w)=>v.reduce((a,x,i)=>a+x*w[i],0);
  let mass=0;for(let i=0;i<n;i++)for(let j=0;j<m;j++)mass+=V[i*m+j]*w0[i]*w1[j];
  const e0=dot(val(root,0,w1,false),w0)/mass,e1=dot(val(root,1,w0,false),w1)/mass;
  const b0=dot(val(root,0,w1,true),w0)/mass,b1=dot(val(root,1,w0,true),w1)/mass;
  const pack=k=>k.t?{t:k.t}:{pl:k.pl,acts:k.acts.map(a=>({n:a.n,amt:a.amt||0})),S:k.S,E:k.E,kids:k.kids.map(pack)};
  return{root:pack(root),ev:[e0,e1],expl:(b0+b1-pot)/pot*100}}
G.PK={RK,SU,N,NAMES,IDX,NC,COMB,row,col,classOf,cardStr,parseCard,parseRange,pct,load,eqVsRange,order,topRange,evalCards,catName,expand,equity,icm,bubble,pushfold,reshove,strength,narrow,FREQ:F,river,eq:(a,b)=>(load(),EQ[a*N+b])};
if(typeof module!=='undefined')module.exports=G.PK;
})(typeof self!=='undefined'?self:globalThis);
