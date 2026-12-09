// Hồ sơ các bé + tiến độ từng bé. Lưu trên máy (localStorage), đồng bộ Supabase khi đăng nhập (cloud.ts).
import { useSyncExternalStore } from 'react'
import type { NoteNaming } from '../audio/notes'
import type { Mistake, StepResult } from '../engine/scoring'
import type { Lang } from '../i18n'

export interface LessonProg { stars: number; best: number; completed: boolean; attempts: number; steps?: Record<number, number> }
export interface Settings { naming: NoteNaming; showNames: boolean; sensitivity: number; latency: number; kbShift: number; colors: boolean; accompaniment: boolean; view: 'sheet' | 'falling'; unlockAll: boolean; bilingual: boolean }
export interface PendingSession { item_id: string; mode: 'wait' | 'tempo'; input: string; accuracy: number; stars: number; notes_total: number; wrong: number; mistakes: Mistake[]; duration_s: number; created_at: string }
export interface SessionLog { item: string; acc: number; stars: number; mode: 'wait' | 'tempo'; at: string }
export interface Quest { day: string; steps: number; tempoGood: number; songs: number }
export interface CoachResult { praise: string; problems: { issue: string; why: string; fix: string }[]; plan: { task: string; minutes: number }[]; drill: string; cheer: string }
export interface State {
  xp: number
  streak: number
  lastDay: string | null
  goalMin: number
  lessons: Record<string, LessonProg>
  days: Record<string, number>
  settings: Settings
  recentMistakes: Mistake[]
  history: SessionLog[]
  quest: Quest
  coach: { at: string; result: CoachResult } | null
  favorites: string[]
  pending: PendingSession[]
  dirty: boolean
}
export interface Profile { id: string; name: string; avatar: string; lang: Lang; cloud: boolean }

export const DEFAULT_SETTINGS: Settings = { naming: 'letter', showNames: true, sensitivity: 3, latency: 80, kbShift: 0, colors: true, accompaniment: true, view: 'falling', unlockAll: false, bilingual: true }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const freshQuest = (): Quest => ({ day: dayKey(), steps: 0, tempoGood: 0, songs: 0 })
export const fresh = (): State => ({ xp: 0, streak: 0, lastDay: null, goalMin: 10, lessons: {}, days: {}, settings: { ...DEFAULT_SETTINGS }, recentMistakes: [], history: [], quest: freshQuest(), coach: null, favorites: [], pending: [], dirty: false })

// ---------- bộ nhớ ----------
const ls = {
  get<T>(k: string): T | null { try { const r = localStorage.getItem(k); return r ? (JSON.parse(r) as T) : null } catch { return null } },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* đầy bộ nhớ */ } },
  del(k: string) { try { localStorage.removeItem(k) } catch { /* */ } },
}
export const stateKey = (acct: string, pid: string) => `pno-state-${acct}-${pid}`
export function loadState(acct: string, pid: string): State {
  const s = ls.get<Partial<State>>(stateKey(acct, pid))
  if (!s) return fresh()
  const st = { ...fresh(), ...s, settings: { ...DEFAULT_SETTINGS, ...s.settings } } as State
  if (!st.quest || st.quest.day !== dayKey()) st.quest = freshQuest()
  return st
}

let acct = 'guest'
let profiles: Profile[] = []
let pid: string | null = null as string | null
let state: State = fresh()
const subs = new Set<() => void>()
let snapP: { profiles: Profile[]; pid: string | null } = { profiles, pid }
const emit = () => { snapP = { profiles, pid }; subs.forEach(f => f()) }

function persist() { if (pid) ls.set(stateKey(acct, pid), state) }
function persistProfiles() { ls.set(`pno-profiles-${acct}`, profiles); if (pid) ls.set(`pno-active-${acct}`, pid); else ls.del(`pno-active-${acct}`) }

export const getState = () => state
export const getAcct = () => acct
export const getProfiles = () => profiles
export const activeId = () => pid
export const activeProfile = () => profiles.find(p => p.id === pid) ?? null
export function subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f) } }

export function setState(patch: Partial<State> | ((s: State) => Partial<State>)) {
  if (!pid) return
  const p = typeof patch === 'function' ? patch(state) : patch
  state = { ...state, ...p }
  persist()
  emit()
}
export function useStore(): State {
  return useSyncExternalStore(subscribe, () => state, () => state)
}
export function useProfiles() {
  return useSyncExternalStore(subscribe, () => snapP, () => snapP)
}

/** Đổi tài khoản (uid) hoặc khách (null). Tự chuyển dữ liệu bản 0.1 (1 hồ sơ) sang hồ sơ mới. */
export function switchAccount(uid: string | null) {
  acct = uid ?? 'guest'
  profiles = ls.get<Profile[]>(`pno-profiles-${acct}`) ?? []
  const oldKey = uid ? `pno-state-${uid}` : 'pno-state-guest'
  const old = ls.get<State & { name?: string; avatar?: string }>(oldKey)
  if (old && !profiles.length) {
    const p: Profile = { id: newId(), name: old.name || 'Bé', avatar: '🐱', lang: 'vi', cloud: false }
    profiles = [p]
    ls.set(stateKey(acct, p.id), old)
    ls.del(oldKey)
  }
  const act = ls.get<string>(`pno-active-${acct}`)
  pid = profiles.some(p => p.id === act) ? act : null
  state = pid ? loadState(acct, pid) : fresh()
  persistProfiles()
  emit()
}
export function selectProfile(id: string | null) {
  pid = id && profiles.some(p => p.id === id) ? id : null
  state = pid ? loadState(acct, pid) : fresh()
  persistProfiles()
  emit()
}
export function setProfiles(list: Profile[]) {
  profiles = list
  if (pid && !list.some(p => p.id === pid)) { pid = null; state = fresh() }
  persistProfiles()
  emit()
}
export function upsertProfile(p: Profile) {
  const i = profiles.findIndex(x => x.id === p.id)
  profiles = i >= 0 ? profiles.map(x => (x.id === p.id ? p : x)) : [...profiles, p]
  persistProfiles()
  emit()
}
/** đổi id hồ sơ (id máy → id máy chủ) và chuyển dữ liệu theo */
export function renameProfileId(oldId: string, newIdV: string) {
  const s = ls.get<State>(stateKey(acct, oldId))
  if (s) { ls.set(stateKey(acct, newIdV), s); ls.del(stateKey(acct, oldId)) }
  profiles = profiles.map(p => (p.id === oldId ? { ...p, id: newIdV, cloud: true } : p))
  if (pid === oldId) pid = newIdV
  persistProfiles()
  emit()
}
export function removeProfileLocal(id: string) {
  ls.del(stateKey(acct, id))
  setProfiles(profiles.filter(p => p.id !== id))
}
/** ghi đè trạng thái 1 hồ sơ */
export function writeState(id: string, s: State) {
  if (id === pid) { state = s; persist(); emit() } else ls.set(stateKey(acct, id), s)
}
/** đọc trạng thái hồ sơ bất kỳ (bảng bố mẹ) */
export const readState = (id: string) => (id === pid ? state : loadState(acct, id))
/** lấy hồ sơ khách (để chuyển lên tài khoản khi đăng nhập) */
export function takeGuestProfiles(): { p: Profile; s: State }[] {
  const list = ls.get<Profile[]>('pno-profiles-guest') ?? []
  const old = ls.get<State>('pno-state-guest')
  const out = list.map(p => ({ p, s: loadState('guest', p.id) }))
  if (old && !list.length) out.push({ p: { id: newId(), name: 'Bé', avatar: '🐱', lang: 'vi', cloud: false }, s: { ...fresh(), ...old } })
  list.forEach(p => ls.del(stateKey('guest', p.id)))
  ls.del('pno-profiles-guest'); ls.del('pno-active-guest'); ls.del('pno-state-guest')
  return out.filter(x => x.s.xp > 0 || Object.keys(x.s.lessons).length > 0 || list.length > 0)
}
export const newId = () => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2))

// ---------- ngày / chuỗi ----------
export function lastNDays(n: number): string[] {
  const out: string[] = []
  for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); out.push(dayKey(d)) }
  return out
}
function bumpStreak(s: State): Pick<State, 'streak' | 'lastDay'> {
  const today = dayKey()
  if (s.lastDay === today) return { streak: s.streak, lastDay: today }
  const y = new Date(); y.setDate(y.getDate() - 1)
  return { streak: s.lastDay === dayKey(y) ? s.streak + 1 : 1, lastDay: today }
}
export function liveStreak(s: State): number {
  if (!s.lastDay) return 0
  const y = new Date(); y.setDate(y.getDate() - 1)
  return s.lastDay === dayKey() || s.lastDay === dayKey(y) ? s.streak : 0
}
export const levelOf = (xp: number) => Math.floor(Math.sqrt(xp / 50)) + 1
export const xpForLevel = (lvl: number) => 50 * (lvl - 1) * (lvl - 1)

export function addPracticeSeconds(sec: number) {
  if (sec <= 0) return
  const k = dayKey()
  setState(s => ({ days: { ...s.days, [k]: Math.min(86400, (s.days[k] ?? 0) + Math.round(sec)) }, dirty: true }))
}

/** Ghi kết quả 1 bước luyện. Trả về số XP nhận được. */
export function recordStep(itemId: string, lessonId: string | null, stepIndex: number, r: StepResult, mode: 'wait' | 'tempo', input: string, durationS: number): number {
  const xp = r.stars > 0 ? 5 + 5 * r.stars + (mode === 'tempo' ? 5 : 0) : 0
  setState(s => {
    const lessons = { ...s.lessons }
    if (lessonId) {
      const old = lessons[lessonId] ?? { stars: 0, best: 0, completed: false, attempts: 0 }
      const steps = { ...(old.steps ?? {}) }
      steps[stepIndex] = Math.max(steps[stepIndex] ?? 0, r.stars)
      lessons[lessonId] = { ...old, attempts: old.attempts + 1, best: Math.max(old.best, r.accuracy), steps }
    }
    const q = s.quest.day === dayKey() ? s.quest : freshQuest()
    const quest: Quest = { ...q, steps: q.steps + (r.stars > 0 ? 1 : 0), tempoGood: q.tempoGood + (mode === 'tempo' && r.stars >= 2 ? 1 : 0), songs: q.songs + (itemId.startsWith('song:') && r.stars > 0 ? 1 : 0) }
    const sess: PendingSession = { item_id: itemId, mode, input, accuracy: r.accuracy, stars: r.stars, notes_total: r.correct, wrong: r.wrong, mistakes: r.mistakes.slice(0, 50), duration_s: Math.round(durationS), created_at: new Date().toISOString() }
    return {
      ...bumpStreak(s),
      xp: s.xp + xp,
      lessons,
      quest,
      recentMistakes: [...r.mistakes, ...s.recentMistakes].slice(0, 200),
      history: [{ item: itemId, acc: r.accuracy, stars: r.stars, mode, at: sess.created_at }, ...s.history].slice(0, 60),
      pending: [...s.pending, sess].slice(-200),
      dirty: true,
    }
  })
  return xp
}

export function completeLesson(lessonId: string, playStepIdx: number[]): { stars: number; bonus: number; first: boolean } {
  const lp = state.lessons[lessonId]
  const stars = Math.floor(playStepIdx.reduce((a, i) => a + (lp?.steps?.[i] ?? 0), 0) / Math.max(1, playStepIdx.length))
  const first = !lp?.completed
  const bonus = first ? 20 : 0
  setState(s => ({
    xp: s.xp + bonus,
    lessons: { ...s.lessons, [lessonId]: { ...(s.lessons[lessonId] ?? { best: 0, attempts: 0, completed: false, stars: 0 }), completed: true, stars: Math.max(s.lessons[lessonId]?.stars ?? 0, stars) } },
    dirty: true,
  }))
  return { stars, bonus, first }
}

/** Gộp 2 trạng thái (lấy giá trị tốt hơn) */
export function mergeStates(a: State, b: State): State {
  const lessons: Record<string, LessonProg> = { ...a.lessons }
  for (const [k, v] of Object.entries(b.lessons)) {
    const o = lessons[k]
    if (!o) { lessons[k] = v; continue }
    const steps = { ...(o.steps ?? {}) }
    for (const [i, st] of Object.entries(v.steps ?? {})) steps[Number(i)] = Math.max(steps[Number(i)] ?? 0, st)
    lessons[k] = { stars: Math.max(o.stars, v.stars), best: Math.max(o.best, v.best), completed: o.completed || v.completed, attempts: Math.max(o.attempts, v.attempts), steps }
  }
  const days: Record<string, number> = { ...a.days }
  for (const [k, v] of Object.entries(b.days)) days[k] = Math.max(days[k] ?? 0, v)
  const newer = (a.lastDay ?? '') >= (b.lastDay ?? '') ? a : b
  const seen = new Set(a.history.map(h => h.at))
  return {
    ...a,
    xp: Math.max(a.xp, b.xp),
    streak: newer.streak,
    lastDay: newer.lastDay,
    lessons,
    days,
    history: [...a.history, ...b.history.filter(h => !seen.has(h.at))].sort((x, y) => (x.at < y.at ? 1 : -1)).slice(0, 60),
    pending: [...a.pending, ...b.pending].slice(-200),
    recentMistakes: a.recentMistakes.length >= b.recentMistakes.length ? a.recentMistakes : b.recentMistakes,
    coach: a.coach ?? b.coach,
    favorites: [...new Set([...(a.favorites ?? []), ...(b.favorites ?? [])])],
  }
}
