# Tạo monan/mon-500.txt từ các món cơm nhà (công thức theo kỹ thuật) và source/monan/mon/*.txt (dạng gọn)
import os,re,unicodedata,glob,json
from gam import mon as chuan,buoc
D=os.path.dirname(os.path.abspath(__file__));OUT=D+'/../../monan/'
NGAY='2026-12-24'
def slug(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'));s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9]+','-',s).strip('-')
rows=[];NL={};SRC={};NEW={} # nguồn, ngày bắt đầu gợi ý riêng
MOI={'moi-1':'2026-12-29'}
def R(name,sub,c,k,p,m,h,ing,steps,tip,nl=None):
    i=slug(name);rows.append((i,name,sub,c,k,p,m,h,ing,steps,tip))
    if nl:NL[i]=nl
def P(s):return [x.strip() for x in s.split(';') if x.strip()]
# rau: (sơ chế, phút chần, phút xào)
V={'cải ngọt':('Cắt khúc 5 cm, để riêng cuống và lá',0,2),'cải thìa':('Tách bẹ, bổ đôi bẹ to',1,2),'cải bó xôi':('Rửa thật kỹ vì hay có cát, để ráo',0,1),'cải xoăn':('Tước bỏ sống lá già, thái nhỏ',2,3),'ngồng cải':('Tước vỏ cuống già, cắt khúc',1,2),'bắp cải':('Thái sợi to 1 cm',0,4),'bắp cải tí hon':('Cắt bỏ gốc, bổ đôi',4,3),'măng tây':('Bẻ bỏ gốc già, cắt khúc 4 cm',1,2),'đậu Hà Lan quả':('Tước xơ hai bên mép',1,2),'đậu que':('Tước xơ, cắt khúc 4 cm',5,2),'su su':('Gọt vỏ, thái sợi hoặc lát mỏng',1,4),'bí ngòi':('Bổ dọc, thái lát xéo 5 mm',0,3),'súp lơ xanh':('Cắt bông nhỏ, gọt vỏ cuống rồi thái lát',1,2),'súp lơ trắng':('Cắt bông nhỏ',2,3),'mướp':('Gọt vỏ, thái miếng chéo',0,3),'ớt chuông':('Bỏ hạt, thái miếng vừa ăn',0,2),'nấm mỡ':('Lau sạch, bổ đôi hoặc thái lát',0,5),'nấm đùi gà':('Thái lát dày 4 mm',0,5),'nấm hương tươi':('Bỏ chân, thái lát',0,5),'giá':('Nhặt sạch, để ráo',0,2),'hành tây':('Bổ múi cau',0,3),'su hào':('Gọt vỏ, thái sợi 3 mm',0,5),'khoai tây':('Thái thanh 5 mm, rửa hết bột, để ráo',3,4),'cải thảo':('Để riêng cuống và lá, thái miếng',0,3),'măng tươi':('Thái mỏng, luộc kỹ 15 phút, đổ nước đi rồi luộc lại 10 phút',0,4),'dưa cải chua':('Rửa, vắt thật ráo, thái khúc',0,4),'tỏi tây':('Bổ dọc rửa sạch đất, thái lát xéo',0,3),'rau lang':('Lấy lá và cuống non',1,1),'cà rốt':('Thái lát mỏng 3 mm',2,3),'bí đỏ':('Gọt vỏ, thái lát mỏng 5 mm',0,6),'cà tím':('Cắt miếng, ngâm nước muối 10 phút, vắt nhẹ',0,7),'cần tây':('Tước xơ, cắt khúc 4 cm',0,2)}
def pre(v):
    a,b,c=V[v];return a+'.'+(f' Chần trong nước sôi có chút muối {b} phút{", đậu phải chín hẳn" if v=="đậu que" else ""}, xả lạnh, để thật ráo.' if b else ' Rửa sạch, để thật ráo.')
C=lambda s:s[0].upper()+s[1:]
TIPV=['Rau ráo nước và chảo thật nóng thì xào mới giòn.','Tắt bếp khi rau còn hơi giòn, để trên đĩa rau sẽ chín thêm.','Cho nửa phần tỏi vào sau cùng để giữ mùi thơm.']
for n,(v,g) in enumerate([('cải ngọt',600),('cải thìa',600),('cải bó xôi',800),('cải xoăn',500),('ngồng cải',600),('bắp cải',700),('bắp cải tí hon',600),('măng tây',500),('đậu Hà Lan quả',500),('su su',700),('cải thảo',700),('mướp',800),('rau lang',600),('bí đỏ',700),('nấm đùi gà',600),('cà rốt',600)]):
    ph=V[v][2];R(f'{C(v)} xào tỏi','rau xanh nhanh gọn' if v not in('bí đỏ','cà rốt','nấm đùi gà') else 'đơn giản, đưa cơm','V','rau','rau',15+V[v][1]+(5 if v=='bí đỏ' else 0),0,P(f'{g} g {v}; 6 tép tỏi băm; 2 tc dầu ăn; 1 tc dầu hào; 1 tp nước mắm; 0,3 tp tiêu'),
      [pre(v),'Đun chảo nóng già, cho dầu, phi nửa phần tỏi 15 giây cho thơm.',f'Cho {v} vào đảo lửa to {ph}–{ph+1} phút'+(', thêm 3–4 thìa canh nước cho mau mềm.' if v in('bí đỏ','cà rốt','su su','bắp cải','bắp cải tí hon') else '.'),'Nêm dầu hào, nước mắm, cho nốt tỏi, đảo 30 giây rồi tắt bếp. Rắc tiêu.'],TIPV[n%3],v)
M={'bo':('Bò','500 g thịt bò mềm, thái mỏng ngang thớ','Xào bò lửa thật to thành 2 mẻ, mỗi mẻ 1–2 phút, vừa chín thì múc ra.','Thái ngang thớ và xào ít một thì bò mềm, không ra nước.'),
'heo':('Thịt heo','450 g thịt nạc vai heo thái mỏng','Xào thịt lửa to 4–5 phút tới khi chín hẳn và hơi xém cạnh, múc ra.','Thịt để ngăn đá 20 phút sẽ dễ thái mỏng.'),
'ga':('Gà','500 g đùi gà rút xương, thái miếng mỏng','Xào gà lửa to 5–6 phút tới khi chín hẳn, không còn hồng, múc ra.','Dùng thịt đùi thì mềm; dùng ức thì thái mỏng ngang thớ.'),
'tom':('Tôm','450 g tôm bóc vỏ','Xào tôm lửa to 2–3 phút tới khi đỏ đều và chín đục, múc ra.','Thấm khô tôm trước khi xào để tôm săn giòn.')}
def stir(p,vs):
    n,meat,cook,tip=M[p]
    for v in vs:
        ph=V[v][2];t={'bo':25,'heo':25,'ga':30,'tom':20}[p]+V[v][1]+(25 if v=='măng tươi' else 0)
        R(f'{n} xào {v}','món mặn kèm rau','V','man',p,t,0,P(f'{meat}; 400 g {v}; 5 tép tỏi băm; 1 tc dầu hào; 1 tc nước mắm; 1 tp đường; 1 tp bột năng; 4 tc dầu ăn; 2 nhánh hành hoa; 0,3 tp tiêu'),
          [f'Ướp thịt với dầu hào, nửa phần tỏi, bột năng, tiêu và 1 thìa canh dầu trong 15 phút.' if p!='tom' else 'Rút chỉ đen ở lưng tôm, ướp với dầu hào, tiêu và nửa phần tỏi 10 phút.',pre(v),cook,f'Phi tỏi còn lại, cho {v} vào đảo lửa to {ph}–{ph+1} phút, nêm nước mắm, đường. Khô quá thì thêm vài thìa nước.','Cho phần đã xào trở lại, đảo nhanh 30–60 giây, rắc hành hoa.'],tip,v)
stir('bo',['măng tây','đậu que','nấm mỡ','ớt chuông','bí ngòi','súp lơ trắng','su su','giá','dưa cải chua','hành tây','khoai tây','tỏi tây','măng tươi'])
stir('heo',['đậu que','su hào','giá','dưa cải chua','nấm hương tươi','cải thảo','măng tươi','ớt chuông','mướp','súp lơ xanh','cần tây'])
stir('ga',['nấm mỡ','ớt chuông','súp lơ xanh','măng tây','bí ngòi','đậu Hà Lan quả','măng tươi','cần tây','hành tây'])
stir('tom',['súp lơ xanh','măng tây','đậu Hà Lan quả','bí ngòi','nấm đùi gà','su su','ớt chuông','mướp','cải thìa'])
# canh: (sơ chế, phút nấu)
S={'cải bó xôi':('Rửa kỹ, cắt đôi',1),'cải thảo':('Thái khúc, để riêng cuống và lá',5),'cải cúc':('Nhặt cọng non',1),'rau ngót':('Tuốt lá, vò nhẹ cho mau mềm',4),'mồng tơi':('Nhặt lá và ngọn non, cắt đôi',2),'bí xanh':('Gọt vỏ, bỏ ruột, thái miếng',6),'mướp':('Gọt vỏ, thái miếng chéo',3),'bắp cải':('Thái sợi to',5),'khoai tây':('Gọt vỏ, cắt miếng vuông 2 cm',13),'su su':('Gọt vỏ, thái miếng mỏng',7),'nấm mỡ':('Lau sạch, bổ tư',5),'súp lơ trắng':('Cắt bông nhỏ',5),'cà rốt':('Thái miếng 1 cm',10)}
for v in ['cải bó xôi','cải thảo','cải cúc','rau ngót','mồng tơi','bí xanh','mướp','bắp cải','khoai tây','su su','nấm mỡ','súp lơ trắng']:
    a,t=S[v];R(f'Canh {v} thịt băm','ngọt nước, nấu nhanh','V','canh','heo',15+t,0,P(f'400 g {v}; 150 g thịt nạc xay; 1 củ hành khô; 1,2 lít nước; 1,5 tc nước mắm; 1 tc dầu ăn; Hành hoa, mùi'),[f'{a}. Ướp thịt với một ít nước mắm.','Phi hành khô với dầu, cho thịt vào xào tơi tới khi đổi màu.','Đổ nước, đun sôi, hớt sạch bọt, nấu nhỏ lửa 5 phút.',f'Cho {v} vào nấu {t}–{t+2} phút tới khi chín mềm vừa ý.','Nêm nước mắm còn lại, rắc hành mùi, tắt bếp.'],'Nấu mở vung thì rau giữ màu xanh.' if t<5 else 'Hớt bọt kỹ thì nước canh trong.',v)
for v in ['cải bó xôi','rau ngót','mồng tơi','mướp','bí xanh','su su','cải thảo']:
    a,t=S[v];R(f'Canh {v} tôm','thanh mát','V','canh','tom',15+t,0,P(f'400 g {v}; 200 g tôm bóc vỏ; 1 củ hành khô; 1,2 lít nước; 1,5 tc nước mắm; 1 tc dầu ăn; Hành hoa, tiêu'),[f'{a}. Tôm đập dập, băm thô, ướp chút nước mắm và tiêu.','Phi hành khô, xào tôm 1–2 phút tới khi đỏ.','Đổ nước, đun sôi, hớt bọt, nấu 3 phút.',f'Cho {v} vào nấu {t}–{t+2} phút. Nêm lại, rắc hành hoa.'],'Dùng tôm khô ngâm mềm cũng được, khoảng 30 g.',v)
for v,g,t,x in [('su hào',500,15,'Gọt vỏ, cắt miếng 2 cm'),('bí xanh',600,8,'Gọt vỏ, bỏ ruột, cắt miếng to'),('bí đỏ',600,12,'Gọt vỏ, cắt miếng 3 cm'),('củ dền',400,25,'Gọt vỏ, cắt miếng 2 cm'),('ngô ngọt',500,20,'Chặt bắp thành khúc 3 cm'),('dưa cải chua',400,20,'Rửa bớt chua, vắt ráo, cắt khúc'),('su su',500,12,'Gọt vỏ, cắt miếng'),('đậu trắng',300,10,'Dùng đậu đã nấu chín đóng hộp, xả nước')]:
    R(f'Canh sườn {v}','hầm ngọt xương','V','canh','heo',45+t,0,P(f'500 g sườn non; {g} g {v}; 1 củ hành khô; 1,5 lít nước; 1,5 tc nước mắm; 0,5 tp muối; Hành hoa, mùi'),['Chần sườn trong nước sôi 3 phút, rửa sạch.','Hầm sườn với nước, hành khô và muối, lửa nhỏ 35 phút, hớt bọt thường xuyên.',f'{x}. Cho vào nồi nấu thêm {t}–{t+3} phút tới khi mềm.','Nêm nước mắm, rắc hành mùi.'],'Nước chỉ sôi lăn tăn thì canh trong và ngọt.',v)
for n,p,meat,cook,x,nl in [('gà','ga','400 g ức gà, cắt hạt lựu','Xào gà 5 phút tới khi chín hẳn','1 củ cà rốt',None),('hải sản','tom','250 g tôm bóc vỏ; 200 g mực ống','Xào tôm và mực lửa to 2–3 phút tới khi chín đục','150 g đậu Hà Lan',None),('bò','bo','350 g thịt bò xay','Xào bò tới khi khô nước và chín tơi','1 củ hành tây',None),('lạp xưởng','heo','250 g lạp xưởng','Luộc lạp xưởng 10 phút, thái hạt lựu, áp chảo cho vàng','150 g đậu Hà Lan',None),('trứng','trung','4 quả trứng','Chần chín đậu và cà rốt hạt lựu 2 phút','1 củ cà rốt; 150 g đậu Hà Lan',None),('kim chi','heo','200 g ba chỉ thái mỏng; 250 g kim chi','Áp chảo ba chỉ chín vàng, cho kim chi thái nhỏ xào 3 phút','1 củ hành tây',None),('chay nấm','rau','300 g nấm hương tươi; 200 g đậu phụ','Rán vàng đậu phụ hạt lựu, xào nấm tới khi khô nước','1 củ cà rốt',None)]:
    chay=n=='chay nấm';R(f'Cơm rang {n}','tơi hạt, nhanh gọn','V','to',p,25,1 if n=='kim chi' else 0,P(f'800 g cơm nguội; {meat}; {x}'+('' if chay or n=='trứng' else '; 3 quả trứng')+f'; 4 tép tỏi băm; 1,5 tc {"xì dầu" if chay else "nước mắm"}; 1 tc {"xì dầu" if not chay else "dầu vừng"}; 5 tc dầu ăn; 4 nhánh hành hoa; 0,3 tp tiêu'),['Bóp tơi cơm nguội. Rau củ thái hạt lựu, chần 2 phút nếu là cà rốt hoặc đậu.',cook+', múc ra.','Dầu nóng, phi tỏi'+('' if chay else ', đổ trứng đánh tan vào, vừa se')+' thì cho cơm vào đảo nhanh lửa to 4–5 phút.','Rưới nước nêm quanh thành chảo, cho các thứ đã xào và rau củ vào đảo 2 phút.','Rắc hành hoa, tiêu.'],'Cơm để tủ lạnh qua đêm rang tơi nhất.')
for sợi,đl,sc,mm in [('Mì','300 g mì trứng khô','Trụng mì bớt 1 phút so với bao bì, xả lạnh, trộn chút dầu',30),('Phở','700 g bánh phở tươi bản to','Tách rời bánh phở, áp chảo với dầu 3 phút cho xém nhẹ',30),('Miến','250 g miến dong','Ngâm miến nước lạnh 15 phút, để ráo, cắt ngắn',35)]:
    for n,p,meat,ck in [('gà','ga','450 g đùi gà rút xương, thái mỏng','Xào gà 5–6 phút tới khi chín hẳn'),('bò','bo','400 g thịt bò mềm, thái mỏng','Xào bò lửa to 1–2 phút'),('tôm','tom','400 g tôm bóc vỏ','Xào tôm 2–3 phút tới khi đỏ và chín'),('chay','rau','300 g đậu phụ; 200 g nấm hương tươi','Rán vàng đậu phụ, xào nấm 4 phút')]:
        if (sợi,n) in [('Phở','bò'),('Miến','tôm')]:continue
        R(f'{sợi} xào {n}','sợi dai, nhiều rau','V','to',p,mm,0,P(f'{đl}; {meat}; 300 g cải ngọt; 1 củ cà rốt; 1 củ hành tây; 4 tép tỏi băm; 2 tc {"xì dầu" if n=="chay" else "dầu hào"}; 1 tc {"dầu vừng" if n=="chay" else "nước mắm"}; 1 tp đường; 5 tc dầu ăn; Hành hoa, tiêu'),[sc+'.',ck+f', nêm 5 g {"xì dầu" if n=="chay" else "dầu hào"}, múc ra.','Phi tỏi, xào cà rốt, hành tây 2 phút, cho cải vào đảo 1 phút.',f'Cho {sợi.lower()} vào cùng gia vị'+(' và khoảng 100 ml nước, đảo tới khi miến trong mềm.' if sợi=='Miến' else ', đảo lửa to 2 phút cho ngấm.'),'Cho phần đã xào trở lại, đảo đều, rắc hành, tiêu.'],'Xào 2 phần một mẻ để sợi không bị nát.')
for n,p,sub,meat,st,m in [('cá','ca','thì là, gừng','500 g phi lê cá trắng','Hấp cá với gừng 8–10 phút tới khi tách thớ, gỡ kỹ xương, ướp nước mắm và tiêu',60),('bò','bo','ấm bụng, nhiều đạm','300 g thịt bò xay','Xào bò với hành khô tới khi chín tơi',55),('tôm bí đỏ','tom','ngọt tự nhiên cho trẻ','250 g tôm bóc vỏ; 400 g bí đỏ','Hấp bí mềm rồi nghiền. Xào tôm băm tới khi chín đỏ',55),('thịt băm','heo','dễ ăn khi mệt','250 g thịt nạc xay','Xào thịt với hành khô tới khi chín tơi',50),('nấm gà','ga','thơm nấm hương','350 g ức gà; 200 g nấm hương tươi','Luộc gà trong nồi cháo 15 phút tới khi chín hẳn, xé nhỏ. Xào nấm 4 phút',60),('đậu xanh','dau','mát, ăn chay','150 g đậu xanh cà vỏ','Ngâm đậu 1 giờ, cho vào nấu cùng gạo ngay từ đầu',55),('trứng','trung','tía tô, giải cảm','4 quả trứng','Chuẩn bị tía tô thái chỉ, đập trứng ra bát',45)]:
    R(f'Cháo {n}',sub,'V','to',p,m,0,P(f'150 g gạo tẻ; 40 g gạo nếp; 2 lít nước; {meat}; 2 củ hành khô; 1 miếng gừng; 1 tc nước mắm; 0,5 tp muối; Hành hoa, tía tô, tiêu'),['Vo gạo, rang khô 3 phút cho thơm, đổ nước, đun sôi rồi nấu nhỏ lửa 35–40 phút, khuấy đáy thường xuyên.',st+'.',('Đập trứng vào cháo đang sôi, khuấy đều, đun thêm 2 phút cho trứng chín.' if n=='trứng' else 'Cho vào nồi cháo, đun sôi lại 3–5 phút, nêm nước mắm và muối.'),'Múc ra, rắc hành, tía tô, tiêu.'],'Cháo đặc quá thì thêm nước sôi, không thêm nước lạnh.')
# món soạn riêng
for f in sorted(glob.glob(D+'/mon/*.txt')):
    for b in re.split(r'^# ',open(f,encoding='utf8').read(),flags=re.M)[1:]:
        L=b.strip().split('\n');h=[x.strip() for x in L[0].split('|')];a=h[2].split();ing=[];st=[];tip=''
        for l in L[1:]:
            if l.startswith('>'):st+= [x.strip() for x in l[1:].split('||')]
            elif l.startswith('@'):SRC.setdefault(slug(h[0]),[]).append(l.strip())
            elif l.startswith('!'):tip=l[1:].strip()
            elif l.startswith('='):t,r=l[1:].split(':',1);ing+=['='+t.strip()]+P(r)
            elif l.strip():ing+=P(l)
        assert len(a)==5 and st and tip and ing,(f,h)
        t=os.path.basename(f)[:-4]
        if t in MOI:NEW[slug(h[0])]=MOI[t]
        R(h[0],h[1],a[0],a[1],a[2],int(a[3]),int(a[4]),ing,st,tip)
old=set();names=set()
for f in ['viet','them-1','thai-trung','them-2','au']:
    for l in open(OUT+f+'.txt',encoding='utf8'):
        if l.startswith('# '):x=l[2:].split('|');old.add(x[0].strip());names.add(slug(x[1]))
out=[];seen=set();bo=[]
for r in rows:
    if r[0] in old or r[0] in names or r[0] in seen:bo.append(r[1]);continue
    seen.add(r[0]);r=list(r);r[8],r[9],moi=chuan(r[0],r[8],r[9]);r[10]=buoc(r[10])
    if moi:print('   +',r[0],moi)
    out.append(f'# {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]} | {r[5]} | {r[6]} | {r[7]} | {NEW.get(r[0],NGAY)}\n'+'\n'.join(('= '+x[1:]) if x[0]=='=' else '- '+x for x in r[8])+'\n'+'\n'.join(f'{i+1}. {s if s[-1] in ".!)" else s+"."}' for i,s in enumerate(r[9]))+'\n! '+r[10]+'\n'+''.join(x+'\n' for x in SRC.get(r[0],[])))
open(OUT+'mon-500.txt','w',encoding='utf8').write('\n'.join(out))
json.dump({k:v for k,v in NL.items() if k in seen},open(D+'/nguyen-lieu.json','w'),ensure_ascii=False)
print('món mới',len(out),'· tổng',len(out)+len(old),'· trùng tên bỏ:',bo)
