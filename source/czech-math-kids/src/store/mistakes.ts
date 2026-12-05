// Sổ lỗi sai (giống „ôn lỗi“ của Duolingo / Busuu): lưu câu người lớn làm sai để ôn lại.
// Câu làm đúng 2 lần liên tiếp khi ôn thì rời sổ. Lưu trên máy (localStorage), tối đa 150 câu.
import type { Exercise } from '../types'
import { exKey } from '../engine/recent'

export type Mistake = { k: string; ex: Exercise; lid: string; at: number; ok: number }
const KEY = (sid: string) => `cmk-mistakes-${sid}`
const MAX = 150

export const loadMistakes = (sid: string): Mistake[] => {
  try { return JSON.parse(localStorage.getItem(KEY(sid)) ?? '[]') as Mistake[] } catch { return [] }
}
const save = (sid: string, list: Mistake[]) => {
  try { localStorage.setItem(KEY(sid), JSON.stringify(list.slice(-MAX))) } catch { /* bỏ qua */ }
  dispatchEvent(new Event('cmk-mistakes'))
}
export const addMistake = (sid: string, ex: Exercise, lid: string) => {
  if (ex.kind !== 'choice') return // chỉ lưu câu chọn đáp án (ôn lại được ngay)
  const k = exKey(ex)
  const list = loadMistakes(sid).filter((m) => m.k !== k)
  save(sid, [...list, { k, ex, lid, at: Date.now(), ok: 0 }])
}
// ôn: đúng → +1 (đủ 2 lần thì xóa), sai → về 0
export const markMistake = (sid: string, ex: Exercise, right: boolean) => {
  const k = exKey(ex)
  const list = loadMistakes(sid)
  const m = list.find((x) => x.k === k)
  if (!m) return
  m.ok = right ? m.ok + 1 : 0
  save(sid, m.ok >= 2 ? list.filter((x) => x.k !== k) : list)
}
