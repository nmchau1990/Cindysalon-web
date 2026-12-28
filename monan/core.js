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
    const r={id:h[0],name:h[1],sub:h[2],cui:h[3],kind:h[4],pro:h[5],min:+h[6],hot:+h[7],from:h[8]?Math.round(Date.parse(h[8])/864e5-Date.UTC(2026,11,21)/864e5):0,ing:[{t:'',items:[]}],steps:[],tip:'',src:[]};
    for(const l of L.slice(1)){
      if(l.startsWith('- '))r.ing.at(-1).items.push(l.slice(2).trim());
      else if(l.startsWith('= '))r.ing.push({t:l.slice(2).trim(),items:[]});
      else if(/^\d+\. /.test(l))r.steps.push(l.replace(/^\d+\. /,''));
      else if(l.startsWith('! '))r.tip=l.slice(2);
      else if(l.startsWith('@ '))r.src.push(l.slice(2).split(' | '));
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
// Quy đổi thìa ra gram. Số đầu là gram của 1 thìa canh gạt ngang (15 ml); 1 thìa cà phê = 1/3. Dòng trên được xét trước.
const DENS=[[/^nước (mắm|hàng|tương)|^mắm|^xì dầu|^hắc xì dầu|^dầu hào/,18],[/^nước cốt me|^nước me|^giấm bỗng/,16],[/^nước dưa|^giấm|^nước cốt chanh|^chanh|^rượu|^sữa|^mẻ|^sữa chua/,15],[/^nước( |$)/,15],
[/^doubanjiang|^tương đậu|^tương|^nam prik|^sốt|^bơ lạc/,17],[/^sa tế|^ớt chưng|^cải ngựa|^mù tạt|^cà chua cô đặc|^ớt băm/,15],[/^mayonnaise/,14],[/^mật ong/,21],[/^mứt|^nhân/,20],[/^dầu|^mỡ/,13.5],[/^bơ/,14],
[/^đường bột/,7.5],[/^đường/,12.5],[/^muối nở/,18],[/^muối/,18],[/^bột nở/,12],[/^bột ca cao/,5],[/^bột (nghệ|cà ri|quế|tỏi)|^ngũ vị|^ớt bột|^paprika|^trà xanh/,7],[/^bột|^thính/,8],
[/^kinh giới khô|^oregano/,2],[/^hoa tiêu|^hạt mùi|^ớt khô/,5],[/^kmín|^thì là ba tư/,6],[/^tiêu/,7],[/^vani/,13],[/^hạt điều màu/,10],[/^vừng|^lạc|^hạt bí|^đậu xị|^nụ bạch hoa/,9],[/^củ cải muối|^cải muối|^sả|^gừng|^riềng|^tỏi|^hành/,10],[/^tôm khô/,7]];
const dens=n=>{const s=n.toLowerCase().replace(/^đầy /,''),r=DENS.find(x=>x[0].test(s));return r?r[1]:0};
// gram ước chừng của một tép, một củ, một quả… (loại cỡ vừa ở siêu thị)
const UNIT=[[/^tép tỏi/,4],[/^củ hành khô/,20],[/^củ hành (tây|tím).* nhỏ/,80],[/^củ hành (tây|tím)/,110],[/^củ cà rốt nhỏ/,50],[/^củ cà rốt/,80],[/^củ su hào nhỏ/,150],[/^củ su hào/,250],[/^củ khoai tây/,130],[/^củ gừng nhỏ/,30],[/^củ gừng/,50],[/^củ cải trắng/,400],[/^củ củ dền/,150],[/^củ mùi tây/,80],[/^miếng gừng nhỏ/,8],[/^miếng gừng/,10],[/^lát (gừng|riềng)/,4],[/^nhánh hành/,12],[/^cọng hành/,12],[/^gốc hành/,6],[/^nhánh hương thảo/,2],[/^nhánh xạ hương/,1],[/^gốc mùi/,3],[/^cọng cần tây/,40],
[/^quả ớt chuông/,150],[/^quả ớt khô to/,2],[/^quả ớt khô/,1],[/^quả ớt hiểm/,2],[/^quả ớt/,5],[/^quả cà chua/,110],[/^quả dưa chuột muối/,30],[/^quả dưa chuột/,280],[/^quả cà tím/,280],[/^quả bí ngòi/,250],[/^quả chanh vàng/,100],[/^quả chanh/,60],[/^cây sả/,20],[/^cây tỏi tây nhỏ/,50],[/^cây tỏi tây/,80],[/^cây xà lách/,300],[/^cây súp lơ/,500],[/^bó (hẹ|cần tây)/,150],[/^bó/,60],[/^nắm lớn/,40],[/^nắm/,20],[/^đĩa/,150],[/^nhúm nhụy/,.2],[/^nhúm/,.5],[/^thanh quế nhỏ/,2],[/^thanh quế/,4],[/^cái hoa hồi/,1.2],[/^quả thảo quả/,5],[/^cái nấm hương khô/,3]];
const gr=v=>(v<3?Math.round(v*10)/10:v<100?Math.round(v):Math.round(v/5)*5).toString().replace('.',',');
const FR={.25:'¼',.3:'⅓',.5:'½',.75:'¾'};
// "2 tc nước mắm" → "36 g nước mắm · 2 thìa canh". Phần sau dấu · là cách đong tương đương.
function scale(line,k){
  const m=line.match(/^(\d+(?:,\d+)?) (kg|g|ml|lít|tc|tp)? ?(.+)$/);if(!m)return full(line);
  const q=num(m[1])*k,u=m[2],n=m[3];
  const more=s=>k===1?s:s.replace(/(hoặc )(\d+) (g|ml)(?= )/g,(x,a,v,w)=>a+nice(+v*k,w)+' '+w).replace(/(, )(\d+) (quả|tép|lá)/g,(x,a,v,w)=>a+nice(+v*k,w)+' '+w);
  if(u==='tc'||u==='tp'){const one=dens(n)/(u==='tp'?3:1),w=' · '+(k===1&&FR[q]||nice(q,u))+(u==='tc'?' thìa canh':' thìa cà phê');
    if(/^nước( |$)(?!mắm|cốt|hàng|me|dưa)/.test(n))return gr(q*one)+' ml '+n+w;
    return one?gr(q*one)+' g '+more(n)+w:full(line)}
  if(u==='ml'&&/^(nước (mắm|cốt me|cốt chanh)|xì dầu|hắc xì dầu|giấm|dầu(?! rán)|rượu Thiệu)/.test(n))return gr(q*dens(n)/15)+' g '+n+' · '+gr(q)+' ml';
  if(u)return(k===1?m[1]:u==='g'&&q<20?gr(q):nice(q,u))+' '+u+' '+more(n);
  const t=UNIT.find(x=>x[0].test(n)),head=(k===1?FR[q]||m[1]:nice(q,''))+' ';
  if(!t||/\d+(,\d+)? k?g/.test(n))return head+more(n);
  const c=n.search(/, \d/);return head+(c<0?n+' · '+gr(q*t[1])+' g':n.slice(0,c)+' ('+gr(q*t[1])+' g)'+more(n.slice(c)));
}
// thìa nhắc trong các bước → gram (nước thì ml)
// k = tỷ lệ số người; "10 g mỗi lít" và lượng nhân cho từng cái thì giữ nguyên
const amt=(x,k,u)=>k===1?x:u==='ml'&&num(x)*k>=10?String(Math.round(num(x)*k/5)*5):gr(num(x)*k);
const step=(s,k=1)=>s.replace(/(?<![\d(,–]|mỗi (?:miếng|cái|viên) )(\d+(?:,\d+)?)(?:–(\d+))? (g|ml|lít)(?= (?!(?:muối )?mỗi lít)|[,.;)])/g,(m,a,b,u)=>u==='lít'?k===1?m:nice(num(a)*k,u)+' lít':amt(a,k,u)+(b?'–'+amt(b,k,u):'')+' '+u)
  .replace(/(\d+(?:,\d+)?(?:–\d+)?|nửa|một|½) (?:thìa canh|(thìa cà phê)) (?=((?:đầy )?[^,.;:()]+))/g,(m,a,tp,n)=>{
  const g=dens(n)/(tp?3:1)*(/^(đầy )?(nhân|mứt|sốt)/.test(n)?1:k);if(!g)return m;
  const v=(/nửa|½/.test(a)?['0,5']:a==='một'?['1']:a.split('–')).map(x=>gr(num(x)*g)).join('–');
  return v+(/^nước( |$)(?!mắm|cốt|hàng|me|dưa)/.test(n)?' ml ':' g ')}).replace(/ g đầy /g,' g ');
// ----- thực đơn hằng ngày -----
// trua: bữa trưa một món (bún, mì, cơm). tman, tman2, tcanh, trau: bữa trưa ăn với cơm. man2: món mặn thứ hai buổi tối
const BASE=['trua','man','canh','rau'],MORE=['man2','tman','tcanh','trau','tman2'],SLOTS=[...BASE,...MORE];
const KOF={trua:'to',man:'man',canh:'canh',rau:'rau',man2:'man',tman:'man',tman2:'man',tcanh:'canh',trau:'rau'};
const EPOCH=Date.UTC(2026,11,21)/864e5;
const dayNo=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5-EPOCH);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296}
const daily=(all,o)=>all.filter(r=>r.cui!=='E'&&r.kind!=='khac'&&r.min<=(o.max||100)&&!(o.mild&&r.hot>1));
function clash(slot,r,day,prev){ // càng cao càng không hợp
  let c=0;
  for(const s of SLOTS){const x=day[s];if(!x||s===slot)continue;
    if(x.id===r.id)c+=50;
    if(x.pro===r.pro&&r.pro!=='rau')c+=(KOF[slot]==='rau'||KOF[s]==='rau')?1:4;
    if(x.hot&&r.hot&&s!=='trua'&&slot!=='trua'&&MORE.indexOf(s)>0===MORE.indexOf(slot)>0)c+=3}
  if(prev&&(slot==='man'||slot==='trua')&&prev[slot]&&prev[slot].pro===r.pro)c+=3;
  return c}
function schedule(all,upto,o){
  const pool={},last={},out=[];const P=daily(all,o);
  for(const s of BASE){pool[s]=P.filter(r=>r.kind===KOF[s]);for(const r of pool[s])last[r.id]=-20-Math.floor(hash(r.id)*20)}
  for(let i=0;i<=upto;i++){const day={};
    for(const s of ['man','trua','canh','rau']){
      const now=pool[s].filter(r=>r.from<=i),n=now.length;let best=null,bs=-1e9;
      for(const r of now){const gap=i-last[r.id];
        const v=Math.min(gap,n*2)+(gap<Math.min(5,n-2)?-60:0)+hash(i+r.id)*3-clash(s,r,day,out[i-1])*3;
        if(v>bs){bs=v;best=r}}
      day[s]=best;last[best.id]=i}
    out.push(day)}
  // các món thêm xếp sau, tránh món đã có trong 3 ngày trước và sau, nên thực đơn gốc không đổi
  const ex={};
  for(let i=0;i<=upto;i++)for(const s of MORE){const p=pool[KOF[s]==='man'?'man':KOF[s]],near={};
    for(let j=Math.max(0,i-3);j<=Math.min(upto,i+3);j++)for(const b of BASE){const id=out[j][b].id;near[id]=Math.min(near[id]==null?9:near[id],Math.abs(i-j))}
    let best=null,bs=-1e9;for(const r of p){if(r.from>i)continue;const g=Math.min(near[r.id]==null?9:near[r.id],ex[r.id]==null?40:i-ex[r.id]);
      const v=Math.min(g,40)+(g<4?-20*(4-g):0)+hash(s+i+r.id)*6-clash(s,r,out[i],out[i-1])*3;if(v>bs){bs=v;best=r}}
    out[i][s]=best;ex[best.id]=i}
  return out}
function alternatives(all,slot,days,idx,o,bad){
  const near=new Set();for(let j=Math.max(0,idx-3);j<=idx+3;j++)if(days[j])for(const s of SLOTS)if(KOF[s]===KOF[slot]&&days[j][s])near.add(days[j][s].id);
  const P=daily(all,o).filter(r=>r.kind===KOF[slot]&&!bad.includes(r.id));
  const f=P.filter(r=>!near.has(r.id));
  return (f.length?f:P).sort((a,b)=>clash(slot,a,days[idx],days[idx-1])-clash(slot,b,days[idx],days[idx-1])||hash(idx+slot+a.id)-hash(idx+slot+b.id))}
// ----- tên tiếng Séc để đi siêu thị -----
const CZ=[['giấm tỏi',''],['ức vịt','kachní prsa'],['con vịt','kachna'],['vịt quay',''],['vịt','kachna'],['trứng cút','křepelčí vejce'],['trứng muối',''],['măng tây','chřest'],['cải xoăn','kadeřávek'],['bắp cải tí hon','růžičková kapusta'],['đậu hà lan quả','hrachové lusky'],['củ dền','červená řepa'],['ngô non','baby kukuřice'],['bắp ngô','kukuřice'],['nấm đùi gà','hlíva královská'],['nấm kim châm','enoki'],['nấm sò','hlíva ústřičná'],['cá tuyết','treska'],['cá ngừ','tuňák'],['cá cơm','ančovičky'],['cá chép','kapr'],['vẹm','slávky'],['đùi cừu','jehněčí kýta'],['thịt cừu','jehněčí'],['đậu lăng','čočka'],['đậu đỏ','červené fazole'],['đậu xanh','mungo fazole'],['chuối','banány'],['táo đỏ',''],['táo','jablka'],['dâu tây','jahody'],['khoai lang','batáty'],['kem chua','zakysaná smetana'],['xúc xích','klobása / párky'],['sô cô la','čokoláda'],['mứt mơ','meruňková marmeláda'],['mứt mận','povidla'],['hạt anh túc','mletý mák'],['bột nở','prášek do pečiva'],['men khô','sušené droždí'],['bột nếp','lepkavá rýžová mouka'],['sữa chua','bílý jogurt'],['bánh mì đen','chléb'],['vụn bánh mì','strouhanka'],['bột ngàn lớp','listové těsto'],['tvaroh','tvaroh'],['ô liu','olivy'],['bột ca cao','kakao'],['ba rọi','bok'],['lá chanh',''],['thịt cừu xay','mleté jehněčí'],['cánh gà','kuřecí křídla'],['kg gà','kuře'],['vai bò','hovězí plec'],['tương cà ri đỏ','červená kari pasta'],['súp lơ trắng','květák'],['củ cải trắng','bílá ředkev'],['cải trắng','bílá ředkev'],['mực','kalamáry'],['ngao','slávky / vongole'],['ngô ngọt','sladká kukuřice'],['rong biển','mořská řasa'],['dưa chuột muối','kyselé okurky'],['cần tây lá nhỏ','řapíkatý celer'],['ô liu',''],['bánh đa',''],['bánh sâm panh','cukrářské piškoty'],['trứng bắc thảo',''],['lòng trắng','vejce'],['giấm gạo','rýžový ocet'],['giấm trắng','bílý ocet'],['thính',''],['hạt điều màu',''],['tương cà ri','kari pasta'],['tương ớt',''],['bột gạo','rýžová mouka'],['gạo nếp','lepkavá rýže'],['mì trứng','vaječné nudle'],['ớt khô','sušené chilli'],['ớt bột ngọt','sladká paprika'],['ớt bột','mleté chilli'],['củ cần tây','celer (bulva)'],['củ mùi tây','petržel (kořen)'],['cá cắt khoanh','kapr / losos'],['thịt bê','telecí řízek'],['mỡ hun khói','špek'],['thịt hun khói','slanina'],['giăm bông','šunka'],['nạm hoặc bắp bò','hovězí hruď / kližka'],['bắp hoặc gầu bò','hovězí kližka / hruď'],['bắp hoặc vai bò','hovězí kližka / plec'],['bắp bò','hovězí kližka'],['thăn lưng bò','hovězí roštěná'],['thăn bò','hovězí svíčková / roštěná'],['xương ống bò','hovězí morkové kosti'],['nước dùng bò','hovězí vývar'],['nước dùng gà','kuřecí vývar'],['nước dùng rau','zeleninový vývar'],['bò xay','mleté hovězí'],['thịt bò mềm','hovězí roštěná / rump steak'],['thịt bò','hovězí maso'],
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
// ----- nhà có gì nấu nấy -----
// [mã, tên trên nút, nhóm, mẫu khớp, mẫu loại trừ]
const HAVE=[['bachi','Thịt ba chỉ','m',/ba chỉ(?! xay)|pancetta|guanciale/],['heo','Thịt heo nạc','m',/nạc vai(?! xay)|thịt (nạc |thăn |vai )?heo(?! xay)|thịt nạc(?! (xay|vai xay))|thăn heo|cổ heo|vai hoặc cổ/],['heoxay','Thịt heo xay','m',/(heo|nạc|vai).*xay/],['suon','Sườn heo','m',/sườn/,/bò/],['gio','Chân giò','m',/chân giò/],['bo','Thịt bò','m',/bò(?! xay)|thịt bê/,/nước dùng|xay|khô|xương/],['boxay','Thịt bò xay','m',/bò xay|cừu.*xay/],['ga','Thịt gà','m',/gà/,/nước|^xương|trứng|mỡ|nấm/],['vit','Vịt','m',/vịt/,/trứng/],['ca','Cá','m',/^cá( |$)|phi lê cá|cá (chép|vược|tuyết)/,/hồi|ngừ|cơm/],['hoi','Cá hồi','m',/cá hồi/],['tom','Tôm','m',/^tôm/,/khô/],['muc','Mực','m',/mực/],['ngao','Ngao, vẹm','m',/ngao|vẹm/],['trung','Trứng','m',/trứng|lòng (đỏ|trắng)/,/cút|muối|bắc thảo/],['dau','Đậu phụ','m',/đậu phụ/],['xuong','Xương hầm','m',/^xương/],['xuc','Xúc xích, giăm bông, thịt hun khói','m',/xúc xích|lạp xưởng|giăm bông|hun khói|giò lụa|xá xíu/],
['cai','Rau cải ngọt, cải thìa','r',/cải (ngọt|thìa|rổ|bẹ|xoăn|cúc)|ngồng cải/],['bapcai','Bắp cải','r',/bắp cải/,/dưa|tí hon/],['thao','Cải thảo','r',/cải thảo/],['xoi','Cải bó xôi','r',/bó xôi/],['muong','Rau muống','r',/rau muống/],['cachua','Cà chua','r',/cà chua/,/cô đặc/],['khoai','Khoai tây','r',/khoai tây/],['carot','Cà rốt','r',/cà rốt/],['suhao','Su hào','r',/su hào/],['suplo','Súp lơ','r',/súp lơ/],['dauque','Đậu que','r',/đậu (que|đũa)/],['halan','Đậu Hà Lan','r',/đậu hà lan/],['duachuot','Dưa chuột','r',/dưa chuột/,/muối/],['bingoi','Bí ngòi, bí xanh','r',/bí (ngòi|xanh)|mướp/,/đắng/],['bido','Bí đỏ','r',/bí đỏ/],['catim','Cà tím','r',/cà tím/],['otchuong','Ớt chuông','r',/ớt chuông/],['nam','Nấm tươi','r',/nấm/,/khô/],['gia','Giá đỗ','r',/^giá/],['can','Cần tây','r',/cần tây/,/củ/],['he','Hẹ','r',/^hẹ/,/tây/],['susu','Su su','r',/su su/],['cucai','Củ cải trắng','r',/^(củ )?cải trắng/],['dua','Dứa','r',/^dứa/],['duachua','Dưa cải chua','r',/dưa (cải|bắp)|kim chi/],['mang','Măng','r',/^măng/,/tây/],['xalach','Xà lách','r',/xà lách/],
['com','Cơm nguội, gạo','k',/cơm nguội|^gạo/,/nếp/],['bun','Bún','k',/bún/],['pho','Bánh phở, hủ tiếu','k',/bánh phở|hủ tiếu|mì quảng/],['mi','Mì sợi, mì trứng','k',/^mì (trứng|sợi|tươi)/],['mien','Miến','k',/miến/],['y','Mì Ý, nui','k',/spaghetti|tagliatelle|penne|linguine|bucatini|^nui|mì ống|lasagne/],['nep','Gạo nếp','k',/gạo nếp/],['cotdua','Nước cốt dừa','k',/cốt dừa/],['lac','Lạc, hạt điều','k',/^lạc|hạt điều/,/màu/],['phomai','Phô mai','k',/phô mai|parmigiano|pecorino|mozzarella|gruyère|cheddar|eidam|feta|mascarpone/],['bo_','Bơ','k',/^bơ(?! lạc)/],['mocnhi','Mộc nhĩ, nấm hương khô','k',/mộc nhĩ|nấm hương khô/],['kem','Sữa, kem','k',/^(sữa|kem)/,/chua|đặc/],['banhmi','Bánh mì','k',/bánh mì/]];
// thịt gần giống dùng thay được
const SWAP={heoxay:['heo','bachi'],heo:['bachi'],bachi:['heo'],boxay:['bo'],hoi:['ca'],ca:['hoi']};
const LEFT=/^(củ hành|hành|tỏi|gừng|chanh|ớt(?! chuông)|sả|mùi|rau (thơm|răm|sống|mùi)|rễ mùi|gốc|thì là|tía tô|kinh giới|húng|ngổ|rau ngổ|xạ hương|hương thảo|lá|chanh thái|chanh vàng|hẹ tây|hành phi|mùi tây|nước|bột|vani|quẩy|bạc hà|ớt|mỡ|xô thơm|nguyệt quế|dầu)/i;
const RARE=/tương cà ri|doubanjiang|nam prik|nước cốt me|mắm tôm|mắm ruốc|đậu xị|hoa tiêu|tương đen|tương ngọt|trứng muối|mei cai|cải muối|thính|bạch hoa|cá cơm muối/i;
function needs(r){ // những thứ chính phải có → [{k:[mã],n:tên}]
  if(r.need)return r.need;const o=[];
  for(const g of r.ing)for(const raw of g.items){if(/tùy ý|nếu (có|thích)/.test(raw))continue;
    for(const part of split(raw)){const m=part.match(/^(?:\d+(?:,\d+)?) (.+)$/);let n=base((m?m[1]:part).replace(/^(kg|g|ml|lít|tc|tp|con|quả|củ(?= (hành|cà|su|khoai|gừng|cải|dền|củ))|tép|bó|cây|nhánh|cái|lá|nắm|lát|miếng|nhúm|thanh|gói|đĩa|gốc|cọng|bát|hộp) /,''));if(!n)continue;const s=n.toLowerCase();
      const k=/^(nước|bột|dầu|mỡ|hành phi)/.test(s)&&!/cốt dừa/.test(s)?[]:HAVE.filter(h=>h[3].test(s)&&!(h[4]&&h[4].test(s.replace(/ hoặc .*/,'')))).map(h=>h[0]);
      if(!k.length&&!RARE.test(s)&&(LEFT.test(s)||SPICE.test(n)))continue;
      if(!o.some(x=>k.length?x.k.join()===k.join():x.n===n))o.push({k,n})}}
  return r.need=o}
function cook(all,have,o={}){ // have: mã đã chọn → món xếp theo số thứ còn thiếu
  const H=new Set(have);
  return all.filter(r=>r.kind!=='khac'&&!(o.mild&&r.hot>1)).map(r=>{const miss=[],sub=[],use=new Set;
    for(const x of needs(r)){const a=x.k.filter(k=>H.has(k));if(a.length){a.forEach(k=>use.add(k));continue}
      const b=x.k.flatMap(k=>SWAP[k]||[]).find(k=>H.has(k));if(b){use.add(b);sub.push([x.n,HAVE.find(h=>h[0]===b)[1]]);continue}
      miss.push(x.n)}
    return{r,miss,sub,use:use.size}}).filter(x=>x.use&&x.miss.length<3&&x.use>=x.miss.length)
    .sort((a,b)=>a.miss.length-b.miss.length||b.use-a.use||a.sub.length-b.sub.length||(a.r.cui==='E')-(b.r.cui==='E')||a.r.min-b.r.min)}
const api={HAVE,needs,cook,CUI,KIND,PRO,SLOTS,KOF,norm,full,parse,scale,step,dens,schedule,alternatives,daily,dayNo,czech,shopping,EPOCH};
if(typeof module!=='undefined')module.exports=api;else root.Core=api;
})(this);
