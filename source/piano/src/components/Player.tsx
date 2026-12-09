// Màn luyện 1 bước – lấy cảm hứng từ các app piano phổ biến:
// • Chờ nốt đúng (Simply Piano) · Theo nhịp có gõ nhịp + nhạc đệm (Simply Piano)
// • Nốt chạy màu (Yousician/Synthesia) hoặc khuông nhạc · Luyện từng đoạn + lặp lại (Flowkey)
// • Hợp âm: micro (chroma) / MIDI / màn hình.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { NoteItem, PlayStep } from '../content/types'
import { onChord, onNote, playClick, playTone, setChordTarget, type NoteEvent } from '../audio/engine'
import { backingEvents, playBacking } from '../audio/backing'
import { noteName, pc, type NoteNaming } from '../audio/notes'
import { chordPcs, GOOD_MS, TempoSession, topMistakes, totalMs, WaitSession, type StepResult } from '../engine/scoring'
import { addPracticeSeconds, recordStep, setState, useStore } from '../store/progress'
import { tr, UI, V } from '../i18n'
import { Piano, type KeyFlash, type KeyMark } from './Piano'
import { Staff, type NoteState } from './Staff'
import { NoteHighway } from './NoteHighway'
import { InputBar, useInputs } from './InputBar'
import { Stars } from './ui'
import { BiText, Mascot, noteColor } from './kid'
import { connectMidi, toggleMic } from './InputBar'
import { getDevice } from '../store/device'

type Phase = 'ready' | 'countin' | 'play' | 'result'
interface Props {
  step: PlayStep
  itemId: string
  lessonId: string | null
  stepIndex: number
  onNext?: () => void
  nextLabel?: string
}

export function Player({ step: fullStep, itemId, lessonId, stepIndex, onNext, nextLabel }: Props) {
  const { settings } = useStore()
  const { mic } = useInputs()
  const [section, setSection] = useState(-1)
  const step: PlayStep = useMemo(() => {
    if (section < 0 || !fullStep.sections) return fullStep
    const bounds = [0, ...fullStep.sections, fullStep.notes.length]
    return { ...fullStep, notes: fullStep.notes.slice(bounds[section], bounds[section + 1]), backing: undefined }
  }, [fullStep, section])
  const canTempo = !!step.bpm
  const [mode, setMode] = useState<'wait' | 'tempo'>(step.tempoOnly ? 'tempo' : 'wait')
  const [speed, setSpeed] = useState<0.5 | 0.75 | 1>(1)
  const [metronome, setMetronome] = useState(true)
  const [loop, setLoop] = useState(false)
  const [phase, setPhase] = useState<Phase>(step.tempoOnly ? 'ready' : 'play')
  const [states, setStates] = useState<NoteState[]>(() => step.notes.map((_, i) => (i === 0 ? 'current' : null)))
  const [flash, setFlash] = useState<{ midi: number; kind: KeyFlash; id: number } | null>(null)
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null)
  const [cursorBeat, setCursorBeat] = useState<number | null>(null)
  const [countIn, setCountIn] = useState(0)
  const [result, setResult] = useState<(StepResult & { xp: number }) | null>(null)
  const [fails, setFails] = useState(0)
  const [run, setRun] = useState(0)

  const wait = useRef<WaitSession | null>(null)
  const tempo = useRef<TempoSession | null>(null)
  const t0 = useRef(0)
  const started = useRef(performance.now())
  const sources = useRef(new Set<string>())
  const flashId = useRef(0)
  const loopRef = useRef(loop)
  loopRef.current = loop
  const meter = step.meter ?? 4
  const bpm = (step.bpm ?? 80) * speed
  const beatMs = 60000 / bpm
  const starts = useMemo(() => { let t = 0; return step.notes.map(n => { const s = t; t += n.beats; return s }) }, [step])
  const backingOn = settings.accompaniment && !!step.backing && mic !== 'on'

  const doFlash = (midi: number, kind: KeyFlash) => setFlash({ midi, kind, id: ++flashId.current })

  const finish = useCallback((r: StepResult, m: 'wait' | 'tempo') => {
    const dur = (performance.now() - started.current) / 1000
    addPracticeSeconds(dur)
    const input = sources.current.size > 1 ? 'mixed' : ([...sources.current][0] ?? 'screen')
    const xp = recordStep(itemId + (section >= 0 ? `@${section}` : ''), section >= 0 ? null : lessonId, stepIndex, r, m, input, dur)
    if (r.stars === 0) setFails(f => f + 1)
    setResult({ ...r, xp })
    setPhase('result')
    setCursorBeat(null)
  }, [itemId, lessonId, stepIndex, section])

  const reset = useCallback((m: 'wait' | 'tempo' = mode) => {
    setResult(null); setMsg(null); setCursorBeat(null)
    sources.current = new Set()
    started.current = performance.now()
    setStates(step.notes.map((_, i) => (m === 'wait' && i === 0 ? 'current' : null)))
    tempo.current = null
    if (m === 'wait') { wait.current = new WaitSession(step.notes, step.anyOctave); setPhase('play') }
    else { wait.current = null; setPhase('ready') }
  }, [mode, step])

  useEffect(() => { reset(mode) }, [step]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { tempo.current = null; setChordTarget(null) }, [])
  // đàn thật: tự bật micro / MIDI khi vào bài (không cần bấm)
  const { midi: midiState } = useInputs()
  useEffect(() => {
    const d = getDevice()
    if (d.input === 'mic' && mic === 'off') void toggleMic()
    if (d.input === 'midi' && midiState.state === 'off') void connectMidi()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const startTempo = useCallback(() => {
    tempo.current = new TempoSession(step.notes, bpm, step.anyOctave)
    sources.current = new Set()
    started.current = performance.now()
    t0.current = performance.now() + meter * beatMs + 300
    setStates(step.notes.map(() => null))
    setResult(null); setMsg(null)
    setPhase('countin')
    setRun(x => x + 1)
  }, [step, bpm, meter, beatMs])

  // ---------- vòng lặp theo nhịp ----------
  useEffect(() => {
    if (mode !== 'tempo' || !tempo.current || run === 0) return
    const sess = tempo.current
    const total = totalMs(step.notes, bpm)
    const back = backingOn ? backingEvents(step.backing!, meter) : []
    let bi = 0
    let lastBeat = -99
    let raf = 0
    let switched = false
    const loopFn = () => {
      if (tempo.current !== sess) return
      const t = performance.now() - t0.current
      const beat = Math.floor(t / beatMs)
      if (beat !== lastBeat && t > -meter * beatMs - 50) {
        lastBeat = beat
        if (t < 0) { setCountIn(-beat); playClick(beat === -meter) }
        else if (metronome && t < total) playClick(beat % meter === 0)
      }
      while (bi < back.length && back[bi].at * beatMs <= t + 15) { if (t < total) playBacking(back[bi], beatMs / 1000); bi++ }
      if (t >= 0 && !switched) { switched = true; setPhase('play') }
      setCursorBeat(t / beatMs)
      if (t > 0) {
        setStates(prev => {
          let changed = false
          const next = prev.slice()
          sess.timed.forEach((n, i) => { if (!sess.hits[i] && t - n.at > GOOD_MS + (n.chord ? 150 : 0) && next[i] !== 'bad') { next[i] = 'bad'; changed = true } })
          return changed ? next : prev
        })
      }
      if (t > total + GOOD_MS + 400) {
        tempo.current = null
        finish(sess.result(), 'tempo')
        if (loopRef.current) window.setTimeout(() => { if (loopRef.current) startTempo() }, 1800)
        return
      }
      raf = requestAnimationFrame(loopFn)
    }
    // giữ tham chiếu để onNote dùng
    tempo.current = sess
    raf = requestAnimationFrame(loopFn)
    return () => cancelAnimationFrame(raf)
  }, [run]) // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- nốt/hợp âm cần đánh ----------
  const targetIdx = useMemo(() => {
    if (mode === 'wait') return states.findIndex(s => s === 'current')
    if (phase === 'countin') return 0
    if (!tempo.current || cursorBeat == null) return -1
    const t = cursorBeat * beatMs
    return tempo.current.timed.findIndex((n, i) => !tempo.current!.hits[i] && n.at >= t - GOOD_MS)
  }, [mode, states, cursorBeat, phase, beatMs])
  const target: NoteItem | undefined = step.notes[targetIdx]

  useEffect(() => {
    setChordTarget(phase !== 'result' && target?.chord ? chordPcs(target) : null)
  }, [target, phase])

  // ---------- nhận nốt ----------
  useEffect(() => onNote((e: NoteEvent) => {
    sources.current.add(e.source)
    if (phase === 'play' && mode === 'wait' && wait.current) {
      const s = wait.current
      const idx = s.index
      const item = s.notes[idx]
      const r = s.push(e.midi, e.time)
      if (r === 'correct' || r === 'partial') {
        doFlash(e.midi, 'good')
        if (r === 'partial') { setMsg({ text: tr(V('Đúng 1 nốt – bấm đủ hợp âm nhé!', 'Jeden tón správně – stiskni celý akord!')), good: true }); return }
        setMsg({ text: tr(UI.correct), good: true })
        setStates(prev => prev.map((st, i) => (i === idx ? 'ok' : i === idx + 1 ? 'current' : st)))
        if (s.done) window.setTimeout(() => finish(s.result(), 'wait'), 350)
      } else if (r === 'wrong' && item) {
        doFlash(e.midi, 'bad')
        const need = item.chord ? (item.label ?? item.chord.map(m => noteName(m, settings.naming)).join('-')) : step.hideKeys ? '?' : noteName(item.midi, settings.naming, !step.anyOctave)
        setMsg({ text: tr(UI.wrongNote, noteName(e.midi, settings.naming, true), need), good: false })
      }
    } else if ((phase === 'play' || phase === 'countin') && mode === 'tempo' && tempo.current) {
      const lat = e.source === 'mic' ? settings.latency : e.source === 'midi' ? 10 : 30
      const r = tempo.current.push(e.midi, e.time - t0.current - lat)
      if (r.partial) { doFlash(e.midi, 'good'); return }
      if (r.hit) {
        doFlash(e.midi, 'good')
        setStates(prev => prev.map((st, i) => (i === r.index ? 'ok' : st)))
        setMsg({ text: r.hit === 'perfect' ? tr(UI.perfect) : `${tr(UI.good)} (${r.offset < 0 ? tr(UI.early) : tr(UI.late)})`, good: true })
      } else { doFlash(e.midi, 'bad'); setMsg({ text: tr(UI.wrong), good: false }) }
    }
  }), [phase, mode, settings.naming, settings.latency, step, finish])

  useEffect(() => onChord(pcs => {
    sources.current.add('mic')
    if (phase === 'play' && mode === 'wait' && wait.current) {
      const s = wait.current
      const idx = s.index
      if (s.pushChord() === 'correct') {
        setMsg({ text: tr(UI.correct), good: true })
        setStates(prev => prev.map((st, i) => (i === idx ? 'ok' : i === idx + 1 ? 'current' : st)))
        if (s.done) window.setTimeout(() => finish(s.result(), 'wait'), 350)
      }
    } else if (phase === 'play' && mode === 'tempo' && tempo.current) {
      const r = tempo.current.pushChord(pcs, performance.now() - t0.current - settings.latency)
      if (r.hit) { setStates(prev => prev.map((st, i) => (i === r.index ? 'ok' : st))); setMsg({ text: r.hit === 'perfect' ? tr(UI.perfect) : tr(UI.good), good: true }) }
    }
  }), [phase, mode, settings.latency, finish])

  // ---------- phím tô sáng ----------
  const marks = useMemo(() => {
    const m = new Map<number, KeyMark>()
    if (step.hideKeys || !target || phase === 'result') return m
    if (target.chord) target.chord.forEach(k => m.set(k, 'target'))
    else if (step.anyOctave) { for (let k = 24; k <= 108; k += 12) m.set(k + pc(target.midi), 'target') }
    else m.set(target.midi, 'target')
    return m
  }, [target, step, phase])
  const fingers = useMemo(() => {
    const f = new Map<number, number>()
    if (target?.finger && !step.hideKeys) f.set(target.midi, target.finger)
    return f
  }, [target, step])

  const all = step.notes.flatMap(n => n.chord ?? [n.midi])
  const lo = Math.min(...all), hi = Math.max(...all)
  const focus: [number, number] = step.anyOctave ? [48, 72] : [Math.min(lo, hi - 7), Math.max(hi, lo + 7)]
  const view = step.hideKeys ? 'sheet' : settings.view
  const playDemo = () => {
    let t = 0
    const ms = 60000 / (step.bpm ?? 80)
    step.notes.forEach(n => { window.setTimeout(() => (n.chord ?? [n.midi]).forEach(m => playTone(m, Math.min(1.5, (n.beats * ms) / 1000))), t); t += n.beats * ms })
  }
  const passed = result ? result.stars > 0 : false
  const hwBeat = mode === 'tempo' ? (phase === 'ready' ? -1 : cursorBeat) : targetIdx >= 0 ? starts[targetIdx] : starts.length ? starts[starts.length - 1] + 1 : 0
  const nSections = fullStep.sections ? fullStep.sections.length + 1 : 0

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-xl font-black"><BiText text={tr(fullStep.title)} /></h2>
        {!step.hideKeys && <button type="button" onClick={playDemo} className="chip">🔊 {tr(UI.listen)}</button>}
        {!step.hideKeys && <button type="button" onClick={() => setState(s => ({ settings: { ...s.settings, view: s.settings.view === 'falling' ? 'sheet' : 'falling' } }))} className="chip">{view === 'falling' ? '🎼 ' + tr(V('Khuông nhạc', 'Noty')) : '🌈 ' + tr(V('Nốt chạy', 'Barevné noty'))}</button>}
      </div>
      {step.hint && <p className="text-sm font-semibold text-[#5b5775]">💡 <BiText text={tr(step.hint)} /></p>}

      {nSections > 0 && phase !== 'countin' && (
        <div className="flex flex-wrap gap-1.5">
          <span className="self-center text-xs font-extrabold text-[#8a86a3]">{tr(V('Luyện từng đoạn:', 'Cvič po částech:'))}</span>
          {Array.from({ length: nSections }, (_, i) => (
            <button key={i} type="button" onClick={() => setSection(i)} className={`rounded-full px-3 py-1 text-sm font-extrabold ${section === i ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{tr(V('Đoạn {0}', 'Část {0}'), i + 1)}</button>
          ))}
          <button type="button" onClick={() => setSection(-1)} className={`rounded-full px-3 py-1 text-sm font-extrabold ${section < 0 ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{tr(V('Cả bài', 'Celá skladba'))}</button>
        </div>
      )}

      {canTempo && !step.tempoOnly && phase !== 'countin' && (
        <div className="grid grid-cols-2 gap-2">
          {(['wait', 'tempo'] as const).map(m => (
            <button key={m} type="button" onClick={() => { setMode(m); reset(m) }}
              className={`rounded-2xl px-3 py-2 text-left text-sm font-extrabold ring-1 ${mode === m ? 'bg-[#6d4aff] text-white ring-[#6d4aff]' : 'bg-white text-[#1d1b3a] ring-black/10'}`}>
              {m === 'wait' ? '🐢 ' + tr(UI.modeWait) : '⏱️ ' + tr(UI.modeTempo)}
              <span className={`block text-[11px] font-semibold ${mode === m ? 'text-white/80' : 'text-[#8a86a3]'}`}>{m === 'wait' ? tr(UI.modeWaitHint) : tr(UI.modeTempoHint)}</span>
            </button>
          ))}
        </div>
      )}

      {view === 'falling' ? (
        <NoteHighway notes={step.notes} beat={hwBeat} states={states} naming={settings.naming} colors={settings.colors} />
      ) : step.showStaff || step.hideKeys ? (
        <Staff notes={step.notes} clef={step.clef} states={states} cursorBeat={mode === 'tempo' ? cursorBeat : null} />
      ) : (
        <NoteChips notes={step.notes} states={states} naming={settings.naming} colors={settings.colors} />
      )}

      <div className="flex min-h-9 items-center justify-center">
        {phase === 'countin' && <span className="text-3xl font-black text-[#6d4aff]">{countIn > 0 ? countIn : '♪'}</span>}
        {phase === 'play' && msg && <span className={`rounded-full px-4 py-1.5 text-sm font-extrabold ${msg.good ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{msg.text}</span>}
        {phase === 'play' && !msg && mode === 'wait' && target && (
          <span className="text-sm font-bold text-[#5b5775]">{tr(UI.playThis)} <b className="text-lg" style={{ color: settings.colors && !target.chord ? noteColor(target.midi) : '#6d4aff' }}>{step.hideKeys ? '🎼' : target.chord ? (target.label ?? '') + ' (' + target.chord.map(m => noteName(m, settings.naming)).join(' ') + ')' : noteName(target.midi, settings.naming, !step.anyOctave)}</b></span>
        )}
      </div>

      {phase === 'ready' && mode === 'tempo' && (
        <div className="space-y-2 rounded-2xl bg-white p-3 ring-1 ring-black/5">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-sm font-bold">{tr(UI.speed)}:</span>
            {([0.5, 0.75, 1] as const).map(s => (
              <button key={s} type="button" onClick={() => setSpeed(s)} className={`rounded-full px-3 py-1.5 text-sm font-bold ${speed === s ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`}>
                {s === 1 ? '🐇' : s === 0.75 ? '🐈' : '🐢'} {Math.round((step.bpm ?? 80) * s)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-bold">
            <label className="flex items-center gap-1"><input type="checkbox" checked={metronome} onChange={e => setMetronome(e.target.checked)} /> 🥁 {tr(V('Gõ nhịp', 'Metronom'))}</label>
            <label className="flex items-center gap-1"><input type="checkbox" checked={loop} onChange={e => setLoop(e.target.checked)} /> 🔁 {tr(V('Lặp lại', 'Opakovat'))}</label>
            {step.backing && <label className={`flex items-center gap-1 ${mic === 'on' ? 'opacity-50' : ''}`}><input type="checkbox" disabled={mic === 'on'} checked={backingOn} onChange={e => setState(s => ({ settings: { ...s.settings, accompaniment: e.target.checked } }))} /> 🎸 {tr(V('Nhạc đệm', 'Doprovod'))}</label>}
          </div>
          {step.backing && mic === 'on' && <p className="text-center text-xs font-semibold text-[#8a86a3]">{tr(V('Nhạc đệm tắt khi dùng micro (để micro không nghe nhầm). Dùng đàn MIDI để có nhạc đệm.', 'S mikrofonem je doprovod vypnutý (aby se nespletl). Doprovod funguje s MIDI.'))}</p>}
          <div className="flex justify-center"><button type="button" onClick={startTempo} className="btn-primary">▶ {tr(UI.start)}</button></div>
        </div>
      )}
      {phase === 'play' && mode === 'tempo' && loop && <div className="text-center"><button type="button" className="chip" onClick={() => setLoop(false)}>⏹ {tr(V('Dừng lặp', 'Zastavit opakování'))}</button></div>}

      {phase === 'result' && result && (
        <ResultCard r={result} mode={mode} naming={settings.naming}
          onAgain={() => (mode === 'wait' ? reset('wait') : startTempo())}
          onNext={section < 0 && (passed || fails >= 2) ? onNext : undefined}
          nextLabel={passed ? nextLabel : tr(UI.skip)} />
      )}

      <Piano focus={focus} marks={marks} fingers={fingers} flash={flash} showNames={settings.showNames && !step.hideKeys} naming={settings.naming} colorize={settings.colors} />
      <InputBar />
    </div>
  )
}

function NoteChips({ notes, states, naming, colors }: { notes: NoteItem[]; states: NoteState[]; naming: NoteNaming; colors: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-3 ring-1 ring-black/5">
      {notes.map((n, i) => {
        const st = states[i]
        const bg = st === 'ok' ? '#22c55e' : st === 'bad' ? '#ef4444' : st === 'current' ? (colors && !n.chord ? noteColor(n.midi) : '#6d4aff') : '#f4f2fb'
        const fg = st ? '#fff' : colors && !n.chord ? noteColor(n.midi) : '#1d1b3a'
        return (
          <span key={i} className={`inline-flex flex-col items-center rounded-xl px-2 py-1 text-base font-black transition ${st === 'current' ? 'scale-110 shadow' : ''}`} style={{ minWidth: 30 + n.beats * 6, background: bg, color: fg }}>
            {n.label ?? noteName(n.midi, naming, false)}
            {n.finger && <span className="text-[10px] font-bold opacity-70">{n.hand === 'L' ? 'L' : ''}{n.finger}</span>}
          </span>
        )
      })}
    </div>
  )
}

export function ResultCard({ r, mode, naming, onAgain, onNext, nextLabel }: { r: StepResult & { xp: number }; mode: 'wait' | 'tempo'; naming: NoteNaming; onAgain: () => void; onNext?: () => void; nextLabel?: string }) {
  const top = topMistakes(r.mistakes)
  return (
    <div className="animate-[pop_.25s_ease-out] space-y-2 rounded-3xl bg-white p-4 text-center shadow-lg ring-1 ring-black/5">
      <Stars n={r.stars} size={38} />
      <div className="text-3xl font-black" data-testid="accuracy">{r.accuracy}%</div>
      <div className="flex flex-wrap justify-center gap-2 text-sm font-bold">
        {mode === 'tempo' && <>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">{tr(UI.perfect)} {r.perfect}</span>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">{tr(UI.good)} {r.good}</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">{tr(UI.missed)} {r.missed}</span>
        </>}
        <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">{tr(UI.wrong)} {r.wrong}</span>
        {r.xp > 0 && <span className="rounded-full bg-[#efeaff] px-3 py-1 text-[#4b2fd6]">{tr(UI.xpEarned, r.xp)}</span>}
      </div>
      {top.length > 0 && <p className="text-sm font-semibold text-[#5b5775]">{tr(UI.mostMissed, top.map(m => noteName(m, naming, true)).join(', '))}</p>}
      <div className="flex justify-center"><Mascot mood={r.stars === 3 ? 'great' : r.stars > 0 ? 'good' : 'try'} size={44} /></div>
      <div className="flex justify-center gap-2 pt-1">
        <button type="button" onClick={onAgain} className="btn-ghost">↺ {tr(UI.again)}</button>
        {onNext && <button type="button" onClick={onNext} className="btn-primary">{nextLabel ?? tr(UI.next)} →</button>}
      </div>
    </div>
  )
}
