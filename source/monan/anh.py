# Tạo monan/anh.js: ANH[id] = ảnh món, ANHNL[id] = ảnh nguyên liệu chính (khi chưa có ảnh món). Ảnh từ Wikimedia Commons.
import hashlib,json,os,unicodedata,re
d=os.path.dirname(os.path.abspath(__file__))
def slug(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'));s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9]+','-',s).strip('-')
def path(n):
    n=unicodedata.normalize('NFC',n).strip().replace(' ','_');h=hashlib.md5(n.encode()).hexdigest();return h[0]+'/'+h[:2]+'/'+n
def rd(f):return [l.rstrip('\n').split('|',1) for l in open(d+'/'+f,encoding='utf8') if '|' in l]
a={k:path(n) for k,n in rd('anh.txt')};ids=set()
for f in ['viet','them-1','thai-trung','them-2','au','mon-500']:
    ids|={l[2:].split('|')[0].strip() for l in open(d+'/../../monan/'+f+'.txt',encoding='utf8') if l.startswith('# ')}
for k,n in rd('anh-500.txt'):
    s=slug(k)
    if s not in ids:raise SystemExit('Không có món: '+k)
    a[s]=path(n)
v={k:path(n) for k,n in rd('anh-nguyen-lieu.txt')};nl=json.load(open(d+'/nguyen-lieu.json'))
nl.update({'bi-ngoi-xao-toi':'bí ngòi','su-hao-xao':'su hào','khoai-tay-xao':'khoai tây','khoai-tay-soi':'khoai tây','cai-thao-xao-giam':'cải thảo','suplo-ca-chua':'súp lơ trắng','canh-bi-do':'bí đỏ','bap-cai-luoc':'bắp cải','canh-bap-cai-ca-chua':'bắp cải','dau-que-xao-toi':'đậu que','canh-cai-thit':'cải ngọt','nom-ga-bap-cai':'bắp cải','canh-suon-khoai':'khoai tây','kho-quet-rau-luoc':'súp lơ xanh','sup-lo-kem-pho-mai':'súp lơ trắng'})
b={i:[path_v:=v[x],x][0:2] for i,x in nl.items() if x in v and i in ids and i not in a}
open(d+'/../../monan/anh.js','w',encoding='utf8').write('var ANH='+json.dumps(a,ensure_ascii=False,indent=0)+',ANHNL='+json.dumps(b,ensure_ascii=False,indent=0)+';\nif(typeof module!=="undefined")module.exports=ANH;\n')
print(len(a),'ảnh món,',len(b),'ảnh nguyên liệu,',len(ids)-len(a)-len(b),'chưa có ảnh')
