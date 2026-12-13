"""Upbeat TikTok-style pop/house beat (self-made, royalty-free).
Usage: python3 beat.py <seed> <seconds> out.wav"""
import sys, wave
import numpy as np
SR = 44100
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
PROGS = [  # catchy 4-chord loops (minor-ish pop)
    [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],   # Am F C G
    [[50, 53, 57], [58, 62, 65], [53, 57, 60], [48, 52, 55]],   # Dm Bb F C
    [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],   # Em C G D
    [[53, 57, 60], [55, 59, 62], [57, 60, 64], [52, 55, 59]],   # F G Am Em
]
def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def kick(n=int(0.35 * SR)):
    t = np.arange(n) / SR; f = 48 + 110 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.tanh(2.2 * np.sin(ph) * np.exp(-t * 7))
def noise_hit(rng, n, d, hp=True):
    x = rng.standard_normal(n)
    if hp: x = np.diff(np.concatenate([[0], x]))
    return x * env(n, 0.001, d)
def saw(f, n):
    t = np.arange(n) / SR; ph = (f * t) % 1.0
    return 2 * ph - 1
def supersaw(freqs, n):
    s = np.zeros(n)
    for f in freqs:
        for det in (-0.12, 0, 0.12):
            s += saw(f * 2 ** (det / 12), n)
    # simple one-pole lowpass for warmth
    from scipy.signal import lfilter
    y = lfilter([0.18], [1, -0.82], s)
    return y / (len(freqs) * 3)
def add(buf, x, pos, g=1.0):
    if pos >= len(buf): return
    e = min(len(buf), pos + len(x)); buf[pos:e] += x[:e - pos] * g
def main(seed, secs, out):
    rng = np.random.default_rng(seed)
    prog = PROGS[seed % len(PROGS)]; bpm = [122, 118, 124, 120][seed % 4]
    beat = 60 / bpm; bar = 4 * beat; N = int((secs + 1) * SR)
    drums = np.zeros(N); music = np.zeros(N); duck = np.ones(N)
    K = kick(); clap = None
    nb = int(secs / beat) + 2
    # pump curve for sidechain
    pn = int(beat * SR); pump = 0.25 + 0.75 * np.minimum(1, (np.arange(pn) / SR) / (beat * 0.6))
    intro_beats = 4  # 1 bar teaser without kick
    for b in range(nb):
        p = int(b * beat * SR)
        if b >= intro_beats:
            add(drums, K, p, 0.9); duck[p:p + pn] = np.minimum(duck[p:p + pn], pump[:max(0, min(pn, N - p))])
            if b % 2 == 1:
                c = sum(noise_hit(rng, int(0.18 * SR), 0.05) for _ in range(1)) * 0.5
                add(drums, c, p, 0.55); add(drums, c, p + int(0.012 * SR), 0.3)
        # off-beat open hat
        add(drums, noise_hit(rng, int(0.12 * SR), 0.035), p + int(beat / 2 * SR), 0.22)
        # 16th closed hats
        for k in (1, 3):
            add(drums, noise_hit(rng, int(0.04 * SR), 0.01), p + int(k * beat / 4 * SR), 0.10)
    nbar = int(secs / bar) + 2
    for i in range(nbar):
        ch = prog[i % 4]; p = int(i * bar * SR)
        # offbeat chord stabs (8ths)
        stab = supersaw([hz(m + 12) for m in ch], int(beat * 0.45 * SR)) * env(int(beat * 0.45 * SR), 0.003, 0.12)
        for k in range(8):
            if k % 2 == 1 or i % 2 == 1 and k in (0, 3):
                add(music, stab, p + int(k * beat / 2 * SR), 0.9)
        # bass: root on offbeats
        bn = int(beat * 0.4 * SR); t = np.arange(bn) / SR
        bass = (np.sin(2 * np.pi * hz(ch[0] - 24) * t) + 0.35 * np.sign(np.sin(2 * np.pi * hz(ch[0] - 24) * t))) * env(bn, 0.004, 0.18)
        for k in range(4):
            add(music, bass, p + int((k + 0.5) * beat * SR), 0.55)
        # pluck arpeggio hook (16ths, pentatonic-ish from chord)
        notes = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[1] + 24 + 12 * (i % 2)]
        an = int(beat / 4 * SR * 0.9); ta = np.arange(an) / SR
        for k in range(16):
            if rng.random() < 0.7:
                f = hz(notes[k % 4]); s = (np.sin(2 * np.pi * f * ta) + 0.4 * np.sin(4 * np.pi * f * ta)) * env(an, 0.002, 0.07)
                add(music, s, p + int(k * beat / 4 * SR), 0.16)
    mix = drums + music * duck
    # simple stereo delay on music
    d = int(beat * 0.75 * SR); Rch = mix.copy(); Rch[d:] += music[:-d] * 0.18; Lch = mix
    fade_in = np.minimum(1, np.arange(N) / (0.3 * SR))
    Lch, Rch = Lch * fade_in, Rch * fade_in
    m = max(np.abs(Lch).max(), np.abs(Rch).max()) or 1
    Lch = np.tanh(1.3 * Lch / m) * 0.85; Rch = np.tanh(1.3 * Rch / m) * 0.85
    n = int(secs * SR); st = np.stack([Lch[:n], Rch[:n]], 1)
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())
if __name__ == "__main__":
    main(int(sys.argv[1]), float(sys.argv[2]), sys.argv[3])
