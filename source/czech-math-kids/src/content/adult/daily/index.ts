// Nội dung bổ sung hằng ngày cho tiếng Séc người lớn (Vite tự nạp file mới, không cần sửa chỗ khác):
//   w-YYYY-MM-DD.ts → export default { A1: [...], A2: [...], B1: [...] }  – từ mới (cs, vi, e?, ex?)
//   t-YYYY-MM-DD.ts → export default { 'mã-bài': [{ cs, vi }, ...] }      – thêm ý lý thuyết cho bài (mọi thứ tiếng, theo mã bài)
//   w-en-YYYY-MM-DD.ts / w-de-YYYY-MM-DD.ts → từ mới tiếng Anh / tiếng Đức (trường cs = từ tiếng Anh/Đức)
import type { Bi } from '../../../types'

export type DailyWord = { cs: string; vi: string; e?: string; g?: string; ex?: Bi }
type Level = 'A1' | 'A2' | 'B1' | 'B2'

type WMods = Record<string, { default: Partial<Record<Level, DailyWord[]>> }>
const wmods = import.meta.glob('./w-2*.ts', { eager: true }) as WMods
const wmodsEn = import.meta.glob('./w-en-*.ts', { eager: true }) as WMods
const wmodsDe = import.meta.glob('./w-de-*.ts', { eager: true }) as WMods
const tmods = import.meta.glob('./t-*.ts', { eager: true }) as Record<string, { default: Record<string, Bi[]> }>

const collect = (mods: WMods) => {
  const out: Record<Level, DailyWord[]> = { A1: [], A2: [], B1: [], B2: [] }
  for (const k of Object.keys(mods).sort())
    for (const [lv, ws] of Object.entries(mods[k].default)) out[lv as Level].push(...(ws ?? []))
  return out
}
export const DAILY_WORDS = collect(wmods)
export const DAILY_WORDS_BY: Record<'cs' | 'en' | 'de', Record<Level, DailyWord[]>> = { cs: DAILY_WORDS, en: collect(wmodsEn), de: collect(wmodsDe) }

export const DAILY_THEORY: Record<string, Bi[]> = {}
for (const k of Object.keys(tmods).sort())
  for (const [id, bs] of Object.entries(tmods[k].default)) (DAILY_THEORY[id] ??= []).push(...bs)
