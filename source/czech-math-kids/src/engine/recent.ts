// Nhớ các câu đã ra trong vài bài kiểm tra gần nhất của từng bé, để đề sau không lặp lại.
import type { Exercise } from '../types'

const KEY = (sid: string) => `cmk-recent-${sid}`
const MAX = 400 // ~ 10–15 bài kiểm tra gần nhất

export const exKey = (ex: Exercise) => ex.prompt.cs + '|' + JSON.stringify(ex.visual ?? '') + '|' + (ex.answer ?? (ex.fields ?? []).map((f) => f.answer).join(';'))

export const loadRecent = (sid: string): Set<string> => {
  try { return new Set(JSON.parse(localStorage.getItem(KEY(sid)) ?? '[]') as string[]) } catch { return new Set() }
}

export const rememberQuestions = (sid: string, exs: Exercise[]) => {
  try {
    const old = [...loadRecent(sid)].filter((k) => !exs.some((e) => exKey(e) === k))
    localStorage.setItem(KEY(sid), JSON.stringify([...old, ...exs.map(exKey)].slice(-MAX)))
  } catch { /* bộ nhớ trình duyệt không dùng được – bỏ qua */ }
}
