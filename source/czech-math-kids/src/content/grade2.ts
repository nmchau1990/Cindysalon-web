import type { Lesson, Exercise } from '../types'
import { int, pick, shuffle , pl } from '../engine/util'

const add100: Lesson = {
  id: 'g2-add100',
  grade: 2,
  icon: '💯',
  title: { cs: 'Sčítání a odčítání do 100', vi: 'Cộng và trừ trong phạm vi 100' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Číslo 47 má 4 desítky a 7 jednotek.', vi: 'Số 47 có 4 chục và 7 đơn vị.' },
    { cs: 'Desítky sčítáme s desítkami: 30 + 40 = 70.', vi: 'Cộng chục với chục: 30 + 40 = 70.' },
    { cs: 'Přes desítku: 47 + 8 → 47 + 3 = 50, 50 + 5 = 55.', vi: 'Cộng qua chục: 47 + 8 → 47 + 3 = 50, rồi 50 + 5 = 55.' },
  ],
  examples: [{ cs: '63 − 7 → 63 − 3 = 60, 60 − 4 = 56', vi: '63 − 7 → 63 − 3 = 60, 60 − 4 = 56' }],
  terms: [
    { cs: 'desítky', vi: 'hàng chục' },
    { cs: 'jednotky', vi: 'hàng đơn vị' },
    { cs: 'přes desítku', vi: 'qua chục (có nhớ)' },
    { cs: 'sčítání, odčítání', vi: 'phép cộng, phép trừ' },
  ],
  parentTip: 'Dạy con tách số để „làm tròn chục“: 47 + 8 thì tách 8 = 3 + 5. Que tính hoặc tiền xu 10 Kč và 1 Kč giúp con thấy chục và đơn vị.',
  gen(level, rnd): Exercise {
    const plus = rnd() < 0.5
    const mk = (a: number, b: number, skill: string): Exercise => {
      const r = plus ? a + b : a - b, op = plus ? '+' : '−'
      return {
        kind: 'input', skill,
        prompt: { cs: `${a} ${op} ${b} = ?`, vi: `${a} ${op} ${b} = ?` },
        fields: [{ answer: String(r) }],
        hint: { cs: 'Nejdřív doplň do celé desítky.', vi: 'Làm tròn đến số chục trước.' },
        explain: { cs: `${a} ${op} ${b} = ${r}`, vi: `${a} ${op} ${b} = ${r}` },
      }
    }
    if (level === 'easy') {
      const x = int(rnd, 1, 8), y = int(rnd, 1, 9 - x)
      return plus ? mk(x * 10, y * 10, 'g2-tens') : mk((x + y) * 10, y * 10, 'g2-tens')
    }
    if (level === 'medium') {
      if (plus) {
        let a = 0, b = 0
        do { a = int(rnd, 11, 89); b = int(rnd, 2, 9) } while ((a % 10) + b < 10 || a + b > 100)
        return mk(a, b, 'g2-add-cross')
      }
      let a = 0, b = 0
      do { a = int(rnd, 21, 99); b = int(rnd, 2, 9) } while (a % 10 >= b)
      return mk(a, b, 'g2-sub-cross')
    }
    if (rnd() < 0.5) {
      let a = 0, b = 0
      if (plus) do { a = int(rnd, 15, 69); b = int(rnd, 12, 99 - a) } while ((a % 10) + (b % 10) < 10 || a + b > 100)
      else do { a = int(rnd, 40, 99); b = int(rnd, 12, a - 10) } while (a % 10 >= b % 10)
      return mk(a, b, plus ? 'g2-add-2d' : 'g2-sub-2d')
    }
    const a = int(rnd, 30, 80), b = int(rnd, 11, a - 12)
    return {
      kind: 'input', skill: 'g2-word',
      prompt: { cs: `V autobusu jelo ${a} lidí. Na zastávce ${b} lidí vystoupilo. Kolik lidí jede dál?`, vi: `Xe buýt chở ${a} người. Đến bến có ${b} người xuống. Còn lại bao nhiêu người trên xe?` },
      fields: [{ answer: String(a - b) }],
      hint: { cs: 'Lidé vystoupili – ubývají. Odčítej.', vi: 'Người xuống xe là bớt đi – làm phép trừ.' },
      explain: { cs: `${a} − ${b} = ${a - b}`, vi: `${a} − ${b} = ${a - b}` },
    }
  },
}

const times25: Lesson = {
  id: 'g2-times25',
  grade: 2,
  icon: '✖️',
  title: { cs: 'Násobení a dělení 2, 3, 4, 5', vi: 'Nhân và chia với 2, 3, 4, 5' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3; thứ tự bảng nhân tùy bộ sách',
  theory: [
    { cs: 'Násobení = opakované sčítání: 3 · 2 = 2 + 2 + 2 = 6.', vi: 'Nhân là cộng lặp lại: 3 · 2 = 2 + 2 + 2 = 6.' },
    { cs: 'Dělení = rozdělování na stejné části: 6 : 2 = 3.', vi: 'Chia là chia đều thành các phần bằng nhau: 6 : 2 = 3.' },
    { cs: 'Dělení je opak násobení: 3 · 2 = 6, proto 6 : 2 = 3.', vi: 'Chia ngược với nhân: 3 · 2 = 6, nên 6 : 2 = 3.' },
  ],
  examples: [{ cs: '4 · 5 = 20, 20 : 5 = 4', vi: '4 · 5 = 20, 20 : 5 = 4' }],
  terms: [
    { cs: 'krát', vi: 'nhân' },
    { cs: 'děleno', vi: 'chia' },
    { cs: 'řada dvojek, trojek…', vi: 'bảng nhân 2, bảng nhân 3…' },
  ],
  parentTip: 'Đếm cách quãng bằng tiếng Séc: „dva, čtyři, šest…“ là cách nhanh nhất để thuộc bảng nhân. Bấm 🔊 ở tab Mẹ dạy con để nghe.',
  gen(level, rnd): Exercise {
    const t = int(rnd, 2, 5)
    if (level === 'easy') {
      const n = int(rnd, 2, 5)
      return {
        kind: 'input', skill: 'g2-times-groups',
        prompt: { cs: `${n} · ${t} = ?`, vi: `${n} · ${t} = ?` },
        visual: { type: 'objects', emoji: pick(rnd, ['🍓', '⚽', '🌼']), groups: Array(n).fill(t) },
        fields: [{ answer: String(n * t) }],
        hint: { cs: `Spočítej ${n} ${pl(n, ['skupinu', 'skupiny', 'skupin'])} po ${t}.`, vi: `Đếm ${n} nhóm, mỗi nhóm ${t}.` },
        explain: { cs: `${Array(n).fill(t).join(' + ')} = ${n * t}`, vi: `${Array(n).fill(t).join(' + ')} = ${n * t}` },
      }
    }
    const n = int(rnd, 1, 10)
    if (level === 'medium')
      return {
        kind: 'input', skill: 'g2-times',
        prompt: { cs: `${n} · ${t} = ?`, vi: `${n} · ${t} = ?` },
        fields: [{ answer: String(n * t) }],
        hint: { cs: `Řekni si řadu: ${t}, ${2 * t}, ${3 * t}…`, vi: `Đếm cách ${t}: ${t}, ${2 * t}, ${3 * t}…` },
        explain: { cs: `${n} · ${t} = ${n * t}`, vi: `${n} · ${t} = ${n * t}` },
      }
    return {
      kind: 'input', skill: 'g2-div',
      prompt: { cs: `${n * t} : ${t} = ?`, vi: `${n * t} : ${t} = ?` },
      fields: [{ answer: String(n) }],
      hint: { cs: `Které číslo krát ${t} je ${n * t}?`, vi: `Số nào nhân ${t} thì được ${n * t}?` },
      explain: { cs: `${n * t} : ${t} = ${n}, protože ${n} · ${t} = ${n * t}.`, vi: `${n * t} : ${t} = ${n}, vì ${n} · ${t} = ${n * t}.` },
    }
  },
}

// ---- Đồng hồ: cách nói giờ kiểu Séc ----
const CARD = ['', 'jedna', 'dvě', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct']
const ACC = ['', 'jednu', 'dvě', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct']
const GEN = ['', 'jedné', 'druhé', 'třetí', 'čtvrté', 'páté', 'šesté', 'sedmé', 'osmé', 'deváté', 'desáté', 'jedenácté', 'dvanácté']
const next = (h: number) => (h % 12) + 1

export const timeCs = (h: number, m: number) => {
  if (m === 0) return h === 1 ? 'jedna hodina' : h <= 4 ? `${CARD[h]} hodiny` : `${CARD[h]} hodin`
  if (m === 15) return `čtvrt na ${ACC[next(h)]}`
  if (m === 30) return `půl ${GEN[next(h)]}`
  return `tři čtvrtě na ${ACC[next(h)]}`
}
export const timeVi = (h: number, m: number) => (m === 0 ? `${h} giờ đúng` : m === 30 ? `${h} giờ rưỡi (${h} giờ 30)` : `${h} giờ ${m}`)
const dig = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`

const clock: Lesson = {
  id: 'g2-clock',
  grade: 2,
  icon: '🕒',
  title: { cs: 'Hodiny – celá, půl, čtvrt', vi: 'Xem đồng hồ – giờ đúng, rưỡi, 15 phút' },
  rvp: 'RVP ZV – Závislosti, vztahy a práce s daty (čas), đầu ra cuối lớp 3; tùy bộ sách',
  theory: [
    { cs: 'Malá ručička ukazuje hodiny, velká ručička minuty.', vi: 'Kim ngắn chỉ giờ, kim dài chỉ phút.' },
    { cs: 'Velká ručička na 12 → celá hodina: „jsou tři hodiny“ (3:00).', vi: 'Kim dài chỉ số 12 → giờ đúng: „jsou tři hodiny“ (3 giờ).' },
    { cs: 'Velká ručička na 6 → půl: 7:30 je „půl osmé“.', vi: 'Kim dài chỉ số 6 → rưỡi. Chú ý: 7:30 tiếng Séc nói „půl osmé“ – nghĩa đen là „nửa của giờ thứ tám“ (đang đi tới 8 giờ).' },
    { cs: 'Na 3 → „čtvrt na osm“ (7:15). Na 9 → „tři čtvrtě na osm“ (7:45).', vi: 'Kim dài chỉ 3 → 7:15 nói „čtvrt na osm“. Chỉ 9 → 7:45 nói „tři čtvrtě na osm“. Luôn nói theo giờ SẮP TỚI.' },
  ],
  examples: [{ cs: '7:30 = půl osmé', vi: '7:30 = půl osmé (7 giờ rưỡi)' }],
  terms: [
    { cs: 'Kolik je hodin?', vi: 'Mấy giờ rồi?' },
    { cs: 'malá / velká ručička', vi: 'kim giờ / kim phút' },
    { cs: 'půl osmé', vi: '7 giờ 30' },
    { cs: 'čtvrt na osm', vi: '7 giờ 15' },
    { cs: 'tři čtvrtě na osm', vi: '7 giờ 45' },
  ],
  parentTip: 'Bố mẹ người Việt hay nhầm nhất bài này: „půl osmé“ là 7:30, KHÔNG phải 8:30. Người Séc luôn nói theo giờ sắp tới. Dùng đồng hồ kim thật trong nhà để tập mỗi ngày.',
  gen(level, rnd): Exercise {
    const h = int(rnd, 1, 12)
    const ms = level === 'easy' ? [0] : level === 'medium' ? [0, 30] : [15, 30, 45]
    const m = pick(rnd, ms)
    // các lựa chọn sai gây nhầm thường gặp: lệch 1 giờ, đảo kim
    const opts = new Set<string>([dig(h, m)])
    const wrongs = [dig(next(h), m), dig(h === 1 ? 12 : h - 1, m), dig(h, m === 30 ? 0 : 30), dig(h, m === 15 ? 45 : 15)]
    for (const w of shuffle(rnd, wrongs)) if (opts.size < 4) opts.add(w)
    const choices = shuffle(rnd, [...opts])
    const word = timeCs(h, m)
    if (level === 'hard' && rnd() < 0.5)
      return {
        kind: 'choice', skill: 'g2-clock-words', choices, answer: dig(h, m),
        prompt: { cs: `Kolik je hodin, když řekneme „${word}“?`, vi: `„${word}“ là mấy giờ?` },
        hint: { cs: '„Půl“ a „čtvrt na“ se říká podle hodiny, která teprve přijde.', vi: '„Půl“ và „čtvrt na“ nói theo giờ SẮP TỚI.' },
        explain: { cs: `„${word}“ = ${dig(h, m)}`, vi: `„${word}“ = ${timeVi(h, m)}` },
      }
    return {
      kind: 'choice', skill: m === 0 ? 'g2-clock-full' : 'g2-clock-half', choices, answer: dig(h, m),
      prompt: { cs: 'Kolik je hodin?', vi: 'Đồng hồ chỉ mấy giờ?' },
      visual: { type: 'clock', h, m },
      hint: { cs: 'Nejdřív velká ručička (minuty), potom malá (hodiny).', vi: 'Nhìn kim dài (phút) trước, rồi kim ngắn (giờ).' },
      explain: { cs: `${m === 0 && h >= 2 && h <= 4 ? 'Jsou' : 'Je'} ${word} (${dig(h, m)}).`, vi: `${timeVi(h, m)} – tiếng Séc: „${word}“.` },
    }
  },
}

export const grade2 = [add100, times25, clock]
