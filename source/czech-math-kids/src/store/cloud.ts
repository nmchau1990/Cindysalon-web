// Kết nối tài khoản (Supabase). Khoá „publishable“ dưới đây được thiết kế để nằm trong app;
// dữ liệu được bảo vệ bằng luật RLS trên máy chủ: mỗi gia đình chỉ đọc/ghi được dữ liệu của mình.
import { tx } from '../i18n'
import { createClient } from '@supabase/supabase-js'
import type { Grade } from '../types'
import { getState, onAttempt, readLocal, setState, clearCloudCache, type Attempt, type Family, type Student } from './progress'

const URL = 'https://bwzmkotsvojchhcaxzub.supabase.co'
const KEY = 'sb_publishable_YHmPvQRyPwEmc0JbgUaZLQ_izZ1tQqO'
export const sb = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'czech-math-kids-auth' } })

// ---- lỗi → câu tiếng Việt dễ hiểu ----
export const viError = (e: unknown): string => {
  const m = String((e as { message?: string })?.message ?? e)
  if (/Invalid login credentials/i.test(m)) return tx('Sai email hoặc mật khẩu.')
  if (/already registered|already been registered/i.test(m)) return tx('Email này đã có tài khoản – hãy chọn Đăng nhập.')
  if (/Email not confirmed/i.test(m)) return tx('Email chưa được xác nhận. Kiểm tra hộp thư (cả mục Spam).')
  if (/New password should be different|same_password/i.test(m)) return tx('Mật khẩu mới phải khác mật khẩu cũ. Muốn giữ mật khẩu cũ thì bấm „Để sau“ – mật khẩu cũ vẫn dùng được.')
  if (/Password should be|weak/i.test(m)) return tx('Mật khẩu quá yếu – dùng ít nhất 8 ký tự.')
  if (/rate limit|too many/i.test(m)) return tx('Thử quá nhiều lần, đợi vài phút rồi thử lại.')
  if (/invalid_code/.test(m)) return tx('Mã mời không đúng.')
  if (/invalid_pin/.test(m)) return tx('Mã PIN phải gồm 4 chữ số.')
  if (/limit_students/.test(m)) return tx('Tài khoản đã đủ số bé được phép. Muốn thêm bé, hãy liên hệ chủ app để được duyệt.')
  if (/locked_upper/.test(m)) return tx('Lớp 6–9 đang khóa. Liên hệ chủ app để được mở.')
  if (/limit_adults/.test(m)) return tx('Mỗi gia đình tối đa 4 người lớn học tiếng Séc.')
  if (/locked_adult/.test(m)) return tx('Tiếng Séc A2–B2 đang khóa. Liên hệ chủ app để được mở.')
  if (/adult_profile/.test(m)) return tx('Hồ sơ người lớn không đổi sang hồ sơ bé được.')
  if (/locked_exam/.test(m)) return tx('Phần ôn thi đang khóa. Liên hệ chủ app để được mở.')
  if (/one_family_only/.test(m)) return tx('Mỗi tài khoản chỉ tạo được 1 gia đình.')
  if (/duplicate key.*cmk_requests/.test(m)) return tx('Yêu cầu đã được gửi, đang chờ duyệt.')
  if (/not authorized|Email address .* not authorized/i.test(m)) return tx('Hệ thống chưa gửi được email cho địa chỉ này. Hãy liên hệ chủ app để được đặt mật khẩu tạm.')
  if (/user_not_found/.test(m)) return tx('Không tìm thấy tài khoản với email này.')
  if (/weak_password/.test(m)) return tx('Mật khẩu phải có ít nhất 8 ký tự.')
  if (/admin_cannot_delete/.test(m)) return tx('Tài khoản gốc không xóa được.')
  if (/permission denied for|JWT expired|invalid JWT|session_not_found|refresh_token/i.test(m)) return tx('Phiên đăng nhập đã hết. Bấm 🚪 Đăng xuất ở màn hình chọn bé rồi đăng nhập lại.')
  if (/fetch|network|Failed to fetch/i.test(m)) return tx('Không có mạng. Kiểm tra kết nối rồi thử lại.')
  return tx('Có lỗi: {0}', m)
}

// ---- đăng ký / đăng nhập ----
export const signUp = async (email: string, password: string) => {
  const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: 'https://cindysalon.at/hoc/' } })
  if (error) throw error
  return { needsConfirm: !data.session }
}
export const signIn = async (email: string, password: string) => {
  const { error } = await sb.auth.signInWithPassword({ email, password })
  if (error) throw error
  await loadAll()
}
// chỉ đăng xuất máy này – các máy khác của gia đình vẫn đăng nhập
export const signOut = async (notice?: string) => {
  await sb.auth.signOut({ scope: 'local' }).catch(() => {})
  clearCloudCache()
  setState((s) => ({ ...readLocal(), showVi: s.showVi, speak: s.speak, voiceURI: s.voiceURI, mode: null, authNotice: notice }))
}
const EXPIRED = () => tx('Phiên đăng nhập trên máy này đã hết. Bố mẹ đăng nhập lại nhé – dữ liệu vẫn còn nguyên.')

// ---- tải toàn bộ dữ liệu gia đình ----
type StudentRow = { id: string; name: string; grade: number; avatar: string; pin_hash: string | null }
type AttemptRow = { student_id: string; lesson_id: string; mode: 'practice' | 'test'; level: Attempt['level']; correct: number; total: number; seconds: number; at: string; wrong: string[]; znamka: number | null; minutes: number | null }
const toStudent = (r: StudentRow): Student => ({ id: r.id, name: r.name, grade: r.grade as Grade, avatar: r.avatar, hasPin: !!r.pin_hash })
const toAttempt = (r: AttemptRow): Attempt => ({
  sid: r.student_id, lessonId: r.lesson_id, mode: r.mode, level: r.level, correct: r.correct, total: r.total, seconds: r.seconds,
  at: new Date(r.at).getTime(), wrong: r.wrong ?? [], znamka: r.znamka ?? undefined, minutes: r.minutes ?? undefined,
})
const toRow = (a: Attempt) => ({
  student_id: a.sid, lesson_id: a.lessonId, mode: a.mode, level: a.level, correct: a.correct, total: a.total,
  seconds: a.seconds, at: new Date(a.at).toISOString(), wrong: a.wrong, znamka: a.znamka ?? null, minutes: a.minutes ?? null,
})

// so sánh quyền cũ và mới: trả về những gì vừa được mở
const gained = (a: Family | null | undefined, b: Family | null) => {
  if (!a || !b || a.id !== b.id) return []
  const k: string[] = []
  if ((b.max_students ?? 1) > (a.max_students ?? 1)) k.push('student')
  if (b.allow_exam && !a.allow_exam) k.push('exam')
  if (b.allow_upper && !a.allow_upper) k.push('upper')
  if (b.allow_adult && !a.allow_adult) k.push('adult')
  if (b.allow_ai && !a.allow_ai) k.push('ai')
  return k
}
const FAMILY_COLS = 'id,name,invite_code,max_students,allow_exam,allow_upper,allow_adult,allow_ai,trial_until'

// kiểm tra nhẹ (mỗi 30 giây / khi mở lại app): chủ app đã duyệt chưa?
export const checkApproval = async () => {
  const s = getState()
  if (s.mode !== 'cloud' || !s.family) return
  const f = await sb.from('cmk_families').select(FAMILY_COLS).eq('id', s.family.id).single()
  if (f.error || !f.data) return
  const fam = f.data as Family
  const k = gained(s.family, fam)
  if (k.length) setState((x) => ({ ...x, family: fam, requests: (x.requests ?? []).filter((r) => !k.includes(r)), approved: { kinds: k, reload: true } }))
}

export const loadAll = async () => {
  // không còn phiên đăng nhập (hết hạn / bị thu hồi) → về màn hình đăng nhập thay vì hiện dữ liệu cũ rồi báo lỗi quyền
  const { data: sess } = await sb.auth.getSession()
  if (!sess.session) { if (getState().mode === 'cloud') await signOut(EXPIRED()); return false }
  const { data: u, error: ue } = await sb.auth.getUser()
  if (!u.user) {
    if (ue && !/fetch|network|Failed/i.test(ue.message) && getState().mode === 'cloud') await signOut(EXPIRED()) // mất mạng thì giữ dữ liệu cũ
    return false
  }
  // gia đình của chính mình (qua bảng thành viên – quản trị viên xem được mọi gia đình nên không lấy thẳng)
  const { data: mem, error } = await sb.from('cmk_members').select('family_id, created_at').eq('user_id', u.user.id).order('created_at').limit(1)
  if (error) throw error
  let family: Family | null = null
  if (mem?.[0]) {
    const f = await sb.from('cmk_families').select(FAMILY_COLS).eq('id', mem[0].family_id).single()
    if (f.error) throw f.error
    family = f.data as Family
  }
  const adm = await sb.rpc('cmk_is_admin')
  const isAdmin = adm.data === true
  let students: Student[] = [], attempts: Attempt[] = [], requests: string[] = []
  if (family) {
    const rq = await sb.from('cmk_requests').select('kind').eq('family_id', family.id).eq('status', 'open')
    requests = (rq.data ?? []).map((r: { kind: string }) => r.kind)
    const st = await sb.from('cmk_students').select('id,name,grade,avatar,pin_hash').eq('family_id', family.id).order('created_at')
    if (st.error) throw st.error
    students = (st.data as StudentRow[]).map(toStudent)
    if (students.length) {
      const at = await sb.from('cmk_attempts').select('student_id,lesson_id,mode,level,correct,total,seconds,at,wrong,znamka,minutes')
        .in('student_id', students.map((s) => s.id)).order('at').limit(5000)
      if (at.error) throw at.error
      attempts = (at.data as AttemptRow[]).map(toAttempt)
    }
  }
  const k = gained(getState().family, family)
  setState((s) => ({ ...s, ...(k.length ? { approved: { kinds: k, reload: false } } : {}), mode: 'cloud', email: u.user!.email, isAdmin, family, students, requests, attempts: [...attempts, ...(s.mode === 'cloud' ? s.pending : [])] }))
  await flushPending()
  return true
}

// ---- gia đình ----
export const createFamily = async (name: string) => {
  const { error } = await sb.rpc('cmk_create_family', { p_name: name })
  if (error) throw error
  await loadAll()
}
export const joinFamily = async (code: string) => {
  const { error } = await sb.rpc('cmk_join_family', { p_code: code })
  if (error) throw error
  await loadAll()
}

// ---- học sinh ----
export const addStudent = async (name: string, grade: Grade, avatar: string, pin: string) => {
  const fam = getState().family
  if (!fam) return
  const { data, error } = await sb.from('cmk_students').insert({ family_id: fam.id, name, grade, avatar }).select('id').single()
  if (error) throw error
  if (pin) await setPin(data.id, pin)
  await loadAll()
  return data.id as string
}
export const updateStudent = async (id: string, p: { name?: string; grade?: Grade; avatar?: string }) => {
  setState((s) => ({ ...s, students: s.students.map((x) => (x.id === id ? { ...x, ...p } : x)) }))
  const { error } = await sb.from('cmk_students').update(p).eq('id', id)
  if (error) throw error
}
export const deleteStudent = async (id: string) => {
  const { error } = await sb.from('cmk_students').delete().eq('id', id)
  if (error) throw error
  setState((s) => ({ ...s, students: s.students.filter((x) => x.id !== id), attempts: s.attempts.filter((a) => a.sid !== id) }))
}
export const setPin = async (id: string, pin: string) => {
  const { error } = await sb.rpc('cmk_set_pin', { p_student: id, p_pin: pin })
  if (error) throw error
  setState((s) => ({ ...s, students: s.students.map((x) => (x.id === id ? { ...x, hasPin: !!pin } : x)) }))
}
export const checkPin = async (id: string, pin: string) => {
  const { data, error } = await sb.rpc('cmk_check_pin', { p_student: id, p_pin: pin })
  if (error) throw error
  return data === true
}
export const resetCloudProgress = async () => {
  const ids = getState().students.map((s) => s.id)
  if (ids.length) {
    const { error } = await sb.from('cmk_attempts').delete().in('student_id', ids)
    if (error) throw error
  }
  setState((s) => ({ ...s, attempts: [], pending: [] }))
}

// ---- gửi kết quả học; mất mạng thì để hàng chờ, gửi lại sau ----
const push = async (a: Attempt) => {
  const { error } = await sb.from('cmk_attempts').insert(toRow(a))
  if (error) setState((s) => ({ ...s, pending: [...s.pending, a] }))
}
export const flushPending = async () => {
  const p = getState().pending
  if (!p.length) return
  const { error } = await sb.from('cmk_attempts').insert(p.map(toRow))
  if (!error) setState((s) => ({ ...s, pending: [] }))
}
onAttempt((a) => { void push(a) })
try { addEventListener('online', () => { void flushPending() }) } catch { /* */ }

// ---- chuyển dữ liệu dùng thử trên máy này lên tài khoản ----
export const localHasData = () => readLocal().attempts.length > 0
export const importLocal = async () => {
  const local = readLocal()
  const map = new Map<string, string>()
  for (const st of local.students) {
    const id = await addStudent(st.name, st.grade, st.avatar, '')
    if (id) map.set(st.id, id)
  }
  const rows = local.attempts.filter((a) => map.has(a.sid)).map((a) => toRow({ ...a, sid: map.get(a.sid)! }))
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await sb.from('cmk_attempts').insert(rows.slice(i, i + 500))
    if (error) throw error
  }
  await loadAll()
}

// ---- xin mở khóa (phụ huynh) ----
export const requestUnlock = async (kind: 'student' | 'exam' | 'upper' | 'adult' | 'ai', note = '') => {
  const fam = getState().family
  if (!fam) throw new Error('no_family')
  const { error } = await sb.from('cmk_requests').insert({ family_id: fam.id, kind, note: note.slice(0, 300) || null })
  if (error && !/duplicate key/.test(error.message)) throw error
  setState((s) => ({ ...s, requests: [...new Set([...(s.requests ?? []), kind])] }))
}

// ---- quản trị viên: xem mọi gia đình, duyệt quyền ----
export type FamilyOverview = { family_id: string; family_name: string; created_at: string; parents: string[]; students: number; attempts: number; last_activity: string | null
  max_students: number; allow_exam: boolean; allow_upper: boolean; open_requests: string[]; allow_adult: boolean; adults: number; allow_ai: boolean; ai_uses: number; trial_until: string | null }
export const adminSetFamily = async (familyId: string, max: number, exam: boolean, upper: boolean, adult: boolean, ai: boolean) => {
  const { error } = await sb.rpc('cmk_admin_set_family', { p_family: familyId, p_max: max, p_exam: exam, p_upper: upper, p_adult: adult, p_ai: ai })
  if (error) throw error
}
// gia hạn dùng thử: days > 0 cộng thêm (từ hạn hiện tại hoặc hôm nay), days = 0 kết thúc ngay
export const adminSetTrial = async (familyId: string, days: number) => {
  const { data, error } = await sb.rpc('cmk_admin_set_trial', { p_family: familyId, p_days: days })
  if (error) throw error
  return data as string
}
export const adminOverview = async () => {
  const { data, error } = await sb.rpc('cmk_admin_overview')
  if (error) throw error
  return data as FamilyOverview[]
}
export const adminFamily = async (familyId: string) => {
  const st = await sb.from('cmk_students').select('id,name,grade,avatar,pin_hash').eq('family_id', familyId).order('created_at')
  if (st.error) throw st.error
  const students = (st.data as StudentRow[]).map(toStudent)
  let attempts: Attempt[] = []
  if (students.length) {
    const at = await sb.from('cmk_attempts').select('student_id,lesson_id,mode,level,correct,total,seconds,at,wrong,znamka,minutes').in('student_id', students.map((x) => x.id)).order('at').limit(5000)
    if (at.error) throw at.error
    attempts = (at.data as AttemptRow[]).map(toAttempt)
  }
  return { students, attempts }
}

// ---- quên mật khẩu ----
export const requestPasswordReset = async (email: string) => {
  const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: 'https://cindysalon.at/hoc/' })
  if (error) throw error
}
export const updatePassword = async (password: string) => {
  const { error } = await sb.auth.updateUser({ password })
  if (error) throw error
}
// liên kết trong email đặt lại mật khẩu → mở hộp „Đặt mật khẩu mới“
export const onPasswordRecovery = (cb: () => void) => sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') cb() }).data.subscription

// ---- báo câu hỏi sai ----
export type ReportInput = { lesson_id: string; skill?: string; question: string; answer?: string; note?: string; app_version?: string }
export const sendReport = async (r: ReportInput) => {
  const fam = getState().family
  const { error } = await sb.from('cmk_reports').insert({ ...r, family_id: fam?.id ?? null, question: r.question.slice(0, 600), note: r.note?.slice(0, 500) || null })
  if (error) throw error
}

// ---- GDPR: tự xóa tài khoản ----
export const deleteMyAccount = async () => {
  const { error } = await sb.rpc('cmk_delete_my_account')
  if (error) throw error
  await sb.auth.signOut()
  clearCloudCache()
  setState((s) => ({ ...readLocal(), showVi: s.showVi, speak: s.speak, voiceURI: s.voiceURI, mode: null }))
}

// ---- quản trị: báo lỗi, đặt mật khẩu tạm ----
export type Report = { id: string; lesson_id: string; skill: string | null; question: string; answer: string | null; note: string | null; app_version: string | null; created_at: string; status: string }
export const adminReports = async () => {
  const { data, error } = await sb.from('cmk_reports').select('id,lesson_id,skill,question,answer,note,app_version,created_at,status').order('created_at', { ascending: false }).limit(300)
  if (error) throw error
  return data as Report[]
}
export const adminReportStatus = async (id: string, status: 'open' | 'fixed' | 'ok') => {
  const { error } = await sb.rpc('cmk_admin_report_status', { p_id: id, p_status: status })
  if (error) throw error
}
export const adminResetPassword = async (email: string, password: string) => {
  const { error } = await sb.rpc('cmk_admin_reset_password', { p_email: email, p_password: password })
  if (error) throw error
}

// ---------- Mã PIN bố mẹ dùng chung cả gia đình (đăng nhập máy khác không phải tạo lại) ----------
const fam = () => getState().family?.id
export const familyPinExists = async (): Promise<boolean> => {
  const { data, error } = await sb.rpc('cmk_family_pin_set', { p_family: fam() })
  if (error) throw error
  return data === true
}
export const setFamilyPin = async (pin: string) => {
  const { error } = await sb.rpc('cmk_set_family_pin', { p_family: fam(), p_pin: pin })
  if (error) throw error
}
export const checkFamilyPin = async (pin: string): Promise<boolean> => {
  const { data, error } = await sb.rpc('cmk_check_family_pin', { p_family: fam(), p_pin: pin })
  if (error) throw error
  return data === true
}
