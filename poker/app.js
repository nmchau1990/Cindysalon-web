'use strict';
const P=PK,$=(s,r=document)=>r.querySelector(s),app=$('#app'),R=Math.random,pick=a=>a[R()*a.length|0],ri=(a,b)=>a+(R()*(b-a+1)|0);
const nf=(x,d=1)=>(Object.is(+x.toFixed(d),-0)?0:+x.toFixed(d)).toLocaleString('vi-VN',{maximumFractionDigits:d}),pc=(x,d=0)=>nf(x*100,d)+'%',sg=(x,d=2)=>(x>0?'+':x<0?'−':'')+nf(Math.abs(x),d);
// ---------- lưu trên máy ----------
let DB={done:{},st:{},rev:[],day:{}};try{DB=Object.assign(DB,JSON.parse(localStorage.getItem('pokerv1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('pokerv1',JSON.stringify(DB))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// ---------- worker ----------
let wk,rq=0;const pend={};
const ask=(fn,a)=>new Promise((ok,no)=>{if(!wk){wk=new Worker('worker.js?v=1');wk.onmessage=e=>{const{id,r,err}=e.data,p=pend[id];delete pend[id];if(p)err?p[1](Error(err)):p[0](r)};wk.onerror=()=>{for(const k in pend){pend[k][1](Error('worker'));delete pend[k]}wk=null}}const id=++rq;pend[id]=[ok,no];wk.postMessage({id,fn,a})});
// ---------- hiển thị ----------
const SY={c:'♣',d:'♦',h:'♥',s:'♠'};
const card=c=>{const s=P.cardStr(c);return`<span class="card ${s[1]}" role="img" aria-label="${s[0]}${SY[s[1]]}">${s[0]}<small>${SY[s[1]]}&#xFE0E;</small></span>`};
const cards=a=>`<div class="cs">${a.map(card).join('')}</div>`;
const suitUp=h=>{const c=pick(P.COMB[h]);return c[0]>>2>=c[1]>>2?c:[c[1],c[0]]};
const POS={2:['SB','BB'],3:['BTN','SB','BB'],4:['CO','BTN','SB','BB'],5:['HJ','CO','BTN','SB','BB'],6:['UTG','HJ','CO','BTN','SB','BB'],7:['UTG','LJ','HJ','CO','BTN','SB','BB'],8:['UTG','UTG1','LJ','HJ','CO','BTN','SB','BB'],9:['UTG','UTG1','UTG2','LJ','HJ','CO','BTN','SB','BB']};
function table(o){const n=o.seats.length;let h='<div class="tbl"><div class="felt"></div>';
  o.seats.forEach((s,i)=>{const a=(90+(i-o.hero)*360/n)*Math.PI/180,x=50+43*Math.cos(a),y=48+42*Math.sin(a);
    h+=`<div class="seat ${i===o.hero?'me':s.vil?'vil':s.out?'out':''}" style="left:${x}%;top:${y}%"><b>${s.pos}</b><span class="num">${s.stack==null?'':nf(s.stack)+'bb'}</span></div>`;
    if(s.bet)h+=i===o.hero?`<div class="chip" style="left:${n===2?76:73}%;top:72%">${s.bet}</div>`:`<div class="chip" style="left:${50+43*Math.cos(a)*(Math.abs(Math.cos(a))>.5?.56:.7)}%;top:${48+42*Math.sin(a)*.52}%">${s.bet}</div>`});
  if(o.board||o.pot!=null)h+=`<div class="mid">${o.pot!=null?'Pot '+nf(o.pot)+'bb':''}${o.board&&o.board.length?cards(o.board):''}</div>`;
  return h+`<div class="mine">${cards(o.cards)}</div></div>`}
const CL=['fold','c','r','rc','cf','rf'];
function chartMap(c){const m=new Array(169).fill('');for(const[k,v]of[['R','r'],['C','c'],['mix','rf'],['mixRC','rc'],['mixCF','cf'],['mixRF','rf']])if(c[k])P.parseRange(c[k]).forEach((x,i)=>{if(x)m[i]=v});return m}
const grid=(m,hl,btn)=>`<div class="grid">${P.NAMES.map((n,i)=>`<${btn?'button data-h="'+i+'"':'span'} class="${m[i]||''}${i===hl?' hl':''}">${n}</${btn?'button':'span'}>`).join('')}</div>`;
const wMap=(w,c)=>Array.from(w,x=>x>.7?c:x>.25?c+'f':'');
const leg=k=>`<div class="lg">${k.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
const LG={rfi:[['var(--r)','Raise'],['var(--rf)','Sát mép, tuỳ bàn'],['var(--sf2)','Bỏ']],
 vs:[['var(--r)','3-bet'],['var(--c)','Call'],['linear-gradient(135deg,var(--r) 50%,var(--c) 50%)','3-bet hoặc call'],['var(--cf)','Call hoặc bỏ'],['var(--rf)','3-bet hoặc bỏ']]};
LG['3b']=LG.vs.map(([a,b])=>[a,b.replace('3-bet','4-bet')]);
const rank=[];P.order().forEach((h,i)=>rank[h]=i);
// ---------- các bài luyện ----------
const D={
 'm-rfi':{g:'mtt',t:'Mở bài 20–40bb',s:'Theo bảng, 8 người, có ante',mk:()=>chartQ('mtt','rfi')},
 'm-push':{g:'mtt',t:'Push/fold và call all-in',s:'4–15bb, chấm bằng Nash',mk:pushQ},
 'm-reshove':{g:'mtt',t:'3-bet all-in',s:'14–25bb trước người mở',mk:reshoveQ},
 'm-icm':{g:'mtt',t:'ICM: bubble và bàn chung kết',s:'EV tính theo % quỹ thưởng',mk:icmQ},
 'm-bb':{g:'mtt',t:'Thủ Big Blind',s:'BB gặp min-raise, 40bb',mk:()=>chartQ('mtt','vs')},
 'm-range':{g:'mtt',t:'Đọc flop',s:'Range ai đang hơn?',mk:()=>flopQ('mtt')},
 'm-river':{g:'mtt',t:'River GTO, stack nông',s:'Solver chấm từng quyết định',mk:()=>riverQ('mtt')},
 'c-rfi':{g:'cash',t:'Mở bài 100bb',s:'6-max, theo bảng',mk:()=>chartQ('cash','rfi')},
 'c-vs':{g:'cash',t:'Gặp raise trước',s:'3-bet, call hay bỏ',mk:()=>chartQ('cash','vs')},
 'c-3bp':{g:'cash',t:'Bị 3-bet',s:'4-bet, call hay bỏ',mk:()=>chartQ('cash','3b')},
 'c-range':{g:'cash',t:'Đọc flop',s:'Range ai đang hơn?',mk:()=>flopQ('cash')},
 'c-river':{g:'cash',t:'River GTO 100bb',s:'Solver chấm từng quyết định',mk:()=>riverQ('cash')},
 math:{g:'all',t:'Tính nhanh',s:'Pot odds, MDF, bluff, cỡ cược',mk:mathQ},
 eq:{g:'all',t:'Đoán equity',s:'Bài bạn gặp một range',mk:eqQ}};
const LV=['Chuẩn','Chấp nhận được','Sai','Sai nặng'];
function chartQ(g,k,fix){const c=fix?CHARTS.find(x=>x.id===fix.c):pick(CHARTS.filter(x=>x.g===g&&x.k===k)),m=chartMap(c);
  let h=fix?fix.h:null;if(h==null){const src=c.from?chartMap(CHARTS.find(x=>x.id===c.from)):null;let worst=0;m.forEach((v,i)=>{if(v&&v!=='rf')worst=Math.max(worst,rank[i])});
    for(let t=0;t<400;t++){h=P.classOf(...pick(P.COMB[ri(0,168)]));if(src&&!src[h])continue;const easy=(m[h]===''&&rank[h]>worst*.9)||rank[h]<9;if(easy&&R()<.8)continue;break}}
  const v=m[h],al=k==='rfi'?{r:[1],rf:[0,1],'':[0]}[v]:{r:[2],c:[1],rc:[1,2],cf:[0,1],rf:[0,2],'':[0]}[v];
  const ps=POS[c.seats],hi=ps.indexOf(c.pos),vi=c.vil?ps.indexOf(c.vil):-1,ante=g==='mtt'?1:0;
  const three=k==='3b',seats=ps.map((p,i)=>{const bl=p==='SB'?.5:p==='BB'?1:0;let bet=bl,out=i<hi,vil=i===vi;
    if(three){out=i!==hi&&i!==vi;bet=i===hi?c.size:i===vi?c.three:bl}else if(vi>=0){out=i!==hi&&i!==vi&&(i<hi);if(i===vi)bet=c.size}
    return{pos:p,stack:c.stack-bet,out,vil,bet:bet?nf(bet):''}});
  const tx=k==='rfi'?`${hi?'Mọi người bỏ tới bạn ở '+c.pos:'Bạn ở '+c.pos+', hành động đầu tiên'}. Stack ${c.stack}bb.`:three?`Bạn mở ${nf(c.size)}bb ở ${c.pos}, ${c.vil} 3-bet lên ${nf(c.three)}bb.`:`${c.vil} mở ${nf(c.size)}bb. Bạn ở ${c.pos}, ${c.stack}bb.`;
  const acts=k==='rfi'?[['Bỏ','f'],[c.pos==='SB'?'Raise 3bb':'Raise','r']]:[['Bỏ','f'],['Call','c'],[three?'4-bet':'3-bet','r']];
  return{key:{k:'chart',g,kk:k,c:c.id,h},stage:table({seats,hero:hi,cards:suitUp(h),pot:seats.reduce((a,s,i)=>a+(c.stack-s.stack),0)+ante}),tx,acts,grade(i){const ok=al.includes(i);const lv=ok?0:al.length===1&&(rank[h]<15||(rank[h]>110&&i>0))?3:2;
    return{lv,best:al,ht:`<p><b>${P.NAMES[h]}</b>: ${al.length>1?'bài sát mép, hai cách đều được. Bàn yếu thì chơi thêm, bàn khó thì bỏ bớt.':'nên <b>'+acts[al[0]][0].toLowerCase()+'</b>.'}</p>${grid(m,h)}${leg(LG[k])}<p class="note">${c.t}. Bảng tham khảo đã đơn giản hoá, solver thật còn trộn tần suất.</p>`}}}}
function handBy(ev,u){let t=0;const w=ev.map((e,i)=>{const a=Math.abs(e);const z=P.NC[i]**.5*(a<u*.12?.15:a<u*1.5?1:a<u*3?.25:.04);t+=z;return z});let r=R()*t;for(let i=0;i<169;i++){r-=w[i];if(r<=0)return i}return 0}
const evLv=(loss,u)=>loss<u*.1?0:loss<u*.4?1:loss<u*1.6?2:3;
async function shoveQ(o,call,u,unit,tx,fix){const r=await ask('pushfold',o),n=o.stacks.length,ps=POS[n];let k=r.callers.length-1;if(call&&fix)k=fix.k;const ev=Array.from(call?r.callers[k].ev:r.evP),h=fix?fix.h:handBy(ev,u),hi=call?r.callers[k].seat:o.pusher;
  const seats=ps.map((p,i)=>{const bl=p==='SB'?.5:p==='BB'?1:0,sv=call&&i===o.pusher;return{pos:p,stack:o.stacks[i],out:i<hi&&i!==o.pusher,vil:sv,bet:sv?'all-in':bl?nf(bl):''}});
  const e=ev[h],bi=e>0?1:0,q=call?r.callers[k]:null,w=call?q.call:r.push;
  return{key:{k:'shove',o,call,u,unit,tx,kk:k,h},stage:table({seats,hero:hi,cards:suitUp(h),pot:1.5+(o.ante||0)+(call?o.stacks[o.pusher]-(ps[o.pusher]==='SB'?.5:0):0)}),
   tx:(call?`${ps[o.pusher]} đẩy ${nf(o.stacks[o.pusher])}bb, bạn ở ${ps[hi]} có ${nf(o.stacks[hi])}bb. `:`${hi?'Mọi người bỏ tới bạn ở '+ps[hi]:'Bạn ở '+ps[hi]+', hành động đầu tiên'}, ${nf(o.stacks[hi])}bb. `)+tx,acts:[['Bỏ','f'],[call?'Call':'Đẩy all-in',call?'c':'r']],
   grade(i){const loss=i===bi?0:Math.abs(e),lv=evLv(loss,u);return{lv,loss,unit,best:Math.abs(e)<u*.1?[0,1]:[bi],ht:`<p><b>${P.NAMES[h]}</b>: ${call?'call':'đẩy'} ${e>0?'lãi':'lỗ'} <b>${nf(Math.abs(e),2)}${unit}</b> so với bỏ.</p>${call?`<p>Bạn cần <b>${pc(q.need,1)}</b> equity, bài này có <b>${pc(P.eqVsRange(h,r.push),1)}</b> trước range đẩy ${pc(P.pct(r.push)/100)} của đối thủ.</p>`:`<p>Range đẩy ở đây: <b>${pc(P.pct(r.push)/100)}</b>. BB call khoảng ${pc(P.pct(r.callers.at(-1).call)/100)}.</p>`}${grid(wMap(w,call?'c':'r'),h)}<p class="note">Cân bằng Nash${o.pay?' theo ICM':' theo chip EV'}, chỉ xét đẩy hoặc bỏ, bỏ qua trường hợp hai người cùng call.</p>`}}}}
function pushQ(){const n=ri(2,8),s=ri(4,15),call=R()<.4,st=Array.from({length:n},()=>ri(Math.max(4,s-5),s+22));st[0]=s;const p=call?ri(0,Math.max(0,n-2)):0;if(call){st[p]=s}
  return shoveQ({stacks:st,pusher:p,ante:1},call,1,'bb','Giữa giải, ante 1bb, chưa tính ICM.')}
const PAY=[{t:'Bubble: còn 6 người, 5 giải (40/25/16/11/8%).',n:6,pay:[40,25,16,11,8]},{t:'Bàn chung kết 8 người, giải 28/19/14/11/9/7/6/6%.',n:8,pay:[28,19,14,11,9,7,6,6]},{t:'Còn 4 người, giải 40/27/19/14%.',n:4,pay:[40,27,19,14]},{t:'Satellite: còn 5 người, 4 vé.',n:5,pay:[25,25,25,25]},{t:'Còn 3 người, giải 50/30/20%.',n:3,pay:[50,30,20]}];
function icmQ(){const f=pick(PAY),st=Array.from({length:f.n},()=>pick([3,5,7,9,11,13,16,20,25,32,40])),call=R()<.6,p=call?ri(Math.max(0,f.n-4),f.n-2):ri(0,f.n-2);if(st[p]>22)st[p]=ri(7,18);if(call&&st[f.n-1]<5)st[f.n-1]=ri(8,25);
  return shoveQ({stacks:st,pusher:p,ante:1,pay:f.pay},call,.6,'% quỹ',f.t)}
async function reshoveQ(){return reshoveFix(pick(['m20-lj','m20-hj','m20-co','m20-btn']),ri(14,25))}
async function reshoveFix(id,s,hp,hh){const c=CHARTS.find(x=>x.id===id),ps=POS[8],vi=ps.indexOf(c.pos);hp=hp??ri(vi+1,7);const R1=P.parseRange(c.R),R2=P.parseRange(c.mix),open=Array.from(R1,(v,i)=>v?1:R2[i]?.5:0),bl=hp===7?1:hp===6?.5:0;
  const r=await ask('reshove',{open,size:2,stack:s,posted:bl,dead:2.5-bl});const ev=Array.from(r.ev,x=>x-0),h=hh??handBy(ev,1),e=ev[h],bi=e>0?1:0;
  const seats=ps.map((p,i)=>{const b=p==='SB'?.5:p==='BB'?1:0;return{pos:p,stack:i===hp?s:i===vi?s+ri(3,20):null,out:i<hp&&i!==vi,vil:i===vi,bet:i===vi?'2':b?nf(b):''}});
  return{key:{k:'re',id,s,hp,h},stage:table({seats,hero:hp,cards:suitUp(h),pot:4.5}),tx:`${c.pos} mở 2bb. Bạn ở ${ps[hp]}, ${s}bb. Đẩy hay bỏ?`,acts:[['Bỏ','f'],['Đẩy all-in','r']],
   grade(i){const loss=i===bi?0:Math.abs(e);return{lv:evLv(loss,1),loss,unit:'bb',best:Math.abs(e)<.1?[0,1]:[bi],ht:`<p><b>${P.NAMES[h]}</b>: đẩy ${e>0?'lãi':'lỗ'} <b>${nf(Math.abs(e),2)}bb</b> so với bỏ.</p><p>${c.pos} mở khoảng ${pc(P.pct(open)/100)} và call lại khoảng ${pc(P.pct(r.call)/P.pct(open))} số đó. Range đẩy của bạn: ${pc(P.pct(r.shove)/100)}.</p>${grid(wMap(r.shove,'r'),h)}<p class="note">So đẩy với bỏ theo chip EV. ${hp===7?'Ở BB, nhiều bài không đẩy vẫn nên call.':'Chưa tính người phía sau thức dậy với bài lớn.'}</p>`}}}}
const bdT=a=>a.map(c=>{const s=P.cardStr(c);return s[0]+SY[s[1]]}).join(' ');
async function flopQ(g){const r=await ask('flop',g);const e=r.eq,c=e>.53?0:e<.48?2:1;
  const how=c===0?(r.nutA>r.nutD*1.5?'Hơn cả equity lẫn bài khủng: cược thường xuyên, dùng được cả cỡ to.':r.nutD>r.nutA*1.3?'Hơn equity nhưng ít bài khủng hơn: cược nhỏ, đừng phình pot.':'Hơn equity, bài khủng ngang nhau: cược nhỏ 25–33% với tần suất cao.'):c===1?(r.nutD>r.nutA*1.3?'Equity ngang mà đối thủ nhiều bài khủng hơn: check nhiều, cược thì phân cực.':'Cân bằng: cược chọn lọc, không cược cả range.'):'Đối thủ hơn: check phần lớn, giữ pot nhỏ.';
  return{stage:`<div class="tbl" style="aspect-ratio:2.1"><div class="felt" style="inset:4% 2%"></div><div class="mid" style="top:50%">${r.title}${cards(r.board)}</div></div>`,tx:`<b>${r.ag}</b> là người raise cuối, ${r.ip?'có':'không có'} vị trí. Tính cả range, ai hơn trên flop này?`,
   acts:[[r.ag+' hơn rõ','o'],['Gần ngang nhau','o'],[r.df+' hơn','o']],grade:i=>({lv:i===c?0:Math.abs(i-c)===2?3:2,best:[c],ht:`<p>${r.ag} có <b>${pc(e,1)}</b> equity, ${r.df} có ${pc(1-e,1)}.</p><p>Bài từ hai đôi trở lên: ${r.ag} ${pc(r.nutA,1)}, ${r.df} ${pc(r.nutD,1)}.</p><p>${how}</p><p class="note">“Hơn rõ” là trên 53%.</p>`})}}
const buf={};
async function riverQ(g){let r=buf[g]?await buf[g]:null;buf[g]=null;if(!r)r=await ask('river',g);if(!r)r=await ask('river',g);if(!r)throw Error('empty');buf[g]=ask('river',g).catch(()=>null);
  const fb=r.acts[0].n==='fold',last=r.hist[r.hist.length-1],bet=typeof last==='number'?last:0;
  const nm=a=>a.n==='fold'?['Bỏ','f']:a.n==='check'?['Check','c']:a.n==='call'?['Call '+nf(bet)+'bb','c']:a.amt>=r.stack-.05?['All-in '+nf(a.amt)+'bb','r']:a.n==='bet'?[`Cược ${nf(a.amt/r.pot*100,0)}%`,'r']:['Raise '+nf(a.amt)+'bb','r'];
  const acts=r.acts.map(nm),mx=Math.max(...r.ev),bi=r.ev.map((e,i)=>(mx-e)/r.pot<.01?i:-1).filter(i=>i>=0);
  const pre=r.line==='cb'?`${r.ag} cược flop và turn, ${r.df} call.`:`${r.ag} cược flop, ${r.df} call. Turn hai bên check.`;
  const now=r.heroIP?(bet?`${r.vilPos} cược ${nf(bet)}bb.`:`${r.vilPos} check.`):bet?`Bạn check, ${r.vilPos} cược ${nf(bet)}bb.`:'Bạn hành động trước.';
  return{stage:table({seats:[{pos:r.heroPos,stack:r.stack},{pos:r.vilPos,stack:r.stack-bet,vil:true,bet:bet?nf(bet):''}],hero:0,cards:r.hero[0]>>2>=r.hero[1]>>2?r.hero:[r.hero[1],r.hero[0]],board:r.board,pot:r.pot+bet}),
   tx:`${r.title}. ${pre} <b>River: ${now}</b>`,acts,grade(i){const loss=(mx-r.ev[i])/r.pot*100,lv=loss<1?0:loss<4?1:loss<14?2:3;
    return{lv,loss,unit:'% pot',best:bi,ht:`<p>Bạn có <b>${r.made.toLowerCase()}</b>, ${pc(r.rawEq)} equity trước cả range đối thủ lúc vào river.${fb?` Call cần ${pc(bet/(r.pot+2*bet))}, nhưng range cược mạnh hơn range chung.`:''}</p><div class="tw"><table><tr><th>Cách</th><th>EV</th><th>Solver, bài này</th><th>Cả range</th></tr>${acts.map((a,k)=>`<tr><td>${bi.includes(k)?'<b>'+a[0]+'</b>':a[0]}</td><td>${sg(r.ev[k],1)}bb</td><td>${pc(r.freq[k])}</td><td>${pc(r.agg[k])}</td></tr>`).join('')}</table></div><p class="note">Solver river chạy ngay trên máy, sai số cân bằng ${nf(r.expl,2)}% pot. Range vào river là giả định đơn giản hoá, tốt để rèn tư duy, không thay được solver đầy đủ.</p>`}}}}
function mathQ(){const T=pick(['odds','mdf','alpha','bluff','geo','combo']);const z=pick([.25,.33,.5,.66,.75,1,1.25,1.5,2]),pot=pick([6,10,12,18,24,30,40]),b=+(pot*z).toFixed(1);let tx,v,w,u='%';
  if(T==='odds'){tx=`Pot ${pot}bb, đối thủ cược ${nf(b)}bb. Cần bao nhiêu equity để call?`;v=b/(pot+2*b)*100;w=`${nf(b)} / (${pot} + 2 × ${nf(b)})`}
  if(T==='mdf'){tx=`Đối thủ cược ${nf(z*100,0)}% pot. MDF là bao nhiêu?`;v=100/(1+z);w=`1 / (1 + ${nf(z,2)})`}
  if(T==='alpha'){tx=`Bạn bluff ${nf(z*100,0)}% pot, tay không. Đối thủ phải bỏ ít nhất bao nhiêu?`;v=z/(1+z)*100;w=`${nf(z,2)} / (1 + ${nf(z,2)})`}
  if(T==='bluff'){tx=`River, bạn cược ${nf(z*100,0)}% pot. Bluff nên chiếm bao nhiêu % range cược?`;v=z/(1+2*z)*100;w=`${nf(z,2)} / (1 + 2 × ${nf(z,2)})`}
  if(T==='geo'){const n=ri(2,3),s=pick([2,3,4,5,6,8,10,13]);tx=`SPR ${s}, còn ${n} street. Mỗi street cược bao nhiêu % pot để vừa hết tiền ở river?`;v=(Math.pow(1+2*s,1/n)-1)/2*100;w=`((1 + 2 × ${s})^(1/${n}) − 1) / 2`}
  if(T==='combo'){const q=pick([['Bạn có A♠K♦, flop K♥7♣2♠. Đối thủ có bao nhiêu tổ hợp AA + KK?',4,'AA còn 3 át: 3 tổ hợp. KK còn 2 lá: 1 tổ hợp.'],['Board Q♠9♠4♦. Có bao nhiêu tổ hợp sám (QQ, 99, 44)?',9,'Mỗi đôi còn 3 lá: 3 × 3.'],['Bạn không cầm át hay K. Preflop có bao nhiêu tổ hợp AK?',16,'4 × 4, gồm 4 đồng chất.'],['Bạn có A♥5♥. Đối thủ còn bao nhiêu tổ hợp AA + AK?',15,'AA: 3. AK: 3 × 4 = 12.'],['Board K♥8♥3♣. Bạn có K♠Q♠. Còn bao nhiêu tổ hợp KJ?',8,'2 K còn lại × 4 J.'],['Board A♦J♣6♠. Có bao nhiêu tổ hợp AJ?',9,'3 át × 3 J.']]);tx=q[0];v=q[1];w=q[2];u=''}
  const good=Math.round(v),o=new Set([good]);const st=u?[.6,.75,.85,1.18,1.35,1.6]:[.5,.65,.75,1.35,1.5,2];while(o.size<4){const x=Math.max(1,Math.round(good*pick(st)+(R()<.3?1:0)));if(![...o].some(y=>Math.abs(y-x)<(u?Math.max(3,good*.08):1)))o.add(x)}
  const L=[...o].sort((a,b)=>a-b),c=L.indexOf(good);return{stage:'',tx:`<span style="font-size:21px;line-height:1.35;display:block;margin:26px 0">${tx}</span>`,acts:L.map(x=>[x+u,'o']),grade:i=>({lv:i===c?0:2,best:[c],ht:`<p>${w}${u?` = <b>${nf(v)}%</b>`:` Tổng <b>${v}</b>.`}</p>`})}}
async function eqQ(){const r=await ask('eqspot'),e=r.eq*100;return{stage:`<div class="cs" style="margin:14px 0">${r.hero.map(card).join('')}</div>${r.board.length?`<p class="mut sm" style="margin:0 0 4px">Board</p>${cards(r.board)}`:'<p class="mut">Trước flop, all-in</p>'}`,tx:`Đối thủ có <b>${r.range}</b> số bài. Bạn có bao nhiêu % equity?`,slider:1,
  grade(v){const d=Math.abs(v-e);return{lv:d<=4?0:d<=9?1:d<=18?2:3,loss:d,unit:' điểm %',ht:`<p>Đáp án: <b>${nf(e)}%</b>. Bạn đoán ${v}%.</p>${grid(wMap(r.rw,'r'),P.classOf(...r.hero))}<p class="note">Vùng đỏ là range đối thủ (xếp theo equity all-in).</p>`}}}}
const remake=k=>k.k==='chart'?chartQ(k.g,k.kk,k):k.k==='shove'?shoveQ(k.o,k.call,k.u,k.unit,k.tx,{k:k.kk,h:k.h}):reshoveFix(k.id,k.s,k.hp,k.h);
// ---------- màn luyện ----------
let tok=0;
async function drill(id){const mix=id.startsWith('mix-')?id.slice(4):null,rev=id==='review',max=mix?20:rev?Math.min(20,DB.rev.length):0;let n=0,good=0,my=++tok;
  const g=mix||(rev?'':D[id].g),ti=mix?'Buổi luyện 20 câu':rev?'Ôn câu sai':D[id].t,bk=g==='all'?'#tools':g?'#'+g:'#me';
  const head=()=>`<div class="bar"><a class="back" href="${bk}" aria-label="Quay lại">‹</a><h1>${ti}</h1><span class="num mut">${max?Math.min(n+1,max)+'/'+max:good+'/'+n}</span></div>`;
  const next=async()=>{if(my!==tok)return;if(max!==false&&max&&n>=max||rev&&!DB.rev.length){app.innerHTML=head().replace(/<span class="num.*<\/span>/,'')+`<div style="padding:30px 0"><p class="big">${good}/${n}</p><p>${good/n>.8?'Rất chắc. Lần sau thử nhóm khó hơn.':good/n>.6?'Ổn. Xem lại câu sai trong mục Tiến bộ.':'Nên đọc lại bài học liên quan rồi luyện tiếp.'}</p><a class="btn" href="${bk}">Xong</a></div>`;return}
    app.innerHTML=head()+'<div class="wait" role="status">Đang chia bài…</div>';let q,did=id,item;
    try{if(rev){item=DB.rev[0];did=item.d;q=await remake(item.key)}else{if(mix)did=pick(Object.keys(D).filter(k=>D[k].g===mix||(D[k].g==='all'&&R()<.5)));q=await D[did].mk()}}
    catch(e){if(my!==tok)return;if(rev){DB.rev.shift();save()}app.innerHTML=head()+'<div class="wait"><div><p>Không tạo được ván này.</p><button class="btn" id="nx">Thử ván khác</button></div></div>';$('#nx').onclick=next;return}
    if(my!==tok)return;
    app.innerHTML=head()+(mix||rev?`<p class="mut sm" style="margin:-6px 0 4px">${D[did].t}</p>`:'')+q.stage+`<p class="qx">${q.tx}</p>`+(q.slider?`<p class="big num" id="sv" style="text-align:center">50%</p><input type="range" min="0" max="100" value="50" id="sl" aria-label="Equity bạn đoán"><button class="btn" id="go">Chốt</button>`:`<div class="acts">${q.acts.map((a,i)=>`<button class="act ${a[1]}" data-i="${i}">${a[0]}</button>`).join('')}</div>`)+'<div id="res" aria-live="polite"></div>';
    scrollTo(0,0);let ans=false;
    const fin=v=>{if(ans)return;ans=true;const r=q.grade(v),ok=r.lv<=1;n++;if(ok)good++;rec(did,r,ok);
      if(rev)DB.rev.shift();if(!ok&&q.key)DB.rev=[...DB.rev,{d:did,key:q.key}].slice(-60);save();
      app.querySelectorAll('.act').forEach((b,i)=>{b.disabled=true;if(i===v)b.classList.add('sel');if(r.best&&r.best.includes(i))b.classList.add('best')});if(q.slider){$('#sl').disabled=true;$('#go').remove()}
      $('#res').innerHTML=`<div class="res"><h3><span class="l${r.lv}">${LV[r.lv]}</span>${r.loss>.005&&r.unit?`<span class="mut sm num">${q.slider?'lệch':'mất'} ${nf(r.loss,r.unit==='% quỹ'||r.unit==='bb'?2:1)}${r.unit}</span>`:''}</h3>${r.ht}<button class="btn" id="nx">Ván tiếp</button></div>`;$('#nx').onclick=next;$('.num.mut').textContent=max?n+'/'+max:good+'/'+n;$('#res').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'})};
    if(q.slider){$('#sl').oninput=e=>$('#sv').textContent=e.target.value+'%';$('#go').onclick=()=>fin(+$('#sl').value)}else app.querySelectorAll('.act').forEach(b=>b.onclick=()=>fin(+b.dataset.i))};
  next()}
function rec(d,r,ok){const s=DB.st[d]=DB.st[d]||{n:0,ok:0,l:[]};s.n++;if(ok)s.ok++;s.l=[...s.l,ok?1:0].slice(-50);const t=today();DB.day[t]=(DB.day[t]||0)+1;const k=Object.keys(DB.day);if(k.length>60)delete DB.day[k[0]]}
const acc=d=>{const s=DB.st[d];return s&&s.l.length?s.l.reduce((a,b)=>a+b,0)/s.l.length:null};
// ---------- màn hình ----------
const bar=(t,b)=>`<div class="bar">${b?`<a class="back" href="${b}" aria-label="Quay lại">‹</a>`:''}<h1>${t}</h1></div>`;
const row=(h,t,s,v,n)=>`<a class="row" href="${h}">${n!=null?`<span class="n">${n}</span>`:''}<div><b>${t}</b>${s?`<small>${s}</small>`:''}</div>${v?`<span class="v">${v}</span>`:''}</a>`;
const accT=d=>{const a=acc(d);return a==null?'':pc(a)};
const V={
 home(){const dn=DB.day[today()]||0,nx=LESSONS.find(l=>!DB.done[l.id]);const wk=Object.keys(D).filter(d=>DB.st[d]&&DB.st[d].l.length>=8&&acc(d)<.8).sort((a,b)=>acc(a)-acc(b))[0];
  app.innerHTML=`<h1 style="margin:6px 0 2px">Poker nâng cao</h1><p class="mut" style="margin:0 0 6px">${dn?`Hôm nay đã luyện ${dn} câu.`:'Hôm nay chưa luyện câu nào.'}</p>
  <a class="door mtt" href="#mtt"><h2>Tournament</h2><p>ICM, push/fold, 3-bet all-in, bubble, bàn chung kết, PKO, satellite</p></a><a class="door cash" href="#cash"><h2>Cash game</h2><p>100bb, 3-bet pot, lợi thế range, river GTO, khai thác đối thủ</p></a>
  <h2>Làm tiếp</h2>${nx?row('#lesson/'+nx.id,nx.t,'Bài học '+(nx.g==='mtt'?'Tournament':'Cash')):''}${wk?row('#drill/'+wk,D[wk].t,'Chỗ yếu nhất của bạn',accT(wk)):''}${DB.rev.length?row('#drill/review','Ôn câu sai','Làm lại những ván đã sai',DB.rev.length):''}${row('#drill/math',D.math.t,D.math.s,accT('math'))}${row('#drill/eq',D.eq.t,D.eq.s,accT('eq'))}`},
 fmt(g){const ls=LESSONS.filter(l=>l.g===g),nm=g==='mtt'?'Tournament':'Cash game';
  app.innerHTML=`<div class="g-${g}">${bar(nm)}<a class="btn" href="#drill/mix-${g}">Buổi luyện 20 câu, trộn mọi dạng</a>
  <h2>Luyện từng dạng</h2>${Object.keys(D).filter(d=>D[d].g===g).map(d=>row('#drill/'+d,D[d].t,D[d].s,accT(d))).join('')}
  <h2>Bài học</h2>${ls.map((l,i)=>row('#lesson/'+l.id,l.t,l.s,DB.done[l.id]?'<span class="ok" aria-label="Đã học">✓</span>':'',i+1)).join('')}
  <h2>Tra cứu</h2>${row('#spots/'+g,'Ca khó',SPOTS.filter(s=>s.g===g).length+' tình huống kèm lời giải')}${row('#charts/'+g,'Bảng bài',CHARTS.filter(c=>c.g===g).length+' bảng preflop')}${g==='mtt'?row('#tool/push','Máy tính push/fold','Nhập stack, giải thưởng, ra range')+row('#tool/icm','Máy tính ICM','Giá trị stack và risk premium'):row('#tool/odds','Máy tính cỡ cược','Pot odds, MDF, SPR, cỡ hình học')}</div>`},
 lesson(id){const l=LESSONS.find(x=>x.id===id);if(!l)return V.home();const all=LESSONS.filter(x=>x.g===l.g),nx=all[all.indexOf(l)+1];
  app.innerHTML=`<article class="g-${l.g}">${bar(l.t,'#'+l.g)}${l.b}<div class="err"><b>Lỗi hay gặp</b>${l.e}</div><h2>Kiểm tra nhanh</h2>${l.q.map((q,k)=>`<div data-q="${k}" style="margin-bottom:22px"><p><b>${q.q}</b></p><div class="acts">${q.a.map((a,i)=>`<button class="act o" data-i="${i}">${a}</button>`).join('')}</div><div aria-live="polite"></div></div>`).join('')}<a class="btn" href="#drill/${l.d}">Luyện: ${D[l.d].t}</a>${nx?`<a class="btn alt" href="#lesson/${nx.id}">Bài sau: ${nx.t}</a>`:''}</article>`;
  let left=l.q.length;app.querySelectorAll('[data-q]').forEach(b=>{const q=l.q[b.dataset.q];b.querySelectorAll('button').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;b.querySelectorAll('button').forEach((y,k)=>{y.disabled=true;if(k===i)y.classList.add('sel');if(k===q.c)y.classList.add('best')});b.lastElementChild.innerHTML=`<p><b class="l${i===q.c?0:2}">${i===q.c?'Đúng.':'Chưa đúng.'}</b> ${q.w}</p>`;if(!--left){DB.done[id]=1;save()}})})},
 spots(g){const L=SPOTS.filter(s=>s.g===g);app.innerHTML=bar('Ca khó','#'+g)+L.map((s,i)=>row('#spot/'+SPOTS.indexOf(s),s.t,'',DB.done['s'+SPOTS.indexOf(s)]?'<span class="ok" aria-label="Đã làm">✓</span>':'',i+1)).join('')},
 spot(i){i=+i;const s=SPOTS[i];if(!s)return V.home();const pr=x=>(x.replace(/ /g,'').match(/../g)||[]).map(P.parseCard),nx=SPOTS[i+1]&&SPOTS[i+1].g===s.g?i+1:null;
  app.innerHTML=bar(s.t,'#spots/'+s.g)+`<p class="qx">${s.x}</p><p class="mut sm" style="margin:10px 0 4px">Bài của bạn</p>${cards(pr(s.h))}${s.b?`<p class="mut sm" style="margin:12px 0 4px">Board</p>${cards(pr(s.b))}`:''}<div class="acts" style="margin-top:20px">${s.a.map((a,k)=>`<button class="act o" data-i="${k}">${a}</button>`).join('')}</div><div id="res" aria-live="polite"></div>`;
  app.querySelectorAll('.act').forEach(b=>b.onclick=()=>{const v=+b.dataset.i;app.querySelectorAll('.act').forEach((y,k)=>{y.disabled=true;if(k===v)y.classList.add('sel');if(k===s.c)y.classList.add('best')});DB.done['s'+i]=1;save();$('#res').innerHTML=`<div class="res"><h3 class="l${v===s.c?0:2}">${v===s.c?'Chuẩn':'Có cách tốt hơn'}</h3><p>${s.w}</p>${nx!=null?`<a class="btn" href="#spot/${nx}">Ca tiếp</a>`:`<a class="btn" href="#${s.g}">Xong</a>`}</div>`})},
 charts(g,id){const L=CHARTS.filter(c=>c.g===g),c=L.find(x=>x.id===id)||L[0],m=chartMap(c),sum=k=>{let t=0;m.forEach((v,i)=>{if(k(v))t+=P.NC[i]});return t/1326};const nm=x=>(x.k==='rfi'?x.pos+' mở':x.k==='vs'?x.pos+' gặp '+x.vil:x.pos+' bị 3-bet'+(x.id==='c-btn-3b'?' (BB)':''))+(x.g==='mtt'?' '+x.stack+'bb':'');
  const sure=sum(v=>v&&!v.endsWith('f')),mx=sum(v=>v.endsWith('f'));app.innerHTML=bar('Bảng bài','#'+g)+`<div class="seg">${L.map(x=>`<button data-c="${x.id}" aria-pressed="${x===c}">${nm(x)}</button>`).join('')}</div><h3>${c.t}</h3><p class="mut sm num">Chắc chắn chơi ${pc(sure,1)}, thêm ${pc(mx,1)} sát mép</p>${grid(m)}${leg(LG[c.k])}<a class="btn alt" href="#drill/${c.k==='rfi'?(g==='mtt'?'m-rfi':'c-rfi'):c.k==='3b'?'c-3bp':g==='mtt'?'m-bb':'c-vs'}">Luyện dạng này</a><p class="note">Bảng tham khảo đơn giản hoá, gần với solver nhưng không phải bản sao solver. Rake cao thì cắt bớt phần sát mép.</p>`;
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const x=$('.seg').scrollLeft;history.replaceState(0,'','#charts/'+g+'/'+b.dataset.c);V.charts(g,b.dataset.c);$('.seg').scrollLeft=x});const on=$('.seg [aria-pressed=true]');$('.seg').scrollLeft=on.offsetLeft-60},
 tools(){app.innerHTML=bar('Công cụ')+row('#tool/push','Push/fold và ICM','Nhập stack thật của bàn, ra range đẩy và call')+row('#tool/icm','ICM','Giá trị stack, equity cần để call với từng người')+row('#tool/equity','Equity','Bài hoặc range đấu với range, có board')+row('#tool/odds','Cỡ cược','Pot odds, MDF, tỷ lệ bluff, cỡ hình học')+`<h2>Luyện nền tảng</h2>${row('#drill/math',D.math.t,D.math.s,accT('math'))}${row('#drill/eq',D.eq.t,D.eq.s,accT('eq'))}<p class="note" style="margin-top:20px">Chỉ dùng khi học hoặc xem lại ván. Các phòng poker cấm tra công cụ trong lúc đang chơi online, vi phạm có thể bị khoá tài khoản.</p>`},
 me(){const ds=Object.keys(D).filter(d=>DB.st[d]),t=ds.reduce((a,d)=>a+DB.st[d].n,0),k=ds.reduce((a,d)=>a+DB.st[d].ok,0);
  app.innerHTML=bar('Tiến bộ')+(t?`<div class="stat"><div><b>${nf(t,0)}</b><span>câu đã làm</span></div><div><b>${pc(k/t)}</b><span>làm đúng</span></div><div><b>${LESSONS.filter(l=>DB.done[l.id]).length}/${LESSONS.length}</b><span>bài học</span></div></div>`:'<p>Chưa có số liệu. Làm một buổi luyện 20 câu để thấy mình yếu chỗ nào.</p><a class="btn" href="#drill/mix-mtt">Luyện Tournament</a><a class="btn alt" href="#drill/mix-cash">Luyện Cash game</a>')+(DB.rev.length?`<a class="btn" href="#drill/review">Ôn ${DB.rev.length} câu sai</a>`:'')+
  ['mtt','cash','all'].map(g=>{const L=ds.filter(d=>D[d].g===g).sort((a,b)=>acc(a)-acc(b));return L.length?`<div class="g-${g}"><h2>${{mtt:'Tournament',cash:'Cash game',all:'Nền tảng'}[g]}</h2>${L.map(d=>`<a class="row" href="#drill/${d}"><div><b>${D[d].t}</b><div class="meter"><i style="width:${acc(d)*100}%"></i></div></div><span class="v">${pc(acc(d))}</span></a>`).join('')}</div>`:''}).join('')+(t?`<p class="note">Tính trên 50 câu gần nhất mỗi dạng, yếu nhất đứng đầu. Số liệu chỉ lưu trên máy này.</p><button class="btn alt" id="rs">Xoá số liệu</button>`:'');
  const b=$('#rs');if(b)b.onclick=()=>{if(b.dataset.ok){DB={done:{},st:{},rev:[],day:{}};save();V.me()}else{b.dataset.ok=1;b.textContent='Bấm lần nữa để xoá hết'}}},
 tool(t){(T[t]||V.tools)()}};
// ---------- công cụ ----------
const nums=s=>s.split(/[\s;\/]+|,(?=\s)/).map(x=>parseFloat(x.replace(',','.'))).filter(x=>x>0);
const T={
 icm(){app.innerHTML=bar('ICM','#tools')+`<label class="fl">Stack từng người <small>cách nhau bằng dấu cách, 2–9 người</small><input type="text" id="a" value="45 30 15 10"></label><label class="fl">Giải thưởng <small>% hoặc tiền, từ nhất trở xuống</small><input type="text" id="b" value="50 30 20"></label><div id="o"></div>`;
  const f=()=>{const s=nums($('#a').value),p=nums($('#b').value);if(s.length<2||s.length>9||!p.length){$('#o').innerHTML='<p class="mut">Nhập 2–9 stack và ít nhất một giải.</p>';return}const pay=p.slice(0,s.length),e=P.icm(s,pay),T0=s.reduce((a,b)=>a+b,0),tp=pay.reduce((a,b)=>a+b,0);
   $('#o').innerHTML=`<h2>Giá trị stack</h2><div class="tw"><table><tr><th>Người</th><th>Stack</th><th>% chip</th><th>Giá trị</th><th>% quỹ</th></tr>${s.map((x,i)=>`<tr><td>${i+1}</td><td>${nf(x)}</td><td>${pc(x/T0,1)}</td><td><b>${nf(e[i],2)}</b></td><td>${pc(e[i]/tp,1)}</td></tr>`).join('')}</table></div><h2>Equity cần để call all-in</h2><p class="mut sm">Hàng là bạn, cột là đối thủ. Chưa tính tiền chết trong pot. Trên 50% bao nhiêu là risk premium bấy nhiêu.</p><div class="tw"><table><tr><th>Bạn</th>${s.map((x,j)=>`<th>vs ${nf(x)}</th>`).join('')}</tr>${s.map((x,i)=>`<tr><td><b>${nf(x)}</b></td>${s.map((y,j)=>`<td>${i===j?'–':pc(P.bubble(s,pay,i,j).req,1)}</td>`).join('')}</tr>`).join('')}</table></div>`};
  $('#a').oninput=$('#b').oninput=f;f()},
 push(){app.innerHTML=bar('Push/fold','#tools')+`<label class="fl">Stack tính bằng bb <small>theo thứ tự hành động, hai người cuối là SB, BB</small><input type="text" id="a" value="12 20 9 15 25"></label><label class="fl">Người đẩy<select id="p"></select></label><label class="fl">Ante cả bàn (bb)<input type="text" inputmode="decimal" id="n" value="1"></label><label class="fl">Giải thưởng <small>để trống nếu chỉ tính chip</small><input type="text" id="b" placeholder="50 30 20"></label><button class="btn" id="go">Tính range</button><div id="o" aria-live="polite"></div>`;
  const sel=()=>{const s=nums($('#a').value).slice(0,9),v=+$('#p').value||0,ps=POS[s.length]||[];$('#p').innerHTML=ps.slice(0,-1).map((x,i)=>`<option value="${i}" ${i===v?'selected':''}>${x}, ${nf(s[i])}bb</option>`).join('')};$('#a').oninput=sel;sel();
  $('#go').onclick=async()=>{const s=nums($('#a').value),b=nums($('#b').value),o=$('#o');if(s.length<2||s.length>9||s[s.length-1]<=1||s[s.length-2]<=.5){o.innerHTML='<p>Cần 2–9 stack, SB trên 0,5bb và BB trên 1bb.</p>';return}o.innerHTML='<p class="mut">Đang tính…</p>';const ps=POS[s.length];
   try{const r=await ask('pushfold',{stacks:s,pusher:+$('#p').value,ante:Math.max(0,parseFloat($('#n').value.replace(',','.'))||0),pay:b.length?b.map(x=>x/b.reduce((p,q)=>p+q,0)*100):null,iters:240});if(!$('#o'))return;const vs=[{n:ps[+$('#p').value]+' đẩy',w:r.push,ev:r.evP,c:'r'},...r.callers.map(q=>({n:ps[q.seat]+' call',w:q.call,ev:q.ev,c:'c',need:q.need}))];
    const show=(k,h)=>{const v=vs[k];o.innerHTML=`<div class="seg">${vs.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${x.n} ${pc(P.pct(x.w)/100)}</button>`).join('')}</div>${v.need?`<p>Cần <b>${pc(v.need,1)}</b> equity để call.</p>`:''}${grid(wMap(v.w,v.c),h,1)}<p class="num">${h!=null?`<b>${P.NAMES[h]}</b>: ${sg(v.ev[h])}${b.length?'% quỹ':'bb'} so với bỏ`:'<span class="mut">Bấm vào một ô để xem EV.</span>'}</p><p class="note">Nash, chỉ đẩy hoặc bỏ, bỏ qua hai người cùng call.</p>`;o.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>show(+x.dataset.k));o.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>show(k,+x.dataset.h))};show(0)}catch(e){o.innerHTML='<p>Không tính được. Kiểm tra lại số đã nhập.</p>'}}},
 odds(){app.innerHTML=bar('Cỡ cược','#tools')+`<label class="fl">Pot trước khi cược (bb)<input type="text" inputmode="decimal" id="a" value="20"></label><label class="fl">Cược (bb)<input type="text" inputmode="decimal" id="b" value="15"></label><label class="fl">Stack còn lại trước cược (bb)<input type="text" inputmode="decimal" id="c" value="80"></label><div id="o"></div>`;
  const f=()=>{const[p,b,s]=['a','b','c'].map(i=>parseFloat($('#'+i).value.replace(',','.')));if(!(p>0&&b>0)){$('#o').innerHTML='<p class="mut">Nhập pot và cỡ cược lớn hơn 0.</p>';return}const z=b/p,g=n=>pc((Math.pow(1+2*s/p,1/n)-1)/2);
   $('#o').innerHTML=`<div class="tw"><table><tr><td>Cỡ cược</td><td><b>${pc(z)}</b> pot</td></tr><tr><td>Người call cần</td><td><b>${pc(b/(p+2*b),1)}</b> equity</td></tr><tr><td>MDF (giữ tối thiểu)</td><td><b>${pc(1/(1+z),1)}</b></td></tr><tr><td>Bluff cần đối thủ bỏ</td><td><b>${pc(z/(1+z),1)}</b></td></tr><tr><td>Bluff trong range river</td><td><b>${pc(z/(1+2*z),1)}</b></td></tr>${s>0?`<tr><td>SPR</td><td><b>${nf(s/p)}</b></td></tr><tr><td>Cỡ hình học 3 / 2 / 1 street</td><td><b>${g(3)}</b> / <b>${g(2)}</b> / <b>${g(1)}</b></td></tr>`:''}</table></div>`};['a','b','c'].forEach(i=>$('#'+i).oninput=f);f()},
 equity(){const S={mode:'hand',h:[P.parseCard('As'),P.parseCard('Kd')],b:[],r1:P.topRange(15),r2:P.topRange(15),slot:'h'};let j=0;
  const rg=(k,t)=>`<h2>${t}</h2><label class="fl"><span id="${k}t">Top ${nf(P.pct(S[k]))}% số bài</span><input type="range" min="1" max="100" value="${Math.round(P.pct(S[k]))}" data-r="${k}"></label><div id="${k}g">${grid(wMap(S[k],'r'),null,1)}</div>`;
  const draw=()=>{const y=scrollY;app.innerHTML=bar('Equity','#tools')+`<div class="seg"><button data-m="hand" aria-pressed="${S.mode==='hand'}">Bài đấu range</button><button data-m="range" aria-pressed="${S.mode==='range'}">Range đấu range</button></div><p><span class="big num" id="o">…</span> <span class="mut">equity của bạn</span></p>
   <div class="seg">${S.mode==='hand'?`<button data-s="h" aria-pressed="${S.slot==='h'}">Bài bạn</button>`:''}<button data-s="b" aria-pressed="${S.slot==='b'||S.mode==='range'}">Board</button></div><div style="min-height:60px">${cards(S.slot==='h'&&S.mode==='hand'?S.h:S.b)}</div><p class="mut sm">${S.slot==='h'&&S.mode==='hand'?'Chọn 2 lá. Bấm lại để bỏ.':'Chọn 0, 3, 4 hoặc 5 lá.'}</p>
   <div class="pk">${['s','h','d','c'].map(u=>[...P.RK].reverse().map(r=>{const c=P.parseCard(r+u),cur=S.slot==='h'&&S.mode==='hand'?S.h:S.b,oth=S.mode!=='hand'?[]:cur===S.h?S.b:S.h;return`<button class="${u}" data-c="${c}" aria-label="${r}${SY[u]}" aria-pressed="${cur.includes(c)}" ${oth.includes(c)?'disabled':''}>${r}</button>`}).join('')).join('')}</div>${S.mode==='range'?rg('r1','Range của bạn'):''}${rg('r2','Range đối thủ')}`;
   app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;S.slot=S.mode==='hand'?'h':'b';draw()});app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.slot=b.dataset.s;draw()});
   app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=+b.dataset.c,k=S.slot==='h'&&S.mode==='hand'?'h':'b',L=S[k],i=L.indexOf(c);if(i>=0)L.splice(i,1);else if(L.length<(k==='h'?2:5))L.push(c);else return;draw()});
   const bind=k=>{const G=$('#'+k+'g');if(!G)return;const up=()=>{G.innerHTML=grid(wMap(S[k],'r'),null,1);$('#'+k+'t').textContent=`Top ${nf(P.pct(S[k]))}% số bài`;calc();gb()},gb=()=>G.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{S[k][+x.dataset.h]=S[k][+x.dataset.h]?0:1;up()});gb();$(`[data-r=${k}]`).oninput=e=>{S[k]=P.topRange(+e.target.value);up()}};bind('r1');bind('r2');scrollTo(0,y);calc()};
  let tm;const calc=()=>{clearTimeout(tm);const o=$('#o');if((S.mode==='hand'&&S.h.length<2)||[1,2].includes(S.b.length)){o.textContent='–';return}o.textContent='…';const me=++j;tm=setTimeout(async()=>{try{const r=await ask('equity',{h1:S.mode==='hand'?S.h:null,r1:S.mode==='hand'?null:S.r1,r2:S.r2,board:S.b});if(me===j&&$('#o'))$('#o').textContent=r==null?'–':pc(r,1)}catch(e){if($('#o'))$('#o').textContent='–'}},120)};draw()}};
// ---------- điều hướng ----------
const NAV=[['home','⌂','Trang chủ'],['mtt','T','Tournament'],['cash','€','Cash'],['tools','%','Công cụ'],['me','↗','Tiến bộ']];
function go(){tok++;const[a,b,c]=(location.hash.slice(1)||'home').split('/');let cur=a;
  if(a==='mtt'||a==='cash')V.fmt(a);else if(a==='drill'&&(D[b]||b==='review'||b==='mix-mtt'||b==='mix-cash')){cur=b==='review'?'me':b.startsWith('mix-')?b.slice(4):D[b].g==='all'?'tools':D[b].g;drill(b)}
  else if(a==='charts'&&(b==='mtt'||b==='cash')){cur=b;V.charts(b,c)}else if(a==='spots'){cur=b;V.spots(b)}else if(V[a]&&a!=='fmt'){V[a](b);if(a==='lesson')cur=(LESSONS.find(l=>l.id===b)||{}).g;if(a==='spot')cur=(SPOTS[b]||{}).g;if(a==='tool')cur='tools'}else{cur='home';V.home()}
  $('#nav').innerHTML=NAV.map(([k,i,t])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}><i aria-hidden="true">${i}</i>${t}</a>`).join('');scrollTo(0,0)}
addEventListener('hashchange',go);go();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
