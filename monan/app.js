(async()=>{
const C=Core,K=Calo,$=document.getElementById('app'),V='19';
const mem={};const get=(k,d)=>{try{const v=localStorage.getItem('monan.'+k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('monan.'+k,JSON.stringify(v))}catch(e){}};
let ALL;
try{ALL=(await Promise.all(['viet','them-1','thai-trung','them-2','au','mon-500'].map(f=>fetch(f+'.txt?v='+V).then(r=>{if(!r.ok)throw 0;return r.text()})))).flatMap(C.parse)}
catch(e){$.innerHTML='<h1>Chưa mở được</h1><p>Kiểm tra mạng rồi tải lại trang.</p><button class="btn" onclick="location.reload()">Tải lại</button>';return}
for(const r of ALL)Object.assign(r,(d=>({k:d.k,p:d.p,y:d.y,yu:d.yu}))(K.dish(r)));
const BY=Object.fromEntries(ALL.map(r=>[r.id,r]));
const own=()=>Object.assign({max:100,mild:false,n:4},get('opt',{})); // cài đặt đã lưu (tab Gia đình)
const solo=()=>!!own().solo; // tab 1 người: mỗi bữa một món nhanh, có thực đơn và lần đổi món riêng
const opt=()=>{const o=own();return o.solo?Object.assign(o,{n:1,m:1,mt:1,max:45}):o};
const tab=k=>solo()?k+'1':k;
const pad=n=>String(n).padStart(2,'0'),keyOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dateAt=i=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);return d};
const TH=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'],TS=['CN','T2','T3','T4','T5','T6','T7'];
let shown=48,sel=0,filt={q:'',cui:'',kind:'',fav:false},buyDays=1,ser=null,lock=null;
const NAME={trua:'Bữa trưa',man:'Mặn',man2:'Mặn',canh:'Canh',rau:'Rau',tman:'Mặn',tman2:'Mặn',tcanh:'Canh',trau:'Rau'};
function menus(){ // 7 ngày tới, đã tính món đổi tay và món bỏ qua
  const o=opt(),i0=Math.max(0,C.dayNo(dateAt(0))),days=C.schedule(ALL,i0+10,o),bad=get('bad',[]),ov=get(tab('ov'),{});
  for(let i=i0;i<i0+7;i++){const k=keyOf(dateAt(i-i0));
    for(const s of C.SLOTS){const x=BY[(ov[k]||{})[s]];
      if(x&&x.cui!=='E'&&!bad.includes(x.id))days[i][s]=x;
      else if(bad.includes(days[i][s].id)){const a=C.alternatives(ALL,s,days,i,o,bad)[0];if(a)days[i][s]=a}}}
  return{days,i0}}
function swap(slot,i){const o=opt(),{days,i0}=menus(),k=keyOf(dateAt(i)),ov=get(tab('ov'),{}),seen=get(tab('seen'),{}),id=k+slot;
  const cur=days[i0+i][slot].id,past=(seen[id]||[]).concat(cur);
  const vis=days.map((d,j)=>Object.fromEntries([...new Set([slot,...noon(j),...night(j)])].map(s=>[s,d[s]]))); // chỉ tránh trùng với món đang hiện
  let a=C.alternatives(ALL,slot,vis,i0+i,o,get('bad',[])).filter(r=>r.id!==cur),b=a.filter(r=>!past.includes(r.id));
  if(!a.length)return toast('Không còn món nào hợp cài đặt');
  if(!b.length){b=a;seen[id]=[cur]}else seen[id]=past;
  for(const x of Object.keys(ov))if(x<keyOf(dateAt(-1)))delete ov[x];
  for(const x of Object.keys(seen))if(x.slice(0,10)<keyOf(dateAt(-1)))delete seen[x];
  (ov[k]=ov[k]||{})[slot]=b[0].id;set(tab('ov'),ov);set(tab('seen'),seen);render(true);toast('Đổi sang '+b[0].name)}
const bowl=r=>{const p={to:'<path d="M6 26h48c0 14-9 22-18 24v4H24v-4C15 48 6 40 6 26Z"/><path d="M14 26c3-8 8-6 10-2 3-7 9-7 12 0 3-4 7-4 10 2M40 22 54 6M45 23 58 9"/>',man:'<ellipse cx="30" cy="36" rx="25" ry="13"/><ellipse cx="30" cy="35" rx="17" ry="8"/><path d="M20 33c3-7 9-8 12-3 3-3 7-2 8 3M22 16c-3-4 3-5 0-9M31 15c-3-4 3-5 0-9M40 16c-3-4 3-5 0-9"/>',canh:'<path d="M8 24h44c0 15-9 25-22 25S8 39 8 24Z"/><path d="M21 53h18M8 24c5 5 9 5 14 0 5 5 11 5 16 0 5 5 9 5 14 0M44 22 52 8"/>',rau:'<path d="M5 36h50c-3 10-12 15-25 15S8 46 5 36Z"/><path d="M30 35C20 28 19 16 30 7c11 9 10 21 0 28ZM30 14v21M20 35C11 32 8 25 10 18c8 1 12 6 13 12M40 35c9-3 12-10 10-17-8 1-12 6-13 12"/>',khac:'<path d="M10 34h40l-5 16H15Z"/><path d="M14 34c0-10 7-15 16-15s16 5 16 15M30 19V9"/>'}[r.kind];
  return`<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`};
const pic=(r,cls,w,inner)=>{const f=ANH[r.id]||(ANHNL[r.id]||[])[0],n=f&&f.slice(5);const src=f&&'https://upload.wikimedia.org/wikipedia/commons/thumb/'+f.split('/').map(encodeURIComponent).join('/')+'/'+w+'px-'+encodeURIComponent(new Blob([n]).size>160?'thumbnail'+n.slice(n.lastIndexOf('.')):n);
  return`class="ph k-${r.kind} ${cls||''}${f?'':' no'}"${inner&&inner.at||''}>${bowl(r)}${f?`<img src="${src}" data-alt="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(n)}?width=${w}" alt="${r.name}" loading="${w>500?'eager':'lazy'}" decoding="async">`:''}${inner&&inner.html||''}`};
const img=(r,cls,w)=>`<span ${pic(r,cls,w)}</span>`;
// Wikimedia nghẽn thì thử nguồn kia, rồi chờ và tải lại tối đa 4 lần trước khi dùng hình vẽ
document.addEventListener('error',e=>{const t=e.target;if(t.tagName!=='IMG'||!t.dataset.alt)return;const k=+t.dataset.k||0,s=t.src;t.style.opacity=0;if(k>5){t.parentNode.classList.add('no');t.remove();return}
  t.dataset.k=k+1;const next=t.dataset.alt;t.dataset.alt=s;setTimeout(()=>{t.loading='eager';t.src=next},k?[0,4000,9000,16000,25000,40000][k]*(.7+Math.random()*.6):0)},true);
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.style.opacity=''},true);
const picOf=id=>ANH[id]||(ANHNL[id]||[])[0];
const kc=k=>k.toLocaleString('de-DE');
const time=m=>m<60?m+' phút':Math.floor(m/60)+' giờ'+(m%60?' '+m%60:'');
const hot=r=>r.hot?` · <span class="hot">${r.hot>1?'cay':'cay nhẹ'}</span>`:'';
const kp=(k,f)=>f<1?Math.round(k*f/10)*10:k;
const line=(r,lab,f)=>`${lab?lab+' · ':''}${time(r.min)} · ${kc(kp(r.k,f))} kcal${hot(r)}`;
const link=(r,lab,f)=>`<a href="#/mon/${r.id}${f<1?'/2':''}"><span class="nm">${r.name}</span><span class="mut">${line(r,lab,f)}</span></a>`;
const go=()=>{const h=location.hash.replace(/^#\/?/,'').split('/');return{v:h[0]||'nay',id:h[1],two:h[2]==='2'}};
let tt;function toast(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}

const seg=()=>`<div class="seg" role="group" aria-label="Thực đơn cho">${[[0,'Gia đình'],[1,'1 người']].map(([v,t])=>`<button data-solo="${v}" aria-pressed="${+solo()===v}">${t}</button>`).join('')}</div>`;
const SAY=['Món mặn và canh hoặc rau, ăn với cơm','Món mặn, canh và rau, ăn với cơm','Hai món mặn, canh và rau, ăn với cơm'];
const pick=(k,t,v,say)=>`<div class="pk"><b>${t}</b><span class="mut">${say[v-1]}</span></div><div class="nm3" role="group" aria-label="${t}">${[1,2,3,4].map(x=>`<button data-${k}="${x}" aria-label="${x} món" aria-pressed="${v===x}">${x}</button>`).join('')}</div>`;
function home(){
  const{days,i0}=menus(),d=days[i0+sel],dt=dateAt(sel),o=opt();
  const N=noon(i0+sel),T=night(i0+sel);
  const row=(s,l,set)=>`<li><a href="#/mon/${d[s].id}${part(s,set)<1?'/2':''}" tabindex="-1" aria-hidden="true">${img(d[s],'',330)}</a>${link(d[s],l,part(s,set))}<button class="sw" data-swap="${s}" aria-label="Đổi món ${NAME[s].toLowerCase()} ${set===N?'trưa':'tối'}, đang là ${d[s].name}">Đổi</button></li>`;
  return`<h1>${sel===0?'Hôm nay ăn gì':sel===1?'Ngày mai ăn gì':TH[dt.getDay()]+' ăn gì'}</h1>
  ${seg()}
  <div class="days">${[0,1,2,3,4,5,6].map(i=>{const x=dateAt(i);return`<button data-day="${i}" aria-pressed="${i===sel}" aria-label="${TH[x.getDay()]} ${x.getDate()}/${x.getMonth()+1}">${TS[x.getDay()]}<b>${x.getDate()}</b></button>`}).join('')}</div>
  ${solo()?`<p class="mut" style="margin:12px 0 0">Mỗi bữa một món, nấu tối đa 45 phút, lượng đã chia cho 1 người.</p>`:`<div class="ppl"><div><b>Số người ăn</b><span class="mut">Công thức và đồ cần mua tính theo số này</span></div><div class="step"><button data-on="-1" aria-label="Bớt một người">−</button><output>${o.n} người</output><button data-on="1" aria-label="Thêm một người">+</button></div>
  ${pick('om','Số món bữa trưa',noonN(),['Một tô bún, mì hoặc cơm',...SAY])}
  ${pick('od','Số món bữa tối',dishes(),['Một món mặn, ăn với cơm',...SAY])}</div>`}
  <div class="home">${N[0]==='trua'?`<section><div class="bar" style="margin-top:14px"><h2>Trưa</h2><button class="sw" data-swap="trua" aria-label="Đổi bữa trưa, đang là ${d.trua.name}">Đổi món</button></div>
  <a ${pic(d.trua,'hero',960,{at:` href="#/mon/${d.trua.id}"`,html:`<div><strong>${d.trua.name}</strong>${C.CUI[d.trua.cui]} · ${time(d.trua.min)} · ${kc(d.trua.k)} kcal/phần</div>`})}</a></section>`:`<section><div class="bar" style="margin-top:14px"><h2>Trưa, ăn với cơm</h2></div><ul class="meal">${N.map(x=>row(x,NAME[x],N)).join('')}</ul></section>`}
  <section><div class="bar" style="margin-top:14px"><h2>Tối, ăn với cơm</h2></div><ul class="meal">${T.map(x=>row(x,NAME[x],T)).join('')}</ul>
  <div class="row"><a class="btn" href="#/cho">Đồ cần mua</a><button class="btn g" data-share="menu">Gửi thực đơn</button></div></section></div>
  <details><summary>Cài đặt gợi ý</summary><div class="set">
  ${solo()?'':`<label>Nấu tối đa mỗi món<select data-opt="max">${[[30,'30 phút'],[60,'1 giờ'],[100,'Khoảng 1 giờ rưỡi']].map(([v,t])=>`<option value="${v}"${o.max===v?' selected':''}>${t}</option>`).join('')}</select></label>`}
  <label>Bỏ món cay<input type="checkbox" data-opt="mild"${o.mild?' checked':''}></label>
  ${get('bad',[]).length?`<label>Đang bỏ qua ${get('bad',[]).length} món<button class="sw" data-clear>Cho gợi ý lại</button></label>`:''}</div>
  <p class="mut">Gợi ý chỉ lấy món Việt, Thái, Trung. Món Âu và món hầm lâu nằm trong Kho món.</p></details>`}

function results(){const q=C.norm(filt.q.trim()).split(/\s+/).filter(Boolean),fav=get('fav',[]);
  const L=ALL.slice().sort((x,y)=>'VTCE'.indexOf(x.cui)-'VTCE'.indexOf(y.cui)||!ANH[x.id]-!ANH[y.id]).filter(r=>(!filt.cui||r.cui===filt.cui)&&(!filt.kind||r.kind===filt.kind)&&(!filt.fav||fav.includes(r.id))&&q.every(w=>(' '+r.key).includes(' '+w)||r.key.includes('('+w)));
  return`<p class="mut">${L.length} món</p>`+(L.length?`<ul class="grid">${L.slice(0,shown).map(r=>`<li><a href="#/mon/${r.id}">${img(r,'',330)}<span class="nm">${r.name}</span><span class="mut">${line(r)}</span></a></li>`).join('')}</ul>`+(L.length>shown?`<div class="row" style="justify-content:center"><button class="btn" data-more>Xem thêm ${Math.min(48,L.length-shown)} món</button></div>`:''):`<p>${filt.fav&&!fav.length?'Chưa lưu món nào. Mở một món rồi bấm Lưu món.':'Không có món khớp. Thử bớt chữ hoặc bỏ bộ lọc.'}</p>`)}
const FACE={V:'pho-bo',T:'pad-thai',C:'kung-pao',E:'margherita'};
function store(){const b=(k,v,t)=>`<button data-f="${k}" data-v="${v}" aria-pressed="${filt[k]===v}">${t}</button>`;
  return`<h1>Kho món</h1><input type="search" id="q" placeholder="Tên món hoặc nguyên liệu" aria-label="Tìm món" value="${filt.q.replace(/"/g,'&quot;')}">
  <div class="cats" style="margin-top:16px">${Object.entries(C.CUI).map(([k,t])=>`<button data-f="cui" data-v="${k}" aria-pressed="${filt.cui===k}">${img(BY[FACE[k]],'',330)}${t}</button>`).join('')}</div>
  <div class="chips"><button data-f="fav" aria-pressed="${filt.fav}">Đã lưu</button>${Object.entries(C.KIND).map(([k,t])=>b('kind',k,t)).join('')}</div><div id="res">${results()}</div>`}

const qty=s=>s.replace(/^(\S+(?: (?:kg|g|ml|lít))?) (.*?)(?: · (.+))?$/,(m,a,b,c)=>`<b>${a}</b> ${b}`+(c?` <span class="alt">${/ g$/.test(c)?"≈ ":""}${c}</span>`:''));
function dish(r){if(!r)return'<h1>Không thấy món này</h1><p><a href="#/kho">Về kho món</a></p>';
  const cake=r.yu!=='phần',f=go().two?2/3:1,n=ser||(cake?r.y:opt().n),k=n*f/r.y,fav=get('fav',[]).includes(r.id),bad=get('bad',[]).includes(r.id);
  return`<button class="back" data-back>‹ Quay lại</button>${img(r,'top',960)}${picOf(r.id)?`<p class="cred" id="cred"><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(picOf(r.id).slice(5))}">${ANHNL[r.id]?ANHNL[r.id][1]:'Ảnh minh họa'}, Wikimedia Commons</a></p>`:''}<h1>${r.name}</h1><p class="mut" style="margin-top:6px">${r.sub}${hot(r)}</p>
  <div class="facts"><div><b>${time(r.min)}</b><span>nấu</span></div><div><b>≈ ${kc(kp(r.k,f))} kcal</b><span>mỗi ${r.yu}${r.kind==='man'?', chưa tính cơm':''}</span></div><div><b>${Math.round(r.p*f)} g</b><span>đạm</span></div><div><b>${C.CUI[r.cui]}</b><span>ẩm thực</span></div></div>
  <div class="row"><button class="btn${fav?'':' g'}" data-fav aria-pressed="${fav}">${fav?'Đã lưu':'Lưu món'}</button><a class="btn g" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('cách nấu '+r.name)}">Xem video</a><button class="btn g" data-eat="${r.id}">Tôi đã ăn</button></div>
  <div class="two"><section><h2>Nguyên liệu</h2>${f<1?'<p class="mut">Bữa này có 2 món mặn nên mỗi món nấu 2/3 lượng thường.</p>':''}<div class="step"><button data-n="-1" aria-label="Bớt một phần">−</button><output>${n} ${cake?r.yu:'người'}</output><button data-n="1" aria-label="Thêm một phần">+</button></div>
  ${r.ing.map(g=>(g.t?`<h3>${g.t}</h3>`:'')+`<ul class="ing">${g.items.map(l=>{const z=C.czech(l);return`<li>${qty(C.scale(l,k))}${z?`<span class="cz" lang="cs">${z}</span>`:''}</li>`}).join('')}</ul>`).join('')}</section>
  <section><h2>Cách làm</h2>${n>r.y?`<p class="mut">Nấu nhiều hơn ${r.y} ${r.yu}: xào chia làm nhiều mẻ, hầm và nướng cần thêm thời gian.</p>`:''}<ol class="steps">${r.steps.map((s,i)=>`<li><label><input type="checkbox" data-n="${i+1}" aria-label="Xong bước ${i+1}"><span>${C.step(s,k)}</span></label></li>`).join('')}</ol>
  <p class="tip"><b>Mẹo:</b> ${C.step(r.tip,k)}</p>${r.src.length?`<p class="src"><b>Đối chiếu với:</b> ${r.src.map(s=>`<a target="_blank" rel="noopener" href="${s[1]}">${s[0]}</a>`).join('; ')}</p>`:''}
  <details><summary>Nhiệt độ chín an toàn</summary><p>Đo ở giữa miếng thịt: gà 74°C, thịt xay 71°C, bò và heo nguyên miếng 63°C rồi để nghỉ 3 phút, cá 63°C. Đồ thừa hâm lại tới 74°C.</p><p class="mut">Theo foodsafety.gov và USDA (Mỹ).</p></details>
  ${r.cui!=='E'?`<div class="row"><button class="btn g" data-bad>${bad?'Cho gợi ý lại món này':'Đừng gợi ý món này'}</button></div>`:''}</section></div>`}

const CAT={meat:'Thịt, cá, trứng, đậu',veg:'Rau củ',dry:'Bún, gạo, đồ khô, đồ hộp',spice:'Gia vị, xem nhà còn không'};
// số món bữa tối: chưa chọn thì theo số người (1 người 1 món, 2 người 2 món, từ 3 người 3 món); 2 món thì canh và rau luân phiên theo ngày
const dishes=()=>{const o=opt();return o.m||Math.min(3,o.n)};
const night=i=>[['man'],['man',i%2?'rau':'canh'],['man','canh','rau'],['man','man2','canh','rau']][dishes()-1];
// bữa trưa: 1 là một tô bún, mì, cơm; từ 2 món thì ăn với cơm như bữa tối (canh và rau ngược ngày với bữa tối)
const noonN=()=>opt().mt||1;
const noon=i=>[['trua'],['tman',i%2?'tcanh':'trau'],['tman','tcanh','trau'],['tman','tman2','tcanh','trau']][noonN()-1];
// bữa có hai món mặn thì mỗi món mặn nấu 2/3 lượng
const part=(s,set)=>set.length===4&&C.KOF[s]==='man'?2/3:1;
function buyList(){const{days,i0}=menus(),n=opt().n,it=[];for(let i=sel;i<Math.min(7,sel+buyDays);i++)for(const set of [noon(i0+i),night(i0+i)])for(const s of set)it.push({r:days[i0+i][s],k:n*part(s,set)/days[i0+i][s].y});return C.shopping(it)}
const buyKey=()=>keyOf(dateAt(sel))+'x'+buyDays+(solo()?'s':'');
function buy(){const L=buyList(),dn=(get('buy',{})[buyKey()])||[],dt=dateAt(sel),left=7-sel;
  return`<h1>Đi chợ</h1><p class="mut">Từ ${TH[dt.getDay()].toLowerCase()} ${dt.getDate()}/${dt.getMonth()+1}, theo thực đơn gợi ý.</p>
  <div class="chips">${[1,2,3,7].filter(n=>n<=left||n===1).map(n=>`<button data-buy="${n}" aria-pressed="${n===buyDays}">${n} ngày</button>`).join('')}</div>
  ${seg()}${solo()?'':`<div class="step"><button data-on="-1" aria-label="Bớt một người">−</button><output>${opt().n} người</output><button data-on="1" aria-label="Thêm một người">+</button></div>`}
  ${Object.entries(CAT).map(([c,t])=>L[c].length?`<h2>${t}</h2><ul class="buy">${L[c].map(x=>`<li><label><input type="checkbox" data-got="${x.text.replace(/"/g,'')}"${dn.includes(x.text)?' checked':''}><span><b>${x.text}</b>${x.cz?`<span class="cz" lang="cs">${x.cz}</span>`:''}</span></label></li>`).join('')}</ul>`:'').join('')}
  <div class="row"><button class="btn" data-share="buy">Gửi danh sách</button></div>`}

// ----- nhà có gì nấu nấy -----
const GRP={m:'Thịt, cá, trứng',r:'Rau củ',k:'Bún, gạo, đồ khô'};
let more={};
function pantry(){const H=get('have',[]);
  return`<h1>Nhà có gì nấu nấy</h1><p class="mut" style="margin-top:6px">Bấm những thứ đang có sẵn. Hành, tỏi, gừng, rau thơm và gia vị coi như nhà đã có.</p>
  ${Object.entries(GRP).map(([g,t])=>`<h3>${t}</h3><div class="chips wrap" role="group" aria-label="${t}">${C.HAVE.filter(h=>h[2]===g).map(h=>`<button data-have="${h[0]}" aria-pressed="${H.includes(h[0])}">${h[1]}</button>`).join('')}</div>`).join('')}
  <div id="can">${canCook()}</div><button class="btn go" data-jump hidden></button>`}
function showCan(){const e=document.getElementById('can');if(!e)return;e.innerHTML=canCook();jump()}
function jump(){const g=document.querySelector('.go'),e=document.getElementById('can');if(!g||!e)return;const n=get('have',[]).length?canList().length:0;g.textContent=`Xem ${n} món gợi ý`;g.hidden=!n||e.getBoundingClientRect().top<innerHeight*.7}
const canList=()=>{const bad=get('bad',[]);return C.cook(ALL,get('have',[]),{mild:own().mild}).filter(x=>!bad.includes(x.r.id))};
function canCook(){const H=get('have',[]);if(!H.length)return'<p class="mut" style="margin-top:22px">Chưa chọn thứ nào.</p>';
  const L=canList(),T=['Nấu được ngay','Thiếu 1 thứ','Thiếu 2 thứ'];
  const row=x=>`<li><a href="#/mon/${x.r.id}" tabindex="-1" aria-hidden="true">${img(x.r,'',330)}</a><a href="#/mon/${x.r.id}"><span class="nm">${x.r.name}</span><span class="mut">${line(x.r,C.KIND[x.r.kind])}</span>${x.miss.length?`<span class="miss">Mua thêm: ${x.miss.join(', ')}</span>`:''}${x.sub.length?`<span class="mut sub">${x.sub.map(z=>`Thay ${z[0]} bằng ${z[1].toLowerCase()}${/xay/.test(z[0])?' băm nhỏ':''}`).join('. ')}</span>`:''}</a></li>`;
  return`<div class="bar" style="margin-top:26px"><p style="margin:0"><b>Đã chọn ${H.length} thứ</b></p><button class="sw" data-nohave>Bỏ chọn hết</button></div>`+(L.length?T.map((t,m)=>{const Z=L.filter(x=>x.miss.length===m),n=more[m]||8;return Z.length?`<h2 id="m${m}">${t} <span class="mut">${Z.length} món</span></h2><ul class="meal have">${Z.slice(0,n).map(row).join('')}</ul>${Z.length>n?`<div class="row"><button class="btn g" data-moreh="${m}">Xem thêm ${Math.min(12,Z.length-n)} món</button></div>`:''}`:''}).join(''):'<p style="margin-top:14px">Chưa có món nào hợp. Chọn thêm một thứ nữa.</p>')}

// ----- ăn kiêng -----
const dk=()=>Object.assign({kcal:2100,n:3},get('diet',{}));
const logOf=()=>get('log',{})[keyOf(dateAt(0))]||[];
const addLog=(n,k,p)=>{const all=get('log',{}),t=keyOf(dateAt(0));for(const x of Object.keys(all))if(x<keyOf(dateAt(-60)))delete all[x];(all[t]=all[t]||[]).push({n,k,p});set('log',all);toast('Đã ghi '+kc(k)+' kcal')};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dplan=()=>{const o=dk(),k=keyOf(dateAt(dsel));return K.plan(o.kcal,o.n,C.dayNo(dateAt(dsel)),get('dshift',{})[k])};
let dsel=0;
function diet(){const o=dk(),P=dplan(),t=P.reduce((s,m)=>s+m.k,0),pr=P.reduce((s,m)=>s+m.p,0),L=logOf(),eat=L.reduce((s,x)=>s+x.k,0),ep=L.reduce((s,x)=>s+(x.p||0),0),b=get('body',{});
  const f=(k,l,v,u)=>`<label>${l}<input type="number" inputmode="decimal" name="${k}" value="${b[k]||''}" min="${v[0]}" max="${v[1]}" step="any" required aria-label="${l} (${u})" placeholder="${u}"></label>`;
  return`<h1>Ăn kiêng</h1><div class="goal"><form id="fk"><div style="flex:1;min-width:0"><label for="kcal">Calo một ngày</label><div style="display:flex;gap:8px"><input id="kcal" type="number" inputmode="numeric" min="${K.MINK}" max="4000" step="10" value="${o.kcal}" required><button class="btn v">Chia bữa</button></div></div></form>
  <div class="chips">${[[3,'3 bữa'],[4,'3 bữa + 1 bữa phụ']].map(([n,l])=>`<button data-dn="${n}" aria-pressed="${o.n===n}">${l}</button>`).join('')}</div>
  <p class="mut" style="margin:12px 0 0">${P.map(m=>m.label+' '+kc(m.target)).join(' · ')} kcal</p>${o.kcal<1500?'<p style="margin:8px 0 0"><b>Mức này thấp.</b> Nên hỏi bác sĩ trước khi ăn dưới 1.500 kcal nhiều ngày.</p>':''}</div>
  <div class="days">${[0,1,2,3,4,5,6].map(i=>{const x=dateAt(i);return`<button data-dd="${i}" aria-pressed="${i===dsel}" aria-label="${TH[x.getDay()]} ${x.getDate()}/${x.getMonth()+1}">${TS[x.getDay()]}<b>${x.getDate()}</b></button>`}).join('')}</div>
  <p><b>Cả ngày ${kc(t)} kcal, ${pr} g đạm.</b> <span class="mut">Cân đồ ăn sau khi nấu chín${P.some(m=>m.items.some(i=>i.f==='yen'))?', riêng yến mạch cân khô':''}.</span></p>
  <div class="dg">${P.map(m=>`<section class="dm"><div class="bar"><span class="lab">${m.label} · ${kc(m.k)} kcal · ${m.p} g đạm</span><button class="sw" data-ds="${m.key}" aria-label="Đổi ${m.label.toLowerCase()}">Đổi</button></div><h3>${m.m.name}</h3><table>${m.items.map(i=>`<tr><td>${i.name}</td><td><b>${i.g} g</b>${i.f==='trung'?' ('+Math.round(i.g/50)+' quả)':i.f==='dau_an'?' (1 thìa cà phê)':''}</td></tr>`).join('')}</table><p class="mut">${m.m.how}</p>${dsel===0?`<button class="btn g" data-ate="${m.key}">Tôi đã ăn bữa này</button>`:''}</section>`).join('')}</div>
  <h2>Hôm nay đã ăn</h2><p><b>${kc(eat)}</b> / ${kc(o.kcal)} kcal, ${ep} g đạm. ${eat>o.kcal?'Vượt '+kc(eat-o.kcal)+' kcal.':'Còn '+kc(o.kcal-eat)+' kcal.'}</p><div class="meter${eat>o.kcal?' over':''}"><i style="width:${Math.min(100,eat/o.kcal*100)}%"></i></div>
  <ul class="log">${L.map((x,i)=>`<li><span>${esc(x.n)}</span><span>${kc(x.k)} kcal</span><button data-del="${i}" aria-label="Xóa ${esc(x.n)}">Xóa</button></li>`).join('')}</ul>
  <form class="add" id="fa"><input type="text" name="n" placeholder="Món khác, ví dụ: cà phê sữa" aria-label="Tên món" maxlength="60" required><input type="number" name="k" inputmode="numeric" placeholder="kcal" aria-label="kcal" min="1" max="4000" required><button class="btn g">Thêm</button></form>
  <p class="mut">Món trong Kho món: mở món rồi bấm Tôi đã ăn.</p>
  <details${b.open?' open':''}><summary>Chưa biết nên ăn bao nhiêu calo?</summary><form class="set" id="fb">
  <label>Giới tính<select name="sex"><option value="nam"${b.sex!=='nu'?' selected':''}>Nam</option><option value="nu"${b.sex==='nu'?' selected':''}>Nữ</option></select></label>
  ${f('a','Tuổi',[18,90],'từ 18')}${f('h','Chiều cao',[130,220],'cm')}${f('w','Cân nặng',[35,250],'kg')}
  <label>Vận động<select name="act">${[[1.2,'Ngồi nhiều'],[1.375,'Tập 1–3 buổi/tuần'],[1.55,'Tập 4–5 buổi/tuần'],[1.725,'Tập nặng hằng ngày']].map(([v,l])=>`<option value="${v}"${+b.act===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <div class="lose"><label for="kg">Muốn giảm</label><span><input id="kg" name="kg" type="text" inputmode="decimal" pattern="[0-9]{1,2}([.,][0-9]{1,2})?" maxlength="5" value="${String(b.kg==null?.5:b.kg).replace('.',',')}" required aria-label="Số kg muốn giảm" title="Ví dụ 0,5 hoặc 2"> kg <select name="per" aria-label="Mỗi tuần hay mỗi tháng"><option value="tuan">mỗi tuần</option><option value="thang"${b.per==='thang'?' selected':''}>mỗi tháng</option></select></span></div>
  <p class="mut" style="margin:0">Muốn giữ cân thì để 0.</p>
  <button class="btn v">Tính</button></form><div id="need">${need()}</div></details>
  <p class="mut" style="margin-top:20px">Calo là ước tính theo số liệu USDA, có thể lệch 10–20% tùy cách nấu. Người có bệnh, đang mang thai hoặc cho con bú nên hỏi bác sĩ trước.</p>`}
const k1=x=>(Math.round(x*10)/10).toLocaleString('de-DE');
function need(){const b=Object.assign({kg:.5,per:'tuan'},get('body',{}));if(!b.w)return'';const r=K.need(b),u=b.per==='thang'?'tháng':'tuần',ask=String(b.kg).replace('.',',');
  const pace=`khoảng <b>${k1(r.week)} kg mỗi tuần</b>, tức ${k1(r.month)} kg mỗi tháng`;
  return`<p style="margin-top:14px">Cơ thể tiêu hao khoảng <b>${kc(r.tdee)} kcal/ngày</b>.</p>${
    r.low&&b.kg>0?`<p>Cân nặng của bạn đang ở phần thấp của mức bình thường (BMI ${k1(r.bmi)}), trang không tính mức giảm cân. Nên hỏi bác sĩ hoặc chuyên gia dinh dưỡng.</p>`
    :!+b.kg?`<p>Muốn giữ cân thì ăn khoảng <b>${kc(r.kcal)} kcal/ngày</b>.</p>`
    :`${r.why==='floor'?`<p><b>${ask} kg mỗi ${u} là quá nhanh với bạn.</b> Muốn được vậy phải ăn dưới ${kc(r.floor)} kcal/ngày, thấp quá.</p>`:r.why==='fast'?`<p><b>${ask} kg mỗi ${u} là quá nhanh.</b> Trang chỉ tính tối đa ${k1(r.top)} kg mỗi tuần.</p>`:''}
    <p>${r.why?'Mức thấp nhất trang gợi ý là':'Nên ăn khoảng'} <b>${kc(r.kcal)} kcal/ngày</b>, bớt ${kc(r.tdee-r.kcal)} kcal so với mức tiêu hao. Giảm ${pace}.</p>${r.why?'<p>Muốn nhanh hơn thì tăng vận động, đừng ăn ít hơn.</p>':''}`}
  <button class="btn v" data-use="${r.kcal}">Dùng ${kc(r.kcal)} kcal</button><p class="mut" style="margin-top:8px">Theo công thức Mifflin-St Jeor, 1 kg mỡ khoảng 7.700 kcal. Cân thực tế lên xuống theo nước, và càng nhẹ cân thì giảm càng chậm, nên cứ 2–4 tuần cân rồi tính lại. Số đo chỉ lưu trên điện thoại này.</p>`}

async function share(kind){let t;
  if(kind==='menu'){const{days,i0}=menus(),d=days[i0+sel],x=dateAt(sel);t=`${TH[x.getDay()]} ${x.getDate()}/${x.getMonth()+1} · ${opt().n} người\nTrưa${noonN()>1?', ăn với cơm':''}: ${noon(i0+sel).map(s=>d[s].name).join(', ')}\nTối, ăn với cơm: ${night(i0+sel).map(s=>d[s].name).join(', ')}`}
  else{const L=buyList();t='Đi chợ ('+opt().n+' người)\n'+Object.entries(CAT).filter(([c])=>L[c].length).map(([c,n])=>'\n'+n+'\n'+L[c].map(x=>'- '+x.text+(x.cz?' ('+x.cz+')':'')).join('\n')).join('\n')}
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);toast('Đã chép, dán vào tin nhắn là gửi được')}catch(e){toast('Máy không cho chép tự động')}}

async function wake(on){try{if(on&&!lock&&'wakeLock'in navigator){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null);if(go().v!=='mon')lock&&lock.release()}else if(!on&&lock)lock.release()}catch(e){}}
function render(keep){const g=go(),y=scrollY;
  $.innerHTML=g.v==='kho'?store():g.v==='mon'?dish(BY[g.id]):g.v==='cho'?buy():g.v==='kieng'?diet():g.v==='cosan'?pantry():home();
  document.title=g.v==='mon'&&BY[g.id]?BY[g.id].name:'Hôm nay ăn gì';
  document.querySelectorAll('#nav a').forEach((a,i)=>{const on=['nay','cosan','kho','kieng','cho'][i]===g.v;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  scrollTo(0,keep?y:0);jump();wake(g.v==='mon');if(g.v==='mon'&&BY[g.id]&&picOf(g.id))credit(g.id)}
async function credit(id){try{const n=picOf(id).slice(5),j=await(await fetch('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName&format=json&formatversion=2&origin=*&titles='+encodeURIComponent('File:'+n))).json(),m=j.query.pages[0].imageinfo[0].extmetadata,t=new DOMParser().parseFromString((m.Artist||{}).value||'','text/html').body.textContent.trim().replace(/\s+/g,' ').slice(0,60),e=document.querySelector('#cred a');if(e&&go().id===id)e.textContent=(ANHNL[id]?ANHNL[id][1]+': ':'Ảnh minh họa: ')+(t||'Wikimedia Commons')+(m.LicenseShortName?', '+m.LicenseShortName.value:'')+', Wikimedia Commons'}catch(e){}}
const pos={};let was=location.hash,moved=false;
addEventListener('scroll',()=>{pos[location.hash]=scrollY;const g=document.querySelector('.go');if(g&&get('have',[]).length)g.hidden=document.getElementById('can').getBoundingClientRect().top<innerHeight*.7},{passive:true});
addEventListener('hashchange',()=>{const back=pos[location.hash]||0,from=was;was=location.hash;moved=true;ser=null;render();if(/#\/mon\//.test(from)&&go().v!=='mon')scrollTo(0,back)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(go().v==='mon')wake(true);else if(today!==keyOf(new Date())){today=keyOf(new Date());sel=0;render()}}});
let today=keyOf(new Date());
$.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,r=BY[go().id];
  if(d.swap)return swap(d.swap,sel);
  if(d.day){sel=+d.day;buyDays=Math.min(buyDays,7-sel);if(![1,2,3,7].includes(buyDays))buyDays=1;return render(true)}
  if(d.have){const H=get('have',[]),i=H.indexOf(d.have);i<0?H.push(d.have):H.splice(i,1);set('have',H);more={};b.setAttribute('aria-pressed',i<0);return showCan()}
  if('nohave'in d){set('have',[]);more={};render(true);return showCan()}
  if(d.moreh){more[d.moreh]=(more[d.moreh]||8)+12;document.getElementById('can').innerHTML=canCook();return}
  if('jump'in d)return document.getElementById('can').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  if(d.share)return share(d.share);
  if('back'in d)return moved?history.back():location.hash='#/kho';
  if('more'in d){shown+=48;document.getElementById('res').innerHTML=results();return}
  if(d.f){shown=48;if(d.f==='fav')filt.fav=!filt.fav;else filt[d.f]=filt[d.f]===d.v?'':d.v;return render(true)}
  if(d.n){ser=Math.min(24,Math.max(1,(ser||(r.yu!=='phần'?r.y:opt().n))+ +d.n));const done=[...$.querySelectorAll('.steps input')].map(x=>x.checked);render(true);$.querySelectorAll('.steps input').forEach((x,i)=>x.checked=done[i]);return}
  if(d.on){const o=own();o.n=Math.min(20,Math.max(1,o.n+ +d.on));set('opt',o);return render(true)}
  if(d.om){const o=own();o.mt=+d.om;set('opt',o);return render(true)}
  if(d.od){const o=own();o.m=+d.od;set('opt',o);return render(true)}
  if(d.solo){const o=own();o.solo=+d.solo;set('opt',o);return render(true)}
  if(d.buy){buyDays=+d.buy;return render(true)}
  if('clear'in d){set('bad',[]);render(true);return toast('Đã cho gợi ý lại tất cả')}
  const flip=k=>{const L=get(k,[]),i=L.indexOf(r.id);i<0?L.push(r.id):L.splice(i,1);set(k,L);render(true);return i<0};
  if(d.dn){set('diet',Object.assign(dk(),{n:+d.dn}));return render(true)}
  if(d.dd){dsel=+d.dd;return render(true)}
  if(d.ds){const s=get('dshift',{}),k=keyOf(dateAt(dsel));for(const x of Object.keys(s))if(x<keyOf(dateAt(-1)))delete s[x];(s[k]=s[k]||{})[d.ds]=(s[k][d.ds]||0)+1;set('dshift',s);return render(true)}
  if(d.ate){const m=dplan().find(x=>x.key===d.ate);addLog(m.label+': '+m.m.name,m.k,m.p);return render(true)}
  if(d.eat){const f=go().two?2/3:1;return addLog(r.name,kp(r.k,f),Math.round(r.p*f))}
  if(d.del){const all=get('log',{});all[keyOf(dateAt(0))].splice(+d.del,1);set('log',all);return render(true)}
  if(d.use){set('diet',Object.assign(dk(),{kcal:Math.max(K.MINK,Math.min(4000,+d.use))}));render();return toast('Đã chia lại bữa ăn')}
  if('fav'in d)return toast(flip('fav')?'Đã lưu':'Đã bỏ lưu');
  if('bad'in d)return toast(flip('bad')?'Sẽ không gợi ý món này nữa':'Món này được gợi ý lại')});
$.addEventListener('change',e=>{const d=e.target.dataset;
  if(d.opt){const o=own();o[d.opt]=d.opt==='max'?+e.target.value:e.target.checked;set('opt',o);for(const x of['ov','seen','ov1','seen1'])set(x,{});render(true);$.querySelector('details').open=true;toast('Đã xếp lại thực đơn')}
  if(d.got){const all=get('buy',{}),k=buyKey();for(const x of Object.keys(all))if(x.slice(0,10)<keyOf(dateAt(-1)))delete all[x];const L=new Set(all[k]||[]);e.target.checked?L.add(d.got):L.delete(d.got);all[k]=[...L];set('buy',all)}});
$.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));
  if(f.id==='fk'){set('diet',Object.assign(dk(),{kcal:Math.round(+document.getElementById('kcal').value)}));document.activeElement.blur();render(true);toast('Đã chia lại bữa ăn')}
  if(f.id==='fa'){addLog(v.n.trim()||'Món khác',Math.round(+v.k),0);render(true)}
  if(f.id==='fb'){set('body',{sex:v.sex,a:+v.a,h:+v.h,w:+v.w,act:+v.act,kg:+v.kg.replace(',','.'),per:v.per});document.getElementById('need').innerHTML=need()}});
$.addEventListener('input',e=>{if(e.target.id==='q'){filt.q=e.target.value;shown=48;document.getElementById('res').innerHTML=results()}});
render();
})();
