// Tiến độ từ vựng (ôn theo lịch) của từng người học. Lưu trên máy (đọc nhanh, dùng khi mất mạng)
// và đồng bộ bảng cmk_words trên máy chủ khi đăng nhập tài khoản gia đình.
import { useSyncExternalStore } from 'react'
import { getState } from './progress'
import { sb } from './cloud'
import { BOX_DAYS, MAX_BOX } from '../content/adult/words'

export type WordState = { box: number; due: string; seen: string; at: number } // due/seen = YYYY-MM-DD
type Book = Record<string, WordState>

const KEY = (sid: string) => `cmk-words-${sid}`
const GOAL_KEY = (sid: string) => `cmk-words-goal-${sid}`
const DIRTY_KEY = (sid: string) => `cmk-words-dirty-${sid}`

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return today(d) }

const read = <T,>(k: string, def: T): T => { try { const r = localStorage.getItem(k); return r ? (JSON.parse(r) as T) : def } catch { return def } }
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* */ } }

const books: Record<string, Book> = {}
let ver = 0
const subs = new Set<() => void>()
const emit = () => { ver++; subs.forEach((f) => f()) }
export const useWords = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => ver)

export const book = (sid: string): Book => (books[sid] ??= read<Book>(KEY(sid), {}))
const save = (sid: string) => { write(KEY(sid), book(sid)); emit() }

export const dailyGoal = (sid: string) => read<number>(GOAL_KEY(sid), 10)
export const setDailyGoal = (sid: string, n: number) => { write(GOAL_KEY(sid), n); emit() }

// Một sổ từ cho mọi thứ tiếng: từ Séc lưu nguyên, từ Anh/Đức lưu có tiền tố „en:“ / „de:“
export type WordCourse = 'cs' | 'en' | 'de'
const wk = (c: WordCourse, w: string) => (c === 'cs' ? w : `${c}:${w}`)
const inC = (c: WordCourse, k: string) => (c === 'cs' ? !/^(en|de):/.test(k) : k.startsWith(c + ':'))
const unk = (c: WordCourse, k: string) => (c === 'cs' ? k : k.slice(3))
export const cbook = (sid: string, c: WordCourse = 'cs'): Book => Object.fromEntries(Object.entries(book(sid)).filter(([k]) => inC(c, k)).map(([k, v]) => [unk(c, k), v]))

// số từ mới đã học hôm nay, số từ đến hạn ôn
export const newToday = (sid: string, c: WordCourse = 'cs') => Object.values(cbook(sid, c)).filter((w) => w.seen === today()).length
export const dueWords = (sid: string, c: WordCourse = 'cs') => Object.entries(cbook(sid, c)).filter(([, w]) => w.due <= today() && w.seen !== today()).map(([k]) => k)

// học xong một từ mới (đã qua thẻ và trả lời đúng) → hộp 1, ôn ngày mai
export const learnWords = (sid: string, words: string[], c: WordCourse = 'cs') => {
  const b = book(sid), t = Date.now(), keys = words.map((w) => wk(c, w))
  for (const w of keys) if (!b[w]) b[w] = { box: 1, due: addDays(BOX_DAYS[1]), seen: today(), at: t }
  save(sid); void push(sid, keys)
}
// kết quả ôn: đúng → lên hộp; sai → về hộp 1
export const reviewWords = (sid: string, results: Record<string, boolean>, c: WordCourse = 'cs') => {
  const b = book(sid), t = Date.now()
  const keys: string[] = []
  for (const [w0, ok] of Object.entries(results)) {
    const w = wk(c, w0); keys.push(w)
    const cur = b[w] ?? { box: 1, due: today(), seen: today(), at: t }
    const box = ok ? Math.min(MAX_BOX, cur.box + 1) : 1
    b[w] = { ...cur, box, due: addDays(BOX_DAYS[box]), at: t }
  }
  save(sid); void push(sid, keys)
}

// ---- đồng bộ máy chủ ----
const cloudId = (sid: string) => getState().mode === 'cloud' && /^[0-9a-f-]{36}$/.test(sid)
const push = async (sid: string, words: string[]) => {
  if (!cloudId(sid)) return
  const dirty = new Set([...read<string[]>(DIRTY_KEY(sid), []), ...words])
  const b = book(sid)
  const rows = [...dirty].filter((w) => b[w]).map((w) => ({ student_id: sid, word: w, box: b[w].box, due: b[w].due, seen_at: new Date(b[w].seen).toISOString(), updated_at: new Date(b[w].at).toISOString() }))
  const { error } = await sb.from('cmk_words').upsert(rows)
  write(DIRTY_KEY(sid), error ? [...dirty] : [])
}
export const syncWords = async (sid: string) => {
  if (!cloudId(sid)) return
  await push(sid, [])
  const { data, error } = await sb.from('cmk_words').select('word,box,due,seen_at,updated_at').eq('student_id', sid).limit(10000)
  if (error || !data) return
  const b = book(sid)
  for (const r of data as { word: string; box: number; due: string; seen_at: string; updated_at: string }[]) {
    const at = new Date(r.updated_at).getTime()
    if (!b[r.word] || b[r.word].at < at) b[r.word] = { box: r.box, due: r.due, seen: today(new Date(r.seen_at)), at }
  }
  save(sid)
}
