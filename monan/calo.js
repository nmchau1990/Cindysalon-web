// Ước tính calo, đạm theo nguyên liệu và chia thực đơn ăn kiêng. Số liệu/100 g theo USDA FoodData Central, làm tròn.
(function(root){
// [từ khóa, kcal, đạm, gram mỗi quả/củ/cái, phần ăn được] – dòng đứng trước được ưu tiên
const T=[
['coca',42,0],['bia',43,.5],['hạt dẻ',195,3],['quả cam|cam',47,.9,150],
['bột ớt|lá gelatin|trà|bột nở|vani|dưa muối khô|nụ bạch hoa|cải ngựa|sherry|cà phê',5,0,2],['trứng cút',158,13,10],['trứng muối',185,13,60],['trứng luộc',143,12.6,50],['trứng bắc thảo',170,13,60],['lòng đỏ trứng',320,16,18],['lòng trắng trứng',50,11,33],
['vịt quay',330,19,0,.65],['ức vịt',250,17,250],['con vịt',330,13,2000,.6],['vịt',330,13,0,.6],['con gà',215,18,1500,.6],['đùi cừu',230,18,2000,.7],['chân giò rút xương',215,18],['xúc xích',300,13,80],['lạp xưởng',480,22],['chả cốm|giò lụa',230,14],['pate',310,11],['bò khô',330,45],['bao tử',90,16],
['cá cơm',210,29,4],['hộp cá ngừ',115,25,150],['cá tuyết',82,18,170],['ốc|thịt cua',85,15],['kg ngao|vẹm|ngao',80,12,0,.25],['con tôm',85,20,25,.6],
['đậu hà lan quả',42,2.8],['củ dền',43,1.6,120],['mướp đắng|mướp|su su|mồng tơi|bí xanh',20,1,150],['đậu lăng',350,25],['đậu xanh',345,24],['đậu đỏ|đậu trắng',110,8],['hạt thông',670,14],['hạt anh túc',525,18],['hạt bí',560,30],['bột báng',350,0],['bột nếp|bột gạo|bột tàn mì|bột strudel|bột nở',355,6],['bột ngàn lớp|cuộn bột',430,6,260],['bánh mì sandwich',265,9],['bánh mì',265,9,120],['bánh burger',270,9,70],['bánh pita',270,9,80],['bánh canh',130,2.5],['nui|penne|linguine',365,13],['khoai lang',86,1.6],['táo đỏ',280,3,3],['quả táo|kg táo|táo',52,.3,170,.9],['chuối',89,1.1,110],['quả mơ',48,1,40],['nho khô|kỷ tử',300,3],['nho',69,.7],['dâu tây',33,.7],['xoài',60,.8,250],['sốt táo',70,.2],
['mascarpone',430,5],['kem chua',190,3],['sữa chua hy lạp',97,9],['sữa chua|mẻ',61,3.5],['sữa đặc',320,8],['tvaroh',100,12],['emmental|bergkäse',380,28],['sô cô la',550,6],['kim chi',20,1],['nấm kim châm',37,2.7],['củ sen',74,2.6],['hoa chuối',35,1.6],['ngô ngọt|ngô non',86,3.2],['bắp ngô',86,3.2,150],['dưa chuột muối',15,.5,50],['cải ngựa',50,1],['dầu rán',884,0,0,.12],
['đùi gà rút xương',150,19],['mỡ rán',884,0,0,.1],['eidam',310,28,120],['dầu rán',884,0,0,.12],['xương|gốc mùi|lá chanh|lá lốt|riềng|sả|hoa hồi|quế|thảo quả|đinh hương|nguyệt quế|gia vị|koření|tiêu|muối|ớt khô|ớt bột|hạt mùi|kmín|men|nghệ|rong biển|hoa tiêu|ngũ vị|oregano|bột cà ri|paprika|nhục đậu khấu|xạ hương|hương thảo|kinh giới khô',0,0,5],
['củ cải trắng|cải trắng',18,.6,300],['nước dừa',19,.7],['nước cốt dừa',197,2],['nước dùng',5,.6],['nước me|nước cốt me|me vắt|me',90,1],['nước cốt chanh|quả chanh|chanh',25,.4,30],['nước hàng',200,0],['nước mắm',45,6],['mắm tôm|mắm ruốc',90,12],['giấm',20,0],
['dầu hào',90,2],['dầu vừng|dầu ô liu|dầu hướng dương|dầu ớt|dầu ăn|dầu|bơ trong',884,0],['xì dầu',55,8],['tương cà',101,1],['tương cà ri|nam prik pao',150,3],['tương đen|tương ngọt',220,3],['tương|doubanjiang|đậu xị|cải muối',160,9],['mù tạt',66,4],['sốt vừng',595,17],['mayonnaise',680,1],['worcestershire',78,0],
['bánh mì đen',250,8,40],['vụn bánh',395,13],['baguette',270,9,30],['sâm panh',390,8],['bánh tráng',340,4,10],['bánh đa nem',340,4,10],['bánh đa',380,8,30],['quẩy',400,8,50],['vỏ sủi cảo|vỏ hoành thánh',290,8,9],['knedlík',220,7,400],['xá xíu',240,25],['giăm bông',145,21],
['đường|mật ong|mứt',385,0,15],['ca cao',228,20],['bột mì|bột nghệ|bột',355,7],['thính',360,7],
['miến',350,.3],['hủ tiếu khô|bánh phở khô',360,6],['bánh phở|mì quảng|hủ tiếu',140,2.5],['bún',110,1.8],['mì trứng|mì sợi',280,10],['spaghetti|tagliatelle|bucatini|lasagne|mì',365,13],['cơm',130,2.7],['gạo',360,7],
['lạc|hạt điều|bơ lạc',570,25],['vừng',570,18],['đậu trắng',110,8],['nho khô',300,3],
['mỡ heo|sádlo',890,0],['mỡ hun khói|guanciale',600,10],['pancetta|thịt hun khói',420,13],['mỡ gà',890,0],
['ba chỉ',520,9],['sườn thăn|sườn non',280,16,0,.65],['chân giò',215,18,1000,.55],['cốt lết',210,20,180,.85],['giò sống',180,14],['nạc vai xay|thịt heo xay|heo xay',240,17],['nạc xay|thịt nạc heo|nạc heo|thăn heo|thịt thăn heo|thịt nạc',145,21],['thịt cừu',280,17],['bò xay',215,19],['thịt bê',110,21,150],['bắp bò',130,21],['gầu bò|nạm|vai bò|vai heo hoặc cổ|bắp hoặc',190,20],['thăn lưng bò',170,21,220],['thăn bò|thịt bò|bò',145,21],['nạc vai|cổ heo|vai heo|vai hoặc cổ|thịt heo|heo',200,18],
['con gà',215,18,1500,.6],['cánh gà',200,18,0,.6],['đùi gà rút xương',150,19],['đùi gà',200,18,0,.7],['ức gà',115,23],['ức hoặc đùi',135,21],['gà',200,18,0,.7],
['cá hồi',208,20,170],['cá trắng|phi lê cá',85,18],['con cá',100,19,900,.5],['cá',125,18,0,.65],['tôm khô',290,60],['tôm bóc|tôm băm',85,20],['tôm',85,20,0,.6],['mực',92,16],['ngao',74,13,0,.25],['cua đồng|cua',85,12],
['bắc thảo',170,13,60],['lòng trắng',50,11,33],['lòng đỏ',320,16,18],['trứng cút',158,13,10],['trứng',143,12.6,50],['đậu phụ non',60,6],['đậu phụ|đậu',125,13],
['mozzarella',250,19],['parmigiano|pecorino|gruyère|cheddar|eidam',390,28,120],['feta',265,14],['mascarpone',430,5],['kem',330,2],['sữa',60,3.2],['bơ',717,1],['rượu|vang',80,0],
['khoai tây',77,2,130,.9],['khoai môn|khoai sọ',112,1.5],['ngô',85,3],['dưa bắp cải|dưa cải',20,1],['đậu hà lan',80,5],['xoài',60,.8,250],['dứa',50,.5],['ô liu',145,1],['hành phi',500,6],['hành khô',72,2.5,20],['tỏi tây',50,1.5,80],['tỏi',149,6,4],['gừng',80,1.8,10],['hành tây|hành tím',40,1.1,110],['hành',32,1.8,12],['cà rốt',41,.9,80],['cà chua cô đặc',82,4.3],['cà chua',19,.9,110],['cà tím',25,1,280],['ớt chuông',28,1,150],['ớt',40,2,5],['dưa chuột',14,.6,280],['súp lơ|broccoli',32,2.6,500],['su hào',27,1.7,250],['bí đỏ',30,1],['bí ngòi|bí',18,1.2,250],['bắp cải',25,1.3,60],['cần tây',20,.8,100],['nấm hương khô|mộc nhĩ|nấm porcini|nấm rừng',290,12,3],['nấm',25,3,15],['rau|cải|xà lách|giá|hẹ|đu đủ|măng|đậu bắp|đậu que|đậu đũa|spinach',24,2,250]];
const L='a-zà-ỹđ';
const X=T.map(r=>[new RegExp('(^|[^'+L+'])('+r[0]+')(?=[^'+L+']|$)','i'),...r.slice(1)]);
// đậu que/bắp/đũa/Hà Lan là rau, không phải đậu phụ
const fix=s=>/đậu hà lan (quả|cả)/i.test(s)?'đậu hà lan quả':/nấm (?!.*khô)/i.test(s)&&!/hương khô|mèo/i.test(s)&&!/kim châm/i.test(s)?'nấm':/đậu (trắng|đỏ|xanh|lăng)/i.test(s)?s:/đậu (que|bắp|đũa)/i.test(s)?'rau':/đậu hà lan/i.test(s)?'đậu hà lan':/nước cốt dừa/i.test(s)?'nước cốt dừa':/cải bó xôi/i.test(s)?'rau':/ớt chuông/i.test(s)?'ớt chuông':s;
const Core=typeof module!=='undefined'?require('./core.js'):root.Core;
const SPOON=s=>/^(tiêu|muối|ớt|bột nghệ|hạt điều|hạt mùi|hoa tiêu|kmín|thì là|kinh giới|oregano|nước( |$)(?!mắm|cốt|hàng|me))/i.test(s)?0:Core.dens(s)||12;
function one(raw){
  let s=raw.replace(/ ?\(.*?\)/g,'').split(', ')[0];const m=s.match(/^(\d+(?:,\d+)?) (.+)$/);if(!m)return null;
  const q=parseFloat(m[1].replace(',','.'));let n=m[2],u='';const um=n.match(/^(kg|g|ml|lít|tc|tp|bó|đĩa|nắm|gói|nhúm|miếng|lát|lá|gốc|nhánh|cây|cọng|thanh|bát) (.+)$/);if(um&&!/^miếng (sườn|thăn|phi lê|thịt|eidam)/i.test(n)){u=um[1];n=um[2]}
  if(/^nước( |$)(?!mắm|cốt|dừa|dùng|hàng|me)/i.test(n))return null;
  if(/^xương/i.test(n))return null; // xương ninh lấy nước
  const f=fix(n),r=X.find(x=>x[0].test(f));if(!r)return{n,miss:true};
  const g={kg:1000,g:1,ml:1,'lít':1000,tc:SPOON(n),tp:SPOON(n)/3,'bó':/hẹ|cần|cải|rau/i.test(n)?150:60,'đĩa':150,'nắm':20,'gói':/knedl/i.test(n)?500:8,'nhúm':0,'miếng':10,'lát':/bánh mì đen/i.test(n)?40:/baguette/i.test(n)?25:4,'lá':/bắp cải/i.test(n)?60:1,'gốc':3,'nhánh':/hành/i.test(n)?12:3,'cây':/sả/i.test(n)?0:/tỏi tây/i.test(n)?80:/súp lơ/i.test(n)?500:/xà lách/i.test(n)?300:/riềng/i.test(n)?0:80,'cọng':20,'thanh':0,'bát':100}[u]??(r[3]||20);
  const w=q*g*(r[4]||1);return{n,g:w,k:w*r[1]/100,p:w*r[2]/100}}
const parts=raw=>raw.replace(/ ?\(.*?\)/g,'').split(', ').filter((p,i)=>!i||/^\d/.test(p));
const Y={'sachertorte-kieu-nha':[12,'miếng'],'babovka':[12,'miếng'],'banh-tao-sec':[12,'miếng'],'apfelstrudel':[8,'miếng'],'banh-chuoi-nuong':[8,'miếng'],'germknodel':[8,'cái'],'banh-trung-hong-kong':[12,'cái'],'banh-flan':[6,'cái'],'banh-bao-nhan-thit':[12,'cái'],'banh-bao-xa-xiu':[10,'cái'],'salad-khoai-tay-giang-sinh-sec':[8,'phần'],'che-troi-nuoc':[6,'phần'],'sekana':[6,'phần'],'ba-chi-hap-dua-muoi':[6,'phần'],'thit-dong-pha':[8,'phần'],'thit-heo-quay-gion-bi':[6,'phần'],'dui-cuu-nuong':[8,'phần'],'lasagne':[6,'phần'],'moussaka':[6,'phần'],'gratin-dauphinois':[6,'phần'],'quiche-lorraine':[6,'phần'],'com-ga-hoi-an':[4,'phần']};
function dish(r){const y=(Y[r.id]||[4])[0];let k=0,p=0;const miss=[];for(const g of r.ing)for(const l of g.items)for(const x of parts(l)){const e=one(x);if(!e)continue;if(e.miss){miss.push(e.n);continue}
    const wet=r.id==='ga-xi-dau'&&/xì dầu|đường|rượu/i.test(e.n)?.15:/chấm|chan|trộn/i.test(g.t)&&!/tương|jaew/i.test(g.t)?.5:1; // nước chấm không ăn hết
    k+=e.k*wet;p+=e.p*wet}
  if(r.cui==='E'&&/salad khoai tây Áo/i.test(r.name))k*=.95;
  return{k:Math.round(k/y/10)*10,p:Math.round(p/y),y,yu:(Y[r.id]||[0,'phần'])[1],miss}}
// ----- ăn kiêng: cân SAU khi nấu chín -----
const F={ga:['Ức gà',165,31],bo:['Thịt bò nạc',185,28],heo:['Thăn heo nạc',143,26],hoi:['Cá hồi',206,22],ca:['Cá trắng',105,23],tom:['Tôm bóc vỏ',99,24],dau:['Đậu phụ',140,15],trung:['Trứng luộc',155,12.6],com:['Cơm trắng',130,2.7],lut:['Cơm gạo lứt',123,2.7],bun:['Bún',110,1.8],pho:['Bánh phở',110,1.8],lang:['Khoai lang luộc',80,1.6],tay:['Khoai tây luộc',87,1.9],yen:['Yến mạch khô',379,13],den:['Bánh mì đen',250,8.5],rau:['Rau chín',30,2],song:['Rau sống, dưa chuột',16,1],dau_an:['Dầu ăn',884,0],chuoi:['Chuối',89,1.1],tao:['Táo',52,.3],skyr:['Sữa chua skyr',62,10.5],hat:['Hạt điều, lạc không muối',580,20]};
const M=[ // [mã, loại, tên, đạm, gram gốc, tinh bột, món kèm cố định, cách làm]
['s1','s','Trứng luộc, khoai lang, dưa chuột','trung',100,'lang',[['song',150]],'Luộc trứng 9 phút. Khoai lang luộc hoặc hấp 20–25 phút tới khi xiên đũa qua dễ dàng.'],
['s2','s','Phở gà ít bánh','ga',100,'pho',[['rau',100]],'Luộc ức gà với gừng, hành 15 phút tới khi chín hẳn, xé nhỏ. Trụng bánh phở đã cân, thêm giá, hành, chan nước luộc gà nêm mắm.'],
['s3','s','Cháo yến mạch thịt bằm','heo',90,'yen',[['rau',80]],'Xào thịt thăn băm không dầu cho chín tơi, đổ 350 ml nước, cho yến mạch nấu 5 phút, thêm rau, hành, tiêu.'],
['s4','s','Bánh mì đen, trứng, cà chua','trung',100,'den',[['song',150]],'Rán hoặc luộc trứng không dầu trong chảo chống dính, ăn với bánh mì đen và rau.'],
['s5','s','Bún thịt nạc rau cải','heo',100,'bun',[['rau',120]],'Luộc thăn heo chín hẳn, thái mỏng. Trụng bún, cải, chan nước luộc thịt nêm mắm, hành, tiêu.'],
['s6','s','Khoai lang, ức gà xé, rau sống','ga',100,'lang',[['song',150]],'Ức gà luộc từ tối hôm trước để tủ lạnh, sáng hâm nóng kỹ rồi ăn cùng khoai lang.'],
['c1','c','Ức gà áp chảo, súp lơ xanh','ga',160,'com',[['rau',200],['dau_an',5]],'Ướp gà với tỏi, tiêu, 6 g dầu hào 15 phút. Áp chảo 5–6 phút mỗi mặt tới khi tâm thịt 74°C. Súp lơ luộc 3 phút.'],
['c2','c','Bò xào cần tỏi ít dầu','bo',140,'com',[['rau',200],['dau_an',5]],'Chảo thật nóng, xào bò lửa to 1–2 phút, múc ra. Xào cần, cà chua với 30–45 ml nước, cho bò lại, nêm mắm.'],
['c3','c','Cá hồi áp chảo, cải thìa','hoi',130,'lut',[['rau',200]],'Áp chảo mặt da trước 5–6 phút, lật 2–3 phút, không cần thêm dầu. Cải thìa chần, rưới 5 g xì dầu.'],
['c4','c','Tôm hấp gừng, rau luộc','tom',180,'com',[['rau',250],['dau_an',5]],'Hấp tôm với gừng, sả 5–6 phút tới khi đỏ và chín đục. Chấm muối tiêu chanh.'],
['c5','c','Bún bò trộn rau','bo',130,'bun',[['song',200],['dau_an',5],['hat',10]],'Xào bò với sả tỏi. Trộn bún, rau sống, giá chần, mắm chanh pha loãng ít đường, rắc lạc.'],
['c6','c','Thăn heo luộc, bắp cải luộc','heo',160,'com',[['rau',250]],'Luộc thăn heo nhỏ lửa 20–25 phút, thái mỏng. Bắp cải luộc, chấm mắm tỏi ớt.'],
['c7','c','Cá hấp hành gừng','ca',200,'com',[['rau',200],['dau_an',5]],'Hấp phi lê cá 7–9 phút tới khi tách thớ. Rắc hành gừng, rưới xì dầu pha loãng và 5 g dầu nóng.'],
['c8','c','Đậu phụ sốt cà chua, trứng luộc','dau',200,'com',[['trung',50],['rau',200],['dau_an',5]],'Áp chảo đậu với 5 g dầu, om cà chua 10 phút, nêm mắm. Ăn kèm 1 quả trứng luộc.'],
['c9','c','Nộm ức gà bắp cải, khoai lang','ga',150,'lang',[['song',250],['hat',10]],'Luộc ức gà 15 phút, xé sợi. Trộn bắp cải, cà rốt, mắm chanh ít đường, rau răm, rắc lạc.'],
['c10','c','Bò áp chảo, khoai tây, salad','bo',150,'tay',[['song',200],['dau_an',5]],'Áp chảo miếng bò nạc 2–3 phút mỗi mặt, nghỉ 5 phút. Salad trộn giấm, dầu, tiêu.'],
['c11','c','Canh chua cá, cơm','ca',200,'com',[['rau',250]],'Nấu canh cà chua, dứa, giá với me, cho cá vào nấu 8 phút. Ít đường, không rán cá.'],
['c12','c','Gà xào nấm, gạo lứt','ga',150,'lut',[['rau',220],['dau_an',5]],'Xào gà thái mỏng tới khi chín hẳn, cho nấm, ớt chuông, 30–45 ml nước, nêm xì dầu.'],
['c13','c','Tôm xào bí ngòi, bún','tom',170,'bun',[['rau',220],['dau_an',7]],'Xào tôm với tỏi 3 phút tới khi chín đục, cho bí ngòi đảo 3 phút, ăn với bún.'],
['c14','c','Heo xào đậu que ít dầu','heo',150,'com',[['rau',220],['dau_an',5]],'Luộc đậu que 5 phút cho chín hẳn. Xào thăn heo thái mỏng chín kỹ, cho đậu, nêm mắm, tiêu.'],
['p1','p','Skyr và táo','skyr',150,'tao',[],'Ăn lạnh, không thêm đường.'],
['p2','p','Trứng luộc và chuối','trung',50,'chuoi',[],'1 quả trứng luộc, chuối cân cả phần đã bóc vỏ.'],
['p3','p','Skyr và chuối','skyr',150,'chuoi',[],'Trộn chuối thái lát vào skyr.']
].map(a=>({id:a[0],slot:a[1],name:a[2],p:a[3],pg:a[4],c:a[5],x:a[6],how:a[7]}));
const SPLIT={3:[['sang','Sáng','s',.25],['trua','Trưa','c',.4],['toi','Tối','c',.35]],4:[['sang','Sáng','s',.25],['trua','Trưa','c',.35],['phu','Bữa phụ','p',.1],['toi','Tối','c',.3]]};
const REF={s:500,c:750,p:200};
function fit(m,target){ // chọn gram để tổng sát mục tiêu
  const r5=x=>Math.round(x/5)*5,r10=x=>Math.round(x/10)*10,kc=(f,g)=>F[f][1]*g/100;
  let pg=m.p==='trung'?Math.max(1,Math.min(3,Math.round(m.pg/50*target/REF[m.slot])))*50:r10(Math.max(m.pg*.75,Math.min(m.pg*1.5,m.pg*Math.sqrt(target/REF[m.slot]))));
  const fx=m.x.reduce((s,[f,g])=>s+kc(f,g),0),step=['yen','den'].includes(m.c)?r5:r10,max=m.c==='yen'?120:m.c==='den'?160:450;
  let cg=Math.max(0,Math.min(max,step((target-fx-kc(m.p,pg))/F[m.c][1]*100)));
  let left=target-fx-kc(m.p,pg)-kc(m.c,cg);if(left>30&&m.p!=='trung')pg+=r10(left/F[m.p][1]*100);
  const it=[[m.p,pg],[m.c,cg],...m.x].filter(a=>a[1]>0).map(([f,g])=>({f,name:F[f][0],g,k:kc(f,g),p:F[f][2]*g/100}));
  return{m,items:it,k:Math.round(it.reduce((s,i)=>s+i.k,0)),p:Math.round(it.reduce((s,i)=>s+i.p,0))}}
function plan(kcal,meals,day,shift){const S=SPLIT[meals],out=[];let prev='';
  for(const[key,label,slot,share]of S){const P=M.filter(m=>m.slot===slot),off=key==='toi'?5:0;let i=((day*(slot==='c'?3:1)+off+((shift||{})[key]||0))%P.length+P.length)%P.length,m=P[i];
    if(slot==='c'){if(key==='toi'&&!((shift||{})[key])&&m.p===prev)m=P[(i+1)%P.length];prev=m.p}
    out.push(Object.assign({key,label,target:Math.round(kcal*share)},fit(m,kcal*share)))}
  return out}
const MINK=1200;
const KG=7700,MON=30.4; // 1 kg mỡ ≈ 7.700 kcal; số ngày trung bình một tháng
function need(o){ // Mifflin-St Jeor; o.kg = số kg muốn giảm, o.per = 'tuan' | 'thang'
  const bmr=10*o.w+6.25*o.h-5*o.a+(o.sex==='nu'?-161:5),tdee=bmr*o.act,bmi=o.w/(o.h/100)**2,low=bmi<20,floor=Math.min(tdee,o.sex==='nu'?1200:1500);
  const ask=(o.kg||0)*(o.per==='thang'?7/MON:1),top=Math.min(1,o.w*.01),wk=low?0:Math.min(ask,top); // tối đa 1 kg và 1 % cân nặng mỗi tuần
  const want=tdee-wk*KG/7,kcal=Math.round(Math.max(want,floor)/10)*10,gap=Math.max(0,tdee-kcal);
  return{bmr:Math.round(bmr),tdee:Math.round(tdee/10)*10,bmi:Math.round(bmi*10)/10,low,floor:Math.round(floor/10)*10,top,kcal,week:gap*7/KG,month:gap*MON/KG,why:low||!ask?'':want<floor-5?'floor':ask>top+.005?'fast':''}}
const api={dish,plan,need,fit,F,M,SPLIT,MINK};
if(typeof module!=='undefined')module.exports=api;else root.Calo=api;
})(this);
