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
tt={}
for l in open(d+'/anh-them.txt',encoding='utf8'):
    if l.startswith('#') or '|=' not in l:continue
    n,e,t=l.rstrip('\n').split('|');e=e[1:].split();t=t[1:].split()
    for k in e+t:
        if k not in ids:raise SystemExit('Không có món: '+k)
        if k in a or k in tt:raise SystemExit('Trùng món: '+k)
        if k in e:a[k]=path(n)
        else:tt[k]=[path(n),'Ảnh món tương tự']
thieu=sorted(ids-set(a)-set(tt))
open(d+'/../../monan/anh.js','w',encoding='utf8').write('var ANH='+json.dumps(a,ensure_ascii=False,indent=0)+',ANHNL='+json.dumps(tt,ensure_ascii=False,indent=0)+';\nif(typeof module!=="undefined")module.exports=ANH;\n')
print(len(a),'ảnh món,',len(tt),'ảnh món tương tự, chưa có ảnh:',thieu)
