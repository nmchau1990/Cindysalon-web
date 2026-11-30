"""Add German voice-over (Piper TTS) + self-made background music to a 30s reel.
Usage: python3 sound.py reel.mp4 voice.txt <seed> out.mp4
Needs: pip install piper-tts ; voice model next to this file: voice/de_DE-mls-medium.onnx (+ .json), speaker 12 (chosen by owner)"""
import sys, os, subprocess, json
HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(HERE, "voice", "de_DE-mls-medium.onnx")
SPEAKER = "12"
def dur(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                capture_output=True, text=True).stdout.strip())
def tts(text, out, scale):
    cfg = MODEL + ".json"
    subprocess.run([sys.executable, "-m", "piper", "-m", MODEL, "-c", cfg, "-s", SPEAKER, "--length-scale", str(scale), "-f", out],
                   input=text.encode(), check=True, capture_output=True)
def main(video, txt, seed, out):
    text = open(txt, encoding="utf-8").read().strip()
    # Piper reads Czech place names badly: speak "Vyšší Brod" as "Wischi Brod"
    text = text.replace("Vyšší Brod", "Wischi Brod").replace("Vyssi Brod", "Wischi Brod")
    vd = dur(video); limit = vd - 2.5
    scale = 1.0
    for _ in range(6):
        tts(text, "vo.wav", scale)
        if dur("vo.wav") <= limit: break
        scale = round(scale * 0.92, 3)
    if dur("vo.wav") > limit:
        sys.exit(f"voice-over too long ({dur('vo.wav'):.1f}s > {limit:.1f}s): shorten the text")
    subprocess.run([sys.executable, os.path.join(HERE, "music.py"), str(seed), f"{vd:.2f}", "music.wav"], check=True)
    fc = ("[1:a]aresample=44100,aformat=channel_layouts=stereo,adelay=1200|1200,volume=1.6,apad,asplit=2[vo1][vo2];"
          "[2:a]volume=0.32[mu];"
          "[mu][vo1]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=400[duck];"
          "[duck][vo2]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-i", "vo.wav", "-i", "music.wav", "-filter_complex", fc,
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", f"{vd:.2f}",
                    "-movflags", "+faststart", out], check=True)
if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4])
