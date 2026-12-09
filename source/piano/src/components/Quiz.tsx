// Câu đố nhạc lý / luyện tai (kiểu thẻ đọc nốt của Piano Maestro): đọc nốt, phím đen, quãng, sắc thái.
import { useMemo, useState } from 'react'
import type { QuizStep } from '../content/types'
import { noteName } from '../audio/notes'
import { playTone } from '../audio/engine'
import { starsFor, type StepResult } from '../engine/scoring'
import { addPracticeSeconds, recordStep, useStore } from '../store/progress'
import { tr, UI, V, type T } from '../i18n'
import { Staff } from './Staff'
import { Piano } from './Piano'
import { ResultCard } from './Player'
import { BiText } from './kid'

const shuffle = <X,>(a: X[]) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

export function Quiz({ step, itemId, lessonId, stepIndex, onNext, nextLabel }: { step: QuizStep; itemId: string; lessonId: string | null; stepIndex: number; onNext?: () => void; nextLabel?: string }) {
  const { settings } = useStore()
  const [round, setRound] = useState(0)
  const qs = useMemo(() => shuffle(step.questions).slice(0, step.pick ?? step.questions.length), [step, round]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const [wrongs, setWrongs] = useState<number[]>([])
  const [result, setResult] = useState<(StepResult & { xp: number }) | null>(null)
  const [t0] = useState(() => performance.now())
  const q = qs[i]
  const label = (o: string | T | number) => (typeof o === 'number' ? noteName(o, settings.naming) : typeof o === 'string' ? o : tr(o))
  const listen = () => q.listen?.forEach((m, k) => window.setTimeout(() => playTone(m, 0.8), k * 700))

  const choose = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    const ok = k === q.answer
    if (ok) setRight(r => r + 1)
    else setWrongs(w => [...w, q.staff?.[0]?.midi ?? -1])
    if (q.staff && q.staff.length === 1) playTone(q.staff[0].midi, 0.6)
  }
  const next = () => {
    if (i + 1 < qs.length) { setI(i + 1); setPicked(null); return }
    const acc = Math.round((100 * right) / qs.length)
    const r: StepResult = { accuracy: acc, stars: starsFor(acc), correct: right, wrong: qs.length - right, mistakes: wrongs.filter(m => m >= 0).map((m, j) => ({ expected: m, played: -1, index: j, kind: 'wrong' as const })) }
    const dur = (performance.now() - t0) / 1000
    addPracticeSeconds(dur)
    setResult({ ...r, xp: recordStep(itemId, lessonId, stepIndex, r, 'wait', 'screen', dur) })
  }
  const again = () => { setRound(x => x + 1); setI(0); setPicked(null); setRight(0); setWrongs([]); setResult(null) }

  if (result) return (
    <div className="space-y-3">
      <h2 className="text-xl font-black">{tr(step.title)}</h2>
      <ResultCard r={result} mode="wait" naming={settings.naming} onAgain={again} onNext={result.stars > 0 ? onNext : undefined} nextLabel={nextLabel} />
    </div>
  )

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black">{tr(step.title)}</h2>
        <span className="text-sm font-black text-[#8a86a3]">{i + 1}/{qs.length} · ✅ {right}</span>
      </div>
      <div className="rounded-3xl bg-white p-4 text-center ring-1 ring-black/5" key={i + ':' + round}>
        <p className="text-lg font-black"><BiText text={tr(q.prompt)} /></p>
        {q.listen && <button type="button" className="btn-primary mt-3" onClick={listen}>🔊 {tr(V('Nghe', 'Poslech'))}</button>}
        {q.staff && !q.listen && <div className="mx-auto mt-3 max-w-xs"><Staff notes={q.staff} clef={q.clef} compact /></div>}
        {q.staff && q.listen && picked !== null && <div className="mx-auto mt-3 max-w-xs"><Staff notes={q.staff} clef={q.clef} compact /></div>}
      </div>
      {q.keys && <Piano focus={[Math.min(...q.keys) - 5, Math.max(...q.keys) + 5]} marks={new Map(q.keys.map(k => [k, 'target' as const]))} showNames={false} interactive={false} height={120} />}
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((o, k) => {
          const st = picked === null ? 'bg-white ring-black/5' : k === q.answer ? 'bg-emerald-500 text-white ring-emerald-500' : k === picked ? 'bg-red-500 text-white ring-red-500' : 'bg-white ring-black/5 opacity-50'
          return <button key={k} type="button" onClick={() => choose(k)} className={`rounded-2xl px-3 py-4 text-lg font-black ring-2 transition active:scale-95 ${st}`}>{label(o)}</button>
        })}
      </div>
      {picked !== null && (
        <div className="space-y-2 text-center">
          <p className={`font-black ${picked === q.answer ? 'text-emerald-600' : 'text-red-600'}`}>{picked === q.answer ? tr(UI.correct) : tr(V('Chưa đúng – đáp án: ', 'Ne – správně je: ')) + label(q.options[q.answer])}</p>
          {q.explain && <p className="text-sm font-semibold text-[#5b5775]"><BiText text={tr(q.explain)} /></p>}
          <button type="button" className="btn-primary" onClick={next}>{tr(UI.next)} →</button>
        </div>
      )}
    </div>
  )
}
