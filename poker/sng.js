// Đánh trọn một giải 6 người, 3 giải (50/30/20). Chạy trong Worker. Tối đa 2 người thấy flop.
(function(G){'use strict';const P=G.PK,R=Math.random,BL=[60,80,100,140,200,280,400,560,800,1100,1500,2000],PAY=[50,30,20],HPL=6;
const TOPC={},top=p=>TOPC[p=Math.max(1,Math.min(100,Math.round(p)))]||(TOPC[p]=P.topRange(p));
const w2=(a,b)=>{const x=P.parseRange(a),y=P.parseRange(b||'');return x.map((v,i)=>v?1:y[i]?.5:0)};
const ch=id=>G.CHARTS.find(c=>c.id===id),lv=(l,u)=>l<u*.1?0:l<u*.4?1:l<u*1.6?2:3;
let T=null,H=null;
const cum=l=>l.reduce((a,b)=>a+b,0);
function start(){const ty=['reg','nit','call','mani','reg'].sort(()=>R()-.5);T={p:[{hero:1,c:1500},...ty.map(t=>({t,c:1500}))],btn:R()*6|0,no:0,news:[],dec:[],over:null};return hand()}
const alive=()=>T.p.map((_,i)=>i).filter(i=>T.p[i].c>0);
function hand(){const al=alive();if(!T.p[0].c||al.length===1)return finish();
  do T.btn=(T.btn+1)%6;while(!T.p[T.btn].c);const n=al.length,bb=BL[Math.min(BL.length-1,T.no/HPL|0)];T.no++;
  const from=i=>{const o=[];for(let k=1;k<=6;k++){const j=(i+k)%6;if(T.p[j].c)o.push(j)}return o};let o=from(T.btn);// SB,BB,...,BTN
  const ord=n===2?[T.btn,o.find(x=>x!==T.btn)]:[...o.slice(2),o[0],o[1]];
  const cs=G.deal(2*n+5),st=ord.map(i=>T.p[i].c/bb),ante=Math.min(1,Math.max(0,st[n-1]-1)),av=st.map((x,k)=>k===n-1?x-ante:x),c=ord.map((_,k)=>k===n-1?Math.min(1,av[k]):k===n-2?Math.min(.5,av[k]):0);
  H={n,bb,ord,st,ante,av,c,cards:ord.map((_,k)=>{const a=cs[2*k],b=cs[2*k+1];return a>>2>=b>>2?[a,b]:[b,a]}),full:cs.slice(2*n),k:0,open:null,sh:null,call:null,log:[],out:new Set(),he:ord.indexOf(0),again:false,played:false};
  H.cl=H.cards.map(x=>P.classOf(x[0],x[1]));return step()}
const pot=()=>cum(H.c)+H.ante,add=(k,a,x)=>H.log.push({k,a,x:x==null?null:+x.toFixed(1)});
const behind=k=>H.n-1-k,chartFor=k=>{const b=behind(k),s=H.st[k];if(b===1)return null;return ch((s<30?'m20-':'m-')+(b===2?'btn':b===3?'co':b===4?'hj':'lj'))};
const openRange=(k,t)=>{if(behind(k)===1)return top(H.n===2?{nit:55,call:55,reg:78,mani:90,hero:78}[t]:{nit:35,call:35,reg:52,mani:75,hero:52}[t]);const c=chartFor(k),r=t==='nit'?P.parseRange(c.R):w2(c.R,c.mix);if(t==='mani')top(45).forEach((v,i)=>{if(v)r[i]=1});return r};
const flatRange=(k,t)=>top(k===H.n-1?{nit:22,call:62,reg:48,mani:55,hero:48}[t]:{nit:6,call:24,reg:11,mani:18,hero:11}[t]);
const shPct=(k,t,eff)=>{let p={nit:5,call:5,reg:9,mani:15,hero:9}[t];if(behind(H.open.k)<=3)p*=1.5;if(eff<=8)p*=2.5;return p};
const ty=k=>T.p[H.ord[k]].t||'hero';
// ----- tiền giải (ICM), stack tính bằng bb của ván này -----
const U=v=>P.icm(v,PAY);
const base=()=>H.av.map((x,k)=>x-H.c[k]);
function after(a,b,win){// a, b dồn hết; win: a thắng
  const e=Math.min(H.av[a],H.av[b]),v=base(),dead=pot()-H.c[a]-H.c[b];v[a]=H.av[a]-e+(win?2*e+dead:0);v[b]=H.av[b]-e+(win?0:2*e+dead);return v}
const give=(w)=>{const v=base();v[w]+=pot();return v};
function icmCall(k,s,rg){const eq=P.eqVsRange(H.cl[k],rg),W=U(after(k,s,true))[k],L=U(after(k,s,false))[k],F=U(give(s))[k];return{ev:eq*W+(1-eq)*L-F,eq,need:(F-L)/(W-L)}}
// ----- lựa chọn + chấm bài cho người chơi -----
function heroNode(k){const h=H.cl[k],s=H.av[k],n=H.n,u=.5;let O=[],why='';const F={k:'fold'};
  if(H.sh!=null){const sk=H.sh;let r;if(H.first){const pf=P.pushfold({stacks:H.st,pusher:sk,ante:1,pay:PAY,iters:90}),q=pf.callers.find(x=>x.seat===k);r={ev:q.ev[h],need:q.need,eq:P.eqVsRange(h,pf.push)}}else r=icmCall(k,sk,H.shR);
    const x=Math.min(s,H.c[sk])-H.c[k];O=[{...F,loss:Math.max(0,r.ev)},{k:'call',amt:x,loss:Math.max(0,-r.ev)}];why=`Cần ${(r.need*100).toFixed(0)}% cơ hội thắng, bài này có khoảng ${(r.eq*100).toFixed(0)}%.`}
  else if(H.open==null){const eff=Math.min(s,Math.max(...H.av.slice(k+1)));if(Math.min(s,eff)<=15){const pf=P.pushfold({stacks:H.st,pusher:k,ante:1,pay:PAY,iters:90}),e=pf.evP[h];O=[{...F,loss:Math.max(0,e)},{k:'allin',amt:s,loss:Math.max(0,-e)}];why=`Còn ${eff.toFixed(0)}bb nên chỉ đẩy hoặc bỏ. Range đẩy ở đây khoảng ${P.pct(pf.push).toFixed(0)}% số bài.`}
    else{const sb=behind(k)===1,z=sb?2.5:2;let ok;if(sb){const a=n===2?70:45,b=n===2?88:65;ok=top(a)[h]?[2,0]:top(b)[h]?[0,0]:[0,2];why=`Ở SB nên mở khoảng ${a}–${b}% số bài.`}else{const c=chartFor(k),i=P.parseRange(c.R)[h],m=P.parseRange(c.mix)[h];ok=i?[2,0]:m?[0,0]:[0,2];why=`Theo bảng “${c.t}”.`}O=[{...F,lv:ok[0]},{k:'raise',amt:z,lv:ok[1]}]}}
  else{const o=H.open,eff=Math.min(s,H.av[o.k]),rg=openRange(o.k,'reg'),C=ch(behind(o.k)<=3?'m-bb-btn':'m-bb-utg'),bbp=k===n-1,inn=x=>!!P.parseRange(C[x]||'')[h];
    let e=-9;if(eff<=30){const r=P.reshove({open:Array.from(rg),size:o.x,stack:eff,posted:H.c[k],dead:pot()-o.x-H.c[k]}),cp=P.pct(r.call)/P.pct(rg),eq=P.eqVsRange(h,r.call),v=U(give(k))[k];e=(1-cp)*v+cp*(eq*U(after(k,o.k,true))[k]+(1-eq)*U(after(k,o.k,false))[k])-U(give(o.k))[k];why=`Họ mở khoảng ${P.pct(rg).toFixed(0)}% số bài. All-in lúc này ${e>0?'lãi':'lỗ'} ${Math.abs(e).toFixed(2)}% quỹ thưởng so với bỏ.`}
    const good=bbp?(inn('C')||inn('mixRC')||inn('mixCF')):!!top(10)[h],strong=bbp?(inn('C')||inn('mixRC')||inn('R')):!!top(5)[h],call=Math.min(s,o.x)-H.c[k];
    O=[{...F,loss:e>-9?Math.max(0,e):null}];O[0].lv=Math.max(e>0?lv(e,u):0,strong?2:0);if(s>o.x+1)O.push({k:'call',amt:call,lv:good?0:strong?1:2});if(eff<=30){O.push({k:'allin',amt:eff,loss:Math.max(0,-e)});if(strong&&!inn('C')&&e>0)O[O.length-1].lv=0}
    if(!why)why=bbp?'Ở BB được theo rẻ nên chơi rộng.':'Ngoài BB chỉ nên theo với bài tốt.'}
  O.forEach(x=>{if(x.lv==null)x.lv=lv(x.loss,u)});const m=Math.min(...O.map(x=>x.lv));const best=O.map((x,i)=>i).filter(i=>O[i].lv===m).sort((a,b)=>(O[a].loss??0)-(O[b].loss??0))[0];return{O,why,best}}
// ----- máy -----
function bot(k){const t=ty(k),h=H.cl[k],s=H.av[k],n=H.n;
  if(H.sh!=null){const q=H.c[H.sh],x=Math.min(s,q),need=(x-H.c[k])/(pot()-Math.max(0,q-x)+x-H.c[k]),eq=P.eqVsRange(h,H.shR),m={nit:.06,reg:.03,call:-.02,mani:0}[t]+(n===4?.03:0);if(H.open&&H.sh!==H.open.k&&k!==H.open.k&&!top(4)[h])return'fold';return eq>need+m?'call':'fold'}
  if(H.open==null){if(k===n-1)return'walk';const eff=Math.min(s,Math.max(...H.av.slice(k+1)));if(eff<=13){const r=P.pushfold({stacks:H.st,pusher:k,ante:1,iters:36});return r.evP[h]>{nit:.25,reg:0,call:.15,mani:-.35}[t]?'allin':'fold'}return R()<openRange(k,t)[h]?'raise':'fold'}
  const eff=Math.min(s,H.av[H.open.k]);if(eff<=30&&top(shPct(k,t,eff))[h])return'allin';if(eff<=8||H.he>k||s<=H.open.x+2)return'fold';return flatRange(k,t)[h]?'call':'fold'}
function apply(k,a){const n=H.n;
  if(a==='fold'){H.out.add(k);add(k,'fold');return}
  if(a==='raise'){const x=behind(k)===1?2.5:2;H.c[k]=x;H.open={k,x};add(k,'raise',x);return}
  if(a==='allin'){const vs=H.open?H.open.k:null,t=ty(k),e=vs!=null?Math.min(H.av[k],H.av[vs]):0;H.first=vs==null;H.shR=vs==null?(H.st[k]>15?top(12):(P.pushfold({stacks:H.st,pusher:k,ante:1,iters:36}).push)):top(shPct(k,t,e));
    H.c[k]=vs!=null?Math.max(e,H.c[k]):Math.min(H.av[k],Math.max(...H.av.filter((_,j)=>j>k)));H.sh=k;add(k,'allin',H.c[k]);return}
  if(a==='call'){const to=H.sh!=null?H.sh:H.open.k,x=Math.min(H.av[k],H.c[to]);H.c[k]=x;if(H.c[to]>x)H.c[to]=x;H.call=k;add(k,'call',x)}}
function step(){for(;;){const n=H.n;
    if(H.call!=null){return pair(H.sh!=null?H.sh:H.open.k,H.call)}
    // hết vòng: ai còn phải trả lời?
    if(H.k>=n){if(H.sh!=null&&H.open&&!H.out.has(H.open.k)&&H.open.k!==H.sh&&!H.ans){H.ans=true;const k=H.open.k;if(k===H.he)return pre(k);apply(k,bot(k));continue}
      const w=H.sh!=null?H.sh:H.open?H.open.k:n-1;return settle(give(w),{w,fold:true})}
    const k=H.k;if(H.sh==null&&H.open==null&&k===n-1)return settle(give(k),{w:k,fold:true,walk:true});
    H.k++;if(H.sh!=null&&Math.min(H.av[k],H.c[H.sh])-H.c[k]<=.05){apply(k,'call');continue}// đã đủ tiền: tự theo
    if(k===H.he)return pre(k);apply(k,bot(k))}}
function pre(k){H.g=heroNode(k);H.gk=k;H.phase='pre';return view()}
function act(k,amt){let last=null;
  if(H.phase==='next')return hand();
  if(H.phase==='pre'){const i=H.g.O.findIndex(x=>x.k===k),x=H.g.O[i],b=H.g.O[H.g.best];H.played=H.played||k!=='fold';last={pre:1,n:H.n,lv:x.lv,loss:x.loss,a:{k,amt:x.amt},best:{k:b.k,amt:b.amt},why:H.g.why,cards:H.cards[H.he]};T.dec.push(last);T.last=last;apply(H.gk,k);return step()}
  const c=H.v.c,m=Math.max(...c.A.map(a=>a.ev)),a=c.A.find(a=>a.k===k&&(a.amt||0)===(amt||0))||c.A.find(a=>a.k===k),loss=Math.max(0,(m-a.ev)/H.v.pot*100),lim=H.v.s===5?[1.5,5,15]:[3,8,20],l=lim.findIndex(x=>loss<x),b=c.A.find(a=>a.ev===m);
  last={post:1,s:H.v.s,n:H.n,lv:l<0?3:l,loss,a:{k,amt:a.amt},best:{k:b.k,amt:b.amt},cards:H.cards[H.he],board:H.v.board};T.dec.push(last);T.last=last;H.v=G.PLAY.act(a.k,a.amt);return post()}
function pair(a,b){const e=Math.min(H.av[a],H.av[b]);
  if(H.c[a]>=e-.05||H.c[b]>=e-.05){return showdown(a,b)}
  H.a=a;H.b=b;const he=H.he,rk=k=>H.n===2?1-k:k>=H.n-2?k-(H.n-2):k+2;
  if(a!==he&&b!==he){const p=pot(),x=Math.min(e-H.c[a],p*[0,.5,1.2,3][R()*4|0]);H.c[a]+=x;H.c[b]+=x;return showdown(a,b)}
  const v=a===he?b:a,t=ty(v),VR=v===a?openRange(v,t):flatRange(v,t);H.vi=v;
  H.v=G.PLAY.startX({full:H.full,hero:H.cards[he],vil:H.cards[v],VR,pot:pot(),st:+(e-H.c[a]).toFixed(2),ip:rk(he)>rk(v),me:he,op:v,type:t,title:''});return post()}
function post(){if(!H.v.over){H.phase='post';return view()}const s=G.PLAY.sums(),v=base(),he=H.he,o=H.vi;v[he]-=s.inH;v[o]-=s.inV;const w=H.v.over.w;if(w==='h')v[he]+=s.pot;else if(w==='v')v[o]+=s.pot;else{v[he]+=s.pot/2;v[o]+=s.pot/2}
  return settle(v,{w:w==='h'?he:w==='v'?o:null,sh:H.v.over.show,a:he,b:o,post:true})}
function showdown(a,b){const x=P.evalCards([...H.cards[a],...H.full]),y=P.evalCards([...H.cards[b],...H.full]),v=base(),p=pot();if(x>y)v[a]+=p;else if(y>x)v[b]+=p;else{v[a]+=p/2;v[b]+=p/2}return settle(v,{w:x>y?a:y>x?b:null,sh:true,a,b,names:[P.catName(x),P.catName(y)]})}
function settle(v,r){const b0=H.ord.map(i=>T.p[i].c);H.ord.forEach((i,k)=>T.p[i].c=Math.round(v[k]*H.bb));const d=9000-cum(T.p.map(p=>p.c));if(d){const k=H.ord.reduce((m,i)=>T.p[i].c>T.p[m].c?i:m,H.ord[0]);T.p[k].c+=d}
  const bust=H.ord.filter(i=>!T.p[i].c).sort((x,y)=>b0[H.ord.indexOf(y)]-b0[H.ord.indexOf(x)]);bust.forEach((i,j)=>T.p[i].pl=alive().length+1+j);
  bust.forEach(i=>i&&T.news.push({pl:T.p[i].pl,t:T.p[i].t}));H.res=r;const he=H.he,inv=r.a===he||r.b===he||(H.played&&r.w===he);
  if(!inv&&T.p[0].c)return hand();H.phase='next';H.dl=(T.p[0].c-b0[he])/H.bb;return view()}
function finish(){if(T.p[0].c)T.p[0].pl=1;T.over={pl:T.p[0].pl,prize:PAY[T.p[0].pl-1]||0};return view()}
function view(){if(T.over)return{over:T.over,dec:T.dec,no:T.no};const n=H.n,live=H.phase!=='next',sh=!live&&H.res.sh,ps=H.phase==='post'?G.PLAY.sums():null;
  const o={phase:H.phase,n,no:T.no,bb:H.bb,lvl:Math.min(BL.length,(T.no-1)/HPL+1|0),hero:H.he,cards:H.cards[H.he],last:T.last||null,news:T.news.splice(0),types:H.ord.map(i=>T.p[i].t||''),
    seats:H.ord.map((i,k)=>({st:live?+(H.av[k]-H.c[k]-(ps?(k===H.he?ps.inH:k===H.vi?ps.inV:0):0)).toFixed(1):+(T.p[i].c/H.bb).toFixed(1),bet:live&&H.phase==='pre'?+H.c[k].toFixed(1):0,out:H.out.has(k)})),log:H.log,left:Math.max(0,n-3)};
  T.last=null;
  if(H.phase==='pre')Object.assign(o,{pot:+pot().toFixed(1),opts:H.g.O.map(x=>({k:x.k,amt:x.amt}))});
  else if(H.phase==='post')Object.assign(o,{pot:H.v.pot,board:H.v.board,s:H.v.s,plog:H.v.log,b:H.v.b,vi:H.vi,ip:H.v.ip,opts:H.v.c.A.map(x=>({k:x.k,amt:x.amt})),c:{eq:H.v.c.eq,need:H.v.c.need,mix:H.v.c.mix}});
  else Object.assign(o,{dl:+H.dl.toFixed(1),w:H.res.w,fold:!!H.res.fold,sh,board:sh||H.res.post?H.full.slice(0,sh?5:H.v?H.v.board.length:0):[],vil:sh?H.cards[H.res.a===H.he?H.res.b:H.res.a]:null,vi:H.res.a===H.he?H.res.b:H.res.a,names:H.v?H.v.names:H.res.names&&(H.res.a===H.he?H.res.names:[H.res.names[1],H.res.names[0]]),out:!T.p[0].c});
  return o}
G.SNG={start,act,best:()=>H.phase==='pre'?H.g.O[H.g.best]:H.v.c.A.reduce((x,y)=>y.ev>x.ev?y:x),chk:()=>cum(T.p.map(p=>p.c))};
})(self);
