// Đọc câu hỏi viết gọn: mỗi dòng „câu Séc | câu Việt | đáp án | sai 1; sai 2 | giải thích“.
// Dòng „# easy“, „# medium“, „# hard“ chia mức độ.
import type { Item } from '../bank'
export type X = [Item[], Item[], Item[]]
export const parseItems = (text: string): X => {
  const out: X = [[], [], []]
  let lv = 0
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('#')) { lv = line.includes('medium') ? 1 : line.includes('hard') ? 2 : 0; continue }
    const [q, qv, a, w, ev] = line.split('|').map((x) => x.trim())
    out[lv].push([q, qv, a, w.split(';').map((x) => x.trim()).filter(Boolean), ev ?? ''])
  }
  return out
}
