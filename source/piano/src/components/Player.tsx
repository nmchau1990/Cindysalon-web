// Màn luyện 1 bước: chế độ Chờ nốt đúng hoặc Theo nhịp, chấm điểm, ghi tiến độ.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PlayStep } from '../content/types'
import { onNote, playClick, playTone, type NoteEvent } from '../audio/engine'
import { noteName, pc } from '../audio/notes'
import { GOOD_MS, TempoSession, topMistakes, totalMs, WaitSession, type StepResult } from '../engine/scoring'
import { addPracticeSeconds, recordStep, useStore } from '../store/progress'
import { tr, UI } from '../i18n'
import { Piano, type KeyFlash, type KeyMark } from './Piano'
import { Staff, type NoteState } from './Staff'
import { InputBar } from './InputBar'
import { Stars } from './ui'

type Phase = 'ready' | 'countin' | 'play' | 'result'
interface Props {
  step: PlayStep
  itemId: string
  lessonId: string | null
  stepIndex: number
  onNext?: () => void
  nextLabel?: string
}

export function Player({ step, itemId, lessonId, stepIndex, onNext, nextLabel }: Props) {
  const { settings } = useStore()
  const canTempo = !!step.bpm
  const [mode, setMode] = useState<'wait' | 'tempo'>(step.tempoOnly ? 'tempo' : 'wait')
  const [speed, setSpeed] = useState<0.7 | 1>(1)
  const [metronome, setMetronome] = useState(true)
  const [phase, setPhase] = useState<Phase>(step.tempoOnly ? 'ready' : 'play')
  const [states, setStates] = useState<NoteState[]>(() => step.notes.map((_, i) => (i === 0 ? 'current' : null)))
  const [flash, setFlash] = useState<{ midi: number; kind: KeyFlash; id: number } | null>(null)
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null)
  const [cursorBeat, setCursorBeat] = useState<number | null>(null)
  const [countIn, setCountIn] = useState(0)
  const [result, setResult] = useState<(StepResult & { xp: number }) | null>(null)
  const [fails, setFails] = useState(0)

  const wait = useRef<WaitSession | null>(null)
  const tempo = useRef<TempoSession | null>(null)
  const t0 = useRef(0)
  const started = useRef(performance.now())
  const sources = useRef(new Set<string>())
  const flashId = useRef(0)
  const bpm = (step.bpm ?? 80) * speed
  const beatMs = 60000 / bpm

  const doFlash = (midi: number, kind: KeyFlash) => setFlash({ midi, kind, id: ++flashId.current })

  // ---------- kết thúc ----------
  const finish = useCallback((r: StepResult, m: 'wait' | 'tempo') => {
    const dur = (performance.now() - started.current) / 1000
    addPracticeSeconds(dur)
    const input = sources.current.size > 1 ? 'mixed' : ([...sources.current][0] ?? 'screen')
    const xp = recordStep(itemId, lessonId, stepIndex, r, m, input, dur)
    if (r.stars === 0) setFails(f => f + 1)
    setResult({ ...r, xp })
    setPhase('result')
    setCursorBeat(null)
  }, [itemId, lessonId, stepIndex])

  // ---------- bắt đầu / làm lại ----------
  const reset = useCallback((m: 'wait' | 'tempo' = mode) => {
    setResult(null)
    setMsg(null)
    setCursorBeat(null)
    sources.current = new Set()
    started.current = performance.now()
    setStates(step.notes.map((_, i) => (m === 'wait' && i === 0 ? 'current' : null)))
    if (m === 'wait') {
      wait.current = new WaitSession(step.notes, step.anyOctave)
      tempo.current = null
      setPhase('play')
    } else {
      wait.current = null
      tempo.current = null
      setPhase('ready')
    }
  }, [mode, step])

  useEffect(() => { reset(mode) }, [step]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { tempo.current = null }, [])

  const startTempo = () => {
    tempo.current = new TempoSession(step.notes, bpm, step.anyOctave)
    sources.current = new Set()
    started.current = performance.now()
    t0.current = performance.now() + 4 * beatMs + 300
    setStates(step.notes.map(() => null))
    setResult(null)
    setMsg(null)
    setPhase('countin')
  }

  // ---------- vòng lặp theo nhịp ----------
  useEffect(() => {
    if (phase !== 'countin' && phase !== 'play') return
    if (mode !== 'tempo' || !tempo.current) return
    const sess = tempo.current
    const total = totalMs(step.notes, bpm)
    let lastBeat = -99
    let raf = 0
    const loop = () => {
      if (tempo.current !== sess) return
      const t = performance.now() - t0.current
      const beat = Math.floor(t / beatMs)
      if (beat !== lastBeat && t > -4 * beatMs - 50) {
        lastBeat = beat
        if (t < 0) { setCountIn(-beat); playClick(beat === -4) }
        else if (metronome && t < total) playClick(beat % 4 === 0)
      }
      if (t >= 0 && phase === 'countin') setPhase('play')
      setCursorBeat(t >= 0 ? t / beatMs : null)
      // tô đỏ nốt đã trôi qua mà chưa đánh
      if (t > 0) {
        setStates(prev => {
          let changed = false
          const next = prev.slice()
          sess.timed.forEach((n, i) => { if (!sess.hits[i] && t - n.at > GOOD_MS && next[i] !== 'bad') { next[i] = 'bad'; changed = true } })
          return changed ? next : prev
        })
      }
      if (t > total + GOOD_MS + 400) { finish(sess.result(), 'tempo'); return }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [phase === 'result' ? 'r' : phase === 'ready' ? 'x' : 'run', mode, bpm]) // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- nhận nốt ----------
  useEffect(() => onNote((e: NoteEvent) => {
    sources.current.add(e.source)
    if (phase === 'play' && mode === 'wait' && wait.current) {
      const s = wait.current
      const idx = s.index
      const exp = s.expected
      const r = s.push(e.midi)
      if (r === 'correct') {
        doFlash(e.midi, 'good')
        setMsg({ text: tr(UI.correct), good: true })
        setStates(prev => prev.map((st, i) => (i === idx ? 'ok' : i === idx + 1 ? 'current' : st)))
        if (s.done) window.setTimeout(() => finish(s.result(), 'wait'), 350)
      } else if (r === 'wrong' && exp !== undefined) {
        doFlash(e.midi, 'bad')
        setMsg({ text: tr(UI.wrongNote, noteName(e.midi, settings.naming, true), step.hideKeys ? '?' : noteName(exp, settings.naming, !step.anyOctave)), good: false })
      }
    } else if (phase === 'play' && mode === 'tempo' && tempo.current) {
      const lat = e.source === 'mic' ? settings.latency : e.source === 'midi' ? 10 : 30
      const t = e.time - t0.current - lat
      const r = tempo.current.push(e.midi, t)
      if (r.hit) {
        doFlash(e.midi, 'good')
        setStates(prev => prev.map((st, i) => (i === r.index ? 'ok' : st)))
        setMsg({ text: r.hit === 'perfect' ? tr(UI.perfect) : `${tr(UI.good)} (${r.offset < 0 ? tr(UI.early) : tr(UI.late)})`, good: true })
      } else {
        doFlash(e.midi, 'bad')
        setMsg({ text: tr(UI.wrong), good: false })
      }
    }
  }), [phase, mode, settings.naming, settings.latency, step, finish])

  // ---------- phím cần đánh ----------
  const targetIdx = useMemo(() => {
    if (mode === 'wait') return states.findIndex(s => s === 'current')
    if (cursorBeat == null || !tempo.current) return phase === 'countin' ? 0 : -1
    const t = cursorBeat * beatMs
    return tempo.current.timed.findIndex((n, i) => !tempo.current!.hits[i] && n.at >= t - GOOD_MS)
  }, [mode, states, cursorBeat, phase, beatMs])

  const marks = useMemo(() => {
    const m = new Map<number, KeyMark>()
    if (step.hideKeys || targetIdx < 0 || phase === 'result') return m
    const target = step.notes[targetIdx]
    if (!target) return m
    if (step.anyOctave) { for (let k = 24; k <= 108; k += 12) m.set(k + pc(target.midi), 'target') }
    else m.set(target.midi, 'target')
    return m
  }, [targetIdx, step, phase])
  const fingers = useMemo(() => {
    const f = new Map<number, number>()
    const n = step.notes[targetIdx]
    if (n?.finger && !step.hideKeys) f.set(n.midi, n.finger)
    return f
  }, [targetIdx, step])

  const lo = Math.min(...step.notes.map(n => n.midi)), hi = Math.max(...step.notes.map(n => n.midi))
  const focus: [number, number] = step.anyOctave ? [48, 72] : [Math.min(lo, hi - 7), Math.max(hi, lo + 7)]
  const showStaff = step.showStaff || step.hideKeys
  const playDemo = () => {
    let t = 0
    const ms = 60000 / bpm
    step.notes.forEach(n => { window.setTimeout(() => playTone(n.midi, Math.min(1.5, (n.beats * ms) / 1000)), t); t += n.beats * ms })
  }

  const passed = result ? result.stars > 0 : false

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-xl font-black">{tr(step.title)}</h2>
        {!step.hideKeys && <button type="button" onClick={playDemo} className="rounded-full bg-[#efeaff] px-3 py-1.5 text-sm font-extrabold text-[#4b2fd6]">🔊 {tr(UI.listen)}</button>}
      </div>
      {step.hint && <p className="text-sm font-semibold text-[#5b5775]">💡 {tr(step.hint)}</p>}

      {canTempo && !step.tempoOnly && phase !== 'countin' && (
        <div className="flex flex-wrap gap-2">
          {(['wait', 'tempo'] as const).map(m => (
            <button key={m} type="button" onClick={() => { setMode(m); reset(m) }}
              className={`rounded-xl px-3 py-2 text-left text-sm font-extrabold ring-1 ${mode === m ? 'bg-[#6d4aff] text-white ring-[#6d4aff]' : 'bg-white text-[#1d1b3a] ring-black/10'}`}>
              {m === 'wait' ? '⏸️ ' + tr(UI.modeWait) : '⏱️ ' + tr(UI.modeTempo)}
              <span className={`block text-[11px] font-semibold ${mode === m ? 'text-white/80' : 'text-[#8a86a3]'}`}>{m === 'wait' ? tr(UI.modeWaitHint) : tr(UI.modeTempoHint)}</span>
            </button>
          ))}
        </div>
      )}

      {showStaff ? (
        <Staff notes={step.notes} clef={step.clef} states={states} cursorBeat={mode === 'tempo' ? cursorBeat : null} />
      ) : (
        <NoteChips step={step} states={states} naming={settings.naming} />
      )}

      <div className="flex min-h-9 items-center justify-center">
        {phase === 'countin' && <span className="text-2xl font-black text-[#6d4aff]">{tr(UI.countIn, countIn)}</span>}
        {phase === 'play' && msg && <span className={`rounded-full px-4 py-1.5 text-sm font-extrabold ${msg.good ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{msg.text}</span>}
        {phase === 'play' && !msg && mode === 'wait' && targetIdx >= 0 && (
          <span className="text-sm font-bold text-[#5b5775]">{tr(UI.playThis)} <b className="text-lg text-[#6d4aff]">{step.hideKeys ? '🎼' : noteName(step.notes[targetIdx].midi, settings.naming, !step.anyOctave)}</b></span>
        )}
      </div>

      {phase === 'ready' && mode === 'tempo' && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-black/5">
          <span className="text-sm font-bold">{tr(UI.speed)}:</span>
          {([0.7, 1] as const).map(s => (
            <button key={s} type="button" onClick={() => setSpeed(s)} className={`rounded-full px-3 py-1.5 text-sm font-bold ${speed === s ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`}>
              {s === 1 ? tr(UI.normal) : tr(UI.slow)} ({Math.round((step.bpm ?? 80) * s)})
            </button>
          ))}
          <label className="flex items-center gap-1 text-sm font-bold"><input type="checkbox" checked={metronome} onChange={e => setMetronome(e.target.checked)} /> 🥁</label>
          <button type="button" onClick={startTempo} className="btn-primary ml-2">▶ {tr(UI.start)}</button>
        </div>
      )}

      {phase === 'result' && result && (
        <ResultCard r={result} mode={mode} naming={settings.naming}
          onAgain={() => (mode === 'wait' ? reset('wait') : setPhase('ready'))}
          onNext={passed || fails >= 2 ? onNext : undefined}
          nextLabel={passed ? nextLabel : tr(UI.skip)} />
      )}

      <Piano focus={focus} marks={marks} fingers={fingers} flash={flash} showNames={settings.showNames && !step.hideKeys} naming={settings.naming} />
      <InputBar />
    </div>
  )
}

function NoteChips({ step, states, naming }: { step: PlayStep; states: NoteState[]; naming: import('../audio/notes').NoteNaming }) {
  return (
    <div className="flex flex-wrap gap-1.5 rounded-xl bg-white p-3 ring-1 ring-black/5">
      {step.notes.map((n, i) => {
        const st = states[i]
        const cls = st === 'ok' ? 'bg-emerald-500 text-white' : st === 'bad' ? 'bg-red-500 text-white' : st === 'current' ? 'bg-[#6d4aff] text-white scale-110' : 'bg-[#f4f2fb] text-[#1d1b3a]'
        return (
          <span key={i} className={`inline-flex flex-col items-center rounded-lg px-2 py-1 text-sm font-black transition ${cls}`} style={{ minWidth: 28 + n.beats * 6 }}>
            {noteName(n.midi, naming, false)}
            {n.finger && <span className="text-[10px] font-bold opacity-70">{n.hand === 'L' ? 'L' : ''}{n.finger}</span>}
          </span>
        )
      })}
    </div>
  )
}

function ResultCard({ r, mode, naming, onAgain, onNext, nextLabel }: { r: StepResult & { xp: number }; mode: 'wait' | 'tempo'; naming: import('../audio/notes').NoteNaming; onAgain: () => void; onNext?: () => void; nextLabel?: string }) {
  const top = topMistakes(r.mistakes)
  return (
    <div className="animate-[pop_.25s_ease-out] rounded-2xl bg-white p-4 text-center shadow-lg ring-1 ring-black/5">
      <Stars n={r.stars} size={34} />
      <div className="mt-1 text-3xl font-black">{r.accuracy}%</div>
      <div className="text-xs font-bold uppercase tracking-wide text-[#8a86a3]">{tr(UI.accuracy)}</div>
      <div className="mt-2 flex flex-wrap justify-center gap-2 text-sm font-bold">
        {mode === 'tempo' ? (
          <>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">{tr(UI.perfect)} {r.perfect}</span>
            <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">{tr(UI.good)} {r.good}</span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">{tr(UI.missed)} {r.missed}</span>
          </>
        ) : null}
        <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">{tr(UI.wrong)} {r.wrong}</span>
        {r.xp > 0 && <span className="rounded-full bg-[#efeaff] px-3 py-1 text-[#4b2fd6]">{tr(UI.xpEarned, r.xp)}</span>}
      </div>
      {top.length > 0 && <p className="mt-2 text-sm font-semibold text-[#5b5775]">{tr(UI.mostMissed, top.map(m => noteName(m, naming, true)).join(', '))}</p>}
      {r.stars === 0 && <p className="mt-2 text-sm font-bold text-red-600">{tr(UI.tryAgainFor)}</p>}
      <div className="mt-3 flex justify-center gap-2">
        <button type="button" onClick={onAgain} className="btn-ghost">↺ {tr(UI.again)}</button>
        {onNext && <button type="button" onClick={onNext} className="btn-primary">{nextLabel ?? tr(UI.next)} →</button>}
      </div>
    </div>
  )
}

