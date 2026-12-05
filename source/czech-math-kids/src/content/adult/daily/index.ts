// Nội dung bổ sung hằng ngày cho tiếng Séc người lớn (Vite tự nạp file mới, không cần sửa chỗ khác):
//   w-YYYY-MM-DD.ts → export default { A1: [...], A2: [...], B1: [...] }  – từ mới (cs, vi, e?, ex?)
//   t-YYYY-MM-DD.ts → export default { 'mã-bài': [{ cs, vi }, ...] }      – thêm ý lý thuyết cho bài
import type { Bi } from '../../../types'

export type DailyWord = { cs: string; vi: string; e?: string; ex?: Bi }
type Level = 'A1' | 'A2' | 'B1' | 'B2'

const wmods = import.meta.glob('./w-*.ts', { eager: true }) as Record<string, { default: Partial<Record<Level, DailyWord[]>> }>
const tmods = import.meta.glob('./t-*.ts', { eager: true }) as Record<string, { default: Record<string, Bi[]> }>

export const DAILY_WORDS: Record<Level, DailyWord[]> = { A1: [], A2: [], B1: [], B2: [] }
for (const k of Object.keys(wmods).sort())
  for (const [lv, ws] of Object.entries(wmods[k].default)) DAILY_WORDS[lv as Level].push(...(ws ?? []))

export const DAILY_THEORY: Record<string, Bi[]> = {}
for (const k of Object.keys(tmods).sort())
  for (const [id, bs] of Object.entries(tmods[k].default)) (DAILY_THEORY[id] ??= []).push(...bs)
