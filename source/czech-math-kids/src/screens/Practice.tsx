import { useEffect, useMemo, useRef, useState } from 'react'
import type { Exercise, Lesson, Level } from '../types'
import { BADGES, recordAttempt, useStore, type Student } from '../store/progress'
import { fieldOk, shuffle } from '../engine/util'
import { ReportBtn } from './Report'
import { Bar, Btn, Card, ForceVi, Keypad, SpeakBtn, T, VisualView, choiceLen, say } from '../components/ui'
import { answerVi, wordVi } from '../content/adult/answerVi'
import { tx } from '../i18n'
import { addMistake, markMistake } from '../store/mistakes'

const ORDER: Level[] = ['easy', 'medium', 'hard']
const LEVEL_NAME = { easy: { cs: 'Lehké', vi: 'Dễ' }, medium: { cs: 'Střední', vi: 'Trung bình' }, hard: { cs: 'Těžké', vi: 'Nâng cao' } }
const TEST_PLAN: Level[] = ['easy', 'easy', 'easy', 'medium', 'medium', 'medium', 'medium', 'hard', 'hard', 'hard']
const GOOD = [
  { cs: 'Výborně!', vi: 'Giỏi lắm!' }, { cs: 'Správně!', vi: 'Đúng rồi!' }, { cs: 'Super!', vi: 'Tuyệt vời!' }, { cs: 'Paráda!', vi: 'Quá đỉnh!' },
]
const any = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]

type Phase = 'ask' | 'retry' | 'ok' | 'reveal'

export function Practice({ student, lesson, mode, startLevel, onExit, count }: {
  student: Student; lesson: Lesson; mode: 'practice' | 'test'; startLevel: Level; onExit: () => void; count?: number
}) {
  const store = useStore()
  const N = count ?? (mode === 'test' ? 10 : 8)
  const [i, setI] = useState(0)
  const [level, setLevel] = useState<Level>(mode === 'test' ? 'easy' : startLevel)
  const [ex, setEx] = useState<Exercise>(() => lesson.gen(mode === 'test' ? 'easy' : startLevel, Math.random))
  const [vals, setVals] = useState<string[]>([''])
  const [field, setField] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [phase, setPhase] = useState<Phase>('ask')
  const [good, setGood] = useState(GOOD[0])
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState<string[]>([])
  const [run, setRun] = useState({ ok: 0, bad: 0 })
  const [toast, setToast] = useState<{ cs: string; vi: string } | null>(null)
  const [done, setDone] = useState<null | { badges: typeof BADGES }>(null)
  const started = useRef(Date.now())
  // trạng thái bài nối
  const [sel, setSel] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [miss, setMiss] = useState(0)
  const [shake, setShake] = useState({ r: '', n: 0 })
  const [hint, setHint] = useState(false)
  const [tries, setTries] = useState(0) // số lần sai ở câu hiện tại
  const [badPicks, setBadPicks] = useState<string[]>([])
  const [retryN, setRetryN] = useState(0)
  const rights = useMemo(() => (ex.pairs ? shuffle(Math.random, ex.pairs.map((p) => p[1])) : []), [ex])

  useEffect(() => {
    setVals((ex.fields ?? [{ answer: '' }]).map(() => ''))
    setField(0); setPicked(null); setPhase('ask'); setSel(null); setMatched([]); setMiss(0); setHint(false); setTries(0); setBadPicks([])
    if (store.speak && (student.grade === 1 || (student.grade === 0 && ex.skill.endsWith('-listen')))) say(ex.speak?.text ?? ex.prompt.cs, true, ex.speak?.lang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex])

  const slash = !!ex.fields?.some((f) => f.answer.includes('/'))
  const comma = !!ex.fields?.some((f) => f.answer.includes(','))
  const minus = !!ex.fields?.some((f) => f.answer.startsWith('-'))
  const key = (k: string) => {
    if (phase === 'ok' || phase === 'reveal') return
    setVals((v) => v.map((x, j) => (j !== field ? x : k === '⌫' ? x.slice(0, -1) : x.length < 7 ? x + k : x)))
  }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (/^[0-9/,]$/.test(e.key)) key(e.key)
      else if (e.key === '-') key('−')
      else if (e.key === '.') key(',')
      else if (e.key === 'Backspace') key('⌫')
      else if (e.key === 'Enter') (phase === 'ok' || phase === 'reveal' ? next() : check())
    }
    addEventListener('keydown', h)
    return () => removeEventListener('keydown', h)
  })

  const result = (ok: boolean) => {
    const firstTry = tries === 0
    // sổ lỗi sai (người lớn): câu sai lần đầu → lưu; đang ôn lỗi → cập nhật
    if (student.grade === 0 && firstTry) {
      if (lesson.id === 'mistakes') markMistake(student.id, ex, ok)
      else if (!ok) addMistake(student.id, ex, lesson.id)
    }
    if (ok) {
      setScore((s) => s + 1); setGood(any(GOOD)); setPhase('ok')
      if (mode === 'practice') {
        const r = { ok: firstTry ? run.ok + 1 : 0, bad: 0 }
        if (r.ok >= 3 && level !== 'hard') {
          const up = ORDER[ORDER.indexOf(level) + 1]
          setLevel(up); r.ok = 0
          setToast({ cs: `Jde ti to! Zkusíme ${LEVEL_NAME[up].cs.toLowerCase()} úlohy.`, vi: `Con làm tốt lắm! Mình thử mức ${LEVEL_NAME[up].vi.toLowerCase()} nhé.` })
        }
        setRun(r)
      }
      return
    }
    // Sai: báo „chưa đúng, chọn lại“ và cho làm lại (tối đa 3 lần), chưa lộ đáp án
    if (mode === 'practice' && tries < 2 && ex.kind !== 'match') {
      setTries((t) => t + 1)
      if (ex.kind === 'choice' && picked) setBadPicks((b) => [...b, picked])
      setPicked(null); setVals((v) => v.map(() => '')); setField(0); setRetryN((n) => n + 1)
      setPhase('retry')
      return
    }
    setWrong((w) => [...w, ex.skill]); setPhase('reveal')
    if (mode === 'practice') {
      const r = { ok: 0, bad: run.bad + 1 }
      if (r.bad >= 2 && level !== 'easy') {
        const down = ORDER[ORDER.indexOf(level) - 1]
        setLevel(down); r.bad = 0
        setToast({ cs: 'Nevadí! Chvíli si procvičíme lehčí úlohy.', vi: 'Không sao! Mình luyện mức dễ hơn một chút nhé.' })
      }
      setRun(r)
    }
  }

  const check = () => {
    if (phase === 'ok' || phase === 'reveal') return
    if (ex.kind === 'choice') { if (picked) result(picked === ex.answer); return }
    if (ex.kind === 'input' && vals.every((v) => v)) result(ex.fields!.every((f, j) => fieldOk(f, vals[j] ?? '')))
  }

  const tapMatch = (side: 'l' | 'r', v: string) => {
    if (phase !== 'ask' && phase !== 'retry') return
    if (side === 'l') { if (!matched.includes(v)) setSel(v); return }
    if (!sel) return
    const pair = ex.pairs!.find((p) => p[0] === sel)!
    if (pair[1] === v) {
      const m = [...matched, sel]
      setMatched(m); setSel(null)
      if (m.length === ex.pairs!.length) result(miss === 0)
    } else { setMiss((x) => x + 1); setShake((s) => ({ r: v, n: s.n + 1 })) }
  }

  const next = () => {
    setToast(null)
    if (i + 1 >= N) return finish()
    const lv = mode === 'test' ? TEST_PLAN[i + 1] : level
    setI(i + 1); setEx(lesson.gen(lv, Math.random))
  }

  const finish = () => {
    const before = BADGES.filter((b) => b.test(store, student.id)).map((b) => b.id)
    recordAttempt({
        sid: student.id, lessonId: lesson.id, mode, level: mode === 'test' ? 'mix' : startLevel,
        correct: score, total: N, seconds: Math.round((Date.now() - started.current) / 1000), at: Date.now(), wrong,
      })
    // huy hiệu mới = chưa có trước khi lưu, kiểm lại khi hiển thị
    setDone({ badges: BADGES.filter((b) => !before.includes(b.id)) })
  }

  if (done) {
    const got = done.badges.filter((b) => b.test(store, student.id))
    const ratio = score / N
    const msg = ratio >= 0.9 ? { cs: 'Úžasné! Jsi hvězda!', vi: 'Tuyệt vời! Con là ngôi sao!' }
      : ratio >= 0.6 ? { cs: 'Moc pěkné! Ještě kousek a budeš mistr.', vi: 'Rất tốt! Thêm chút nữa là thành cao thủ.' }
      : { cs: 'Dobrý začátek! Každé procvičování tě posouvá dál.', vi: 'Khởi đầu tốt! Mỗi lần luyện là con tiến bộ thêm.' }
    return (
      <div className="mx-auto max-w-xl px-4 py-8 text-center pop">
        <div className="text-7xl">{ratio >= 0.9 ? '🏆' : ratio >= 0.6 ? '🎉' : '💪'}</div>
        <T big bi={msg} className="mt-3" />
        <Card className="mt-6">
          <div className="text-5xl font-black text-[var(--cd)]">{score} / {N}</div>
          <div className="mt-2 text-2xl">{'⭐'.repeat(Math.min(score, 10))}</div>
          <T bi={{ cs: `Získal(a) jsi ${score} hvězd.`, vi: `Con nhận được ${score} ngôi sao.` }} className="mt-2" />
        </Card>
        {got.length > 0 && (
          <Card className="mt-4">
            <T bi={{ cs: 'Nový odznak!', vi: 'Huy hiệu mới!' }} className="font-extrabold" />
            {got.map((b) => <div key={b.id} className="mt-2 text-xl">{b.icon} <T bi={b} className="inline-block text-left align-middle" /></div>)}
          </Card>
        )}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Btn tone="soft" onClick={onExit}><T bi={{ cs: 'Zpět na lekci', vi: 'Về bài học' }} /></Btn>
          <Btn onClick={() => { setDone(null); setI(0); setScore(0); setWrong([]); setRun({ ok: 0, bad: 0 }); started.current = Date.now(); setEx(lesson.gen(mode === 'test' ? 'easy' : level, Math.random)) }}>
            <T bi={{ cs: 'Ještě jednou', vi: 'Làm lại' }} />
          </Btn>
        </div>
      </div>
    )
  }

  const answerText = ex.kind === 'choice' ? ex.answer : ex.kind === 'match' ? '' : ex.fields!.map((f) => `${f.label ? f.label.cs + ': ' : ''}${f.answer}${f.suffix ? ' ' + f.suffix : ''}`).join(', ')

  const adult = student.grade === 0
  const avi = adult ? answerVi(ex) : ''
  return (
    <ForceVi.Provider value={adult}>
    <div className="mx-auto max-w-2xl px-4 pb-10">
      <div className="flex items-center gap-3 py-3">
        <button onClick={onExit} className="size-11 rounded-full bg-white text-xl shadow" aria-label="Zpět">✕</button>
        <Bar value={(i + (phase === 'ok' || phase === 'reveal' ? 1 : 0)) / N} className="flex-1" />
        <span className="font-black tabular-nums">{i + 1}/{N}</span>
      </div>
      <div className="mb-2 flex flex-wrap gap-2 text-sm font-bold">
        <span className="rounded-full bg-[var(--cl)] px-3 py-1 text-[var(--cd)]">{mode === 'test' ? 'Test' : LEVEL_NAME[level].cs}{store.showVi && ` · ${mode === 'test' ? tx('Kiểm tra') : LEVEL_NAME[level].vi}`}</span>
        <span className="rounded-full bg-white px-3 py-1">⭐ {score}</span>
      </div>
      {toast && <div className="pop mb-3 rounded-2xl bg-amber-100 px-4 py-2 font-bold text-amber-900"><T bi={toast} /></div>}

      <Card className="pop" key={`q${i}`}>
        <div className="flex items-start gap-3">
          <T big bi={ex.prompt} className="flex-1" />
          <SpeakBtn text={ex.speak?.text ?? ex.prompt.cs} lang={ex.speak?.lang} />
        </div>
        <div className="text-right"><ReportBtn lessonId={lesson.id} ex={ex} /></div>
        {ex.visual && <div className="mt-5"><VisualView v={ex.visual} /></div>}

        {ex.kind === 'input' && (
          <div className="mt-5 flex flex-wrap items-end justify-center gap-3">
            {ex.fields!.map((f, j) => (
              <label key={j} className="text-center" onClick={() => setField(j)}>
                {f.label && <T bi={f.label} className="mb-1 text-sm font-bold" />}
                <span className="flex items-center gap-2">
                  <span className={`grid h-16 min-w-24 place-items-center rounded-2xl border-4 px-3 text-3xl font-black tabular-nums ${field === j && phase !== 'ok' ? 'border-[var(--c)] bg-white' : 'border-ink/15 bg-white'} ${phase === 'ok' ? 'border-emerald-500 bg-emerald-50' : ''}`}>{vals[j] || ' '}</span>
                  {f.suffix && <span className="text-xl font-extrabold">{f.suffix}</span>}
                </span>
              </label>
            ))}
          </div>
        )}

        {ex.kind === 'choice' && (
          <div className={`mt-5 grid gap-3 ${{ sm: 'grid-cols-3', md: 'grid-cols-2', lg: 'grid-cols-1' }[choiceLen(ex.choices!)]}`}>
            {ex.choices!.map((c) => {
              const bad = badPicks.includes(c)
              const state = phase === 'ok' || phase === 'reveal' ? (c === ex.answer ? 'bg-emerald-500 text-white' : c === picked || bad ? 'bg-rose-100 text-rose-400' : 'bg-white') : bad ? 'bg-rose-100 text-rose-400 border-rose-300!' : picked === c ? 'bg-[var(--c)] text-white' : 'bg-white'
              return <button key={c} disabled={bad} onClick={() => phase !== 'ok' && phase !== 'reveal' && setPicked(c)} className={`relative rounded-2xl border-4 border-ink/10 font-black ${{ sm: 'h-20 text-4xl', md: 'min-h-16 px-3 py-2 text-2xl', lg: 'min-h-16 px-4 py-3 text-left text-lg leading-snug' }[choiceLen(ex.choices!)]} ${state}`}>{c}{bad && <span className="absolute right-2 top-1 text-xl">✗</span>}</button>
            })}
          </div>
        )}

        {ex.kind === 'match' && (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              {ex.pairs!.map(([l]) => (
                <button key={l} onClick={() => tapMatch('l', l)} className={`h-14 rounded-2xl border-4 text-2xl font-black ${matched.includes(l) ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : sel === l ? 'border-[var(--c)] bg-[var(--cl)]' : 'border-ink/10 bg-white'}`}>{l}</button>
              ))}
            </div>
            <div className="grid gap-2">
              {rights.map((r) => {
                const isDone = matched.some((l) => ex.pairs!.find((p) => p[0] === l)![1] === r)
                return <button key={r + (shake.r === r ? shake.n : '')} onClick={() => !isDone && tapMatch('r', r)} className={`h-14 rounded-2xl border-4 text-2xl font-black ${isDone ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-ink/10 bg-white'} ${shake.r === r ? 'shake' : ''}`}>{r}</button>
              })}
            </div>
          </div>
        )}
      </Card>

      {hint && phase === 'ask' && (
        <div className="pop mt-4 rounded-3xl bg-amber-50 p-4 text-amber-950"><T bi={ex.hint} /></div>
      )}
      {phase === 'retry' && (
        <div key={`r${retryN}`} className="shake mt-4 rounded-3xl border-4 border-rose-300 bg-rose-50 p-4 text-rose-950" role="alert">
          <T bi={ex.kind === 'choice'
            ? { cs: '✗ To není správně. Vyber znovu!', vi: adult ? 'Chưa đúng, hãy chọn lại!' : 'Chưa đúng rồi, con chọn lại nhé!' }
            : { cs: '✗ To není správně. Zkus to znovu!', vi: 'Chưa đúng rồi, con làm lại nhé!' }} className="text-xl font-black" />
          <T bi={{ cs: `💡 ${ex.hint.cs}`, vi: ex.hint.vi }} className="mt-2" />
          {adult && badPicks.length > 0 && wordVi(badPicks[badPicks.length - 1]) && <div className="mt-1 text-[16px]">„{badPicks[badPicks.length - 1]}“ nghĩa là: {wordVi(badPicks[badPicks.length - 1])}</div>}
        </div>
      )}
      {phase === 'ok' && (
        <div className="pop mt-4 rounded-3xl bg-emerald-100 p-4 text-emerald-950">
          <T bi={{ cs: `${good.cs} ⭐`, vi: good.vi }} className="text-xl font-black" />
          {ex.kind === 'match' && <T bi={ex.explain} className="mt-1" />}
          {adult && ex.kind === 'choice' && (
            <div className="mt-2 grid gap-1 text-[17px]">
              <div><b>Đáp án:</b> {ex.answer}{avi && <span className="text-vi"> – {avi}</span>}</div>
              {ex.transcript && <div>🎧 {ex.transcript.cs}{ex.transcript.vi && <span className="block text-vi">{ex.transcript.vi}</span>}</div>}
              {!ex.transcript && ex.explain.vi && ex.explain.vi !== ex.explain.cs && <div className="text-ink/80">💡 {ex.explain.vi}</div>}
            </div>
          )}
        </div>
      )}
      {phase === 'reveal' && (
        <div className="pop mt-4 rounded-3xl bg-sky-100 p-4 text-sky-950">
          <T bi={{ cs: ex.kind === 'match' ? 'Hotovo! Příště to půjde bez chybičky.' : `Nevadí, učíme se. Správně je: ${answerText}`, vi: ex.kind === 'match' ? tx('Xong rồi! Lần sau sẽ không sai câu nào.') : `Không sao, mình đang học mà. Đáp án đúng: ${answerText}` }} className="font-extrabold" />
          {adult && avi && <div className="mt-1 text-[17px] text-vi">{ex.answer} – {avi}</div>}
          <T bi={ex.explain} className="mt-1" />
        </div>
      )}

      <div className="mt-4 grid gap-3">
        {ex.kind === 'input' && phase !== 'ok' && phase !== 'reveal' && <Keypad onKey={key} slash={slash} comma={comma} minus={minus} />}
        {phase === 'ok' || phase === 'reveal' ? (
          <Btn onClick={next} className="w-full"><T bi={{ cs: i + 1 >= N ? 'Hotovo' : 'Další', vi: i + 1 >= N ? tx('Xem kết quả') : tx('Câu tiếp') }} /></Btn>
        ) : ex.kind !== 'match' && (
          <div className="grid grid-cols-[auto_1fr] gap-3">
            {mode === 'practice' && phase === 'ask'
              ? <Btn tone="soft" onClick={() => setHint(true)} className="px-4"><span aria-label="nápověda">💡</span></Btn>
              : <span />}
            <Btn onClick={check} disabled={ex.kind === 'choice' ? !picked : !vals.every((v) => v)}><T bi={{ cs: 'Zkontrolovat', vi: 'Kiểm tra' }} /></Btn>
          </div>
        )}
      </div>
    </div>
    </ForceVi.Provider>
  )
}
