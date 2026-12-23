// Phần tính toán: đọc công thức, chia lại định lượng, xếp thực đơn, gom đồ đi chợ. Chạy được cả trong Node để kiểm tra.
(function(root){
const CUI={V:'Việt',T:'Thái',C:'Trung',E:'Âu'};
const KIND={to:'Bún, mì, cơm',man:'Món mặn',canh:'Canh, súp',rau:'Rau, nộm',khac:'Món ngọt'};
const PRO={heo:'Thịt heo',bo:'Thịt bò',ga:'Thịt gà',vit:'Thịt vịt',ca:'Cá',tom:'Hải sản',trung:'Trứng',dau:'Đậu phụ',rau:'Rau củ'};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const full=s=>s.replace(/(\d) tc(?= |$)/g,'$1 thìa canh').replace(/(\d) tp(?= |$)/g,'$1 thìa cà phê');
function parse(txt){
  return txt.split(/^# /m).slice(1).map(b=>{
    const L=b.trim().split('\n'),h=L[0].split('|').map(x=>x.trim());
    const r={id:h[0],name:h[1],sub:h[2],cui:h[3],kind:h[4],pro:h[5],min:+h[6],hot:+h[7],from:h[8]?Math.round(Date.parse(h[8])/864e5-Date.UTC(2026,11,21)/864e5):0,ing:[{t:'',items:[]}],steps:[],tip:''};
    for(const l of L.slice(1)){
      if(l.startsWith('- '))r.ing.at(-1).items.push(l.slice(2).trim());
      else if(l.startsWith('= '))r.ing.push({t:l.slice(2).trim(),items:[]});
      else if(/^\d+\. /.test(l))r.steps.push(l.replace(/^\d+\. /,''));
      else if(l.startsWith('! '))r.tip=l.slice(2);
      else if(l.trim())throw Error('Dòng lạ trong '+r.id+': '+l);
    }
    r.key=norm([r.name,r.sub,CUI[r.cui],...r.ing.flatMap(g=>g.items)].join(' '));
    return r});
}
const num=s=>parseFloat(s.replace(',','.'));
function nice(v,unit){
  if(unit==='g'||unit==='ml')v=v>=100?Math.round(v/10)*10:v>=20?Math.round(v/5)*5:Math.max(1,Math.round(v));
  else if(unit==='kg'||unit==='lít')v=Math.round(v*10)/10;
  else if(unit==='tc'||unit==='tp')v=Math.max(.25,v>=5?Math.round(v):Math.round(v*4)/4);
  else v=v>=4?Math.round(v):Math.max(.5,Math.round(v*2)/2);
  if(unit==='kg'||unit==='lít')return String(v).replace('.',',');
  const w=Math.floor(v+1e-9),f=v-w,F={.25:'¼',.5:'½',.75:'¾'}[f];
  return F?(w?w+F:F):String(v).replace('.',',');
}
function scale(line,k){
  if(k===1)return full(line).replace(/^0,5 /,'½ ').replace(/^0,75 /,'¾ ').replace(/^0,3 /,'⅓ ');
  return line.replace(/^(\d+(?:,\d+)?) (\S+)/,(m,n,u)=>nice(num(n)*k,u)+' '+u)
    .replace(/(hoặc )(\d+) (g|ml)(?= )/g,(m,a,n,u)=>a+nice(+n*k,u)+' '+u)
    .replace(/(, )(\d+) (quả|tép|lá)/g,(m,a,n,u)=>a+nice(+n*k,u)+' '+u)
    .replace(/^(\S+) tc /,'$1 thìa canh ').replace(/^(\S+) tp /,'$1 thìa cà phê ');
}
// ----- thực đơn hằng ngày -----
const SLOTS=['trua','man','canh','rau'],KOF={trua:'to',man:'man',canh:'canh',rau:'rau'};
const EPOCH=Date.UTC(2026,11,21)/864e5;
const dayNo=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5-EPOCH);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296}
const daily=(all,o)=>all.filter(r=>r.cui!=='E'&&r.kind!=='khac'&&r.min<=(o.max||100)&&!(o.mild&&r.hot>1));
function clash(slot,r,day,prev){ // càng cao càng không hợp
  let c=0;
  for(const s of SLOTS){const x=day[s];if(!x||s===slot)continue;
    if(x.id===r.id)c+=50;
    if(x.pro===r.pro&&r.pro!=='rau')c+=(slot==='rau'||s==='rau')?1:4;
    if(x.hot&&r.hot&&s!=='trua'&&slot!=='trua')c+=3}
  if(prev&&(slot==='man'||slot==='trua')&&prev[slot]&&prev[slot].pro===r.pro)c+=3;
  return c}
function schedule(all,upto,o){
  const pool={},last={},out=[];const P=daily(all,o);
  for(const s of SLOTS){pool[s]=P.filter(r=>r.kind===KOF[s]);for(const r of pool[s])last[r.id]=-20-Math.floor(hash(r.id)*20)}
  for(let i=0;i<=upto;i++){const day={};
    for(const s of ['man','trua','canh','rau']){
      const now=pool[s].filter(r=>r.from<=i),n=now.length;let best=null,bs=-1e9;
      for(const r of now){const gap=i-last[r.id];
        const v=Math.min(gap,n*2)+(gap<Math.min(5,n-2)?-60:0)+hash(i+r.id)*3-clash(s,r,day,out[i-1])*3;
        if(v>bs){bs=v;best=r}}
      day[s]=best;last[best.id]=i}
    out.push(day)}
  return out}
function alternatives(all,slot,days,idx,o,bad){
  const near=new Set();for(let j=Math.max(0,idx-3);j<=idx+3;j++)if(days[j]&&days[j][slot])near.add(days[j][slot].id);
  const P=daily(all,o).filter(r=>r.kind===KOF[slot]&&!bad.includes(r.id));
  const f=P.filter(r=>!near.has(r.id));
  return (f.length?f:P).sort((a,b)=>clash(slot,a,days[idx],days[idx-1])-clash(slot,b,days[idx],days[idx-1])||hash(idx+slot+a.id)-hash(idx+slot+b.id))}
// ----- tên tiếng Séc để đi siêu thị -----
const CZ=[['ức vịt','kachní prsa'],['con vịt','kachna'],['vịt quay',''],['vịt','kachna'],['trứng cút','křepelčí vejce'],['trứng muối',''],['măng tây','chřest'],['cải xoăn','kadeřávek'],['bắp cải tí hon','růžičková kapusta'],['đậu hà lan quả','hrachové lusky'],['củ dền','červená řepa'],['ngô non','baby kukuřice'],['bắp ngô','kukuřice'],['nấm đùi gà','hlíva královská'],['nấm kim châm','enoki'],['nấm sò','hlíva ústřičná'],['cá tuyết','treska'],['cá ngừ','tuňák'],['cá cơm','ančovičky'],['cá chép','kapr'],['vẹm','slávky'],['đùi cừu','jehněčí kýta'],['thịt cừu','jehněčí'],['đậu lăng','čočka'],['đậu đỏ','červené fazole'],['đậu xanh','mungo fazole'],['chuối','banány'],['táo đỏ',''],['táo','jablka'],['dâu tây','jahody'],['khoai lang','batáty'],['kem chua','zakysaná smetana'],['xúc xích','klobása / párky'],['sô cô la','čokoláda'],['mứt mơ','meruňková marmeláda'],['mứt mận','povidla'],['hạt anh túc','mletý mák'],['bột nở','prášek do pečiva'],['men khô','sušené droždí'],['bột nếp','lepkavá rýžová mouka'],['sữa chua','bílý jogurt'],['bánh mì đen','chléb'],['vụn bánh mì','strouhanka'],['bột ngàn lớp','listové těsto'],['tvaroh','tvaroh'],['ô liu','olivy'],['bột ca cao','kakao'],['ba rọi','bok'],['lá chanh',''],['thịt cừu xay','mleté jehněčí'],['cánh gà','kuřecí křídla'],['kg gà','kuře'],['vai bò','hovězí plec'],['tương cà ri đỏ','červená kari pasta'],['súp lơ trắng','květák'],['củ cải trắng','bílá ředkev'],['cải trắng','bílá ředkev'],['mực','kalamáry'],['ngao','slávky / vongole'],['ngô ngọt','sladká kukuřice'],['rong biển','mořská řasa'],['dưa chuột muối','kyselé okurky'],['cần tây lá nhỏ','řapíkatý celer'],['ô liu',''],['bánh đa',''],['bánh sâm panh','cukrářské piškoty'],['trứng bắc thảo',''],['lòng trắng','vejce'],['giấm gạo','rýžový ocet'],['giấm trắng','bílý ocet'],['thính',''],['hạt điều màu',''],['tương cà ri','kari pasta'],['tương ớt',''],['bột gạo','rýžová mouka'],['gạo nếp','lepkavá rýže'],['mì trứng','vaječné nudle'],['ớt khô','sušené chilli'],['ớt bột ngọt','sladká paprika'],['ớt bột','mleté chilli'],['củ cần tây','celer (bulva)'],['củ mùi tây','petržel (kořen)'],['cá cắt khoanh','kapr / losos'],['thịt bê','telecí řízek'],['mỡ hun khói','špek'],['thịt hun khói','slanina'],['giăm bông','šunka'],['nạm hoặc bắp bò','hovězí hruď / kližka'],['bắp hoặc gầu bò','hovězí kližka / hruď'],['bắp hoặc vai bò','hovězí kližka / plec'],['bắp bò','hovězí kližka'],['thăn lưng bò','hovězí roštěná'],['thăn bò','hovězí svíčková / roštěná'],['xương ống bò','hovězí morkové kosti'],['nước dùng bò','hovězí vývar'],['nước dùng gà','kuřecí vývar'],['nước dùng rau','zeleninový vývar'],['bò xay','mleté hovězí'],['thịt bò mềm','hovězí roštěná / rump steak'],['thịt bò','hovězí maso'],
['cốt lết','vepřová kotleta s kostí'],['sườn non','vepřová žebra'],['chân giò','vepřové koleno'],['xương heo','vepřové kosti'],['xương ống heo','vepřové kosti'],['nạc vai xay','mletá vepřová plec'],['thịt heo xay','mleté vepřové'],['thịt nạc xay','mleté libové vepřové'],['heo hoặc gà băm','mleté vepřové / kuřecí'],['heo băm','mleté vepřové'],['ba chỉ','vepřový bok'],['nạc vai','vepřová plec / krkovice'],['cổ heo','vepřová krkovice'],['thăn heo','vepřová kýta / pečeně'],['thăn hoặc','vepřová pečeně / plec'],['thịt heo','vepřové maso'],['mỡ heo','sádlo'],
['đùi gà rút xương','kuřecí stehenní řízky'],['đùi gà góc tư','kuřecí čtvrtky'],['đùi gà','kuřecí stehna'],['ức hoặc đùi gà','kuřecí prsa / stehna'],['ức gà','kuřecí prsa'],['con gà','celé kuře'],['gà chặt','kuřecí díly'],['trứng','vejce'],['cá hồi','losos'],['cá vược','mořský vlk / pražma'],['cá trắng','filé z tresky / tilápie'],['cá cắt khoanh','kapr / losos'],['tôm khô','sušené krevety'],['mắm tôm',''],['bóc vỏ','loupané krevety'],['tôm','krevety'],
['đậu phụ non','jemné (silken) tofu'],['đậu phụ','tofu natural'],['bông cải non','brokolice baby'],['súp lơ xanh','brokolice'],['bắp cải hoặc cải thảo','zelí / pekingské zelí'],['dưa bắp cải','kysané zelí'],['bắp cải','bílé zelí'],['cải thảo','pekingské zelí'],['cải thìa','pak choi'],['bó xôi','špenát'],['đậu que','zelené fazolky'],['đậu trắng','bílé fazole'],['đậu hà lan','hrášek'],['su hào','kedlubna'],['cà rốt','mrkev'],['khoai tây','brambory'],['cà chua cô đặc','rajčatový protlak'],['cà chua nghiền','drcená rajčata'],['cà chua bi','cherry rajčata'],['tương cà','kečup'],['cà chua','rajčata'],['cà tím','lilek'],['bí ngòi','cuketa'],['bí đỏ','dýně hokkaido'],['dưa chuột','okurka'],['xà lách','hlávkový salát'],['ớt chuông','paprika'],['ớt bột ngọt','sladká paprika'],['nấm mỡ','žampiony'],['nấm hương tươi','houby shiitake'],['nấm porcini','sušené hřiby'],['nấm rừng','sušené houby'],['nấm hương','sušené shiitake'],['nấm tươi','žampiony / hlíva'],['tỏi tây','pórek'],['cần tây','řapíkatý celer'],['củ cần','celer'],['hành tây','cibule'],['hành tím','červená cibule'],['hành hoa','jarní cibulka'],['hành khô','šalotka'],['tỏi','česnek'],['gừng','zázvor'],['thì là ba tư','kmín'],['thì là','kopr'],['hẹ tây','pažitka'],['chanh vàng','citron'],['chanh thái',''],['cốt chanh','limetka'],['quả chanh','limetka'],['dứa','ananas'],['xoài','mango'],['giá','mungo klíčky'],
['bún','rýžové nudle'],['bánh phở','široké rýžové nudle'],['miến','skleněné nudle'],['bánh tráng','rýžový papír'],['mì trứng','vaječné nudle'],['gạo jasmine','jasmínová rýže'],['gạo','rýže'],['bột gạo','rýžová mouka'],['cốt dừa','kokosové mléko'],['nước dừa','kokosová voda'],['bơ lạc','arašídové máslo'],['lạc','arašídy'],['hạt điều','kešu'],['sữa','mléko'],['kem béo','smetana ke šlehání 33 %'],['bơ','máslo'],['bột mì','hladká mouka'],['bột năng','tapiokový škrob'],['mù tạt','hořčice'],['nguyệt quế','bobkový list'],['húng quế ý','bazalka'],['xạ hương','tymián'],['hương thảo','rozmarýn'],['vừng rang','sezam'],['mùi tây','petrželka'],['mùi','koriandr'],['hẹ',''],['ớt','chilli papričky'],['cá','losos / kapr'],['chanh','limetka']];
const czech=l=>{const s=l.replace(/\(.*?\)/g,'').split(', ')[0].toLowerCase();for(const[k,v]of CZ){const i=s.indexOf(k);if(i>=0&&!/[a-zà-ỹđ]/.test(s[i-1]||' ')&&!/[a-zà-ỹđ]/.test(s[i+k.length]||' '))return v}return''};
// ----- đi chợ -----
const W=a=>new RegExp('(^| )('+a+')( |$)','i');
const FRESH=W('gừng|sả|tỏi|hành|chanh|ớt chuông|ớt hiểm|ớt đỏ|cà chua|húng quế ý|húng quế thái|mùi|mùi tây|cần tây');
const FNOT=/^(hạt|cà chua (cô đặc|nghiền|san)|tương|hành phi|nước cốt me|muối|bột|giấm)/i;
const SPICE=W('nước mắm|mắm tôm|mắm ruốc|xì dầu|dầu|muối|đường|tiêu|giấm|bột năng|bột mì|bột nghệ|nước hàng|ớt bột|ớt khô|mật ong|rượu|hoa hồi|quế|thảo quả|đinh hương|hạt mùi|ngũ vị|hoa tiêu|hạt điều màu|vừng|tương|đậu xị|doubanjiang|thính|nam prik pao|nước me|nước cốt me|men|paprika|nghệ tây|koření|đậu khấu|nguyệt quế|mù tạt|kinh giới khô|sốt vừng|cải muối|nụ bạch hoa|kmín|thì là ba tư|bột cà ri|oregano|nhục đậu khấu|sốt worcestershire|bột ca cao');
const DRY=W('nui|udon|penne|linguine|đậu lăng|đậu đỏ|đậu xanh|bột báng|gelatin|tvaroh|sữa chua|kem chua|sô cô la|hạt anh túc|hạt thông|gnocchi|đường nâu|xúc xích khô|táo đỏ|kỷ tử|bún|bánh|miến|gạo|mì|nước cốt dừa|nước dừa|lạc|hạt điều|me|nước dùng|quẩy|mộc nhĩ|khô|cơm|tôm khô|bơ|sữa|kem|phô mai|pecorino|parmigiano|mozzarella|spaghetti|tagliatelle|vỏ sủi cảo|vỏ hoành thánh|vang|cà chua cô đặc|cà chua nghiền|cà chua san|knedlík|dưa bắp cải|đậu trắng|mứt|đường bột|mascarpone|mayonnaise|feta|eidam|bucatini|lasagne|savoiardi|vụn bánh|rong biển|ngô ngọt|cà phê|hủ tiếu|hành phi|củ cải muối|măng');
const MEAT=W('vịt|cừu|xúc xích|lạp xưởng|chả cốm|giò|vẹm|ốc|surimi|cá ngừ|thịt|mực|ngao|giò sống|lòng trắng|cánh gà|sườn|xương|bò|gà|heo|ba chỉ|nạc vai|chân giò|cá|tôm|cua|trứng|xá xíu|đậu phụ|guanciale|pancetta|mỡ hun khói|thăn');
const SKIP=/^(nước|nước (ấm|lạnh|nóng|luộc thịt)|nước cho .*)$/i;
const PREP=/^(thái|cắt|chặt|băm|đập|đã|tùy|ăn|còn|nếu|đ[ểe]) ?/;
const base=l=>l.replace(/ (băm|thái|đập|nguyên|cắt|chặt|rang giã|bào|dày|giã|ngâm nở|để nguyên|đã|40 g|chần|tách)( .*)?$/,'').replace(/(?<!sợi|bản|đậu trắng) (to|nhỏ|chín)$/,'').trim();
function split(raw){return raw.replace(/ ?\(.*?\)/g,'').split(', ').filter((p,i)=>!i||!PREP.test(p))}
function shopping(items){ // [{r,k}] → {nhóm:[{text,cz,from}]}
  const g={meat:new Map,veg:new Map,dry:new Map,spice:new Map};
  for(const{r,k}of items)for(const grp of r.ing)for(const raw of grp.items)for(const part of split(raw)){
    const m=part.match(/^(\d+(?:,\d+)?) (.+)$/);let q=m?num(m[1])*k:0,rest=m?m[2]:part,u='';
    const um=rest.match(/^(kg|g|ml|lít|tc|tp|con|quả|củ|tép|bó|cây|nhánh|cái|lá|nắm|lát|miếng|nhúm|thanh|gói|đĩa|gốc|cọng|bát) (.+)$/);
    if(um){u=um[1];rest=um[2]}
    if(u==='kg'){u='g';q*=1000}if(u==='lít'){u='ml';q*=1000}
    let name=base(rest);if(!name||SKIP.test(name))continue;
    if(/^nước cốt chanh/.test(name))name='chanh';
    const fresh=FRESH.test(name)&&!FNOT.test(name);
    const cat=fresh?'veg':/^đậu (phụ|que|đũa|bắp)|^đậu hà/i.test(name)?(/phụ/.test(name)?'meat':'veg'):DRY.test(name)&&!/^(bột(?! gạo)|tương|đường|dầu|muối|tiêu|cá|thịt|kinh giới khô|ớt|mỡ|giấm)( |$)/i.test(name)?'dry':SPICE.test(name)&&!/^củ /i.test(name)?'spice':MEAT.test(name)?'meat':'veg';
    if(u==='tc'||u==='tp'){u='';q=0}
    if(cat==='spice'){u='';q=0}
    const key=name.toLowerCase()+'|'+u,M=g[cat],e=M.get(key)||{q:0,u,name,cz:czech(name),from:[]};
    e.q+=q;if(!e.from.includes(r.name))e.from.push(r.name);M.set(key,e)}
  const out={};
  for(const c in g){const all=[...g[c].values()],qty=all.filter(e=>e.q);
    out[c]=all.filter(e=>{if(e.q)return true;const t=qty.find(x=>x.name.toLowerCase()===e.name.toLowerCase());if(t)for(const f of e.from)if(!t.from.includes(f))t.from.push(f);return !t})
      .map(e=>({text:(e.q?(e.u==='g'&&e.q>=1000?nice(e.q/1000,'kg')+' kg ':e.u==='ml'&&e.q>=1000?nice(e.q/1000,'lít')+' lít ':nice(e.q,e.u)+' '+(e.u?e.u+' ':'')):'')+(e.q?e.name:e.name[0].toUpperCase()+e.name.slice(1)),cz:e.cz,from:e.from}))}
  return out}
const api={CUI,KIND,PRO,SLOTS,KOF,norm,full,parse,scale,schedule,alternatives,daily,dayNo,czech,shopping,EPOCH};
if(typeof module!=='undefined')module.exports=api;else root.Core=api;
})(this);
