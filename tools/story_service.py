import json, sys, os, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
# Story-Bild 1080x1920 fuer den taeglichen Service-Post (18:17).
# Usage: python3 story_service.py story.json out.jpg

W, H = 1080, 1920
GOLD = (222, 184, 110); GOLD_L = (245, 222, 170); CREAM = (250, 244, 232)
BROWN = (74, 44, 26); BROWN_D = (34, 19, 11); TXT = (70, 44, 28)

def font(cands, size):
    for p in cands:
        if os.path.exists(p):
            f = ImageFont.truetype(p, size)
            return f
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", size)

GF = "/usr/share/fonts/truetype/google-fonts/"
def serif_it(s):
    f = font([GF + "Lora-Italic-Variable.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf"], s)
    try: f.set_variation_by_name("Bold Italic")
    except Exception: pass
    return f
def sans_b(s): return font([GF + "Poppins-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"], s)
def sans(s): return font([GF + "Poppins-Regular.ttf", GF + "Poppins-Light.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"], s)

def wrap(d, text, f, maxw):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def balanced(d, text, f, maxw):
    lines = wrap(d, text, f, maxw)
    if len(lines) < 2: return lines
    lo, hi = 200, maxw
    while hi - lo > 4:
        mid = (lo + hi) / 2
        if len(wrap(d, text, f, mid)) <= len(lines): hi = mid
        else: lo = mid
    return wrap(d, text, f, hi)

def center(d, y, text, f, fill):
    d.text(((W - d.textlength(text, font=f)) / 2, y), text, font=f, fill=fill)

def draw_icon(base, kind, cx, cy, R):
    S = 4; size = int(R * 2.4)
    L = Image.new("RGBA", (size * S, size * S), (0, 0, 0, 0)); g = ImageDraw.Draw(L)
    c = size * S / 2; r = R * S; w = int(R * S * 0.045)
    col = GOLD + (255,)
    g.ellipse([c - r, c - r, c + r, c + r], fill=(60, 36, 20, 235), outline=col, width=w)
    g.ellipse([c - r * 0.9, c - r * 0.9, c + r * 0.9, c + r * 0.9], outline=GOLD + (110,), width=max(2, w // 3))
    u = r * 0.5
    def P(x, y): return (c + x * u, c + y * u)
    def line(pts, ww=w): g.line([P(*p) for p in pts], fill=col, width=ww, joint="curve")
    def ell(x0, y0, x1, y1, fill=None, ww=w): g.ellipse([*P(x0, y0), *P(x1, y1)], outline=col, width=ww, fill=fill)
    def arc(x0, y0, x1, y1, a0, a1, ww=w): g.arc([*P(x0, y0), *P(x1, y1)], a0, a1, fill=col, width=ww)
    def curve(f, t0, t1, n=40, ww=w): line([f(t0 + (t1 - t0) * i / n) for i in range(n + 1)], ww)
    if kind == "naegel":
        g.rounded_rectangle([*P(-0.55, -0.1), *P(0.55, 1.05)], radius=int(u * 0.25), outline=col, width=w)
        g.rectangle([*P(-0.25, -0.45), *P(0.25, -0.1)], outline=col, width=w)
        g.rounded_rectangle([*P(-0.18, -1.15), *P(0.18, -0.45)], radius=int(u * 0.12), fill=col)
        line([(-0.3, 0.35), (0.3, 0.35)])
        ell(0.75, -0.95, 0.95, -0.75, fill=col); ell(0.95, -0.45, 1.07, -0.33, fill=col)
    elif kind == "pedikuere":
        curve(lambda t: (0.55 * math.cos(t) + 0.05 * math.cos(t) * math.sin(t), 0.25 + 0.85 * math.sin(t)), 0, 2 * math.pi)
        for (x, y, rr) in [(-0.45, -0.95, 0.2), (-0.05, -1.08, 0.17), (0.28, -1.0, 0.14), (0.52, -0.85, 0.12), (0.7, -0.62, 0.1)]:
            ell(x - rr, y - rr, x + rr, y + rr, fill=col)
    elif kind == "wimpern":
        curve(lambda t: (t, -0.55 * (1 - t * t)), -1.2, 1.2)
        curve(lambda t: (t, 0.45 * (1 - t * t)), -1.2, 1.2)
        ell(-0.38, -0.42, 0.38, 0.34); ell(-0.14, -0.18, 0.14, 0.1, fill=col)
        for i in range(-4, 5):
            t = i * 0.24; y = -0.55 * (1 - t * t); ang = math.atan2(-1, t * 1.3)
            line([(t, y), (t + 0.32 * math.cos(ang), y + 0.32 * math.sin(ang))], int(w * 0.8))
    elif kind == "schneiden":
        ell(-0.85, 0.35, -0.25, 0.95); ell(0.25, 0.35, 0.85, 0.95)
        line([(-0.38, 0.42), (0.75, -1.1)]); line([(0.38, 0.42), (-0.75, -1.1)])
        ell(-0.07, -0.25, 0.07, -0.11, fill=col)
    elif kind == "farbe":
        arc(-0.95, -0.6, 0.95, 1.0, 0, 180); line([(-0.95, 0.2), (0.95, 0.2)])
        line([(0.1, 0.05), (0.95, -1.05)]); g.rounded_rectangle([*P(-0.05, -0.15), *P(0.35, 0.15)], radius=int(u * 0.08), fill=col)
        for (x, y) in [(-0.55, -0.55), (-0.25, -0.85)]:
            g.polygon([P(x, y - 0.22), P(x + 0.12, y), P(x, y + 0.1), P(x - 0.12, y)], fill=col)
    elif kind == "massage":
        ell(-0.95, 0.55, 0.95, 1.05); ell(-0.75, 0.0, 0.75, 0.5); ell(-0.55, -0.5, 0.55, -0.05)
        curve(lambda t: (0.35 + 0.5 * t, -0.65 - 0.5 * math.sin(math.pi * t) - 0.3 * t), 0, 1)
        curve(lambda t: (0.35 + 0.5 * t, -0.65 + 0.25 * math.sin(math.pi * t) - 0.3 * t), 0, 1)
    elif kind == "headspa":
        for a in [-60, -30, 0, 30, 60]:
            th = math.radians(a)
            def petal(t, th=th):
                x = 0.32 * math.sin(t); y = -1.05 * (1 - math.cos(t)) / 2
                return (x * math.cos(th) - y * math.sin(th), 0.5 + x * math.sin(th) + y * math.cos(th))
            curve(petal, 0, 2 * math.pi)
        curve(lambda t: (t, 0.75 + 0.08 * math.sin(t * 6)), -1.05, 1.05)
    elif kind == "gesicht":
        ell(-0.75, -1.0, 0.75, 1.05)
        arc(-0.5, -0.25, -0.1, 0.05, 20, 160); arc(0.1, -0.25, 0.5, 0.05, 20, 160)
        arc(-0.25, 0.25, 0.25, 0.6, 20, 160)
        for (x, y) in [(0.9, -0.85), (-0.95, 0.6)]:
            line([(x - 0.15, y), (x + 0.15, y)], int(w * 0.8)); line([(x, y - 0.15), (x, y + 0.15)], int(w * 0.8))
    elif kind == "brauen":
        curve(lambda t: (t, -0.55 - 0.35 * math.sin((t + 1.1) / 2.2 * math.pi)), -1.1, 1.1, ww=int(w * 2.2))
        curve(lambda t: (t, 0.15 - 0.45 * (1 - (t / 0.95) ** 2)), -0.95, 0.95)
        curve(lambda t: (t, 0.15 + 0.35 * (1 - (t / 0.95) ** 2)), -0.95, 0.95)
        ell(-0.28, -0.25, 0.28, 0.42); ell(-0.1, -0.02, 0.1, 0.18, fill=col)
    L = L.resize((size, size), Image.LANCZOS)
    base.alpha_composite(L, (int(cx - size / 2), int(cy - size / 2)))

def pin(d, x, y, s):
    d.ellipse([x - s, y - s, x + s, y + s], fill=GOLD)
    d.polygon([(x - s * 0.85, y + s * 0.5), (x + s * 0.85, y + s * 0.5), (x, y + s * 2.1)], fill=GOLD)
    d.ellipse([x - s * 0.4, y - s * 0.4, x + s * 0.4, y + s * 0.4], fill=BROWN_D)

def make(c, out):
    img = Image.new("RGB", (W, H), BROWN_D)
    px = img.load()
    for y in range(H):
        for x in range(0, W):
            r = math.hypot((x - W * 0.5) / W, (y - H * 0.38) / H)
            t = max(0, 1 - r * 1.6)
            px[x, y] = tuple(int(BROWN_D[i] + (BROWN[i] - BROWN_D[i]) * t) for i in range(3))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
    rnd = random.Random(c.get("seed", 7))
    for _ in range(26):
        x, y, s = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(20, 90)
        g.ellipse([x - s, y - s, x + s, y + s], fill=GOLD + (rnd.randint(18, 45),))
    glow = glow.filter(ImageFilter.GaussianBlur(18))
    img = Image.alpha_composite(img.convert("RGBA"), glow)
    d = ImageDraw.Draw(img)

    d.rounded_rectangle([40, 40, W - 40, H - 40], radius=36, outline=GOLD + (200,), width=3)

    center(d, 250, "CINDY SALON", sans_b(46), GOLD)
    center(d, 310, "B E A U T Y C A R E", sans(26), GOLD_L)
    d.line([W/2 - 120, 365, W/2 + 120, 365], fill=GOLD, width=2)

    size = 104
    while True:
        ft = serif_it(size)
        tl = wrap(d, c["title"], ft, W - 200)
        if (len(tl) <= 2 and all(d.textlength(l, font=ft) <= W - 200 for l in tl)) or size <= 56: break
        size -= 4
    lh = int(size * 1.18)
    fs = sans(42)
    tg = balanced(d, c.get("tagline", ""), fs, W - 220)
    pts = c.get("points", [])[:3]
    fb = sans(38)
    BOTTOM = 520  # Platz fuer Adresse, Telefon, Zeiten und Website unten
    avail = (H - BOTTOM - 70) - 390
    rest = len(tl) * lh + 26 + 50 + len(tg) * 60 + (40 + len(pts) * 62 if pts else 0) + 60 + 96
    photo = c.get("photo")
    if photo and os.path.exists(photo):
        ph = max(300, min(760, avail - rest - 50))
        pw = W - 160
        src = Image.open(photo).convert("RGB")
        sc = max(pw / src.width, ph / src.height)
        src = src.resize((int(src.width * sc) + 1, int(src.height * sc) + 1), Image.LANCZOS)
        ox, oy = (src.width - pw) // 2, (src.height - ph) // 2
        src = src.crop((ox, oy, ox + pw, oy + ph))
        y = 390 + max(0, (avail - ph - 50 - rest) // 2)
        m = Image.new("L", (pw, ph), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=34, fill=255)
        img.paste(src, (80, y), m)
        d = ImageDraw.Draw(img)
        d.rounded_rectangle([80, y, 80 + pw - 1, y + ph - 1], radius=34, outline=GOLD, width=4)
        y += ph + 50
    else:
        for R in (175, 155, 135, 115, 95, 0):
            icon_h = (2 * R + 50) if R else 0
            if icon_h + rest <= avail: break
        y = 390 + max(0, (avail - icon_h - rest) // 2)
        if R:
            draw_icon(img, c.get("icon", "massage"), W / 2, y + R, R)
            d = ImageDraw.Draw(img)
        y += icon_h
    for ln in tl:
        center(d, y, ln, ft, GOLD_L); y += lh
    y += 30
    d.line([W/2 - 90, y, W/2 - 20, y], fill=GOLD, width=2); d.line([W/2 + 20, y, W/2 + 90, y], fill=GOLD, width=2)
    d.polygon([(W/2, y - 9), (W/2 + 9, y), (W/2, y + 9), (W/2 - 9, y)], fill=GOLD)
    y += 50
    for ln in tg:
        center(d, y, ln, fs, CREAM); y += 60
    if pts:
        y += 40
        mw = max(d.textlength(p, font=fb) for p in pts)
        x0 = (W - mw) / 2 + 18
        for p in pts:
            d.polygon([(x0 - 36, y + 26), (x0 - 28, y + 18), (x0 - 20, y + 26), (x0 - 28, y + 34)], fill=GOLD)
            d.text((x0, y), p, font=fb, fill=GOLD_L); y += 62
    y += 60
    cta = c.get("cta", "Jetzt Termin sichern")
    fc = sans_b(44)
    tw = d.textlength(cta, font=fc)
    d.rounded_rectangle([(W - tw) / 2 - 50, y, (W + tw) / 2 + 50, y + 96], radius=48, fill=GOLD)
    center(d, y + 18, cta, fc, BROWN_D)

    yb = H - BOTTOM
    d.line([W/2 - 200, yb, W/2 + 200, yb], fill=GOLD + (160,), width=2)
    yb += 30
    fa, fab = sans(36), sans_b(42)
    a1 = "Studánecká 438"
    tw = d.textlength(a1, font=fab)
    pin(d, (W - tw) / 2 - 38, yb + 22, 15)
    d.text(((W - tw) / 2 + 4, yb), a1, font=fab, fill=GOLD_L)
    yb += 56
    center(d, yb, "382 73 Vyšší Brod", fa, CREAM); yb += 62
    fi = sans(33)
    center(d, yb, "Tel: +420 732 578 888 · +420 774 181 963", fi, CREAM); yb += 50
    center(d, yb, "Mo – Fr 8:30 – 20:00 · Sa – So 8:00 – 20:00", fi, CREAM); yb += 62
    center(d, yb, "www.cindysalon.at", sans_b(40), GOLD)

    img.convert("RGB").save(out, quality=95)

if __name__ == "__main__":
    make(json.loads(open(sys.argv[1]).read()), sys.argv[2])
