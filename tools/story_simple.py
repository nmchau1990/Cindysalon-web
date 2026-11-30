import sys
from PIL import Image, ImageDraw, ImageFont
# Story-Bild 1080x1920: Foto + Servicename + Salon-Infos + Website.
# Usage: python3 story_simple.py photo.jpg "<Servicename>" story.jpg
W, H = 1080, 1920
GOLD = (222, 184, 110); CREAM = (250, 244, 232); DARK = (34, 19, 11)
DV = "/usr/share/fonts/truetype/dejavu/"
def F(n, s): return ImageFont.truetype(DV + n, s)
def make(photo, service, out):
    src = Image.open(photo).convert("RGB")
    sc = max(W / src.width, H / src.height)
    src = src.resize((int(src.width * sc) + 1, int(src.height * sc) + 1), Image.LANCZOS)
    ox, oy = (src.width - W) // 2, (src.height - H) // 2
    img = src.crop((ox, oy, ox + W, oy + H)).convert("RGBA")
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(g)
    for y in range(1000, H):
        a = int(min(235, (y - 1000) / 300 * 235)); d.line([(0, y), (W, y)], fill=DARK + (a,))
    img = Image.alpha_composite(img, g); d = ImageDraw.Draw(img)
    fs = F("DejaVuSans-Bold.ttf", 46); tw = d.textlength(service, font=fs)
    d.rounded_rectangle([(W - tw) / 2 - 40, 270, (W + tw) / 2 + 40, 270 + 80], radius=40, fill=DARK + (215,), outline=GOLD, width=3)
    d.text(((W - tw) / 2, 285), service, font=fs, fill=GOLD)
    def c(y, t, f, fill):
        d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=fill)
    y = 1260
    c(y, "CindySalon BeautyCare", F("DejaVuSerif-BoldItalic.ttf", 64), GOLD); y += 92
    c(y, "Ohne Termin – einfach vorbeikommen!", F("DejaVuSans-Bold.ttf", 38), CREAM); y += 70
    d.line([W / 2 - 160, y, W / 2 + 160, y], fill=GOLD, width=2); y += 26
    f = F("DejaVuSans.ttf", 36)
    c(y, "Studánecká 438, 382 73 Vyšší Brod", f, CREAM); y += 54
    c(y, "☎ +420 732 578 888 · +420 774 181 963", f, CREAM); y += 54
    c(y, "Mo–Fr 8:30–20:00 · Sa–So 8:00–20:00", f, CREAM); y += 64
    c(y, "www.cindysalon.at", F("DejaVuSans-Bold.ttf", 44), GOLD)
    img.convert("RGB").save(out, quality=90)
if __name__ == "__main__": make(sys.argv[1], sys.argv[2], sys.argv[3])
