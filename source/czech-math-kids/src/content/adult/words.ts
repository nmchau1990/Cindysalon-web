// Kho từ cho mục „Từ mới hôm nay“: lấy từ bảng từ của các bài (theo thứ tự giáo trình)
// + từ bổ sung hằng ngày (daily/w-YYYY-MM-DD.ts). Mỗi từ có câu ví dụ nếu tìm được.
import type { Bi } from '../../types'
import { ADULT, type Cefr } from './index'
import { DAILY_WORDS } from './daily'

export type BankWord = { cs: string; vi: string; e?: string; ex?: Bi; level: Cefr; lesson?: string }

const norm = (s: string) => s.toLowerCase().normalize('NFC')
// câu ví dụ: tìm trong mẫu câu, hội thoại, bài đọc của bài có chứa từ (từ đầu tiên của cụm)
const findExample = (cs: string, sources: Bi[]): Bi | undefined => {
  const key = norm(cs.split(/[ –/(]/)[0])
  if (key.length < 3) return undefined
  const re = new RegExp(`(^|[^\\p{L}])${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u')
  return sources.find((b) => re.test(norm(b.cs)) && b.cs.length <= 140)
}

const build = (): BankWord[] => {
  const seen = new Set<string>()
  const out: BankWord[] = []
  const push = (w: BankWord) => { const k = norm(w.cs); if (seen.has(k)) return; seen.add(k); out.push(w) }
  for (const level of ['A1', 'A2', 'B1', 'B2'] as Cefr[]) {
    for (const l of ADULT[level]) {
      const d = l.data
      const sources: Bi[] = [...(l.phrases ?? []), ...d.dialogs.flatMap((g) => g.lines.map((x) => ({ cs: x.cs, vi: x.vi }))), ...d.listen.map((x) => ({ cs: x[0], vi: x[6] }))]
      for (const [cs, vi, e] of d.words) push({ cs, vi, e, ex: findExample(cs, sources), level, lesson: l.id })
    }
    for (const w of DAILY_WORDS[level] ?? []) push({ ...w, level })
  }
  return out
}
export const WORD_BANK: BankWord[] = build()
export const bankWord = (cs: string) => WORD_BANK.find((w) => w.cs === cs)

// Lịch ôn (hệ Leitner): đúng → lên hộp sau, ôn thưa dần; sai → về hộp 1, ôn ngày mai
export const BOX_DAYS = [0, 1, 2, 4, 7, 15, 30] // hộp 1..6 → số ngày tới lần ôn sau
export const MAX_BOX = 6
