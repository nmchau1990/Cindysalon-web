// Kế hoạch học mỗi ngày: 100 % = hôm nay bé đã học xong và kiểm tra đạt các bài trong kế hoạch.
// Kế hoạch = bài tiếp theo chưa vững của Toán, Tiếng Séc và 1 môn khác xoay vòng theo ngày,
// chỉ trong phạm vi bài theo tiến độ năm học ở trường (lessonReach).
// Chọn theo kết quả TRƯỚC hôm nay, nên kế hoạch không đổi giữa ngày.
import type { Lesson, Subject } from '../types'
import { OUTLINE, lessonById, subjectsFor } from '../content/curriculum'
import { mine, type State, type Student } from '../store/progress'

export const PRACTICE_GOAL = 10 // số câu luyện tập đúng mỗi bài
export const PASS = 0.75
export const MASTER = 0.9 // kiểm tra ≥ 90 % = đã nắm bài, không cần luyện thêm
export const MAX_TRIES = 2 // chỉ 2 lần kiểm tra đầu tiên trong ngày được tính // bài kiểm tra đạt từ 75 % (điểm 2- trở lên)
const DAILY_SUBJECTS: Subject[] = ['math', 'czech']
const COUNTS = new Set(['medium', 'hard', 'mix', 'expert']) // bài kiểm tra Dễ không tính là đã nắm bài

// Tiến độ năm học ở trường Séc: 1/9 → 30/6. Hè (7–8) coi như đã học hết năm (ôn tập).
export const schoolYearProgress = (now = Date.now()) => {
  const d = new Date(now)
  const y = d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1
  const start = new Date(y, 8, 1).getTime(), end = new Date(y + 1, 5, 30).getTime()
  if (now >= end) return 1
  return Math.min(1, Math.max(0, (now - start) / (end - start)))
}
// Số bài đầu tiên (theo thứ tự chương trình) được phép vào kế hoạch: theo tiến độ năm học + 1 bài đi trước
export const lessonReach = (n: number, now = Date.now()) => Math.min(n, Math.max(1, Math.ceil(schoolYearProgress(now) * n) + 1))

export const startOfDay = (now = Date.now()) => { const d = new Date(now); d.setHours(0, 0, 0, 0); return d.getTime() }

export const dailyPlan = (s: State, st: Student, now = Date.now()): Lesson[] => {
  if (st.grade === 0) return [] // người lớn: không có kế hoạch ngày kiểu học sinh
  const t0 = startOfDay(now)
  const before = mine(s, st.id).filter((a) => a.at < t0 && a.mode === 'test' && !!a.minutes && a.total >= 10 && COUNTS.has(a.level))
  const best = (id: string) => Math.max(0, ...before.filter((a) => a.lessonId === id).map((a) => a.correct / a.total))
  // Toán + Tiếng Séc mỗi ngày, cộng 1 môn khác xoay vòng theo ngày (cả tuần đủ các môn của lớp)
  const others = subjectsFor(st.grade).map((x) => x.id).filter((id) => !DAILY_SUBJECTS.includes(id))
  const day = Math.floor((t0 - new Date(2026, 0, 1).getTime()) / 86400000 + 0.5)
  const subs = others.length ? [...DAILY_SUBJECTS, others[((day % others.length) + others.length) % others.length]] : DAILY_SUBJECTS
  return subs.flatMap((sub) => {
    const ls = OUTLINE[sub][st.grade].map((t) => (t.lessonId ? lessonById(t.lessonId) : undefined)).filter((l): l is Lesson => !!l)
    if (!ls.length) return []
    // chỉ chọn trong các bài trường đã/đang dạy tới thời điểm này (không học trước quá xa);
    // vững hết rồi thì ôn bài yếu nhất trong số đó
    const reach = ls.slice(0, lessonReach(ls.length, now))
    return [reach.find((l) => best(l.id) < PASS) ?? [...reach].sort((a, b) => best(a.id) - best(b.id))[0]]
  })
}

export const lessonToday = (s: State, sid: string, lid: string, now = Date.now()) => {
  const t0 = startOfDay(now)
  const a = mine(s, sid).filter((x) => x.at >= t0 && x.lessonId === lid)
  // chống „chọn bài dễ“: luyện tập chỉ tính câu mức Trung bình/Khó; kiểm tra chỉ tính bài kiểm tra thật
  // (có giờ, ≥ 10 câu, mức Trung bình trở lên), và chỉ 2 lần làm đầu tiên trong ngày
  const practice = a.filter((x) => x.mode === 'practice' && (x.level === 'medium' || x.level === 'hard')).reduce((n, x) => n + x.correct, 0)
  const tests = a.filter((x) => x.mode === 'test' && x.minutes && x.total >= 10 && COUNTS.has(x.level)).sort((x, y) => x.at - y.at).slice(0, MAX_TRIES)
  const test = Math.max(0, ...tests.map((x) => x.correct / x.total))
  // kiểm tra đạt ≥ 90 % (điểm 1/1-) chứng tỏ đã nắm bài → không bắt luyện tập thêm
  const mastered = test >= MASTER
  const p = mastered ? 1 : 0.5 * Math.min(1, practice / PRACTICE_GOAL) + 0.5 * Math.min(1, test / PASS)
  return { practice, test, tries: tests.length, p, mastered, done: mastered || (practice >= PRACTICE_GOAL && test >= PASS) }
}

export const dayProgress = (s: State, st: Student, now = Date.now()) => {
  const plan = dailyPlan(s, st, now)
  if (!plan.length) return 0
  return plan.reduce((n, l) => n + lessonToday(s, st.id, l.id, now).p, 0) / plan.length
}
