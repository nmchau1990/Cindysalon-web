// Bài kiểm tra có giờ: làm hết → bấm Odeslat → chấm thang điểm 5 của Séc, giải thích câu sai.
import { useEffect, useRef, useState } from 'react'
import type { Exercise, Lesson, Level } from '../types'
import { addMistake } from '../store/mistakes'
import { WORD_BANK } from '../content/adult/words'
import { entitlements, recordAttempt, useStore, type State, type Student } from '../store/progress'
import { findLesson } from '../content/exam'
import { LESSONS } from '../content/curriculum'
import { fieldOk, shuffle } from '../engine/util'
import { exKey, loadRecent, rememberQuestions } from '../engine/recent'
import { clearActiveTest, saveActiveTest } from '../engine/activeTest'
import { GRADE_TABLE, TEST_LENGTHS, znamka } from '../engine/grade'
import { ReportBtn } from './Report'
import { Btn, CHOICE_CLS, Card, HideVi, SpeakBtn, T, VisualView, choiceLen } from '../components/ui'
import { isCs, tx } from '../i18n'

type Q = { ex: Exercise; lesson: Lesson; points?: number }

type Diff = Level | 'mix' | 'expert'
const DIFFS: { id: Diff; icon: string; cs: string; vi: string }[] = [
  { id: 'easy', icon: '🌱', cs: 'Lehký', vi: 'Dễ' },
  { id: 'medium', icon: '⭐', cs: 'Střední', vi: 'Trung bình' },
  { id: 'hard', icon: '🚀', cs: 'Těžký', vi: 'Khó' },
  { id: 'mix', icon: '🎲', cs: 'Mix', vi: 'Trộn cả 3' },
  { id: 'expert', icon: '🏆', cs: 'Pro nejlepší', vi: 'Học sinh giỏi' },
]

// Đề ngẫu nhiên, không trùng câu trong đề; tránh cả câu đã ra ở các bài gần đây (nếu kho câu đủ lớn)
const LEVELS: Level[] = ['easy', 'medium', 'hard']
// Ưu tiên: đúng độ khó + câu chưa làm gần đây → độ khó khác + chưa làm → (bất đắc dĩ) câu đã làm
const buildTest = (pool: Lesson[], n: number, diff: Diff, avoid: Set<string> = new Set()): Q[] => {
  const plan: Level[] = Array.from({ length: n }, (_, i) =>
    diff === 'expert' ? 'hard' : diff !== 'mix' ? diff : i < n * 0.3 ? 'easy' : i < n * 0.7 ? 'medium' : 'hard')
  const out: Q[] = []
  const seen = new Set<string>()
  const order = shuffle(Math.random, pool)
  const tryAdd = (lesson: Lesson, lv: Level, allowRecent: boolean) => {
    const ex = lesson.gen(lv, Math.random)
    const key = ex.prompt.cs + JSON.stringify(ex.visual ?? '')
    if (ex.kind === 'match' || seen.has(key)) return false
    if (!allowRecent && avoid.has(exKey(ex))) return false
    seen.add(key); out.push({ ex, lesson }); return true
  }
  const phases: { levels: (i: number) => Level[]; recent: boolean }[] = [
    { levels: (i) => [plan[i]], recent: false },
    { levels: (i) => [plan[i], ...LEVELS.filter((l) => l !== plan[i])], recent: false },
    { levels: (i) => [plan[i], ...LEVELS.filter((l) => l !== plan[i])], recent: true },
  ]
  for (const ph of phases) {
    let misses = 0
    while (out.length < n && misses < n * 30 + 60) {
      const i = out.length
      const lesson = order[(i + misses) % order.length]
      const lvs = ph.levels(i)
      if (!tryAdd(lesson, lvs[misses % lvs.length], ph.recent)) misses++
    }
  }
  return out
}

// Học sinh giỏi: toàn câu Khó, thêm 40 % câu thử thách – bài kiểu đề thi gymnázium (Toán lớp 4–9)
// hoặc câu Khó của lớp trên cùng môn
const challengePool = (lesson: Lesson, grade: number, s: State): Lesson[] => {
  const subj = lesson.subject ?? 'math'
  if (subj === 'math' && grade >= 4 && entitlements(s).exam) {
    const l = findLesson(grade <= 5 ? 'ex8-math' : grade <= 7 ? 'ex6-math' : 'ex4-math')
    if (l) return [l]
  }
  const ng = grade + 1
  if (ng > 9 || (ng > 5 && !entitlements(s).upper)) return []
  return LESSONS.filter((l) => l.grade === ng && (l.subject ?? 'math') === subj)
}
const buildExpert = (pool: Lesson[], extra: Lesson[], n: number, avoid: Set<string>): Q[] => {
  const k = extra.length ? Math.round(n * 0.4) : 0
  const base = buildTest(pool, n - k, 'hard', avoid)
  const ch = k ? buildTest(extra, k, 'hard', avoid) : []
  const out: Q[] = []
  // xen kẽ: cứ vài câu khó lại một câu thử thách, câu thử thách dồn về cuối
  base.forEach((q, i) => { out.push(q); if (ch.length && (i + 1) % Math.ceil(base.length / k) === 0) out.push(ch.shift()!) })
  return [...out, ...ch]
}

const isRight = (ex: Exercise, v: string[]) =>
  ex.kind === 'choice' ? v[0] === ex.answer : ex.fields!.every((f, j) => fieldOk(f, v[j] ?? ''))
const answerText = (ex: Exercise) =>
  ex.kind === 'choice' ? ex.answer! : ex.fields!.map((f) => `${f.label ? f.label.cs + ' ' : ''}${f.answer}${f.suffix ? ' ' + f.suffix : ''}`).join(', ')
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// nghĩa tiếng Việt của một từ/cụm tiếng Séc (kho từ người lớn) – dùng khi xem lại đáp án
let WORD_VI: Map<string, string> | null = null
const wordVi = (cs: string) => {
  if (!WORD_VI) WORD_VI = new Map(WORD_BANK.map((w) => [w.cs.toLowerCase(), w.vi]))
  return WORD_VI.get(cs.trim().toLowerCase()) ?? ''
}
const answerVi = (ex: Exercise) => (ex.answerVi && ex.answerVi !== ex.answer ? ex.answerVi : ex.kind === 'choice' && ex.answer ? wordVi(ex.answer) : '')

export function TestTab({ lesson, gradeLessons, student }: { lesson: Lesson; gradeLessons: Lesson[]; student: Student }) {
  const [minutes, setMinutes] = useState(15)
  const [scope, setScope] = useState<'lesson' | 'grade'>('lesson')
  const [diff, setDiff] = useState<Diff>('medium')
  const store = useStore()
  const [run, setRun] = useState<null | { qs: Q[]; min: number; scope: 'lesson' | 'grade'; diff: Diff }>(null)

  if (run)
    return <TestRun key={run.qs.length + run.min} {...run} lesson={lesson} student={student} onNew={() => setRun(null)} />

  const n = TEST_LENGTHS.find((t) => t.min === minutes)!.n
  return (
    <div className="grid gap-4">
      <div>
        <T bi={{ cs: 'Obtížnost', vi: 'Độ khó – bố mẹ chọn cho con' }} className="mb-2 font-black" />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {DIFFS.map((d) => (
            <button key={d.id} onClick={() => setDiff(d.id)} aria-pressed={diff === d.id}
              className={`rounded-2xl p-3 text-center ${d.id === 'expert' ? 'col-span-2 sm:col-span-1' : ''} ${diff === d.id ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
              <span className="block text-2xl">{d.icon}</span>
              <span className="block font-black">{d.cs}</span>
              <span className="vi-only block text-sm font-bold opacity-80">{d.vi}</span>
            </button>
          ))}
        </div>
        {diff === 'expert' && <T bi={{ cs: 'Jen těžké úlohy a k tomu asi 40 % úloh navíc: úlohy jako u přijímaček na gymnázium nebo těžké úlohy z vyššího ročníku.', vi: 'Chỉ câu Khó, thêm khoảng 40 % câu thử thách: bài kiểu đề thi gymnázium (Toán lớp 4–9) hoặc câu Khó của lớp trên. Dành cho bé học giỏi.' }} className="mt-2 rounded-2xl bg-amber-50 p-3 text-sm" />}
      </div>

      <Card>
        <T bi={{ cs: 'Písemná práce', vi: 'Bài kiểm tra' }} className="text-xl font-black" />
        <T bi={{ cs: 'Během testu se nic neopravuje. Na konci klepni na „Odeslat“ a dostaneš známku 1–5.', vi: 'Trong lúc làm không báo đúng sai. Làm xong bấm „Odeslat“ (Nộp bài) để chấm điểm theo thang 1–5 của Séc. Nộp rồi thì không sửa được.' }} className="mt-2" />
      </Card>

      <div>
        <T bi={{ cs: 'Kolik času?', vi: 'Thời gian làm bài' }} className="mb-2 font-black" />
        <div className="grid grid-cols-3 gap-2">
          {TEST_LENGTHS.map((t) => (
            <button key={t.min} onClick={() => setMinutes(t.min)} aria-pressed={minutes === t.min}
              className={`rounded-2xl p-3 text-center ${minutes === t.min ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
              <span className="block text-2xl font-black">{t.min === 60 ? '1 h' : `${t.min} min`}</span>
              <span className="block text-sm font-bold opacity-80">{t.n} úloh{isCs() ? '' : ` · ${t.n} câu`}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <T bi={{ cs: 'Z čeho?', vi: 'Phạm vi' }} className="mb-2 font-black" />
        <div className="grid grid-cols-2 gap-2">
          {([['lesson', 'Tato lekce', tx('Chỉ bài này')], ['grade', 'Všechny lekce', tx('Tất cả các bài của lớp ({0} bài)', gradeLessons.length)]] as const).map(([id, cs, vi]) => (
            <button key={id} onClick={() => setScope(id)} aria-pressed={scope === id}
              className={`rounded-2xl p-3 text-left ${scope === id ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
              <span className="block font-black">{cs}</span>
              <span className="vi-only block text-sm font-bold opacity-80">{vi}</span>
            </button>
          ))}
        </div>
      </div>

      <Btn className="w-full" onClick={() => {
        const pool = scope === 'lesson' ? [lesson] : gradeLessons
        const qs = diff === 'expert' ? buildExpert(pool, challengePool(lesson, student.grade, store), n, loadRecent(student.id)) : buildTest(pool, n, diff, loadRecent(student.id))
        rememberQuestions(student.id, qs.map((q) => q.ex))
        setRun({ qs, min: minutes, scope, diff })
      }}>
        <T bi={{ cs: '▶ Začít test', vi: 'Bắt đầu làm bài' }} />
      </Btn>

      <Card>
        <div className="font-black">{tx("Thang điểm (známky)")}</div>
        <table className="mt-2 w-full text-left text-[18px]">
          <tbody>
            {GRADE_TABLE.map((z) => (
              <tr key={z.label} className="border-t border-ink/10">
                <td className="py-2 pr-2 text-xl font-black">{z.label}</td>
                <td className="py-2 pr-2"><div className="font-bold leading-tight">{z.cs}</div><div className="text-sm text-vi">{z.vi}</div></td>
                <td className="whitespace-nowrap py-2 text-right tabular-nums">{z.to === 100 ? `≥ ${z.from} %` : `${z.from}–${z.to} %`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-ink/60">{tx("Ngưỡng phổ biến ở trường tiểu học Séc; trường của con có thể chấm hơi khác.")}</p>
      </Card>
    </div>
  )
}

// Màu thanh giờ: còn trên nửa → xanh lá, dưới nửa → vàng, còn 1/4 → cam, sắp hết (≤15 % hoặc 2 phút) → đỏ
const lowTime = (left: number, total: number) => left / total <= 0.15 || left < 120
const timeColor = (left: number, total: number) => {
  const r = left / total
  return lowTime(left, total) ? '#be123c' : r <= 0.25 ? '#ea580c' : r <= 0.5 ? '#ca8a04' : '#15803d'
}

export function TestRun({ qs, min, scope, diff, lesson, student, onNew, exam, resume }: { qs: Q[]; min: number; scope: 'lesson' | 'grade'; diff: Diff; lesson: Lesson; student: Student; onNew: () => void; exam?: { lessonId: string; pass?: number }; resume?: { started: number; vals: string[][] } }) {
  const [vals, setVals] = useState<string[][]>(() => resume?.vals ?? qs.map((q) => (q.ex.fields ?? [{}]).map(() => '')))
  const [left, setLeft] = useState(min * 60)
  const [done, setDone] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const started = useRef(resume?.started ?? Date.now())
  const doneRef = useRef(false)
  // rời bài bằng nút quay lại trong app = bỏ bài (tải lại trang thì không chạy đoạn này nên bài vẫn được giữ)
  useEffect(() => () => { if (!doneRef.current) clearActiveTest() }, [])
  const top = useRef<HTMLDivElement>(null)

  const answered = vals.filter((v) => v.every((x) => x)).length
  const results = qs.map((q, k) => isRight(q.ex, vals[k]))
  const correct = results.filter(Boolean).length
  const zn = znamka(correct, qs.length)
  // chế độ thi thử: tính điểm theo từng câu (tổng 50 như đề CERMAT)
  const maxPts = qs.reduce((n, q) => n + (q.points ?? 1), 0)
  const pts = qs.reduce((n, q, k) => n + (results[k] ? q.points ?? 1 : 0), 0)

  const submit = () => {
    if (done) return
    setDone(true); setConfirm(false)
    doneRef.current = true
    clearActiveTest()
    if (student.grade === 0) qs.forEach((q, k) => { if (!results[k]) addMistake(student.id, q.ex, q.lesson.id) })
    const seconds = Math.round((Date.now() - started.current) / 1000)
    recordAttempt(exam ? {
        sid: student.id, lessonId: exam.lessonId, mode: 'test', level: 'mix', correct: pts, total: maxPts, seconds, at: Date.now(), minutes: min,
        wrong: qs.filter((_, k) => !results[k]).map((q) => q.ex.skill),
      } : {
        sid: student.id, lessonId: scope === 'lesson' ? lesson.id : `all:${lesson.subject ?? 'math'}:${student.grade}`, mode: 'test', level: diff,
        correct, total: qs.length, seconds, at: Date.now(), znamka: zn.z, minutes: min,
        wrong: qs.filter((_, k) => !results[k]).map((q) => q.ex.skill),
      })
    setTimeout(() => top.current?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  // lưu bài đang làm sau mỗi lần điền – tải lại trang vẫn làm tiếp
  useEffect(() => {
    if (done) return
    saveActiveTest({ sid: student.id, lessonId: lesson.id, qs: qs.map((q) => ({ ex: q.ex, lid: q.lesson.id, points: q.points })), min, scope, diff, exam, started: started.current, vals })
  }, [vals, done]) // eslint-disable-line react-hooks/exhaustive-deps

  // đồng hồ đếm ngược; hết giờ thì tự nộp
  useEffect(() => {
    if (done) return
    const t = setInterval(() => {
      const l = min * 60 - Math.floor((Date.now() - started.current) / 1000)
      setLeft(Math.max(0, l))
      if (l <= 0) submit()
    }, 1000)
    return () => clearInterval(t)
  })

  const set = (k: number, j: number, v: string) => !done && setVals((all) => all.map((row, i) => (i !== k ? row : row.map((x, jj) => (jj === j ? v : x)))))

  return (
    <HideVi.Provider value={student.grade === 0 && !done}>
    <div ref={top} className={`grid gap-4 ${done ? '' : 'pb-24'}`}>
      {!done ? (
        <div className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+10px)] z-40 mx-auto flex max-w-3xl items-center gap-3 overflow-hidden rounded-2xl p-3 text-white shadow-2xl transition-colors duration-1000"
          style={{ background: timeColor(left, min * 60) }} role="timer" aria-live="off">
          <span className="absolute inset-x-0 bottom-0 h-1.5 bg-white/25"><span className="block h-full bg-white/80 transition-[width] duration-1000" style={{ width: `${(left / (min * 60)) * 100}%` }} /></span>
          <span className={`shrink-0 whitespace-nowrap text-2xl font-black tabular-nums ${lowTime(left, min * 60) ? 'animate-pulse' : ''}`}>⏱ {mmss(left)}</span>{lowTime(left, min * 60) && <span className="hidden text-xs font-bold sm:block">Zbývá málo času!<br />{tx("Sắp hết giờ!")}</span>}
          <span className="min-w-0 flex-1 whitespace-nowrap text-sm font-bold">✍️ {answered}/{qs.length}</span>
          <button onClick={() => setConfirm(true)} className="h-11 shrink-0 rounded-xl bg-white px-3 font-black text-ink">📨 Odeslat</button>
        </div>
      ) : exam ? (
        <Card className="text-center pop">
          <T bi={{ cs: 'Výsledek', vi: 'Kết quả thi thử' }} className="font-black" />
          <div className="mx-auto mt-2 grid size-32 place-items-center rounded-full bg-[var(--c)] text-white"><span className="text-5xl font-black">{pts}<span className="block text-lg">/ {maxPts} b.</span></span></div>
          <div className="mt-3 text-2xl font-black">{Math.round((pts / maxPts) * 100)} %</div>
          <div className="mt-1 font-bold">✅ {correct} / {qs.length} úloh · ⏱ {mmss(Math.round((Date.now() - started.current) / 1000))}</div>
          {left === 0 && <p className="mt-1 text-sm text-rose-600">{tx("Hết giờ – bài đã tự nộp · Čas vypršel")}</p>}
          {exam.pass ? (
            <T className={`mt-3 rounded-2xl p-3 text-lg font-black ${pts / maxPts * 100 >= exam.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}
              bi={pts / maxPts * 100 >= exam.pass ? { cs: '✅ Prospěl(a)', vi: `Đạt (cần ≥ ${exam.pass} %)` } : { cs: '❌ Neprospěl(a)', vi: `Chưa đạt – cần ≥ ${exam.pass} %. Xem lại câu sai bên dưới.` }} />
          ) : <p className="mt-2 text-sm text-ink/70">{tx("Mỗi trường có ngưỡng điểm riêng, phụ thuộc số thí sinh từng năm. Xem kết quả tuyển sinh năm trước trên web của trường.")}</p>}
          <Btn className="mt-4 w-full" onClick={onNew}><T bi={{ cs: '🎯 Další zkouška nanečisto', vi: 'Làm đề thi thử khác' }} /></Btn>
        </Card>
      ) : (
        <Card className="text-center pop">
          <T bi={{ cs: 'Známka', vi: 'Điểm' }} className="font-black" />
          <div className={`mx-auto mt-2 grid size-28 place-items-center rounded-full text-7xl font-black text-white ${zn.z <= 2 ? 'bg-emerald-500' : zn.z === 3 ? 'bg-amber-500' : 'bg-rose-500'}`}>{zn.label}</div>
          <div className="mt-3 text-2xl font-black">{zn.cs}{zn.minus ? ' (s mínusem)' : ''}</div>
          <div className="text-vi font-bold">{zn.vi}{zn.minus ? tx(' – gần lên điểm trên, cố thêm chút nữa!') : ''}</div>
          <div className="mt-2 font-bold">{correct} / {qs.length} · {zn.pct} % · ⏱ {mmss(Math.round((Date.now() - started.current) / 1000))}</div>
          {left === 0 && <p className="mt-1 text-sm text-rose-600">{tx("Hết giờ – bài đã tự nộp · Čas vypršel")}</p>}
          <Btn className="mt-4 w-full" onClick={onNew}><T bi={{ cs: '📝 Nový test', vi: 'Làm bài kiểm tra mới' }} /></Btn>
        </Card>
      )}

      {qs.map((q, k) => {
        const ex = q.ex
        const r = results[k]
        return (
          <div key={k} className={`rounded-3xl border-4 bg-white p-4 ${done ? (r ? 'border-emerald-400' : 'border-rose-400') : 'border-transparent'}`}>
            <div className="flex items-start gap-2">
              <span className="font-black text-[var(--cd)]">{k + 1}.{exam && <span className="block text-xs font-bold text-ink/50">{q.points} b.</span>}</span>
              <T bi={ex.prompt} className="flex-1 text-lg font-bold" />
              {done && <span className="text-2xl">{r ? '✅' : '❌'}</span>}
              <SpeakBtn text={ex.speak?.text ?? ex.prompt.cs} lang={ex.speak?.lang} className="size-9! text-base" />
            </div>
            {done && <div className="text-right"><ReportBtn lessonId={q.lesson.id} ex={ex} /></div>}
            {ex.visual && !(ex.visual.type === 'text' && k > 0 && qs[k - 1].ex.visual?.type === 'text' && (qs[k - 1].ex.visual as { title: string }).title === ex.visual.title) && <div className="mt-3"><VisualView v={ex.visual} /></div>}
            <div className={`mt-3 ${ex.kind === 'choice' ? CHOICE_CLS[choiceLen(ex.choices!)].wrap : 'flex flex-wrap items-end gap-3'}`}>
              {ex.kind === 'choice' ? ex.choices!.map((c) => (
                <button key={c} disabled={done} onClick={() => set(k, 0, c)}
                  className={`rounded-2xl border-4 font-black ${CHOICE_CLS[choiceLen(ex.choices!)].btn} ${vals[k][0] === c ? 'border-[var(--c)] bg-[var(--cl)]' : 'border-ink/10'}`}>{c}</button>
              )) : ex.fields!.map((f, j) => (
                <label key={j} className="flex items-center gap-2">
                  {f.label && <span className="text-sm font-bold">{f.label.cs}</span>}
                  <input value={vals[k][j]} disabled={done} onChange={(e) => set(k, j, e.target.value.replace(/[^\d/,.:\-−]/g, ''))}
                    inputMode={/[/:-]/.test(f.answer) ? 'text' : f.answer.includes(',') ? 'decimal' : 'numeric'} aria-label={`úloha ${k + 1}`}
                    className="h-14 w-28 rounded-2xl border-4 border-ink/15 px-3 text-center text-2xl font-black focus:border-[var(--c)] focus:outline-none disabled:bg-ink/5" />
                  {f.suffix && <span className="font-extrabold">{f.suffix}</span>}
                </label>
              ))}
            </div>
            {done && student.grade === 0 && (
              <div className={`mt-3 grid gap-2 rounded-2xl p-3 text-[17px] ${r ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                {ex.transcript && (
                  <div className="rounded-xl bg-white/70 p-2">
                    <div className="flex items-start gap-2"><div className="flex-1"><b>🎧 Bài nghe:</b> {ex.transcript.cs}</div><SpeakBtn text={ex.transcript.cs} className="size-9 text-base" /></div>
                    {ex.transcript.vi && <div className="text-vi">{ex.transcript.vi}</div>}
                  </div>
                )}
                <div><b>{r ? '✅ Đáp án đúng:' : '❌ Đáp án đúng:'}</b> {answerText(ex)}{answerVi(ex) && <span className="text-vi"> – {answerVi(ex)}</span>}</div>
                {!r && vals[k][0] && <div className="text-rose-700">Bạn chọn: {vals[k][0]}{wordVi(vals[k][0]) && <span> – {wordVi(vals[k][0])}</span>}</div>}
                {!ex.transcript && ex.explain.vi && ex.explain.vi !== ex.explain.cs && <div className="text-ink/80">💡 {ex.explain.vi}</div>}
              </div>
            )}
            {done && !r && student.grade !== 0 && (
              <div className="mt-3 rounded-2xl bg-rose-50 p-3 text-[18px]">
                <div className="font-black">{isCs() ? 'Správně:' : 'Správně · Đáp án đúng:'} {answerText(ex)}</div>
                {!vals[k].every((x) => x) && <div className="text-rose-700">{tx("Nevyplněno · Con bỏ trống câu này")}</div>}
                <T bi={ex.explain} className="mt-1" />
              </div>
            )}
          </div>
        )
      })}

      {!done && (
        <Btn className="w-full" onClick={() => setConfirm(true)}><T bi={{ cs: '📨 Odeslat', vi: 'Nộp bài' }} /></Btn>
      )}

      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog">
          <div className="pop w-full max-w-sm rounded-3xl bg-white p-5 text-center">
            <div className="text-4xl">📨</div>
            <T bi={{ cs: 'Opravdu odeslat?', vi: 'Nộp bài thật nhé?' }} className="mt-2 text-xl font-black" />
            {answered < qs.length && <T bi={{ cs: `Nevyplněno: ${qs.length - answered} úloh.`, vi: `Còn ${qs.length - answered} câu chưa làm.` }} className="mt-2 text-rose-700" />}
            <T bi={{ cs: 'Po odeslání už nejde nic změnit.', vi: 'Nộp rồi sẽ không sửa được nữa.' }} className="mt-2 text-sm" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Btn tone="soft" onClick={() => setConfirm(false)}>{tx("Zpět · Quay lại")}</Btn>
              <Btn onClick={submit}>{tx("Odeslat · Nộp")}</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
    </HideVi.Provider>
  )
}
