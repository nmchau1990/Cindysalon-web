// Tiến độ học: lưu trên máy (localStorage) và đồng bộ Supabase khi đăng nhập.
import { useSyncExternalStore } from 'react'
import type { NoteNaming } from '../audio/notes'
import type { Mistake, StepResult } from '../engine/scoring'

export interface LessonProg { stars: number; best: number; completed: boolean; attempts: number; steps?: Record<number, number> }
export interface Settings { naming: NoteNaming; showNames: boolean; sensitivity: number; latency: number; kbShift: number }
export interface PendingSession { item_id: string; mode: 'wait' | 'tempo'; input: string; accuracy: number; stars: number; notes_total: number; wrong: number; mistakes: Mistake[]; duration_s: number; created_at: string }
export interface State {
  name: string
  avatar: string
  xp: number
  streak: number
  lastDay: string | null
  goalMin: number
  lessons: Record<string, LessonProg>
  days: Record<string, number> // yyyy-mm-dd → giây luyện
  settings: Settings
  recentMistakes: Mistake[]
  pending: PendingSession[] // phiên chưa gửi lên máy chủ
  dirty: boolean
}

export const DEFAULT_SETTINGS: Settings = { naming: 'letter', showNames: true, sensitivity: 3, latency: 80, kbShift: 0 }
const fresh = (): State => ({ name: '', avatar: '🎹', xp: 0, streak: 0, lastDay: null, goalMin: 10, lessons: {}, days: {}, settings: { ...DEFAULT_SETTINGS }, recentMistakes: [], pending: [], dirty: false })

let storageKey = 'pno-state-guest'
let state: State = load(storageKey)
const subs = new Set<() => void>()

function load(key: string): State {
  try {
    const raw = localStorage.getItem(key)
    if (raw) { const s = JSON.parse(raw); return { ...fresh(), ...s, settings: { ...DEFAULT_SETTINGS, ...s.settings } } }
  } catch { /* bộ nhớ hỏng hoặc bị chặn */ }
  return fresh()
}
function persist() { try { localStorage.setItem(storageKey, JSON.stringify(state)) } catch { /* đầy bộ nhớ */ } }

export const getState = () => state
export function subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f) } }
export function setState(patch: Partial<State> | ((s: State) => Partial<State>)) {
  const p = typeof patch === 'function' ? patch(state) : patch
  state = { ...state, ...p }
  persist()
  subs.forEach(f => f())
}
export function useStore(): State {
  return useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => state, () => state)
}
/** Đổi sang bộ nhớ của tài khoản (hoặc khách) */
export function switchAccount(uid: string | null) {
  storageKey = uid ? `pno-state-${uid}` : 'pno-state-guest'
  state = load(storageKey)
  subs.forEach(f => f())
}
export const readGuest = () => load('pno-state-guest')

// ---------- ngày ----------
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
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
/** streak hiển thị: nếu đã bỏ quá 1 ngày thì về 0 */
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
    const sess: PendingSession = { item_id: itemId, mode, input, accuracy: r.accuracy, stars: r.stars, notes_total: r.correct, wrong: r.wrong, mistakes: r.mistakes.slice(0, 50), duration_s: Math.round(durationS), created_at: new Date().toISOString() }
    return {
      ...bumpStreak(s),
      xp: s.xp + xp,
      lessons,
      recentMistakes: [...r.mistakes, ...s.recentMistakes].slice(0, 200),
      pending: [...s.pending, sess].slice(-200),
      dirty: true,
    }
  })
  return xp
}

/** Đánh dấu cả bài xong: sao bài = trung bình sao các bước chơi (làm tròn xuống). */
export function completeLesson(lessonId: string, playStepIdx: number[]): { stars: number; bonus: number } {
  const lp = state.lessons[lessonId]
  const stars = Math.floor(playStepIdx.reduce((a, i) => a + (lp?.steps?.[i] ?? 0), 0) / Math.max(1, playStepIdx.length))
  const first = !lp?.completed
  const bonus = first ? 20 : 0
  setState(s => ({
    xp: s.xp + bonus,
    lessons: { ...s.lessons, [lessonId]: { ...(s.lessons[lessonId] ?? { best: 0, attempts: 0, completed: false, stars: 0 }), completed: true, stars: Math.max(s.lessons[lessonId]?.stars ?? 0, stars) } },
    dirty: true,
  }))
  return { stars, bonus }
}

/** Gộp 2 trạng thái (lấy giá trị tốt hơn) – dùng khi đăng nhập trên máy đã có dữ liệu khách */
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
  return {
    ...a,
    name: a.name || b.name,
    xp: Math.max(a.xp, b.xp),
    streak: newer.streak,
    lastDay: newer.lastDay,
    lessons,
    days,
    pending: [...a.pending, ...b.pending].slice(-200),
    recentMistakes: [...a.recentMistakes, ...b.recentMistakes].slice(0, 200),
  }
}
