"""Monthly PDF summary for one worker.
Usage: python3 kasse_pdf.py data.json out.pdf
data.json: {"name","ico","month":"YYYY-MM","asof":"YYYY-MM-DD"|null,
            "rows":[{"day":"YYYY-MM-DD","svc":"...","pay":"cash|card","eet":"...","czk":625}]}
"""
import json,sys,os,calendar
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate,Paragraph,Table,TableStyle,Spacer,Image
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
d=json.load(open(sys.argv[1]));out=sys.argv[2]
F='/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('D',F+'DejaVuSans.ttf'));pdfmetrics.registerFont(TTFont('DB',F+'DejaVuSans-Bold.ttf'))
def P(f='D',sz=10,c=colors.black):return ParagraphStyle('x',fontName=f,fontSize=sz,leading=sz*1.35,textColor=c)
pink=colors.HexColor('#c2185b')
fmt=lambda v:f"{v:,.0f}".replace(',',' ')+' Kč'
dm=lambda s:f"{s[8:10]}.{s[5:7]}.{s[:4]}"
y,m=map(int,d['month'].split('-'));last=calendar.monthrange(y,m)[1]
PAY={'cash':'Tiền mặt','card':'Thẻ'};EET={'cho':'chờ gửi','sumup':'qua SumUp','off':'EET OFF','sent':'đã gửi','error':'lỗi'}
doc=SimpleDocTemplate(out,pagesize=A4,leftMargin=18*mm,rightMargin=18*mm,topMargin=15*mm,bottomMargin=15*mm,title=f"Tổng kết {m:02d}/{y} – {d['name']}")
e=[];here=os.path.dirname(os.path.abspath(__file__))
logo=Image(os.path.join(here,'..','img','logo.png'),width=28*mm,height=25*mm)
side=Paragraph(f"<b>BẢN THỬ</b><br/>tính đến {dm(d['asof'])}",P(sz=9,c=colors.HexColor('#b71c1c'))) if d.get('asof') else ''
hd=Table([[logo,[Paragraph(f'Tổng kết doanh thu tháng {m:02d}/{y}',P('DB',15,pink)),Paragraph(f'Měsíční přehled tržeb {m:02d}/{y}',P())],side]],colWidths=[32*mm,105*mm,37*mm])
hd.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'MIDDLE')]));e+=[hd,Spacer(1,8*mm)]
info=Table([['Thợ / Poplatník',d['name']],['IČO',d['ico']],['Nơi làm / Provozovna','Cindy Salon s.r.o., Studánecká 438, Vyšší Brod'],['Kỳ / Období',f"01.{m:02d}.{y} – {last:02d}.{m:02d}.{y}"]],colWidths=[45*mm,129*mm])
info.setStyle(TableStyle([('FONT',(0,0),(-1,-1),'D',10),('FONT',(1,0),(1,0),'DB',10),('TEXTCOLOR',(0,0),(0,-1),colors.grey),('BOTTOMPADDING',(0,0),(-1,-1),4)]));e+=[info,Spacer(1,7*mm)]
rows=[['Ngày','Dịch vụ','Thanh toán','EET','Số tiền']]+[[dm(r['day']),Paragraph(r['svc'],P(sz=9.5)),PAY.get(r['pay'],r['pay']),EET.get(r.get('eet'),r.get('eet') or ''),fmt(r['czk'])] for r in d['rows']]
t=Table(rows,colWidths=[26*mm,58*mm,28*mm,27*mm,35*mm],repeatRows=1)
t.setStyle(TableStyle([('FONT',(0,0),(-1,-1),'D',9.5),('FONT',(0,0),(-1,0),'DB',10),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#f6e3ec')),('GRID',(0,0),(-1,-1),0.5,colors.HexColor('#dddddd')),('ALIGN',(-1,0),(-1,-1),'RIGHT'),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)]));e+=[t,Spacer(1,7*mm)]
cash=sum(r['czk'] for r in d['rows'] if r['pay']=='cash');card=sum(r['czk'] for r in d['rows'] if r['pay']=='card')
s=Table([['Tiền mặt / Hotovost',fmt(cash)],['Thẻ / Karta',fmt(card)],['Tổng tháng / Celkem',fmt(cash+card)],['Số bill / Počet účtenek',str(len(d['rows']))]],colWidths=[60*mm,40*mm],hAlign='RIGHT')
s.setStyle(TableStyle([('FONT',(0,0),(-1,-1),'D',11),('FONT',(0,2),(-1,2),'DB',12),('TEXTCOLOR',(1,2),(1,2),pink),('LINEABOVE',(0,2),(-1,2),1,pink),('ALIGN',(1,0),(1,-1),'RIGHT'),('BOTTOMPADDING',(0,0),(-1,-1),5)]));e+=[s,Spacer(1,12*mm)]
e.append(Paragraph('Vytvořeno pokladním systémem Cindy Salon s.r.o. (IČO 06214142). Có sai sót xin báo lại chủ tiệm.',P(sz=8.5,c=colors.grey)))
doc.build(e);print(out,cash,card,len(d['rows']))
