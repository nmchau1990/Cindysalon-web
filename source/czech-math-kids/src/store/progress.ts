// Dữ liệu của app. Hai chế độ:
//  - 'local': dùng thử trên một máy, không cần tài khoản (lưu trong trình duyệt)
//  - 'cloud': đăng nhập tài khoản phụ huynh, dữ liệu lưu trên Supabase, đồng bộ mọi máy
import { useSyncExternalStore } from 'react'
import type { Grade, Level } from '../types'

export type Student = { id: string; name: string; grade: Grade; avatar: string; hasPin?: boolean }
export type Attempt = {
  sid: string
  lessonId: string
  mode: 'practice' | 'test'
  level: Level | 'mix' | 'expert'
  correct: number
  total: number
  seconds: number
  at: number
  wrong: string[] // mã kỹ năng trả lời sai
  znamka?: number // điểm bài kiểm tra (thang 1–5 của Séc)
  minutes?: number // thời gian cho phép của bài kiểm tra
}
export type Family = { id: string; name: string; invite_code: string; max_students?: number; allow_exam?: boolean; allow_upper?: boolean; allow_adult?: boolean; allow_ai?: boolean; trial_until?: string | null }
export type State = {
  mode: 'local' | 'cloud' | null // null = chưa chọn (màn hình chào)
  email?: string
  isAdmin?: boolean // tài khoản gốc của chủ app: xem mọi gia đình (chỉ đọc)
  family?: Family | null
  students: Student[]
  attempts: Attempt[]
  pending: Attempt[] // kết quả chưa gửi được lên máy chủ (mất mạng)
  requests?: string[] // yêu cầu mở khóa đang chờ chủ app duyệt (student | exam | upper)
  approved?: { kinds: string[]; reload: boolean } // vừa được duyệt → hiện thông báo
  showVi: boolean
  speak: boolean
  keepAwake?: boolean // giữ màn hình sáng khi đang dùng app (mặc định bật)
  authNotice?: string // thông báo ở màn hình đăng nhập (vd. phiên đăng nhập đã hết)
  overlay?: 'privacy' | 'password' // cửa sổ đang mở: chính sách quyền riêng tư / đặt mật khẩu mới
  pin: string
  voiceURI: string
}

const KEY = 'czech-math-kids-v1' // dữ liệu chế độ dùng thử
const CLOUD_KEY = 'czech-math-kids-cloud-v1' // bản sao dữ liệu tài khoản (mở nhanh, dùng khi mất mạng)
const initial: State = {
  mode: null,
  students: [
    { id: 's1', name: 'Bé', grade: 1, avatar: '🦊' },
  ],
  attempts: [],
  pending: [],
  showVi: true,
  speak: true,
  pin: '',
  voiceURI: '',
}

const read = (k: string) => {
  try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null } catch { return null }
}
export const readLocal = (): State => ({ ...initial, ...(read(KEY) ?? {}) })

const load = (): State => {
  const local = read(KEY)
  const cloud = read(CLOUD_KEY)
  if (cloud?.mode === 'cloud') return { ...initial, ...cloud }
  // người dùng bản cũ (đã có dữ liệu) → tiếp tục chế độ dùng thử
  if (local) return { ...initial, mode: 'local', ...local }
  return initial
}

// hộp thông báo (chính sách, đổi mật khẩu) không mở lại sau khi tải lại trang
let state: State = { ...load(), overlay: undefined }
const subs = new Set<() => void>()

export const getState = () => state
export const setState = (fn: (s: State) => State) => {
  state = fn(state)
  try {
    if (state.mode === 'cloud') localStorage.setItem(CLOUD_KEY, JSON.stringify(state))
    else if (state.mode === 'local') localStorage.setItem(KEY, JSON.stringify(state))
  } catch { /* bộ nhớ không khả dụng */ }
  subs.forEach((f) => f())
}
export const clearCloudCache = () => { try { localStorage.removeItem(CLOUD_KEY) } catch { /* */ } }
export const useStore = () =>
  useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => state)

// Lưu một lượt học; ở chế độ tài khoản thì gửi lên máy chủ (nếu mất mạng sẽ gửi lại sau)
let pushHook: ((a: Attempt) => void) | null = null
export const onAttempt = (fn: (a: Attempt) => void) => { pushHook = fn }
export const recordAttempt = (a: Attempt) => {
  setState((s) => ({ ...s, attempts: [...s.attempts, a] }))
  if (state.mode === 'cloud') pushHook?.(a)
}

export const resetAll = () => setState((s) => ({ ...initial, mode: s.mode, pin: s.pin, family: s.family, email: s.email, students: s.mode === 'cloud' ? s.students : initial.students }))

// ---- Số liệu thống kê ----
export const APP_VERSION = '3.4.6 · 07.12.2026'
// Quyền sử dụng: dùng thử (không tài khoản) = 1 bé, lớp 1–5, chưa có ôn thi.
// Tài khoản gia đình: theo cấu hình do chủ app duyệt trên máy chủ (mặc định 1 bé, khóa ôn thi và lớp 6–9).
export type Entitlements = { maxStudents: number; exam: boolean; upper: boolean; adult: boolean; ai: boolean }
export const entitlements = (s: State): Entitlements => {
  // chỉ khi chạy thử trên máy lập trình (npm run dev) – bản build đưa lên mạng không có dòng này
  if (import.meta.env.DEV && typeof localStorage !== 'undefined' && localStorage.getItem('cmk-e2e-open')) return { maxStudents: 99, exam: true, upper: true, adult: true, ai: true }
  if (s.mode === 'cloud' && s.isAdmin) return { maxStudents: 99, exam: true, upper: true, adult: true, ai: true }
  // dùng thử đầy đủ 10 ngày (trial_until trên máy chủ): mở mọi module, tối đa 5 bé
  if (s.mode === 'cloud' && s.family && trialDaysLeft(s) > 0) return { maxStudents: Math.max(5, s.family.max_students ?? 1), exam: true, upper: true, adult: true, ai: true }
  if (s.mode === 'cloud' && s.family) return { maxStudents: s.family.max_students ?? 1, exam: !!s.family.allow_exam, upper: !!s.family.allow_upper, adult: !!s.family.allow_adult, ai: !!s.family.allow_ai }
  return { maxStudents: 1, exam: false, upper: false, adult: false, ai: false }
}
// số ngày dùng thử đầy đủ còn lại (0 = hết / không có)
export const trialDaysLeft = (s: State, now = Date.now()) => {
  const t = s.mode === 'cloud' && s.family?.trial_until ? Date.parse(s.family.trial_until) : NaN
  return Number.isFinite(t) && t > now ? Math.ceil((t - now) / 86400000) : 0
}
// người lớn (grade 0) học tiếng Séc: không tính vào số bé
export const isAdult = (st: { grade: number }) => st.grade === 0
export const kids = (s: State) => s.students.filter((x) => !isAdult(x))
export const adults = (s: State) => s.students.filter(isAdult)
export const MAX_ADULTS = 4
// bé thứ mấy vượt giới hạn thì bị khóa (dữ liệu cũ vẫn giữ); người lớn không bị khóa (A1 miễn phí)
export const studentLocked = (s: State, sid: string) => kids(s).findIndex((x) => x.id === sid) >= entitlements(s).maxStudents

export const DAILY_GOAL = 15
export const dayKey = (t: number) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}
export const mine = (s: State, sid: string) => s.attempts.filter((a) => a.sid === sid)
export const stars = (s: State, sid: string) => mine(s, sid).reduce((n, a) => n + a.correct, 0)
export const todayCorrect = (s: State, sid: string) => {
  const k = dayKey(Date.now())
  return mine(s, sid).filter((a) => dayKey(a.at) === k).reduce((n, a) => n + a.correct, 0)
}
export const streak = (s: State, sid: string) => {
  const days = new Set(mine(s, sid).map((a) => dayKey(a.at)))
  let n = 0
  const d = new Date()
  if (!days.has(dayKey(d.getTime()))) d.setDate(d.getDate() - 1)
  while (days.has(dayKey(d.getTime()))) { n++; d.setDate(d.getDate() - 1) }
  return n
}

export const lessonStats = (s: State, sid: string, lessonId: string) => {
  const a = mine(s, sid).filter((x) => x.lessonId === lessonId)
  const correct = a.reduce((n, x) => n + x.correct, 0)
  const total = a.reduce((n, x) => n + x.total, 0)
  const bestTest = Math.max(0, ...a.filter((x) => x.mode === 'test').map((x) => x.correct / x.total))
  return { sessions: a.length, correct, total, acc: total ? correct / total : 0, bestTest }
}

export const BADGES = [
  { id: 'first', icon: '🌱', cs: 'První lekce', vi: 'Bài học đầu tiên', test: (s: State, sid: string) => mine(s, sid).length >= 1 },
  { id: 'stars50', icon: '⭐', cs: '50 hvězd', vi: '50 ngôi sao', test: (s: State, sid: string) => stars(s, sid) >= 50 },
  { id: 'stars200', icon: '🌟', cs: '200 hvězd', vi: '200 ngôi sao', test: (s: State, sid: string) => stars(s, sid) >= 200 },
  { id: 'perfect', icon: '🏆', cs: 'Test bez chyby', vi: 'Bài kiểm tra không sai câu nào', test: (s: State, sid: string) => mine(s, sid).some((a) => a.mode === 'test' && a.correct === a.total) },
  { id: 'streak3', icon: '🔥', cs: '3 dny v řadě', vi: 'Học 3 ngày liền', test: (s: State, sid: string) => streak(s, sid) >= 3 },
  { id: 'streak7', icon: '🚀', cs: '7 dní v řadě', vi: 'Học 7 ngày liền', test: (s: State, sid: string) => streak(s, sid) >= 7 },
]

// Tên kỹ năng bằng tiếng Việt cho báo cáo phụ huynh
export const SKILL_VI: Record<string, string> = {
  'g1-add-objects': 'Cộng bằng cách đếm hình',
  'g1-add10': 'Cộng trong phạm vi 10',
  'g1-sub10': 'Trừ trong phạm vi 10',
  'g1-missing': 'Tìm số còn thiếu',
  'g1-compare': 'So sánh hai số',
  'g1-compare-expr': 'So sánh phép tính với số',
  'g1-coins': 'Đếm tiền xu',
  'g1-money-change': 'Tính tiền còn lại',
  'g1-money-total': 'Tính tổng tiền phải trả',
  'g3-times-easy': 'Nhân với 1, 2, 5, 10',
  'g3-times-all': 'Bảng cửu chương 2–10',
  'g3-times-match': 'Nối phép nhân với kết quả',
  'g3-times-missing': 'Tìm thừa số còn thiếu',
  'g3-div-exact': 'Chia hết trong bảng',
  'g3-div-rem': 'Chia có dư',
  'g3-div-word': 'Toán đố chia có dư',
  'g3-col-add': 'Cộng đặt tính không nhớ',
  'g3-col-add-carry': 'Cộng đặt tính có nhớ',
  'g3-col-sub-carry': 'Trừ đặt tính có nhớ',
  'g3-word-sub': 'Toán đố phép trừ',
  'g3-word-add': 'Toán đố phép cộng',
  'g5-order-mul-first': 'Nhân trước, cộng sau',
  'g5-order-brackets': 'Tính trong ngoặc trước',
  'g5-order-mixed': 'Nhân, chia trước khi trừ',
  'g5-order-full': 'Biểu thức nhiều bước',
  'g5-frac-read': 'Đọc phân số từ hình',
  'g5-frac-of': 'Tìm phân số của một số',
  'g5-frac-addsub': 'Cộng, trừ phân số cùng mẫu',
  'g5-frac-compare': 'So sánh phân số cùng mẫu',
  'g5-perimeter': 'Tính chu vi',
  'g5-area': 'Tính diện tích',
  'g5-perimeter-word': 'Toán đố chu vi',
  'g5-perimeter-reverse': 'Tìm cạnh khi biết chu vi',
  'g2-tens': 'Cộng trừ số tròn chục',
  'g2-add-cross': 'Cộng qua chục',
  'g2-sub-cross': 'Trừ qua chục',
  'g2-add-2d': 'Cộng hai số có 2 chữ số',
  'g2-sub-2d': 'Trừ hai số có 2 chữ số',
  'g2-word': 'Toán đố phạm vi 100',
  'g2-times-groups': 'Nhân bằng cách đếm nhóm',
  'g2-times': 'Bảng nhân 2–5',
  'g2-div': 'Chia trong bảng 2–5',
  'g2-clock-full': 'Đọc giờ đúng',
  'g2-clock-half': 'Đọc giờ rưỡi, 15 phút',
  'g2-clock-words': 'Hiểu cách nói giờ kiểu Séc',
  'g4-round-10': 'Làm tròn đến hàng chục',
  'g4-round-100': 'Làm tròn đến hàng trăm',
  'g4-round-1000': 'Làm tròn đến hàng nghìn',
  'g4-mul-easy': 'Nhân số 2 chữ số với số 1 chữ số',
  'g4-mul-medium': 'Nhân số 3 chữ số với số 1 chữ số',
  'g4-mul-hard': 'Nhân với số có 2 chữ số',
  'g4-div-easy': 'Chia số 2 chữ số',
  'g4-div-medium': 'Chia số 3 chữ số',
  'g4-div-rem': 'Chia đặt tính có dư',
  'cz1-first-letter': 'Tiếng Séc: chữ cái đầu',
  'cz1-syllables': 'Tiếng Séc: đếm âm tiết',
  'cz1-pick-syllables': 'Tiếng Séc: chọn từ theo số âm tiết',
  'cz2-rule': 'Tiếng Séc: phụ âm cứng/mềm',
  'cz2-word': 'Tiếng Séc: điền y/i',
  'cz2-word-long': 'Tiếng Séc: điền i/í/y/ý',
  'cz3-which': 'Tiếng Séc: nhận ra từ liệt kê sau B',
  'cz3-fill': 'Tiếng Séc: điền y/i sau B',
  'cz4-easy': 'Tiếng Séc: danh/tính/động từ',
  'cz4-medium': 'Tiếng Séc: 6 từ loại',
  'cz4-number': 'Tiếng Séc: số thứ tự 10 từ loại',
  'cz5-question': 'Tiếng Séc: câu hỏi của các cách',
  'cz5-phrase': 'Tiếng Séc: xác định cách',
  'ex8-math-easy': 'Thi thử: bài toán kiểu đề thi (gym. 8 năm)',
  'ex8-math-medium': 'Thi thử: bài toán kiểu đề thi (gym. 8 năm)',
  'ex8-math-hard': 'Thi thử: bài toán kiểu đề thi (gym. 8 năm)',
  'ex6-math-easy': 'Thi thử: bài toán kiểu đề thi (gym. 6 năm)',
  'ex6-math-medium': 'Thi thử: bài toán kiểu đề thi (gym. 6 năm)',
  'ex6-math-hard': 'Thi thử: bài toán kiểu đề thi (gym. 6 năm)',
  'ex4-math-easy': 'Thi thử: bài toán kiểu đề thi (cấp 3)',
  'ex4-math-medium': 'Thi thử: bài toán kiểu đề thi (cấp 3)',
  'ex4-math-hard': 'Thi thử: bài toán kiểu đề thi (cấp 3)',
  'ex8-read-text': 'Thi thử: đọc hiểu văn bản (gym. 8 năm)',
  'ex6-read-text': 'Thi thử: đọc hiểu văn bản (gym. 6 năm)',
  'ex4-read-text': 'Thi thử: đọc hiểu văn bản (cấp 3)',
  'cz5-number': 'Tiếng Séc: số thứ tự các cách',
}
