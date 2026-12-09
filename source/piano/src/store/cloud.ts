// Tài khoản bố mẹ + đồng bộ Supabase (project master-ai, bảng pno_*). Mỗi bé = 1 dòng pno_students.
// Khoá publishable được thiết kế để nằm trong app; dữ liệu được bảo vệ bằng RLS (mỗi tài khoản chỉ thấy dữ liệu của mình).
import { createClient, type Session } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import {
  activeId, activeProfile, fresh, getProfiles, getState, loadState, mergeStates, newId, readState, removeProfileLocal,
  selectProfile, setProfiles, setState, subscribe, switchAccount, takeGuestProfiles, upsertProfile, writeState,
  type CoachResult, type Profile, type SessionLog, type State,
} from './progress'
import { getLang, isBilingual, setLang, T4 as t, tr, type Lang } from '../i18n'

const URL = 'https://bwzmkotsvojchhcaxzub.supabase.co'
const KEY = 'sb_publishable_YHmPvQRyPwEmc0JbgUaZLQ_izZ1tQqO'
export const sb = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pno-auth' } })

export type AuthMode = 'loading' | 'none' | 'guest' | 'user'
type SyncStatus = 'idle' | 'syncing' | 'ok' | 'offline'
let mode: AuthMode = 'loading' as AuthMode
let session: Session | null = null
let syncStatus: SyncStatus = 'idle' as SyncStatus
const subs = new Set<() => void>()
let snap: { mode: AuthMode; email: string | null; syncStatus: SyncStatus } = { mode, email: null, syncStatus }
const notify = () => { snap = { mode, email: session?.user.email ?? null, syncStatus }; subs.forEach(f => f()) }
export function useAuth() { return useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => snap, () => snap) }

const GUEST_FLAG = 'pno-guest'
export function startGuest() { try { localStorage.setItem(GUEST_FLAG, '1') } catch { /* */ } switchAccount(null); mode = 'guest'; notify() }

let inited = false
export async function initAuth() {
  if (inited) return
  inited = true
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
    await pullProfiles()
  } else {
    let guest = false
    try { guest = localStorage.getItem(GUEST_FLAG) === '1' } catch { /* */ }
    switchAccount(null)
    mode = guest ? 'guest' : 'none'
    notify()
  }
  const p = activeProfile()
  if (p) setLang(p.lang)
}

export function niceError(e: unknown): string {
  const m = String((e as { message?: string })?.message ?? e)
  if (/Invalid login credentials/i.test(m)) return tr(t('Sai email hoặc mật khẩu.', '', '', 'Špatný e-mail nebo heslo.'))
  if (/already registered/i.test(m)) return tr(t('Email này đã có tài khoản – hãy Đăng nhập.', '', '', 'Tento e-mail už má účet – přihlaste se.'))
  if (/Email not confirmed/i.test(m)) return tr(t('Email chưa xác nhận. Kiểm tra hộp thư (cả Spam).', '', '', 'E-mail není potvrzen. Zkontrolujte schránku (i spam).'))
  if (/Password should be|weak/i.test(m)) return tr(t('Mật khẩu quá yếu – ít nhất 8 ký tự.', '', '', 'Heslo je slabé – alespoň 8 znaků.'))
  if (/rate limit|too many/i.test(m)) return tr(t('Thử quá nhiều lần, đợi vài phút.', '', '', 'Příliš mnoho pokusů, počkejte pár minut.'))
  if (/limit_profiles/.test(m)) return tr(t('Tối đa 8 hồ sơ.', '', '', 'Maximálně 8 profilů.'))
  if (/fetch|network/i.test(m)) return tr(t('Không có mạng. Kiểm tra kết nối.', '', '', 'Bez připojení.'))
  return m
}

export async function signUp(email: string, password: string) {
  const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
  if (error) throw error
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

// ---------- hồ sơ các bé ----------
interface StudentRow { id: string; name: string; avatar: string; lang: string; xp: number; streak: number; last_day: string | null; goal_min: number; settings: Record<string, unknown>; created_at: string }
const COLS = 'id,name,avatar,lang,xp,streak,last_day,goal_min,settings,created_at'
const toLang = (l: string): Lang => (l === 'cs' ? 'cs' : 'vi')

async function insertStudent(p: Pick<Profile, 'name' | 'avatar' | 'lang'>, s?: State): Promise<StudentRow> {
  const r = await sb.from('pno_students').insert({ name: p.name, avatar: p.avatar, lang: p.lang, xp: s?.xp ?? 0, streak: s?.streak ?? 0, last_day: s?.lastDay ?? null, goal_min: s?.goalMin ?? 10, settings: s?.settings ?? {} }).select(COLS).single<StudentRow>()
  if (r.error) throw r.error
  return r.data
}

async function pullProfiles() {
  if (!session) return
  syncStatus = 'syncing'; notify()
  try {
    // hồ sơ dùng thử trên máy này → đưa lên tài khoản
    for (const { p, s } of takeGuestProfiles()) {
      const row = await insertStudent(p, s)
      writeStateFor(row.id, s)
      await pushProgress(row.id, s)
    }
    const { data, error } = await sb.from('pno_students').select(COLS).order('created_at')
    if (error) throw error
    const local = getProfiles()
    // hồ sơ tạo trên máy này khi đang mất mạng → đưa lên
    for (const lp of local.filter(p => !p.cloud)) {
      const row = await insertStudent(lp, loadState(snapAcct(), lp.id))
      writeStateFor(row.id, loadState(snapAcct(), lp.id))
      removeProfileLocal(lp.id)
      data!.push(row)
    }
    setProfiles((data ?? []).map(r => ({ id: r.id, name: r.name, avatar: r.avatar, lang: toLang(r.lang), cloud: true })))
    const act = activeId()
    if (act) await pullProgress(act)
    syncStatus = 'ok'
  } catch (e) {
    console.warn('pull failed', e)
    syncStatus = 'offline'
  } finally { notify() }
}
const snapAcct = () => session?.user.id ?? 'guest'
function writeStateFor(id: string, s: State) { writeState(id, { ...s, dirty: true }) }

async function pullProgress(id: string) {
  const [st, lp, days] = await Promise.all([
    sb.from('pno_students').select(COLS).eq('id', id).maybeSingle<StudentRow>(),
    sb.from('pno_lesson_progress').select('lesson_id,stars,best_score,completed,attempts').eq('student_id', id),
    sb.from('pno_practice_days').select('day,seconds').eq('student_id', id).gte('day', new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10)),
  ])
  if (st.error) throw st.error
  if (!st.data) return
  const local = readState(id)
  const cloud: State = {
    ...fresh(), ...local,
    xp: st.data.xp, streak: st.data.streak, lastDay: st.data.last_day, goalMin: st.data.goal_min,
    settings: { ...local.settings, ...(st.data.settings as object) },
    lessons: Object.fromEntries((lp.data ?? []).map(r => [r.lesson_id, { stars: r.stars, best: r.best_score, completed: r.completed, attempts: r.attempts, steps: local.lessons[r.lesson_id]?.steps }])),
    days: Object.fromEntries((days.data ?? []).map(r => [r.day, r.seconds])),
    pending: [],
  }
  writeState(id, { ...mergeStates(cloud, local), pending: local.pending, dirty: true })
  await sync()
}

export async function addProfile(name: string, avatar: string, lang: Lang): Promise<Profile> {
  let p: Profile
  if (mode === 'user') {
    const row = await insertStudent({ name, avatar, lang })
    p = { id: row.id, name, avatar, lang, cloud: true }
  } else p = { id: newId(), name, avatar, lang, cloud: false }
  upsertProfile(p)
  return p
}
export async function updateProfile(p: Profile) {
  upsertProfile(p)
  if (mode === 'user' && p.cloud) { const r = await sb.from('pno_students').update({ name: p.name, avatar: p.avatar, lang: p.lang }).eq('id', p.id); if (r.error) throw r.error }
}
export async function deleteProfile(id: string) {
  const p = getProfiles().find(x => x.id === id)
  if (mode === 'user' && p?.cloud) { const r = await sb.from('pno_students').delete().eq('id', id); if (r.error) throw r.error }
  removeProfileLocal(id)
}
export async function openProfile(id: string | null) {
  await sync()
  selectProfile(id)
  const p = activeProfile()
  if (p) {
    setLang(p.lang)
    if (mode === 'user' && p.cloud) { try { await pullProgress(p.id) } catch (e) { console.warn(e) } }
  }
}
/** đổi ngôn ngữ của bé đang học (lưu vào hồ sơ) */
export function setProfileLang(l: Lang) {
  setLang(l)
  const p = activeProfile()
  if (p && p.lang !== l) void updateProfile({ ...p, lang: l }).catch(() => {})
}

/** bố mẹ đổi cài đặt của 1 bé (không cần mở hồ sơ bé) */
export async function updateChildSettings(id: string, patch: Partial<State['settings']>, goalMin?: number) {
  const s = readState(id)
  const next: State = { ...s, settings: { ...s.settings, ...patch }, goalMin: goalMin ?? s.goalMin, dirty: true }
  writeState(id, next)
  const p = getProfiles().find(x => x.id === id)
  if (mode === 'user' && p?.cloud) { const r = await sb.from('pno_students').update({ settings: next.settings, goal_min: next.goalMin }).eq('id', id); if (r.error) throw r.error }
}

// ---------- đồng bộ ----------
let syncing: Promise<void> | null = null
let timer: number | null = null
export function scheduleSync() {
  if (mode !== 'user') return
  if (timer) clearTimeout(timer)
  timer = window.setTimeout(() => { void sync() }, 1500)
}
async function pushProgress(sid: string, s: State) {
  const up1 = await sb.from('pno_students').update({ xp: s.xp, streak: s.streak, last_day: s.lastDay, goal_min: s.goalMin, settings: s.settings }).eq('id', sid)
  if (up1.error) throw up1.error
  const lessons = Object.entries(s.lessons).map(([lesson_id, v]) => ({ student_id: sid, lesson_id, stars: v.stars, best_score: v.best, completed: v.completed, attempts: v.attempts, updated_at: new Date().toISOString() }))
  if (lessons.length) { const r = await sb.from('pno_lesson_progress').upsert(lessons); if (r.error) throw r.error }
  const days = Object.entries(s.days).slice(-120).map(([day, seconds]) => ({ student_id: sid, day, seconds }))
  if (days.length) { const r = await sb.from('pno_practice_days').upsert(days); if (r.error) throw r.error }
  if (s.pending.length) { const r = await sb.from('pno_sessions').insert(s.pending.map(p => ({ ...p, student_id: sid }))); if (r.error) throw r.error }
}
export async function sync(): Promise<void> {
  const sid = activeId()
  const p = activeProfile()
  if (!session || !sid || !p?.cloud) return
  if (syncing) return syncing
  syncing = (async () => {
    const s = getState()
    if (!s.dirty && !s.pending.length) return
    syncStatus = 'syncing'; notify()
    try {
      const sent = s.pending.length
      await pushProgress(sid, s)
      if (activeId() === sid) setState(cur => ({ dirty: false, pending: cur.pending.slice(sent) }))
      syncStatus = 'ok'
    } catch (e) {
      console.warn('sync failed', e)
      syncStatus = 'offline'
    } finally { notify() }
  })()
  try { await syncing } finally { syncing = null }
}

// ---------- bảng theo dõi của bố mẹ ----------
export interface ChildOverview { profile: Profile; xp: number; streak: number; lastDay: string | null; done: string[]; stars: Record<string, number>; days: Record<string, number>; history: SessionLog[]; weak: [number, number][] }
export async function familyOverview(): Promise<ChildOverview[]> {
  const list = getProfiles()
  const local = (p: Profile): ChildOverview => {
    const s = readState(p.id)
    const c = new Map<number, number>()
    s.recentMistakes.forEach(m => { if (m.expected >= 0) c.set(m.expected, (c.get(m.expected) ?? 0) + 1) })
    return { profile: p, xp: s.xp, streak: s.streak, lastDay: s.lastDay, done: Object.entries(s.lessons).filter(([, v]) => v.completed).map(([k]) => k), stars: Object.fromEntries(Object.entries(s.lessons).map(([k, v]) => [k, v.stars])), days: s.days, history: s.history, weak: [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6) }
  }
  if (mode !== 'user') return list.map(local)
  await sync()
  try {
    const ids = list.filter(p => p.cloud).map(p => p.id)
    const since = new Date(Date.now() - 30 * 864e5).toISOString()
    const [st, lp, days, ses] = await Promise.all([
      sb.from('pno_students').select('id,xp,streak,last_day').in('id', ids),
      sb.from('pno_lesson_progress').select('student_id,lesson_id,stars,completed').in('student_id', ids),
      sb.from('pno_practice_days').select('student_id,day,seconds').in('student_id', ids).gte('day', since.slice(0, 10)),
      sb.from('pno_sessions').select('student_id,item_id,mode,accuracy,stars,mistakes,created_at').in('student_id', ids).gte('created_at', since).order('created_at', { ascending: false }).limit(400),
    ])
    if (st.error || lp.error || days.error || ses.error) throw st.error ?? lp.error ?? days.error ?? ses.error
    return list.map(p => {
      if (!p.cloud) return local(p)
      const row = st.data!.find(r => r.id === p.id)
      const mine = ses.data!.filter(r => r.student_id === p.id)
      const c = new Map<number, number>()
      mine.forEach(r => (r.mistakes as { expected: number }[]).forEach(m => { if (m.expected >= 0) c.set(m.expected, (c.get(m.expected) ?? 0) + 1) }))
      return {
        profile: p, xp: row?.xp ?? 0, streak: row?.streak ?? 0, lastDay: row?.last_day ?? null,
        done: lp.data!.filter(r => r.student_id === p.id && r.completed).map(r => r.lesson_id),
        stars: Object.fromEntries(lp.data!.filter(r => r.student_id === p.id).map(r => [r.lesson_id, r.stars])),
        days: Object.fromEntries(days.data!.filter(r => r.student_id === p.id).map(r => [r.day, r.seconds])),
        history: mine.slice(0, 40).map(r => ({ item: r.item_id, acc: r.accuracy, stars: r.stars, mode: r.mode as 'wait' | 'tempo', at: r.created_at })),
        weak: [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
      }
    })
  } catch (e) {
    console.warn(e)
    return list.map(local)
  }
}

// ---------- Thầy AI ----------
export type AiError = 'need_account' | 'ai_limit' | 'ai_busy' | 'no_key' | 'key_problem' | 'ai_error' | 'offline'
export async function aiCoach(data: unknown): Promise<{ ok: true; result: CoachResult; left: number } | { ok: false; error: AiError }> {
  const p = activeProfile()
  if (mode !== 'user' || !p?.cloud) return { ok: false, error: 'need_account' }
  try {
    const { data: d, error } = await sb.functions.invoke('pno-ai-coach', { body: { mode: 'coach', student_id: p.id, lang: getLang(), both: isBilingual(), name: p.name, data } })
    if (error) throw error
    if (d?.error) return { ok: false, error: d.error }
    return { ok: true, result: d.result as CoachResult, left: d.left }
  } catch { return { ok: false, error: 'offline' } }
}
export async function aiAsk(question: string, history: { r: 'me' | 'ai'; t: string }[]): Promise<{ ok: true; reply: string; left: number } | { ok: false; error: AiError }> {
  const p = activeProfile()
  if (mode !== 'user' || !p?.cloud) return { ok: false, error: 'need_account' }
  try {
    const { data: d, error } = await sb.functions.invoke('pno-ai-coach', { body: { mode: 'ask', student_id: p.id, lang: getLang(), both: isBilingual(), name: p.name, question, history } })
    if (error) throw error
    if (d?.error) return { ok: false, error: d.error }
    return { ok: true, reply: String(d.reply), left: d.left }
  } catch { return { ok: false, error: 'offline' } }
}
