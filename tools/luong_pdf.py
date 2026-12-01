"""Bảng lương thực nhận tháng cho 1 thợ (số từ sổ NAM <năm>.xlsx).
Usage: python3 luong_pdf.py data.json out.pdf img/logo.png
data.json: {"name","group","month":"YYYY-MM",
            "days":{"1":163,"2":0.5,...},          # € theo ngày; 0/trống = nghỉ, 0.5 = nghỉ nửa ngày
            "revenue":4065,
            "pay_type":"percent"|"fixed"|"daily",
            "rate":0.6,            # percent: lương = doanh thu x tỷ lệ
            "monthly_eur":4000,    # fixed: nghỉ 1 ngày không trừ, từ ngày nghỉ thứ 2 trừ lương/30 mỗi ngày (0.5 = nửa ngày)
            "daily_czk":2100,      # daily: lương = số ngày làm x lương ngày / eur_rate
            "eur_rate":25, "notes":["..."]}
"""
import json, sys, calendar, datetime
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, Image
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm

d = json.load(open(sys.argv[1])); out = sys.argv[2]; logo_path = sys.argv[3]
F = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('D', F + 'DejaVuSans.ttf')); pdfmetrics.registerFont(TTFont('DB', F + 'DejaVuSans-Bold.ttf'))
def P(f='D', sz=10, c=colors.black): return ParagraphStyle('x', fontName=f, fontSize=sz, leading=sz * 1.35, textColor=c)
pink = colors.HexColor('#c2185b')
eur = lambda v: (f"{v:,.2f}".rstrip('0').rstrip('.') if v % 1 else f"{v:,.0f}").replace(',', ' ') + ' €'
y, m = map(int, d['month'].split('-')); last = calendar.monthrange(y, m)[1]
TH = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

days = {int(k): float(v or 0) for k, v in d['days'].items()}
work = sum(1 for k in range(1, last + 1) if days.get(k, 0) > 1) + 0.5 * sum(1 for k in range(1, last + 1) if days.get(k, 0) == 0.5)
off = last - work
# doanh thu thật = các ô > 1 (ô 0.5 là nghỉ nửa ngày, không phải tiền); kiểm tra khớp cột "cộng" của sổ (sổ cộng cả ô 0.5)
calc = round(sum(v for v in days.values() if v > 1), 2)
book = float(d['revenue'])
assert abs(round(sum(days.values()), 2) - book) < 1 or abs(calc - book) < 1, f"tổng ngày {calc} khác cột cộng {book}"
rev = calc
pt = d.get('pay_type', 'percent'); fx = float(d.get('eur_rate') or 25)
if pt == 'fixed':
    mon = float(d['monthly_eur']); ded_days = max(0.0, off - 1)
    salary = round(mon - mon / 30 * ded_days, 2)
    note = f"lương cố định {eur(mon)}; nghỉ {off:g} ngày, được nghỉ 1 ngày không trừ" + (f", trừ {ded_days:g} × {eur(round(mon/30,2))} = {eur(round(mon/30*ded_days,2))}" if ded_days else "")
elif pt == 'daily':
    dc = float(d['daily_czk']); salary = round(work * dc / fx, 2)
    note = f"{work:g} ngày × {dc:,.0f} Kč = {work*dc:,.0f} Kč ÷ {fx:g} = {eur(salary)}".replace(',', ' ')
else:
    r = float(d['rate']); salary = round(rev * r, 2)
    note = f"{r*100:g}% × {eur(rev)} = {eur(salary)}"

doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=15*mm, bottomMargin=15*mm,
                        title=f"Lương {m:02d}/{y} – {d['name']}", author='Cindy Salon')
e = []
hd = Table([[Image(logo_path, width=28*mm, height=25*mm),
             [Paragraph(f'Bảng lương tháng {m:02d}/{y}', P('DB', 15, pink)), Paragraph('Doanh thu thực tế & lương thực nhận', P())]]],
           colWidths=[32*mm, 142*mm])
hd.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE')])); e += [hd, Spacer(1, 7*mm)]
info = Table([['Thợ', d['name']], ['Nhóm', d.get('group') or ''], ['Kỳ', f"01.{m:02d}.{y} – {last:02d}.{m:02d}.{y}"]], colWidths=[30*mm, 144*mm])
info.setStyle(TableStyle([('FONT', (0, 0), (-1, -1), 'D', 10), ('FONT', (1, 0), (1, 0), 'DB', 10), ('TEXTCOLOR', (0, 0), (0, -1), colors.grey), ('BOTTOMPADDING', (0, 0), (-1, -1), 3)]))
e += [info, Spacer(1, 6*mm)]

def cell(k):
    if k > last: return ['', '', '']
    v = days.get(k, 0); wd = TH[datetime.date(y, m, k).weekday()]
    txt = eur(v) if v > 1 else ('nghỉ ½' if v == 0.5 else 'nghỉ')
    return [f"{k:02d}.{m:02d}", wd, txt]
half = 16
rows = [['Ngày', 'Thứ', 'Doanh thu', '', 'Ngày', 'Thứ', 'Doanh thu']]
for i in range(1, half + 1):
    rows.append(cell(i) + [''] + cell(i + half))
t = Table(rows, colWidths=[17*mm, 12*mm, 34*mm, 8*mm, 17*mm, 12*mm, 34*mm], hAlign='LEFT')
st = [('FONT', (0, 0), (-1, -1), 'D', 9.5), ('FONT', (0, 0), (-1, 0), 'DB', 9.5),
      ('BACKGROUND', (0, 0), (2, 0), colors.HexColor('#f6e3ec')), ('BACKGROUND', (4, 0), (6, 0), colors.HexColor('#f6e3ec')),
      ('ALIGN', (2, 0), (2, -1), 'RIGHT'), ('ALIGN', (6, 0), (6, -1), 'RIGHT'),
      ('LINEBELOW', (0, 1), (2, -1), 0.3, colors.HexColor('#e6e6e6')), ('LINEBELOW', (4, 1), (6, -1), 0.3, colors.HexColor('#e6e6e6')),
      ('TOPPADDING', (0, 0), (-1, -1), 2.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5)]
for r in range(1, half + 1):
    for col, k in ((0, r), (4, r + half)):
        if k <= last and days.get(k, 0) <= 1:
            st.append(('TEXTCOLOR', (col, r), (col + 2, r), colors.HexColor('#9e9e9e')))
t.setStyle(TableStyle(st)); e += [t, Spacer(1, 7*mm)]

summ = [['Số ngày làm', f"{work:g} ngày"], ['Số ngày nghỉ', f"{off:g} ngày"], ['Tổng doanh thu', eur(rev)]]
if pt == 'percent': summ.append(['Tỷ lệ ăn chia', f"{float(d['rate'])*100:g}%"])
summ.append(['LƯƠNG THỰC NHẬN', eur(salary)])
s = Table(summ, colWidths=[60*mm, 45*mm], hAlign='RIGHT')
s.setStyle(TableStyle([('FONT', (0, 0), (-1, -1), 'D', 11), ('FONT', (0, -1), (-1, -1), 'DB', 12.5), ('TEXTCOLOR', (1, -1), (1, -1), pink),
                       ('LINEABOVE', (0, -1), (-1, -1), 1, pink), ('ALIGN', (1, 0), (1, -1), 'RIGHT'), ('BOTTOMPADDING', (0, 0), (-1, -1), 5)]))
e += [s]
e += [Spacer(1, 2*mm), Paragraph('Cách tính: ' + note, P(sz=9, c=colors.grey))]
for n in d.get('notes') or []: e += [Spacer(1, 2*mm), Paragraph('• ' + n, P(sz=9.5))]
e += [Spacer(1, 10*mm), Paragraph('Số liệu theo sổ doanh thu của Cindy Salon. Đây là doanh thu thực tế để tính lương, khác với bản tổng kết khai thuế (EET). Có sai sót xin báo lại chủ tiệm.', P(sz=8.5, c=colors.grey))]
doc.build(e); print(json.dumps({'file': out, 'work': work, 'off': off, 'revenue': rev, 'salary': salary}, ensure_ascii=False))
