// Động cơ âm thanh: micro → NoteDetector, Web MIDI, tiếng đàn tổng hợp, và "bus" nốt chung.
// Mọi nguồn (chuột/cảm ứng, bàn phím máy tính, MIDI, micro) đều đi qua emitNote().
import { DEFAULT_DETECTOR, NoteDetector, rms } from './pitch'
import { ChordWatcher } from './chord'
import { midiToFreq } from './notes'

export type NoteSource = 'screen' | 'keyboard' | 'midi' | 'mic'
export interface NoteEvent { midi: number; source: NoteSource; time: number }
type Listener = (e: NoteEvent) => void

const listeners = new Set<Listener>()
// Hợp âm nhận qua micro (chỉ chạy khi bài đang chờ hợp âm)
const chordWatcher = new ChordWatcher()
const chordListeners = new Set<(pcs: number[]) => void>()
let chordTarget: number[] | null = null
export function setChordTarget(pcs: number[] | null) { chordTarget = pcs; chordWatcher.setTarget(pcs) }
export function onChord(fn: (pcs: number[]) => void) { chordListeners.add(fn); return () => { chordListeners.delete(fn) } }
export function onNote(fn: Listener) { listeners.add(fn); return () => { listeners.delete(fn) } }
export function emitNote(midi: number, source: NoteSource) {
  const e = { midi, source, time: performance.now() }
  listeners.forEach(l => l(e))
}

// ---------- AudioContext dùng chung ----------
let ctx: AudioContext | null = null
export function audioCtx(): AudioContext {
  if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

// ---------- Tiếng đàn (tổng hợp, không cần file mẫu) ----------
let master: GainNode | null = null
// Nốt app vừa tự phát ra → micro bỏ qua (tránh tự nghe tiếng loa của chính mình)
const selfPlayed = new Map<number, number>()
export function playTone(midi: number, duration = 0.9, velocity = 0.8, exactOnly = false) {
  const ac = audioCtx()
  selfPlayed.set(exactOnly ? -1000 - midi : midi, performance.now() + (duration + 0.6) * 1000)
  if (!master) { master = ac.createGain(); master.gain.value = 0.35; master.connect(ac.destination) }
  const t = ac.currentTime
  const f = midiToFreq(midi)
  const out = ac.createGain()
  out.gain.setValueAtTime(0, t)
  out.gain.linearRampToValueAtTime(velocity, t + 0.005)
  out.gain.exponentialRampToValueAtTime(velocity * 0.35, t + 0.25)
  out.gain.exponentialRampToValueAtTime(0.0001, t + duration + 0.6)
  const lp = ac.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.setValueAtTime(Math.min(12000, f * 10), t)
  lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t + duration)
  out.connect(lp).connect(master)
  // hoạ âm giảm dần, hơi lệch để nghe "ấm" hơn
  const partials: [number, number, OscillatorType][] = [[1, 1, 'triangle'], [2, 0.35, 'sine'], [3, 0.15, 'sine'], [4, 0.08, 'sine']]
  for (const [h, a, type] of partials) {
    const o = ac.createOscillator()
    o.type = type
    o.frequency.value = f * h * Math.sqrt(1 + 0.0003 * h * h)
    const g = ac.createGain()
    g.gain.value = a
    o.connect(g).connect(out)
    o.start(t)
    o.stop(t + duration + 0.7)
  }
}

// ---------- Micro ----------
export type MicState = 'off' | 'starting' | 'on' | 'denied' | 'unsupported' | 'error'
let micStream: MediaStream | null = null
let micTimer: number | null = null
let detector = new NoteDetector()
let micLevelCb: ((rms: number) => void) | null = null
let minRms = DEFAULT_DETECTOR.minRms
export function onMicLevel(cb: ((rms: number) => void) | null) { micLevelCb = cb }
let tuneCents = 0
export function setTuning(cents: number) { tuneCents = Math.max(-80, Math.min(80, cents)); detector.setTuning(tuneCents) }
/** cao độ thô từng khung (dùng cho bước dò lệch tông) */
let rawPitchCb: ((midiFloat: number | null, rms: number) => void) | null = null
export function onRawPitch(cb: typeof rawPitchCb) { rawPitchCb = cb }
/** đặt thẳng ngưỡng âm lượng (từ bước đo tiếng ồn phòng) */
export function setMicThreshold(v: number) { minRms = Math.max(0.003, Math.min(0.05, v)); detector.setSensitivity(minRms) }
export function setMicSensitivity(level: number) {
  // level 1 (ít nhạy) … 5 (rất nhạy) → ngưỡng âm lượng
  const map = [0.04, 0.025, 0.012, 0.007, 0.004]
  minRms = map[Math.max(0, Math.min(4, level - 1))] ?? DEFAULT_DETECTOR.minRms
  detector.setSensitivity(minRms)
}

export async function startMic(): Promise<MicState> {
  if (!navigator.mediaDevices?.getUserMedia) return 'unsupported'
  if (micStream) return 'on'
  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    })
  } catch (e) {
    const name = (e as { name?: string })?.name
    return name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'error'
  }
  const ac = audioCtx()
  const src = ac.createMediaStreamSource(micStream)
  const an = ac.createAnalyser()
  an.fftSize = 2048
  src.connect(an)
  const big = ac.createAnalyser()
  big.fftSize = 8192
  src.connect(big)
  const buf = new Float32Array(an.fftSize)
  const bigBuf = new Float32Array(big.fftSize)
  detector = new NoteDetector()
  detector.setSensitivity(minRms)
  detector.setTuning(tuneCents)
  // ~43 khung/giây (mỗi 23 ms), cửa sổ 2048 mẫu chồng lên nhau
  micTimer = window.setInterval(() => {
    an.getFloatTimeDomainData(buf)
    if (micLevelCb) {
      let s = 0
      for (let i = 0; i < buf.length; i += 4) s += buf[i] * buf[i]
      micLevelCb(Math.sqrt(s / (buf.length / 4)))
    }
    if (chordTarget) {
      big.getFloatTimeDomainData(bigBuf)
      if (chordWatcher.push(bigBuf, ac.sampleRate, rms(buf), minRms)) { const pcs = chordTarget; chordListeners.forEach(l => l(pcs)) }
    }
    const midi = detector.push(buf, ac.sampleRate)
    if (rawPitchCb) rawPitchCb(detector.lastMidiFloat, rms(buf))
    if (midi !== null) {
      const until = Math.max(selfPlayed.get(midi) ?? 0, selfPlayed.get(midi - 12) ?? 0, selfPlayed.get(midi + 12) ?? 0, selfPlayed.get(-1000 - midi) ?? 0)
      if (performance.now() > until) emitNote(midi, 'mic')
    }
  }, 23)
  return 'on'
}

export function stopMic() {
  if (micTimer !== null) clearInterval(micTimer)
  micTimer = null
  micStream?.getTracks().forEach(t => t.stop())
  micStream = null
  detector.reset()
}
export const micActive = () => micStream !== null

// ---------- Web MIDI ----------
export type MidiState = 'unsupported' | 'denied' | 'no-device' | 'connected'
let midiAccess: MIDIAccess | null = null
export async function startMidi(onChange?: (s: MidiState, names: string[]) => void): Promise<MidiState> {
  if (!('requestMIDIAccess' in navigator)) return 'unsupported'
  try { midiAccess = await navigator.requestMIDIAccess() } catch { return 'denied' }
  const bind = () => {
    const names: string[] = []
    midiAccess!.inputs.forEach(input => {
      names.push(input.name ?? 'MIDI')
      input.onmidimessage = (m: MIDIMessageEvent) => {
        const d = m.data
        if (!d || d.length < 3) return
        const cmd = d[0] & 0xf0
        if (cmd === 0x90 && d[2] > 0) emitNote(d[1], 'midi')
      }
    })
    const s: MidiState = names.length ? 'connected' : 'no-device'
    onChange?.(s, names)
    return s
  }
  midiAccess.onstatechange = () => { bind() }
  return bind()
}

// ---------- Bàn phím máy tính: hàng A S D F G H J K = C4…C5, W E T Y U = phím đen ----------
const KEYMAP: Record<string, number> = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72, o: 73, l: 74 }
export function bindComputerKeyboard(shift: () => number) {
  const down = (ev: KeyboardEvent) => {
    if (ev.repeat || ev.metaKey || ev.ctrlKey || ev.altKey) return
    const tag = (ev.target as HTMLElement)?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    const m = KEYMAP[ev.key.toLowerCase()]
    if (m !== undefined) { const midi = m + shift(); playTone(midi); emitNote(midi, 'keyboard') }
  }
  window.addEventListener('keydown', down)
  return () => window.removeEventListener('keydown', down)
}

// ---------- Tiếng gõ nhịp (tiếng "tách" không có cao độ rõ → micro không nhầm thành nốt) ----------
let noiseBuf: AudioBuffer | null = null
export function playClick(accent = false) {
  const ac = audioCtx()
  if (!noiseBuf) {
    noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.03), ac.sampleRate)
    const d = noiseBuf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3)
  }
  const src = ac.createBufferSource()
  src.buffer = noiseBuf
  const hp = ac.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = accent ? 2500 : 4000
  const g = ac.createGain()
  g.gain.value = accent ? 0.9 : 0.5
  src.connect(hp).connect(g).connect(ac.destination)
  src.start()
}
