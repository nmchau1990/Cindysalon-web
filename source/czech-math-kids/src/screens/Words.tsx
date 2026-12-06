// „Từ mới hôm nay“ và „Ôn tập“ theo mô hình các app học ngoại ngữ: thẻ lật có giọng đọc →
// kiểm tra ngay (nghĩa, nghe chọn từ) → từ sai quay lại cuối lượt → ôn theo lịch Leitner.
import { useEffect, useMemo, useRef, useState } from 'react'
import { levelFree } from '../content/adult'
import { WORD_BANKS, bankWord, type BankWord } from '../content/adult/words'
import type { CourseId } from '../content/adult'
import { useCourse } from './courseCtx'
import { getStartLv } from '../store/course'
import { entitlements, recordAttempt, streak, useStore, type Student } from '../store/progress'
import { cbook, dailyGoal, dueWords, learnWords, newToday, reviewWords, setDailyGoal, syncWords, useWords } from '../store/words'
import { Btn, Card, SpeakBtn, say } from '../components/ui'
import { shuffle } from '../engine/util'

const LVS = ['A1', 'A2', 'B1', 'B2']
// từ được học; từ mức bắt đầu trở lên xếp trước, mức thấp hơn để sau cùng
const allowed = (adult: boolean, c: CourseId, start = 'A1') => {
  const ok = WORD_BANKS[c].filter((w) => levelFree(w.level) || adult)
  const s = LVS.indexOf(start)
  return [...ok.filter((w) => LVS.indexOf(w.level) >= s), ...ok.filter((w) => LVS.indexOf(w.level) < s)]
}

// ---------- Thẻ trên trang chủ người lớn ----------
export function WordsCard({ student, onStart }: { student: Student; onStart: (mode: 'new' | 'review', extra?: number) => void }) {
  const s = useStore()
  const co = useCourse()
  useWords()
  useEffect(() => { void syncWords(student.id) }, [student.id])
  const goal = dailyGoal(student.id)
  const done = newToday(student.id, co.id)
  const due = dueWords(student.id, co.id).length
  const b = cbook(student.id, co.id)
  const known = Object.keys(b).length
  const left = allowed(entitlements(s).adult, co.id).filter((w) => !b[w.cs]).length
  const pct = Math.min(100, Math.round((done / goal) * 100))
  return (
    <Card className="mt-4">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🔥</span>
        <div className="flex-1">
          <div className="text-lg font-black">Mục tiêu hôm nay: {goal} từ mới {co.vi}</div>
          <div className="text-sm text-ink/70">Chuỗi {streak(s, student.id)} ngày · đã thuộc {known} từ · còn {left} từ trong kho</div>
        </div>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-[var(--c)] transition-all" style={{ width: `${pct}%` }} /></div>
      <div className="mt-1 text-right text-sm font-bold">{done}/{goal} {pct >= 100 ? '✅' : ''}</div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {done < goal
          ? <Btn onClick={() => onStart('new')} disabled={!left}>📚 Học từ mới ({Math.min(goal - done, left)})</Btn>
          : <Btn tone="soft" onClick={() => onStart('new', 5)} disabled={!left}>➕ Học thêm 5 từ</Btn>}
        <Btn tone={due ? 'main' : 'soft'} onClick={() => onStart('review')} disabled={!due}>🔁 Ôn tập{due ? ` (${due})` : ' – chưa đến hạn'}</Btn>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-bold text-ink/60">Mỗi ngày:</span>
        {[5, 10, 15, 20].map((n) => (
          <button key={n} onClick={() => setDailyGoal(student.id, n)} className={`rounded-full px-3 py-1 font-bold ${goal === n ? 'bg-[var(--c)] text-white' : 'bg-[var(--cl)]'}`}>{n} từ</button>
        ))}
      </div>
      {!entitlements(s).adult && <p className="mt-2 text-xs text-ink/60">Đang dùng từ mức A1. Từ A2–B2 mở khi chủ app duyệt.</p>}
    </Card>
  )
}

// ---------- Một lượt học / ôn ----------
type Task = { w: BankWord; kind: 'cs2vi' | 'vi2cs' | 'ear2cs'; retry?: boolean }

export function WordSession({ student, mode, extra, onExit }: { student: Student; mode: 'new' | 'review'; extra?: number; onExit: () => void }) {
  const s = useStore()
  const co = useCourse(), L = co.lang
  const started = useRef(Date.now())
  const words = useMemo<BankWord[]>(() => {
    if (mode === 'review') return shuffle(Math.random, dueWords(student.id, co.id)).slice(0, 30).map((c) => bankWord(c, co.id)).filter((w): w is BankWord => !!w)
    const n = extra ?? Math.max(0, dailyGoal(student.id) - newToday(student.id, co.id))
    const b = cbook(student.id, co.id)
    return allowed(entitlements(s).adult, co.id, getStartLv(student.id, co.id)).filter((w) => !b[w.cs]).slice(0, n)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'done'>(mode === 'new' ? 'learn' : 'quiz')
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const [queue, setQueue] = useState<Task[]>(() => mode === 'new'
    ? shuffle(Math.random, words.flatMap((w): Task[] => [{ w, kind: 'cs2vi' }, { w, kind: 'ear2cs' }]))
    : shuffle(Math.random, words.map((w): Task => ({ w, kind: (['cs2vi', 'vi2cs', 'ear2cs'] as const)[Math.floor(Math.random() * 3)] }))))
  const [q, setQ] = useState(0)
  const [pick, setPick] = useState<string | null>(null)
  const wrong = useRef(new Set<string>())
  const right = useRef(0)

  const card = words[i]
  useEffect(() => { if (phase === 'learn' && card) say(card.cs, true, L) }, [phase, i]) // eslint-disable-line react-hooks/exhaustive-deps
  const task = queue[q]
  useEffect(() => { if (phase === 'quiz' && task?.kind === 'ear2cs') say(task.w.cs, true, L) }, [phase, q]) // eslint-disable-line react-hooks/exhaustive-deps

  const options = useMemo(() => {
    if (!task) return []
    const field = task.kind === 'cs2vi' ? 'vi' : 'cs'
    const opts = new Set([task.w[field]])
    for (const w of shuffle(Math.random, WORD_BANKS[co.id].filter((x) => x.level === task.w.level && x.cs !== task.w.cs && x.vi !== task.w.vi))) {
      if (opts.size >= 4) break
      opts.add(w[field])
    }
    return shuffle(Math.random, [...opts])
  }, [task])
  const answer = task ? (task.kind === 'cs2vi' ? task.w.vi : task.w.cs) : ''

  const finish = () => {
    const total = queue.length
    if (mode === 'new') learnWords(student.id, words.map((w) => w.cs), co.id)
    else reviewWords(student.id, Object.fromEntries(words.map((w) => [w.cs, !wrong.current.has(w.cs)])), co.id)
    if (total) recordAttempt({ sid: student.id, lessonId: (mode === 'new' ? 'words:new' : 'words:review') + (co.id === 'cs' ? '' : ':' + co.id), mode: 'practice', level: 'easy',
      correct: Math.min(right.current, total), total, seconds: Math.round((Date.now() - started.current) / 1000), at: Date.now(), wrong: [...wrong.current].map(() => 'adult-words') })
    setPhase('done')
  }

  const choose = (o: string) => {
    if (pick) return
    setPick(o)
    if (o === answer) { right.current++; say(task.w.cs, true, L) }
    else {
      wrong.current.add(task.w.cs)
      if (!task.retry) setQueue((qq) => [...qq, { ...task, retry: true }])
    }
  }
  const next = () => { setPick(null); if (q + 1 >= queue.length) finish(); else setQ(q + 1) }

  if (!words.length) return (
    <div className="mx-auto max-w-xl px-4 pt-6"><Card><p className="font-bold">{mode === 'new' ? 'Hôm nay đã đủ từ mới, hoặc đã học hết kho từ hiện có.' : 'Chưa có từ nào đến hạn ôn.'}</p><Btn className="mt-3 w-full" onClick={onExit}>← Quay lại</Btn></Card></div>
  )

  return (
    <div className="mx-auto max-w-xl px-4 pb-14 pt-2">
      <div className="flex items-center gap-3">
        <button onClick={onExit} className="text-2xl" aria-label="Thoát">✕</button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full rounded-full bg-[var(--c)] transition-all" style={{ width: `${phase === 'learn' ? ((i + 1) / words.length) * 50 : phase === 'quiz' ? 50 + (q / queue.length) * 50 : 100}%` }} />
        </div>
        <span className="text-sm font-bold">{phase === 'learn' ? `${i + 1}/${words.length}` : phase === 'quiz' ? `${q + 1}/${queue.length}` : '✅'}</span>
      </div>

      {phase === 'learn' && card && (
        <div className="mt-6 grid gap-4">
          <div className="text-center text-sm font-black uppercase tracking-wide text-[var(--cd)]">{co.flag} Từ mới · {card.level}</div>
          <button onClick={() => setFlip(!flip)} className="pop min-h-72 rounded-[2rem] bg-white p-6 text-center shadow-lg">
            {card.e && <div className="text-6xl">{card.e}</div>}
            <div className="mt-2 text-4xl font-black" lang={L}>{card.cs}</div>
            {card.g && <div className="mt-1 text-base font-bold text-ink/60" lang={L}>{card.g}</div>}
            {!flip ? <div className="mt-6 text-ink/50">Chạm để xem nghĩa</div> : (
              <div className="mt-4">
                <div className="text-2xl font-bold text-[var(--cd)]">{card.vi}</div>
                {card.ex && <div className="mt-4 rounded-2xl bg-[var(--cl)] p-3 text-left"><div className="font-bold" lang={L}>{card.ex.cs}</div>{card.ex.vi && <div className="text-sm text-ink/70">{card.ex.vi}</div>}</div>}
              </div>
            )}
          </button>
          <div className="flex justify-center gap-3">
            <SpeakBtn text={card.cs} className="size-14! text-2xl" />
            {flip && card.ex && <SpeakBtn text={card.ex.cs} className="size-14! text-2xl" />}
          </div>
          <Btn onClick={() => { if (!flip) return setFlip(true); setFlip(false); if (i + 1 < words.length) setI(i + 1); else setPhase('quiz') }}>
            {!flip ? '👀 Xem nghĩa' : i + 1 < words.length ? 'Từ tiếp theo ▶' : '✍️ Kiểm tra ngay'}
          </Btn>
        </div>
      )}

      {phase === 'quiz' && task && (
        <div className="mt-6 grid gap-4">
          <div className="text-center text-sm font-black uppercase tracking-wide text-[var(--cd)]">{task.retry ? '🔁 Làm lại' : mode === 'new' ? 'Kiểm tra' : 'Ôn tập'}</div>
          <div className="rounded-[2rem] bg-white p-6 text-center shadow">
            {task.kind === 'cs2vi' && <><div className="text-sm text-ink/60">Nghĩa của từ này là gì?</div><div className="mt-2 text-4xl font-black" lang={L}>{task.w.cs}</div></>}
            {task.kind === 'vi2cs' && <><div className="text-sm text-ink/60">{co.vi.replace('tiếng', 'Tiếng')} nói thế nào?</div><div className="mt-2 text-3xl font-black">{task.w.vi}</div></>}
            {task.kind === 'ear2cs' && <><div className="text-sm text-ink/60">🎧 Nghe và chọn từ đúng</div><div className="mt-3 flex justify-center"><SpeakBtn text={task.w.cs} className="size-16! text-3xl" /></div></>}
          </div>
          <div className="grid gap-2">
            {options.map((o) => (
              <button key={o} onClick={() => choose(o)} className={`rounded-2xl border-4 bg-white p-4 text-left text-xl font-bold ${pick ? (o === answer ? 'border-emerald-500 bg-emerald-50' : o === pick ? 'border-rose-400 bg-rose-50' : 'border-ink/10 opacity-60') : 'border-ink/10'}`}
                lang={task.kind === 'cs2vi' ? 'vi' : L}>{o}</button>
            ))}
          </div>
          {pick && (
            <div className={`rounded-2xl p-3 ${pick === answer ? 'bg-emerald-100' : 'bg-rose-100'}`}>
              <div className="font-black">{pick === answer ? '✅ Đúng rồi!' : '❌ Chưa đúng – từ này sẽ hỏi lại'}</div>
              <div className="mt-1"><b lang={L}>{task.w.cs}</b> = {task.w.vi}</div>
              {task.w.g && <div className="text-sm text-ink/70" lang={L}>{task.w.g}</div>}
              <Btn className="mt-3 w-full" onClick={next}>Tiếp ▶</Btn>
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <Card className="pop mt-8 text-center">
          <div className="text-6xl">🎉</div>
          <div className="mt-2 text-2xl font-black">{mode === 'new' ? `Đã học ${words.length} từ mới!` : `Đã ôn ${words.length} từ!`}</div>
          <p className="mt-2">Đúng ngay lần đầu: {words.length - wrong.current.size}/{words.length}. {wrong.current.size ? 'Từ sai sẽ được hỏi lại vào ngày mai.' : 'Tuyệt vời!'}</p>
          <p className="mt-1 text-sm text-ink/60">Từ đã thuộc sẽ được ôn lại sau 1, 2, 4, 7, 15 rồi 30 ngày – mỗi lần nhớ đúng thì giãn ra.</p>
          <p className="mt-2 font-bold">🔥 Chuỗi {streak(s, student.id)} ngày</p>
          <Btn className="mt-4 w-full" onClick={onExit}>Xong</Btn>
        </Card>
      )}
    </div>
  )
}
