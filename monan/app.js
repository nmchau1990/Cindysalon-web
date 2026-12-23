(async()=>{
const C=Core,$=document.getElementById('app'),V='1';
const mem={};const get=(k,d)=>{try{const v=localStorage.getItem('monan.'+k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('monan.'+k,JSON.stringify(v))}catch(e){}};
let ALL;
try{ALL=(await Promise.all(['viet','thai-trung','au'].map(f=>fetch(f+'.txt?v='+V).then(r=>{if(!r.ok)throw 0;return r.text()})))).flatMap(C.parse)}
catch(e){$.innerHTML='<h1>Chưa mở được</h1><p>Kiểm tra mạng rồi tải lại trang.</p><button class="btn" onclick="location.reload()">Tải lại</button>';return}
const BY=Object.fromEntries(ALL.map(r=>[r.id,r]));
const opt=()=>Object.assign({max:100,mild:false,n:4},get('opt',{}));
const pad=n=>String(n).padStart(2,'0'),keyOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dateAt=i=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);return d};
const TH=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'],TS=['CN','T2','T3','T4','T5','T6','T7'];
let sel=0,filt={q:'',cui:'',kind:'',fav:false},buyDays=1,ser=null,lock=null;
const NAME={trua:'Bữa trưa',man:'Mặn',canh:'Canh',rau:'Rau'};
function menus(){ // 7 ngày tới, đã tính món đổi tay và món bỏ qua
  const o=opt(),i0=Math.max(0,C.dayNo(dateAt(0))),days=C.schedule(ALL,i0+10,o),bad=get('bad',[]),ov=get('ov',{});
  for(let i=i0;i<i0+7;i++){const k=keyOf(dateAt(i-i0));
    for(const s of C.SLOTS){const x=BY[(ov[k]||{})[s]];
      if(x&&x.cui!=='E'&&!bad.includes(x.id))days[i][s]=x;
      else if(bad.includes(days[i][s].id)){const a=C.alternatives(ALL,s,days,i,o,bad)[0];if(a)days[i][s]=a}}}
  return{days,i0}}
function swap(slot,i){const o=opt(),{days,i0}=menus(),k=keyOf(dateAt(i)),ov=get('ov',{}),seen=get('seen',{}),id=k+slot;
  const cur=days[i0+i][slot].id,past=(seen[id]||[]).concat(cur);
  let a=C.alternatives(ALL,slot,days,i0+i,o,get('bad',[])).filter(r=>r.id!==cur),b=a.filter(r=>!past.includes(r.id));
  if(!a.length)return toast('Không còn món nào hợp cài đặt');
  if(!b.length){b=a;seen[id]=[cur]}else seen[id]=past;
  for(const x of Object.keys(ov))if(x<keyOf(dateAt(-1)))delete ov[x];
  for(const x of Object.keys(seen))if(x.slice(0,10)<keyOf(dateAt(-1)))delete seen[x];
  (ov[k]=ov[k]||{})[slot]=b[0].id;set('ov',ov);set('seen',seen);render(true);toast('Đổi sang '+b[0].name)}
const bowl=r=>{const p={to:'<path d="M6 26h48c0 14-9 22-18 24v4H24v-4C15 48 6 40 6 26Z"/><path d="M14 26c3-8 8-6 10-2 3-7 9-7 12 0 3-4 7-4 10 2M40 22 54 6M45 23 58 9"/>',man:'<ellipse cx="30" cy="36" rx="25" ry="13"/><ellipse cx="30" cy="35" rx="17" ry="8"/><path d="M20 33c3-7 9-8 12-3 3-3 7-2 8 3M22 16c-3-4 3-5 0-9M31 15c-3-4 3-5 0-9M40 16c-3-4 3-5 0-9"/>',canh:'<path d="M8 24h44c0 15-9 25-22 25S8 39 8 24Z"/><path d="M21 53h18M8 24c5 5 9 5 14 0 5 5 11 5 16 0 5 5 9 5 14 0M44 22 52 8"/>',rau:'<path d="M5 36h50c-3 10-12 15-25 15S8 46 5 36Z"/><path d="M30 35C20 28 19 16 30 7c11 9 10 21 0 28ZM30 14v21M20 35C11 32 8 25 10 18c8 1 12 6 13 12M40 35c9-3 12-10 10-17-8 1-12 6-13 12"/>',khac:'<path d="M10 34h40l-5 16H15Z"/><path d="M14 34c0-10 7-15 16-15s16 5 16 15M30 19V9"/>'}[r.kind];
  return`<svg class="bowl" style="--c:var(--${r.cui})" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`};
const time=m=>m<60?m+' phút':Math.floor(m/60)+' giờ'+(m%60?' '+m%60:'');
const hot=r=>r.hot?` · <span class="hot">${r.hot>1?'cay':'cay nhẹ'}</span>`:'';
const link=(r,lab)=>`<a href="#/mon/${r.id}"><strong>${r.name}</strong><span class="mut">${lab?lab+' · ':''}${C.CUI[r.cui]} · ${time(r.min)}${hot(r)}</span></a>`;
const go=()=>{const h=location.hash.replace(/^#\/?/,'').split('/');return{v:h[0]||'nay',id:h[1]}};
let tt;function toast(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}

function home(){
  const{days,i0}=menus(),d=days[i0+sel],dt=dateAt(sel),o=opt();
  const row=(s,l)=>`<div class="dish">${bowl(d[s])}${link(d[s],l)}<button class="sw" data-swap="${s}" aria-label="Đổi ${NAME[s].toLowerCase()}, đang là ${d[s].name}">Đổi</button></div>`;
  return`<h1>${sel===0?'Hôm nay ăn gì':sel===1?'Ngày mai ăn gì':TH[dt.getDay()]+' ăn gì'}</h1><p class="mut">${TH[dt.getDay()]}, ${dt.getDate()}/${dt.getMonth()+1}. Không thích món nào thì bấm Đổi.</p>
  <div class="days">${[0,1,2,3,4,5,6].map(i=>{const x=dateAt(i);return`<button data-day="${i}" aria-pressed="${i===sel}" aria-label="${TH[x.getDay()]} ${x.getDate()}/${x.getMonth()+1}">${TS[x.getDay()]}<b>${x.getDate()}</b></button>`}).join('')}</div>
  <section class="meal"><h2>Trưa</h2>${row('trua','')}</section>
  <section class="meal"><h2>Tối, ăn với cơm</h2>${row('man','Mặn')}${row('canh','Canh')}${row('rau','Rau')}</section>
  <div class="row"><a class="btn" href="#/cho">Đồ cần mua</a><button class="btn g" data-share="menu">Gửi thực đơn</button></div>
  <details><summary>Cài đặt gợi ý</summary><div class="set">
  <label>Nấu tối đa mỗi món<select data-opt="max">${[[30,'30 phút'],[60,'1 giờ'],[100,'Khoảng 1 giờ rưỡi']].map(([v,t])=>`<option value="${v}"${o.max===v?' selected':''}>${t}</option>`).join('')}</select></label>
  <label>Bỏ món cay<input type="checkbox" data-opt="mild"${o.mild?' checked':''}></label>
  ${get('bad',[]).length?`<label>Đang bỏ qua ${get('bad',[]).length} món<button class="sw" data-clear>Cho gợi ý lại</button></label>`:''}</div>
  <p class="mut">Gợi ý chỉ lấy món Việt, Thái, Trung. Món Âu và món hầm lâu (phở bò, bún bò Huế, bò kho) nằm trong Kho món.</p></details>`}

function results(){const q=C.norm(filt.q.trim()).split(/\s+/).filter(Boolean),fav=get('fav',[]);
  const L=ALL.filter(r=>(!filt.cui||r.cui===filt.cui)&&(!filt.kind||r.kind===filt.kind)&&(!filt.fav||fav.includes(r.id))&&q.every(w=>(' '+r.key).includes(' '+w)||r.key.includes('('+w)));
  return`<p class="mut">${L.length} món</p>`+(L.length?`<ul class="list">${L.map(r=>`<li><div class="dish">${bowl(r)}${link(r,C.KIND[r.kind])}</div></li>`).join('')}</ul>`:`<p>${filt.fav&&!fav.length?'Chưa lưu món nào. Mở một món rồi bấm Lưu món.':'Không có món khớp. Thử bớt chữ hoặc bỏ bộ lọc.'}</p>`)}
function store(){const b=(k,v,t)=>`<button data-f="${k}" data-v="${v}" aria-pressed="${filt[k]===v}">${t}</button>`;
  return`<h1>Kho món</h1><input type="search" id="q" placeholder="Tên món hoặc nguyên liệu" aria-label="Tìm món" value="${filt.q.replace(/"/g,'&quot;')}">
  <div class="chips">${b('cui','','Tất cả')}${Object.entries(C.CUI).map(([k,t])=>b('cui',k,t)).join('')}<button data-f="fav" aria-pressed="${filt.fav}">Đã lưu</button></div>
  <div class="chips">${Object.entries(C.KIND).map(([k,t])=>b('kind',k,t)).join('')}</div><div id="res">${results()}</div>`}

function dish(r){if(!r)return'<h1>Không thấy món này</h1><p><a href="#/kho">Về kho món</a></p>';
  const n=ser||opt().n,k=n/4,fav=get('fav',[]).includes(r.id),bad=get('bad',[]).includes(r.id);
  return`<button class="back" data-back>‹ Quay lại</button><h1>${r.name}</h1><p class="meta">${r.sub}</p><p class="meta">${C.CUI[r.cui]} · ${time(r.min)}${hot(r)}</p>
  <div class="row"><button class="btn${fav?'':' g'}" data-fav aria-pressed="${fav}">${fav?'Đã lưu':'Lưu món'}</button><a class="btn g" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('cách nấu '+r.name)}">Xem video</a><a class="btn g" target="_blank" rel="noopener" href="https://www.google.com/search?udm=2&q=${encodeURIComponent('món '+r.name)}">Xem ảnh</a></div>
  <div class="two"><section><h2>Nguyên liệu</h2><div class="step"><button data-n="-1" aria-label="Bớt một phần">−</button><output>${n} phần</output><button data-n="1" aria-label="Thêm một phần">+</button></div>
  ${r.ing.map(g=>(g.t?`<h3>${g.t}</h3>`:'')+`<ul class="ing">${g.items.map(l=>{const z=C.czech(l);return`<li>${C.scale(l,k)}${z?`<span class="cz" lang="cs">${z}</span>`:''}</li>`}).join('')}</ul>`).join('')}</section>
  <section><h2>Cách làm</h2>${n!==4?'<p class="mut">Lượng nước, gia vị nhắc trong các bước là cho 4 phần.</p>':''}<ol class="steps">${r.steps.map((s,i)=>`<li><label><input type="checkbox" data-n="${i+1}" aria-label="Xong bước ${i+1}"><span>${s}</span></label></li>`).join('')}</ol>
  <p class="tip"><b>Mẹo:</b> ${r.tip}</p>
  <details><summary>Nhiệt độ chín an toàn</summary><p>Đo ở giữa miếng thịt: gà 74°C, thịt xay 71°C, bò và heo nguyên miếng 63°C rồi để nghỉ 3 phút, cá 63°C. Đồ thừa hâm lại tới 74°C.</p><p class="mut">Theo foodsafety.gov và USDA (Mỹ).</p></details>
  ${r.cui!=='E'?`<div class="row"><button class="btn g" data-bad>${bad?'Cho gợi ý lại món này':'Đừng gợi ý món này'}</button></div>`:''}</section></div>`}

const CAT={meat:'Thịt, cá, trứng, đậu',veg:'Rau củ',dry:'Bún, gạo, đồ khô, đồ hộp',spice:'Gia vị, xem nhà còn không'};
function buyList(){const{days,i0}=menus(),k=opt().n/4,it=[];for(let i=sel;i<Math.min(7,sel+buyDays);i++)for(const s of C.SLOTS)it.push({r:days[i0+i][s],k});return C.shopping(it)}
const buyKey=()=>keyOf(dateAt(sel))+'x'+buyDays;
function buy(){const L=buyList(),dn=(get('buy',{})[buyKey()])||[],dt=dateAt(sel),left=7-sel;
  return`<h1>Đi chợ</h1><p class="mut">Từ ${TH[dt.getDay()].toLowerCase()} ${dt.getDate()}/${dt.getMonth()+1}, theo thực đơn gợi ý.</p>
  <div class="chips">${[1,2,3,7].filter(n=>n<=left||n===1).map(n=>`<button data-buy="${n}" aria-pressed="${n===buyDays}">${n} ngày</button>`).join('')}</div>
  <div class="step"><button data-on="-1" aria-label="Bớt một phần">−</button><output>${opt().n} phần</output><button data-on="1" aria-label="Thêm một phần">+</button></div>
  ${Object.entries(CAT).map(([c,t])=>L[c].length?`<h2>${t}</h2><ul class="buy">${L[c].map(x=>`<li><label><input type="checkbox" data-got="${x.text.replace(/"/g,'')}"${dn.includes(x.text)?' checked':''}><span><b>${x.text}</b>${x.cz?`<span class="cz" lang="cs">${x.cz}</span>`:''}</span></label></li>`).join('')}</ul>`:'').join('')}
  <div class="row"><button class="btn" data-share="buy">Gửi danh sách</button></div>`}

async function share(kind){let t;
  if(kind==='menu'){const{days,i0}=menus(),d=days[i0+sel],x=dateAt(sel);t=`${TH[x.getDay()]} ${x.getDate()}/${x.getMonth()+1}\nTrưa: ${d.trua.name}\nTối: ${d.man.name}, ${d.canh.name}, ${d.rau.name}`}
  else{const L=buyList();t='Đi chợ ('+opt().n+' phần)\n'+Object.entries(CAT).filter(([c])=>L[c].length).map(([c,n])=>'\n'+n+'\n'+L[c].map(x=>'- '+x.text+(x.cz?' ('+x.cz+')':'')).join('\n')).join('\n')}
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);toast('Đã chép, dán vào tin nhắn là gửi được')}catch(e){toast('Máy không cho chép tự động')}}

async function wake(on){try{if(on&&!lock&&'wakeLock'in navigator){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null);if(go().v!=='mon')lock&&lock.release()}else if(!on&&lock)lock.release()}catch(e){}}
function render(keep){const g=go(),y=scrollY;
  $.innerHTML=g.v==='kho'?store():g.v==='mon'?dish(BY[g.id]):g.v==='cho'?buy():home();
  document.title=g.v==='mon'&&BY[g.id]?BY[g.id].name:'Hôm nay ăn gì';
  document.querySelectorAll('#nav a').forEach((a,i)=>{const on=['nay','kho','cho'][i]===g.v;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  scrollTo(0,keep?y:0);wake(g.v==='mon')}
const pos={};let was=location.hash,moved=false;
addEventListener('scroll',()=>{pos[location.hash]=scrollY},{passive:true});
addEventListener('hashchange',()=>{const back=pos[location.hash]||0,from=was;was=location.hash;moved=true;ser=null;render();if(/#\/mon\//.test(from)&&go().v!=='mon')scrollTo(0,back)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(go().v==='mon')wake(true);else if(today!==keyOf(new Date())){today=keyOf(new Date());sel=0;render()}}});
let today=keyOf(new Date());
$.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,r=BY[go().id];
  if(d.swap)return swap(d.swap,sel);
  if(d.day){sel=+d.day;buyDays=Math.min(buyDays,7-sel);if(![1,2,3,7].includes(buyDays))buyDays=1;return render(true)}
  if(d.share)return share(d.share);
  if('back'in d)return moved?history.back():location.hash='#/kho';
  if(d.f){if(d.f==='fav')filt.fav=!filt.fav;else filt[d.f]=filt[d.f]===d.v?'':d.v;return render(true)}
  if(d.n){ser=Math.min(20,Math.max(1,(ser||opt().n)+ +d.n));const done=[...$.querySelectorAll('.steps input')].map(x=>x.checked);render(true);$.querySelectorAll('.steps input').forEach((x,i)=>x.checked=done[i]);return}
  if(d.on){const o=opt();o.n=Math.min(20,Math.max(1,o.n+ +d.on));set('opt',o);return render(true)}
  if(d.buy){buyDays=+d.buy;return render(true)}
  if('clear'in d){set('bad',[]);render(true);return toast('Đã cho gợi ý lại tất cả')}
  const flip=k=>{const L=get(k,[]),i=L.indexOf(r.id);i<0?L.push(r.id):L.splice(i,1);set(k,L);render(true);return i<0};
  if('fav'in d)return toast(flip('fav')?'Đã lưu':'Đã bỏ lưu');
  if('bad'in d)return toast(flip('bad')?'Sẽ không gợi ý món này nữa':'Món này được gợi ý lại')});
$.addEventListener('change',e=>{const d=e.target.dataset;
  if(d.opt){const o=opt();o[d.opt]=d.opt==='max'?+e.target.value:e.target.checked;set('opt',o);set('ov',{});set('seen',{});render(true);$.querySelector('details').open=true;toast('Đã xếp lại thực đơn')}
  if(d.got){const all=get('buy',{}),k=buyKey();for(const x of Object.keys(all))if(x.slice(0,10)<keyOf(dateAt(-1)))delete all[x];const L=new Set(all[k]||[]);e.target.checked?L.add(d.got):L.delete(d.got);all[k]=[...L];set('buy',all)}});
$.addEventListener('input',e=>{if(e.target.id==='q'){filt.q=e.target.value;document.getElementById('res').innerHTML=results()}});
render();
})();
