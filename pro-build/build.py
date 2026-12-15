"""Tạo web thu phí pro/ từ stock/: thêm khóa đăng nhập, gỡ phần riêng của chủ app.
Chạy: python pro-build/build.py  (từ gốc repo). Mẫu nào không khớp -> báo lỗi, không ghi đè pro/."""
import re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT, EXTRA = ROOT / 'stock', ROOT / 'pro', Path(__file__).resolve().parent / 'src'
PAGES = ['index.html', 'loc.html', 'ftmo.html', 'xau.html', 'report.html']
COPY = ['app.js', 'tl.js', 'style.css']
HEAD = '<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="icon-192.png">\n<script src="supabase.js"></script>\n<script src="config.js"></script>\n<script src="gate.js"></script>\n</head>'
NTFY_BOX = re.compile(r'\s*<div class="box">\s*<h3[^>]*>Nhận thông báo trên điện thoại</h3>.*?</div>', re.S)

# (file, mẫu, thay bằng, số lần tối thiểu)  -- mẫu là regex
RULES = [
    ('*', r'</head>', HEAD, 1),
    ('*', r'<a href="\./\?m=coin"[^>]*>Coin Binance</a>', '', 1),
    ('*', r'<span class="logo">CS</span>', '<span class="logo">TH</span>', 1),
    ('ftmo.html', NTFY_BOX, '', 1),
    ('xau.html', NTFY_BOX, '', 1),
    ('*', r' \(tài khoản còn cách sàn ~[\d.,]+ USD\)', '', 0),
    ('ftmo.html', r'equity: 9737', 'equity: 10000', 0),
    ('xau.html', r' \(sếp yêu cầu thêm\)', '', 0),
    ('loc.html', r'VD: QNS', 'VD: FPT', 0),
    ('loc.html', r'Đã kiểm \(ý của sếp\)', 'Đã kiểm', 0),
    ('report.html', r'h \+= `<h3>Danh mục theo dõi', 'if (W.length) h += `<h3>Danh mục theo dõi', 1),
    ('report.html', r"if \(!W\.length\) h \+= '<p>Chưa có số liệu cơ bản\.</p>';", '', 1),
    ('report.html', r'Hệ H4 Binance \(vốn thật, đã kiểm định\)', 'Hệ BTC H4 (đã kiểm định)', 0),
    ('report.html', r'Vàng H4 \(FTMO, theo dõi giấy\)', 'Vàng H4', 0),
    ('*', r'Sếp', 'Bạn', 0),
    ('*', r'sếp', 'bạn', 0),
]
# sau khi sửa, các chữ này không được còn trong trang
FORBID = ['sếp', 'Sếp', 'ntfy', '9737', '737 USD', 'QNS', 'PNJ', 'VEA', 'm=coin']


def main():
    tmp = ROOT / 'pro.tmp'
    shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir()
    errs = []
    for p in PAGES:
        s = (SRC / p).read_text(encoding='utf-8')
        for f, pat, rep, need in RULES:
            if f not in ('*', p):
                continue
            s, n = re.subn(pat, rep.replace('\\', '\\\\') if isinstance(pat, str) else rep, s)
            if n < need:
                errs.append(f'{p}: không khớp mẫu {getattr(pat, "pattern", pat)[:60]}')
        for w in FORBID:
            if w in s:
                errs.append(f'{p}: còn chữ "{w}"')
        (tmp / p).write_text(s, encoding='utf-8')
    for f in COPY:
        s = (SRC / f).read_text(encoding='utf-8').replace('Sếp', 'Bạn').replace('sếp', 'bạn')
        (tmp / f).write_text(s, encoding='utf-8')
    shutil.copytree(SRC / 'vendor', tmp / 'vendor')
    for f in EXTRA.iterdir():
        shutil.copy(f, tmp / f.name)
    # giữ config.js đã điền ở pro/ (không ghi đè bằng bản mẫu)
    if (OUT / 'config.js').exists():
        shutil.copy(OUT / 'config.js', tmp / 'config.js')
    if errs:
        shutil.rmtree(tmp)
        print('BUILD LỖI, giữ nguyên pro/:\n' + '\n'.join(errs))
        sys.exit(1)
    shutil.rmtree(OUT, ignore_errors=True)
    tmp.rename(OUT)
    print('pro/ OK')


if __name__ == '__main__':
    main()
