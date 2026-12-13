"""Short viral-style reel (TikTok look): fast cuts, big hook text in a white box at the top,
optional label per slide, small logo, end card, self-made music.
Usage: python3 viral.py spec.json out.mp4
spec: {"slides":[{"media":"a.jpg|b.mp4","text":"big top text","sec":2.5}, ...],
       "logo":"logo.png", "seed":3, "end":true}
"""
import json, sys, os, subprocess
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import reel  # reuse W, H, FPS, fonts, clip_frames, end_card
W, H, FPS = reel.W, reel.H, reel.FPS
PINK = reel.PINK

import unicodedata, re
def clean(t):
    t=''.join(ch for ch in (t or '') if unicodedata.category(ch)[0] in 'LNPZ' and ord(ch)<0x2000 or ch in '–—…’“”„')
    return re.sub(r'\s+',' ',t).strip()
def top_box(text, logo):
    text = clean(text)
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    if text:
        f = reel.F("Poppins-Bold.ttf", 66); lines = reel.wrap(d, text, f, W - 200)
        lh = 86; bh = len(lines) * lh + 50; y0 = 300
        bw = max(d.textlength(l, font=f) for l in lines) + 90; x0 = (W - bw) / 2
        d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=34, fill=(255, 255, 255, 242))
        y = y0 + 22
        for ln in lines:
            tw = d.textlength(ln, font=f); d.text(((W - tw) / 2, y), ln, font=f, fill=(20, 20, 20)); y += lh
    # small logo bottom
    lg = Image.open(logo).convert("RGBA"); lh2 = 96; lg = lg.resize((int(lg.width * lh2 / lg.height), lh2), Image.LANCZOS)
    pw, ph = lg.width + 44, lh2 + 24; x1 = (W - pw) // 2; y1 = H - 300
    d.rounded_rectangle([x1, y1, x1 + pw, y1 + ph], radius=26, fill=(255, 255, 255, 225))
    L.alpha_composite(lg, (x1 + 22, y1 + 12))
    return L

def main(spec, out):
    s = json.load(open(spec)); logo = s.get("logo", os.path.join(HERE, "logo.png"))
    silent = out + ".silent.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p", silent]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    fade = 6; tail = []; total = 0
    for i, sl in enumerate(s["slides"]):
        n = int(sl.get("sec", 2.6) * FPS) + fade
        ov = top_box(sl.get("text", ""), logo); newtail = []
        for k, fr in enumerate(reel.clip_frames(sl["media"], n, i)):
            im = Image.fromarray(fr).convert("RGBA"); im.alpha_composite(ov); a = np.asarray(im.convert("RGB"))
            if k < len(tail):
                al = (k + 1) / (len(tail) + 1); a = (tail[k] * (1 - al) + a * al).astype(np.uint8)
            if k >= n - fade: newtail.append(a)
            else: pr.stdin.write(np.ascontiguousarray(a).tobytes()); total += 1
        tail = newtail
    if s.get("end", True):
        ends = reel.end_card(logo)
        for k in range(int(3.5 * FPS)):
            a = ends
            if k < len(tail):
                al = (k + 1) / (len(tail) + 1); a = (tail[k] * (1 - al) + ends * al).astype(np.uint8)
            pr.stdin.write(np.ascontiguousarray(a).tobytes()); total += 1
    pr.stdin.close(); pr.wait()
    if pr.returncode: sys.exit("ffmpeg failed")
    dur = total / FPS
    subprocess.run([sys.executable, os.path.join(HERE, "music.py"), str(s.get("seed", 1)), f"{dur:.2f}", out + ".music.wav"], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", out + ".music.wav", "-filter_complex",
                    f"[1:a]volume=0.55,afade=t=out:st={max(0, dur - 1.5):.2f}:d=1.5[a]", "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out], check=True)
    os.remove(silent); os.remove(out + ".music.wav")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
