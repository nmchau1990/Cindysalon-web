"""Generate soft royalty-free background music (self-made synthesis).
Usage: python3 music.py <seed> <seconds> out.wav"""
import sys, wave
import numpy as np
SR = 44100
def note(m): return 440.0 * 2 ** ((m - 69) / 12)
PROGS = [
    [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]],   # Cmaj7 Am7 Fmaj7 G
    [[62, 65, 69, 72], [58, 62, 65, 69], [55, 58, 62, 65], [57, 61, 64, 69]],   # Dm7 Bbmaj7 Gm7 A
    [[65, 69, 72, 76], [62, 65, 69, 72], [58, 62, 65, 69], [60, 64, 67, 70]],   # Fmaj7 Dm7 Bbmaj7 C7
    [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 66]],   # Am7 Fmaj7 Cmaj7 G
]
def pad(freqs, dur):
    t = np.arange(int(dur * SR)) / SR; s = np.zeros_like(t)
    for f in freqs:
        for det in (-0.6, 0.6):
            ph = 2 * np.pi * (f + det) * t
            s += np.sin(ph) * 0.5 + np.sin(2 * ph) * 0.12 + np.sin(3 * ph) * 0.04
    env = np.minimum(1, t / 0.8) * np.minimum(1, (dur - t) / 0.8)
    return s * env / len(freqs)
def pluck(f, dur):
    t = np.arange(int(dur * SR)) / SR
    s = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.1 * np.sin(6 * np.pi * f * t))
    return s * np.exp(-t * 3.2) * np.minimum(1, t / 0.005)
def reverb(x, delays=(0.031, 0.047, 0.071, 0.113, 0.171), fb=0.35):
    y = x.copy()
    for d in delays:
        n = int(d * SR); z = np.zeros_like(x); z[n:] = x[:-n] * fb; y += z
    return y
def main(seed, secs, out):
    rng = np.random.default_rng(seed)
    prog = PROGS[seed % len(PROGS)]; bpm = [72, 80, 76, 84][seed % 4]; beat = 60 / bpm
    bar = beat * 4; N = int(secs * SR) + SR
    L = np.zeros(N); R = np.zeros(N)
    t0, i = 0.0, 0
    while t0 < secs:
        ch = prog[i % 4]; s0 = int(t0 * SR)
        p = pad([note(m) for m in ch], bar + 0.6) * 0.35
        e = min(N, s0 + len(p)); L[s0:e] += p[:e - s0]; R[s0:e] += p[:e - s0]
        bass = pluck(note(ch[0] - 24), bar) * 0.35
        e = min(N, s0 + len(bass)); L[s0:e] += bass[:e - s0]; R[s0:e] += bass[:e - s0]
        pat = rng.permutation([0, 1, 2, 3, 2, 1, 3, 2])
        for k in range(8):
            ts = t0 + k * beat / 2
            if ts >= secs: break
            m = ch[pat[k]] + 12 + (12 if rng.random() < 0.25 else 0)
            pl = pluck(note(m), 1.6) * (0.22 + 0.06 * rng.random())
            s1 = int(ts * SR); e = min(N, s1 + len(pl)); pan = 0.3 + 0.4 * rng.random()
            L[s1:e] += pl[:e - s1] * (1 - pan); R[s1:e] += pl[:e - s1] * pan
        t0 += bar; i += 1
    L, R = reverb(L), reverb(R[::-1])[::-1] * 0.5 + reverb(R) * 0.5
    st = np.stack([L, R], 1)[: int(secs * SR)]
    tt = np.arange(len(st)) / SR
    st *= (np.minimum(1, tt / 1.5) * np.minimum(1, (secs - tt) / 2.0))[:, None]
    st = st / (np.abs(st).max() + 1e-9) * 0.8
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())
if __name__ == "__main__":
    main(int(sys.argv[1]), float(sys.argv[2]), sys.argv[3])
