# Chuẩn hóa định lượng: mọi gia vị có số lượng rõ ràng. tao.py gọi hàm mon(); món soạn tay đã chạy qua một lần.
import re
KHO={'hành hoa':'20 g hành hoa','hành':'20 g hành hoa','mùi':'10 g mùi','mùi tàu':'10 g mùi tàu','tía tô':'10 g tía tô','tiêu':'0,5 tp tiêu','tiêu trắng':'0,5 tp tiêu trắng','muối':'1 tp muối','mùi tây':'10 g mùi tây','thì là':'15 g thì là','rau răm':'10 g rau răm','rau thơm':'50 g rau thơm','ớt':'1 quả ớt','chanh':'1 quả chanh','chanh vàng':'1 quả chanh vàng','dầu ớt (tùy ý)':'1 tp dầu ớt (tùy ý)','dầu ớt':'1 tp dầu ớt','húng quế ý':'10 g húng quế Ý','húng':'10 g húng','hẹ tây':'10 g hẹ tây','giấm tỏi':'2 tc giấm tỏi','rau sống':'200 g rau sống','giá':'150 g giá','rau muống chẻ':'100 g rau muống chẻ','gừng sợi':'10 g gừng thái sợi','hành phi':'20 g hành phi','vừng rang':'1 tc vừng rang','dưa chuột':'1 quả dưa chuột','ớt chưng':'2 tp ớt chưng','đường bột':'2 tc đường bột','mứt mận (zwetschkenröster)':'120 g mứt mận (Zwetschkenröster)','mứt việt quất đỏ (brusinky)':'80 g mứt việt quất đỏ (brusinky)','knedlík':'500 g knedlík','mùi tây hoặc thì là':'10 g mùi tây hoặc thì là','muối (cho nước luộc mì)':'30 g muối (pha 3 lít nước luộc mì)'}
LUONG={'muối':'2 g','nước mắm':'5 g','mắm':'5 g','xì dầu':'5 g','dầu':'5 g','dầu tỏi':'5 g','bột năng':'5 g','tiêu':'0,5 g','nghệ':'1 g','rượu':'10 g','giấm':'10 g','đường':'3 g'}
def buoc(s):
    s=re.sub(r'nước sôi( nhẹ)? có (?:chút )?muối',r'nước sôi\1 pha muối (10 g mỗi lít)',s)
    s=re.sub(r'nước sôi có chút dầu','nước sôi pha 5 g dầu',s)
    s=re.sub(r'(?i)(ngâm ngao )(?:trong )?nước muối(?! \()',r'\1trong nước muối (30 g muối mỗi lít)',s)
    s=s.replace('nước muối sôi','nước sôi pha muối (10 g mỗi lít)').replace('nước muối đá','nước đá pha muối (10 g mỗi lít)')
    s=re.sub(r'nước muối( loãng)?(?! \()',r'nước muối\1 (10 g muối mỗi lít)',s)
    s=re.sub(r'(?:một ít|một chút|một nhúm|chút|ít|nhúm) (nước mắm|dầu tỏi|bột năng|xì dầu|muối|mắm|dầu|tiêu|nghệ|rượu|giấm|đường)(?= |[,.;)]|$)',lambda m:LUONG[m[1]]+' '+m[1],s)
    s=re.sub(r'(?i)(xát (?:cá|gà)(?: \S+)? với )muối',r'\g<1>10 g muối',s)
    return s.replace('vài thìa nước','30–45 ml nước').replace('từng thìa nước','từng thìa (15 ml) nước')
THEM={} # mã món -> lượng muối riêng (thìa cà phê) khi bước làm có nêm muối mà nguyên liệu chưa ghi
def mon(i,ing,st):
    out=[]
    for x in ing:
        if x[0]=='=' or re.match(r'\d',x):out.append(x);continue
        for p in re.split(r', (?![^(]*\))',x):
            if p.lower() not in KHO:raise SystemExit(f'{i}: chưa có định lượng cho "{p}"')
            q=KHO[p.lower()]
            if not any(q.split(' ',2)[-1]==y.split(' ',2)[-1] for y in out):out.append(q)
    st=[buoc(s) for s in st]
    a=' '.join(out).lower();b=re.sub(r'pha muối|[\d,]+ g muối|1 thìa cà phê muối|nước muối|(?:dưa|cải|trứng|cá cơm|dưa chuột|củ cải|ớt|thịt|đậu|rang|hột vịt) muối|muối (?:dưa|ớt)','',' '.join(st).lower())
    aa=re.sub(r'(?:dưa|cải|trứng|cá cơm|dưa chuột|củ cải|ớt băm|ớt|đậu) muối','',a)
    k=next((n for n,x in enumerate(out) if x[0]=='='),len(out));moi=[]
    if 'muối' in b and 'muối' not in aa:moi.append(f'{THEM.get(i,"1")} tp muối')
    if re.search(r'(?<!hoa )(?<!ớt )tiêu(?! chanh)',b) and not re.search(r'(?<!hoa )tiêu',a):moi.append('0,5 tp tiêu')
    out[k:k]=moi
    return out,st,moi
def tep(f):
    """Chạy một lần cho tệp soạn tay."""
    B=re.split(r'^(?=# )',open(f,encoding='utf8').read(),flags=re.M);R=[B[0]]
    for b in B[1:]:
        L=b.rstrip('\n').split('\n');i=L[0][2:].split('|')[0].strip()
        ing=['='+l[2:] if l[0]=='=' else l[2:] for l in L[1:] if l[:2] in('- ','= ')];st=[re.sub(r'^\d+\. ','',l) for l in L[1:] if re.match(r'\d+\. ',l)];rest=[l for l in L[1:] if l[:2] in('! ','@ ')]
        o,s,moi=mon(i,ing,st)
        for x,y in zip(st,s):
            if x!=y:print(i,'|',y[:150])
        if moi:print('   +',i,moi)
        R.append('\n'.join([L[0]]+[('= '+x[1:]) if x[0]=='=' else '- '+x for x in o]+[f'{n+1}. {x}' for n,x in enumerate(s)]+[buoc(x) for x in rest])+'\n\n')
    open(f,'w',encoding='utf8').write(''.join(R).rstrip('\n')+'\n')
if __name__=='__main__':
    import sys
    for f in sys.argv[1:]:tep(f)
