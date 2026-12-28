const C=require(__dirname+'/../../monan/core.js'),fs=require('fs');
const A=['viet','them-1','thai-trung','them-2','au','mon-500'].flatMap(f=>C.parse(fs.readFileSync(''+__dirname+'/../../monan/'+f+'.txt','utf8')));
const ids=new Set;let e=0;const bad=(...x)=>{e++;console.log('LỖI',...x)};
for(const r of A){if(ids.has(r.id))bad('trùng',r.id);ids.add(r.id);
 if(!C.CUI[r.cui]||!C.KIND[r.kind]||!C.PRO[r.pro]||!(r.min>0)||!(r.hot>=0)||!r.tip||r.steps.length<2||r.ing[0].items.length<3)bad('thiếu',r.id,r.min,r.steps.length)}
// mọi gia vị phải ra gram, không được ghi chung chung
for(const r of A){for(const g of r.ing)for(const l of g.items){if(!/^\d/.test(l))bad('không có số lượng',r.id,l);if(/^\S+ t[cp] /.test(l)&&!/^nước( |$)(?!mắm|cốt|hàng|me|dưa)/.test(l.replace(/^\S+ t[cp] /,''))&&!/^\S+ g /.test(C.scale(l,1)))bad('chưa quy ra gram',r.id,l)}
 for(const s of[...r.steps,r.tip]){const x=C.step(s).match(/(chút|nhúm|\d) ?(muối|nước mắm|mắm|xì dầu|dầu|đường|tiêu|bột năng|giấm|rượu|gia vị)(?= |[,.;]|$)|(\d|nửa|một|vài) thìa (canh|cà phê|nước).*/);if(x)bad('gia vị chung chung',r.id,x[0])}
 for(const s of r.src)if(s.length!==2||!/^https:/.test(s[1]))bad('nguồn',r.id)}
const cnt={};A.forEach(r=>{cnt[r.cui]=(cnt[r.cui]||0)+1});console.log(A.length,cnt);
for(const o of[{},{mild:1},{max:30},{max:60},{max:30,mild:1}]){const n=1500,s=C.schedule(A,n,o);const P={};C.SLOTS.forEach(k=>P[k]=C.daily(A,o).filter(r=>r.kind===C.KOF[k]).length);
 let eu=0,same=0,rep=0,mg={},used={};C.SLOTS.forEach(k=>{const l={};mg[k]=99;used[k]=new Set;s.forEach((d,i)=>{const r=d[k];if(r.cui==='E')eu++;used[k].add(r.id);if(l[r.id]!=null)mg[k]=Math.min(mg[k],i-l[r.id]);l[r.id]=i})});
 s.forEach((d,i)=>{if(d.trua.pro===d.man.pro)same++;if(i&&s[i-1].man.pro===d.man.pro)rep++});
 console.log(JSON.stringify(o),'pool',P,'món Âu',eu,'trưa=tối đạm',same,'mặn 2 ngày liền cùng đạm',rep,'gap nhỏ nhất',mg,'dùng',Object.fromEntries(Object.entries(used).map(([k,v])=>[k,v.size])));if(eu)bad('món Âu trong gợi ý')}
const s=C.schedule(A,8,{});s.slice(0,8).forEach((d,i)=>console.log(i,C.SLOTS.map(k=>d[k].name).join(' | ')));
console.log(JSON.stringify(C.shopping(C.SLOTS.map(k=>({r:s[2][k],k:1}))),null,0));
console.log(A.find(r=>r.id==='bun-cha').ing.flatMap(g=>g.items).map(l=>C.scale(l,1.5)));
// nhà có gì nấu nấy: món phải có đúng nguyên liệu chính
const nd=id=>C.needs(A.find(r=>r.id===id)).flatMap(x=>x.k);
for(const[id,...k]of[['pho-bo','bo','pho','xuong'],['ga-xao-sa-ot','ga'],['thit-kho-tau','bachi','trung'],['muc-xao-dua','muc','dua','cachua'],['nom-ga-bap-cai','ga','bapcai','carot'],['canh-ngao','ngao','cachua']])for(const x of k)if(!nd(id).includes(x))bad('nguyên liệu chính',id,x,nd(id).join());
for(const h of C.HAVE)if(!A.some(r=>C.needs(r).some(x=>x.k.includes(h[0]))))bad('nút không khớp món nào',h[1]);
const ck=C.cook(A,['bachi','trung','cai']);if(!ck.length||ck[0].miss.length||!ck.some(x=>x.r.id==='thit-kho-tau'&&!x.miss.length)||ck.some(x=>x.miss.length>2))bad('gợi ý theo đồ có sẵn');
// tính calo theo số kg muốn giảm
const K=require(__dirname+'/../../monan/calo.js'),me={sex:'nam',a:36,h:180,w:92,act:1.2},nr=x=>K.need(Object.assign({},me,x));
for(const[x,k,w]of[[{kg:.5,per:'tuan'},1690,''],[{kg:2,per:'thang'},1740,''],[{kg:0,per:'tuan'},2240,''],[{kg:1,per:'tuan'},1500,'floor'],[{kg:3,per:'tuan',act:1.725},2210,'fast'],[{kg:1,per:'tuan',w:62},null,'']]){const r=nr(x);if(k&&Math.abs(r.kcal-k)>10||r.why!==w||r.kcal<1500)bad('calo theo kg',JSON.stringify(x),r.kcal,r.why)}
// món thêm (trưa 2–4 món, tối 4 món): không trùng trong ngày
for(const o of[{},{max:45},{max:30,mild:1}]){const s=C.schedule(A,400,o);let same=0,pr=0;s.forEach((d,i)=>{const v=C.SLOTS.map(k=>d[k]);if(v.some(r=>!r||r.cui==='E')||new Set(v.map(r=>r.id)).size<v.length)bad('món trong ngày trùng',JSON.stringify(o),i);
 if(d.man.pro===d.man2.pro)same++;if(d.tman.pro===d.tman2.pro)same++;if(i&&[d.man2,d.tman,d.tman2].some(r=>[s[i-1].man,s[i-1].man2,s[i-1].tman,s[i-1].tman2].includes(r)))pr++;C.SLOTS.forEach(k=>{if(d[k].kind!==C.KOF[k])bad('sai loại',k)})});
 console.log('món thêm',JSON.stringify(o),'hai món mặn cùng đạm',same,'lặp hôm trước',pr)}
console.log('lỗi:',e)
process.exit(e?1:0)
