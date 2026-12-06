// Tài khoản + đồng bộ Supabase (project master-ai, bảng pno_*). Khoá publishable được thiết kế để nằm trong app;
// dữ liệu được bảo vệ bằng RLS trên máy chủ (mỗi tài khoản chỉ đọc/ghi dữ liệu của mình).
import { createClient, type Session } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { getState, mergeStates, readGuest, setState, subscribe, switchAccount, type State } from './progress'
import { getLang, T4 as t, tr } from '../i18n'

const URL = 'https://bwzmkotsvojchhcaxzub.supabase.co'
const KEY = 'sb_publishable_YHmPvQRyPwEmc0JbgUaZLQ_izZ1tQqO'
export const sb = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pno-auth' } })

// ---------- trạng thái đăng nhập ----------
export type AuthMode = 'loading' | 'none' | 'guest' | 'user'
let mode: AuthMode = 'loading' as AuthMode
let session: Session | null = null
let studentId: string | null = null
type SyncStatus = 'idle' | 'syncing' | 'ok' | 'offline'
let syncStatus: SyncStatus = 'idle' as SyncStatus
const subs = new Set<() => void>()
const notify = () => { snap = { mode, email: session?.user.email ?? null, syncStatus }; subs.forEach(f => f()) }
let snap: { mode: AuthMode; email: string | null; syncStatus: typeof syncStatus } = { mode, email: null, syncStatus }
export function useAuth() { return useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => snap, () => snap) }

const GUEST_FLAG = 'pno-guest'
export function startGuest() { try { localStorage.setItem(GUEST_FLAG, '1') } catch { /* */ } switchAccount(null); mode = 'guest'; notify() }

export async function initAuth() {
  const { data } = await sb.auth.getSession()
  await applySession(data.session)
  sb.auth.onAuthStateChange((_e, s) => { if ((s?.user.id ?? null) !== (session?.user.id ?? null)) void applySession(s) })
  window.addEventListener('online', () => { void sync() })
  subscribe(() => { if (getState().dirty) scheduleSync() })
}

async function applySession(s: Session | null) {
  session = s
  if (s) {
    switchAccount(s.user.id)
    mode = 'user'
    notify()
    await pullAndMerge()
  } else {
    studentId = null
    let guest = false
    try { guest = localStorage.getItem(GUEST_FLAG) === '1' } catch { /* */ }
    switchAccount(null)
    mode = guest ? 'guest' : 'none'
    notify()
  }
}

// ---------- lỗi → câu dễ hiểu ----------
export function niceError(e: unknown): string {
  const m = String((e as { message?: string })?.message ?? e)
  if (/Invalid login credentials/i.test(m)) return tr(t('Sai email hoặc mật khẩu.', 'Wrong email or password.', 'Falsche E-Mail oder Passwort.', 'Špatný e-mail nebo heslo.'))
  if (/already registered/i.test(m)) return tr(t('Email này đã có tài khoản – hãy Đăng nhập.', 'This email already has an account – please log in.', 'Diese E-Mail hat bereits ein Konto – bitte anmelden.', 'Tento e-mail už má účet – přihlaste se.'))
  if (/Email not confirmed/i.test(m)) return tr(t('Email chưa xác nhận. Kiểm tra hộp thư (cả Spam).', 'Email not confirmed. Check your inbox (and spam).', 'E-Mail nicht bestätigt. Prüfe den Posteingang (auch Spam).', 'E-mail není potvrzen. Zkontrolujte schránku (i spam).'))
  if (/Password should be|weak/i.test(m)) return tr(t('Mật khẩu quá yếu – ít nhất 8 ký tự.', 'Password too weak – at least 8 characters.', 'Passwort zu schwach – mind. 8 Zeichen.', 'Heslo je slabé – alespoň 8 znaků.'))
  if (/rate limit|too many/i.test(m)) return tr(t('Thử quá nhiều lần, đợi vài phút.', 'Too many attempts, wait a few minutes.', 'Zu viele Versuche, warte ein paar Minuten.', 'Příliš mnoho pokusů, počkejte pár minut.'))
  if (/fetch|network/i.test(m)) return tr(t('Không có mạng. Kiểm tra kết nối.', 'No connection. Check your network.', 'Keine Verbindung.', 'Bez připojení.'))
  return m
}

export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: location.origin + location.pathname } })
  if (error) throw error
  if (name) setState({ name })
  return { needsConfirm: !data.session }
}
export async function signIn(email: string, password: string) {
  const { error } = await sb.auth.signInWithPassword({ email, password })
  if (error) throw error
}
export async function resetPassword(email: string) {
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })
  if (error) throw error
}
export async function signOut() {
  await sync()
  try { localStorage.removeItem(GUEST_FLAG) } catch { /* */ }
  await sb.auth.signOut({ scope: 'local' })
}

// ---------- đồng bộ ----------
interface StudentRow { id: string; name: string; avatar: string; xp: number; streak: number; last_day: string | null; goal_min: number; settings: Record<string, unknown> }

async function pullAndMerge() {
  if (!session) return
  syncStatus = 'syncing'; notify()
  try {
    let { data: st, error } = await sb.from('pno_students').select('id,name,avatar,xp,streak,last_day,goal_min,settings').maybeSingle<StudentRow>()
    if (error) throw error
    if (!st) {
      const meta = (session.user.user_metadata as { name?: string })?.name ?? ''
      const ins = await sb.from('pno_students').insert({ name: getState().name || meta, lang: getLang() }).select('id,name,avatar,xp,streak,last_day,goal_min,settings').single<StudentRow>()
      if (ins.error) throw ins.error
      st = ins.data
    }
    studentId = st.id
    const [lp, days] = await Promise.all([
      sb.from('pno_lesson_progress').select('lesson_id,stars,best_score,completed,attempts'),
      sb.from('pno_practice_days').select('day,seconds').gte('day', new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10)),
    ])
    if (lp.error) throw lp.error
    if (days.error) throw days.error
    const cloud: State = {
      ...getState(),
      name: st.name, avatar: st.avatar, xp: st.xp, streak: st.streak, lastDay: st.last_day, goalMin: st.goal_min,
      settings: { ...getState().settings, ...(st.settings as object) },
      lessons: Object.fromEntries((lp.data ?? []).map(r => [r.lesson_id, { stars: r.stars, best: r.best_score, completed: r.completed, attempts: r.attempts }])),
      days: Object.fromEntries((days.data ?? []).map(r => [r.day, r.seconds])),
      pending: [], recentMistakes: [],
    }
    // gộp: dữ liệu trên máy (tài khoản) + dữ liệu khách chưa gửi + máy chủ
    let merged = mergeStates(cloud, getState())
    const guest = readGuest()
    if (Object.keys(guest.lessons).length || guest.xp) {
      merged = mergeStates(merged, guest)
      try { localStorage.removeItem('pno-state-guest') } catch { /* */ }
    }
    setState({ ...merged, dirty: true })
    await sync()
  } catch (e) {
    console.warn('pull failed', e)
    syncStatus = 'offline'; notify()
  }
}

let syncing: Promise<void> | null = null
let timer: number | null = null
/** gửi thay đổi lên máy chủ (gom lại trong 1,5 giây) */
export function scheduleSync() {
  if (mode !== 'user') return
  if (timer) clearTimeout(timer)
  timer = window.setTimeout(() => { void sync() }, 1500)
}
export async function sync(): Promise<void> {
  if (!session || !studentId) return
  if (syncing) return syncing
  syncing = (async () => {
    const s = getState()
    if (!s.dirty && !s.pending.length) return
    syncStatus = 'syncing'; notify()
    try {
      const sid = studentId!
      const up1 = await sb.from('pno_students').update({ name: s.name, avatar: s.avatar, xp: s.xp, streak: s.streak, last_day: s.lastDay, goal_min: s.goalMin, settings: s.settings, lang: getLang() }).eq('id', sid)
      if (up1.error) throw up1.error
      const lessons = Object.entries(s.lessons).map(([lesson_id, v]) => ({ student_id: sid, lesson_id, stars: v.stars, best_score: v.best, completed: v.completed, attempts: v.attempts, updated_at: new Date().toISOString() }))
      if (lessons.length) { const r = await sb.from('pno_lesson_progress').upsert(lessons); if (r.error) throw r.error }
      const days = Object.entries(s.days).slice(-120).map(([day, seconds]) => ({ student_id: sid, day, seconds }))
      if (days.length) { const r = await sb.from('pno_practice_days').upsert(days); if (r.error) throw r.error }
      const sent = s.pending
      if (sent.length) { const r = await sb.from('pno_sessions').insert(sent.map(p => ({ ...p, student_id: sid }))); if (r.error) throw r.error }
      setState(cur => ({ dirty: false, pending: cur.pending.slice(sent.length) }))
      syncStatus = 'ok'
    } catch (e) {
      console.warn('sync failed', e)
      syncStatus = 'offline'
    } finally { notify() }
  })()
  try { await syncing } finally { syncing = null }
}
