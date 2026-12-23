# Tạo monan/anh.js từ anh.txt (tên file ảnh trên Wikimedia Commons)
import hashlib,json,os,unicodedata
d=os.path.dirname(os.path.abspath(__file__));o={}
for l in open(d+'/anh.txt',encoding='utf8'):
    if '|' in l:
        k,n=l.rstrip('\n').split('|',1);n=unicodedata.normalize('NFC',n).replace(' ','_');h=hashlib.md5(n.encode()).hexdigest();o[k]=h[0]+'/'+h[:2]+'/'+n
open(d+'/../../monan/anh.js','w',encoding='utf8').write('var ANH='+json.dumps(o,ensure_ascii=False,indent=0)+';\nif(typeof module!=="undefined")module.exports=ANH;\n');print(len(o),'ảnh')
