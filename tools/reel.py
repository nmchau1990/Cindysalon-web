import json, sys, subprocess, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
# python3 reel.py spec.json out.mp4
# spec: {"media":[5 paths: .mp4 clips or .jpg photos], "captions":[5 short German lines], "logo":"logo.png"}
W, H, FPS = 1080, 1920, 30
SLIDE, FADE, END = 5.0, 0.6, 5.0
NAVY = (29, 44, 68); PINK = (217, 104, 138); CREAM = (250, 245, 239)
GF = "/usr/share/fonts/truetype/google-fonts/"
def F(n, s):
    for p in (GF + n, "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(p, s)
        except Exception: pass
def wrap(d, t, f, mw):
    out, cur = [], ""
    for w in t.split():
        x = (cur + " " + w).strip()
        if d.textlength(x, font=f) <= mw: cur = x
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out
def cover(img, w, h):
    s = max(w / img.width, h / img.height)
    img = img.resize((math.ceil(img.width * s), math.ceil(img.height * s)), Image.LANCZOS)
    x, y = (img.width - w) // 2, (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))
def overlay(logo, text):
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for y in range(1250, H):
        d.line([(0, y), (W, y)], fill=(15, 22, 36, int(min(200, (y - 1250) / 420 * 200))))
    f = F("Poppins-Bold.ttf", 64); lines = wrap(d, text, f, W - 160); y = 1560 - len(lines) * 41
    for ln in lines:
        tw = d.textlength(ln, font=f)
        d.text(((W - tw) / 2 + 3, y + 3), ln, font=f, fill=(0, 0, 0, 160)); d.text(((W - tw) / 2, y), ln, font=f, fill=CREAM); y += 82
    if lines: d.rounded_rectangle([W / 2 - 60, y + 20, W / 2 + 60, y + 28], radius=4, fill=PINK)
    lg = Image.open(logo).convert("RGBA"); lh = 150; lg = lg.resize((int(lg.width * lh / lg.height), lh), Image.LANCZOS)
    pw, ph = lg.width + 70, lh + 36; x0 = (W - pw) // 2
    d.rounded_rectangle([x0, 110, x0 + pw, 110 + ph], radius=36, fill=(255, 255, 255, 235))
    L.alpha_composite(lg, (x0 + 35, 128))
    return L
def end_card(logo):
    img = Image.new("RGBA", (W, H), NAVY + (255,)); d = ImageDraw.Draw(img)
    lg = Image.open(logo).convert("RGBA"); lw = 620; lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    cw, ch = lw + 120, lg.height + 100; x0 = (W - cw) // 2
    d.rounded_rectangle([x0, 300, x0 + cw, 300 + ch], radius=50, fill=(255, 255, 255, 255)); img.alpha_composite(lg, (x0 + 60, 350))
    y = 300 + ch + 90
    for t, f, c, g in [("Ohne Termin – einfach vorbeikommen!", F("Poppins-Bold.ttf", 46), PINK, 110),
                       ("Studánecká 438 · 382 73 Vyšší Brod", F("Poppins-Regular.ttf", 44), CREAM, 70),
                       ("+420 732 578 888 · +420 774 181 963", F("Poppins-Regular.ttf", 44), CREAM, 70),
                       ("Mo–Fr 8:30–20:00 · Sa–So 8:00–20:00", F("Poppins-Regular.ttf", 44), CREAM, 110),
                       ("cindysalon.at", F("Poppins-Bold.ttf", 60), CREAM, 0)]:
        d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=c); y += g
    return np.asarray(img.convert("RGB"))
def clip_frames(path, n, idx):
    if path.lower().endswith((".mp4", ".mov", ".webm")):
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                                   capture_output=True, text=True).stdout.strip() or 0)
        ss = max(0.0, min(dur * 0.15, dur - n / FPS - 0.2))
        p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", f"{ss:.2f}", "-i", path, "-an", "-vf",
            f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS}", "-frames:v", str(n),
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
        got, last = 0, None
        while got < n:
            b = p.stdout.read(W * H * 3)
            if len(b) < W * H * 3: break
            last = np.frombuffer(b, np.uint8).reshape(H, W, 3); got += 1; yield last
        p.stdout.close(); p.wait()
        if last is None: raise SystemExit(f"cannot read {path}")
        for _ in range(n - got): yield last  # clip too short: hold last frame
    else:
        big = cover(Image.open(path).convert("RGB"), int(W * 1.12), int(H * 1.12)); bw, bh = big.size
        for k in range(n):
            pr = k / max(1, n - 1); z = 1.0 + 0.1 * (pr if idx % 2 == 0 else 1 - pr)
            cw, ch = int(W * 1.12 / z), int(H * 1.12 / z)
            dx = int((bw - cw) * (0.5 + 0.3 * (pr - 0.5) * (1 if idx % 3 else -1))); dy = (bh - ch) // 2
            yield np.asarray(big.crop((dx, dy, dx + cw, dy + ch)).resize((W, H), Image.BILINEAR))
def main(spec, out):
    s = json.load(open(spec)); media = s["media"][:5]; caps = s["captions"]; logo = s.get("logo", "logo.png")
    per = int((SLIDE + FADE) * FPS); fade = int(FADE * FPS)
    ends = end_card(logo)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-shortest", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23",
           "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    tail = []
    for i, m in enumerate(media):
        ov = overlay(logo, caps[i] if i < len(caps) else "")
        newtail = []
        for k, fr in enumerate(clip_frames(m, per, i)):
            im = Image.fromarray(fr).convert("RGBA"); im.alpha_composite(ov); a = np.asarray(im.convert("RGB"))
            if k < len(tail):
                al = (k + 1) / (len(tail) + 1); a = (tail[k] * (1 - al) + a * al).astype(np.uint8)
            if k >= per - fade: newtail.append(a)
            else: pr.stdin.write(np.ascontiguousarray(a).tobytes())
        tail = newtail
    for k in range(int(END * FPS)):
        a = ends
        if k < len(tail):
            al = (k + 1) / (len(tail) + 1); a = (tail[k] * (1 - al) + ends * al).astype(np.uint8)
        pr.stdin.write(np.ascontiguousarray(a).tobytes())
    pr.stdin.close(); pr.wait()
    if pr.returncode: sys.exit("ffmpeg failed")
if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
