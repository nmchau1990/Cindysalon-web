// Thanh thử thách hằng ngày cho người lớn (giống „Dnešní plán“ của các bé):
// 1) từ mới đủ mục tiêu, 2) ôn hết từ đến hạn, 3) bài học hôm nay: luyện 10 câu đúng (TB/Khó) + kiểm tra ≥ 75 %.
// Bài hôm nay = bài tiếp theo chưa vững (chọn theo kết quả TRƯỚC hôm nay, không đổi giữa ngày).
import { useState } from 'react'
import { CEFRS, COURSES, isRealie, levelFree, type Cefr, type Course } from '../content/adult'
import { useCourse } from './courseCtx'
import { getStartLv, setStartLv, useCourseVer } from '../store/course'
import { entitlements, mine, useStore, type Student } from '../store/progress'
import { cbook, dailyGoal, dueWords, newToday, today, useWords } from '../store/words'
import { MAX_TRIES, PASS, PRACTICE_GOAL, lessonToday, startOfDay } from '../engine/daily'

export const adultTodayLesson = (s: ReturnType<typeof useStore>, st: Student, co: Course = COURSES.cs) => {
  const ADULT = co.levels
  const t0 = startOfDay()
  const open = entitlements(s).adult
  const before = mine(s, st.id).filter((a) => a.at < t0 && a.mode === 'test' && a.total >= 10)
  const best = (id: string) => Math.max(0, ...before.filter((a) => a.lessonId === id).map((a) => a.correct / a.total))
  // bắt đầu từ mức người học đã chọn (bỏ qua các mức thấp hơn)
  const from = CEFRS.indexOf(getStartLv(st.id, co.id))
  const avail: Cefr[] = CEFRS.filter((c) => levelFree(c) || open)
  const levels: Cefr[] = avail.filter((c) => CEFRS.indexOf(c) >= from).length ? avail.filter((c) => CEFRS.indexOf(c) >= from) : avail
  for (const c of levels) { const l = ADULT[c].filter((x) => !isRealie(x.id)).find((x) => best(x.id) < PASS); if (l) return l }
  return ADULT[levels[levels.length - 1]][0]
}

export function AdultPlan({ student, onWords, onLesson }: { student: Student; onWords: (m: 'new' | 'review') => void; onLesson: (id: string) => void }) {
  const s = useStore()
  const co = useCourse()
  useWords()
  useCourseVer()
  const [info, setInfo] = useState(false)
  const startLv = getStartLv(student.id, co.id)
  const open = entitlements(s).adult
  const t0 = startOfDay()
  const goal = dailyGoal(student.id)
  const learned = newToday(student.id, co.id)
  const due = dueWords(student.id, co.id).length
  const reviewed = Object.values(cbook(student.id, co.id)).filter((w) => w.at >= t0 && w.seen !== today()).length
  const lesson = adultTodayLesson(s, student, co)
  const lt = lessonToday(s, student.id, lesson.id)
  const items = [
    { k: 'w', icon: learned >= goal ? '✅' : '📚', title: `Từ mới: ${Math.min(learned, goal)}/${goal}`, sub: learned >= goal ? 'Xong mục tiêu từ mới' : 'Thẻ từ + kiểm tra nhanh', p: Math.min(1, learned / goal), go: () => onWords('new') },
    ...(due + reviewed > 0 ? [{ k: 'r', icon: due === 0 ? '✅' : '🔁', title: due ? `Ôn tập: còn ${due} từ` : `Ôn tập: xong ${reviewed} từ`, sub: 'Từ đến hạn ôn hôm nay', p: reviewed / (reviewed + due), go: () => onWords('review') }] : []),
    { k: 'l', icon: lt.done ? '✅' : lesson.icon, title: lesson.title.cs, sub: `✏️ ${Math.min(lt.practice, PRACTICE_GOAL)}/${PRACTICE_GOAL} · 📝 ${lt.test >= PASS ? `✓ ${Math.round(lt.test * 100)} %` : lt.tries >= MAX_TRIES ? 'hết lượt, mai thử lại' : lt.test > 0 ? `${Math.round(lt.test * 100)} % → ${PASS * 100} %` : 'chưa thi'}`, p: lt.p, go: () => onLesson(lesson.id) },
  ]
  const pct = Math.round((items.reduce((n, x) => n + x.p, 0) / items.length) * 100)
  return (
    <div className="mt-4 rounded-3xl bg-[var(--c)] p-5 text-white shadow">
      <div className="text-2xl font-black">{co.t.hello}, {student.name}! 👋 <span className="text-xl">{co.flag}</span></div>
      <div className="mt-3 flex items-center justify-between font-bold">
        <span>🎯 {co.t.plan} · Thử thách hôm nay</span>
        <span className="whitespace-nowrap text-xl font-black tabular-nums">{pct >= 100 ? '✅ ' : ''}{pct} %</span>
      </div>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-white/30"><div className="h-full rounded-full bg-amber-300 transition-all" style={{ width: `${pct}%` }} /></div>
      <div className="mt-3 grid gap-2">
        {items.map((it) => (
          <button key={it.k} onClick={it.go} className="flex items-center gap-3 rounded-2xl bg-white/15 p-2 text-left active:scale-[.98]">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25 text-2xl">{it.icon}</span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate font-extrabold">{it.title}</span>
              <span className="block text-sm font-bold opacity-90">{it.sub}</span>
            </span>
            <span className="text-xl">›</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-sm font-bold">
        <span className="shrink-0">Học từ mức:</span>
        <div className="grid flex-1 grid-cols-4 gap-1" role="tablist" aria-label="Mức bắt đầu">
          {CEFRS.map((c) => {
            const lock = !levelFree(c) && !open
            return <button key={c} role="tab" aria-selected={startLv === c} disabled={lock} onClick={() => setStartLv(student.id, co.id, c)}
              className={`rounded-xl py-1.5 font-black ${startLv === c ? 'bg-white text-[var(--cd)]' : 'bg-white/15'} ${lock ? 'opacity-50' : ''}`}>{c}{lock ? ' 🔒' : ''}</button>
          })}
        </div>
      </div>
      {pct >= 100 && <div className="mt-3 rounded-2xl bg-white/20 p-2 text-center font-black">🎉 Hoàn thành thử thách hôm nay! Giữ chuỗi ngày học nhé.</div>}
      <button onClick={() => setInfo(!info)} className="mt-2 text-sm font-bold underline underline-offset-4 opacity-90">Cách tính %?</button>
      {info && <p className="mt-1 text-sm opacity-95">App tự chọn bài hôm nay: bài tiếp theo bạn chưa vững, tính từ mức bạn chọn ở „Học từ mức“ (đã học A1 rồi thì chọn A2 hoặc B1 – từ mới cũng bắt đầu từ mức đó) (kiểm tra chưa đạt {PASS * 100} %), theo kết quả đến hết hôm qua. Thử thách gồm: học đủ số từ mới mục tiêu; ôn hết từ đến hạn (nếu có); bài hôm nay = 50 % làm đúng {PRACTICE_GOAL} câu luyện mức Trung bình/Khó + 50 % bài kiểm tra 10 hoặc 20 câu đạt ≥ {PASS * 100} % (chỉ 2 lần kiểm tra đầu tiên trong ngày được tính). Mỗi phần chia đều thành 100 %.</p>}
    </div>
  )
}
