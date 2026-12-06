// Tiếng Séc cho người lớn (A1–B2). Mỗi bài viết gọn trong một khối chữ:
//   # words   →  từ Séc | nghĩa tiếng Việt | hình (không bắt buộc)
//   # easy / # medium / # hard  →  câu Séc | câu Việt | đáp án | sai 1; sai 2 | giải thích tiếng Việt
//   # listen  →  câu được đọc | câu hỏi Séc | câu hỏi Việt | đáp án | sai 1; sai 2 | giải thích
// Câu hỏi sinh ra: từ vựng (Séc → Việt, Việt → Séc, nghe → nghĩa), câu ngữ pháp theo mức, nghe hiểu.
import type { Bi, Exercise, Lesson, Level } from '../../types'
import { pick, shuffle } from '../../engine/util'
import { ENRICH } from './enrich'
import { DAILY_THEORY } from './daily'

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2'
export const CEFRS: Cefr[] = ['A1', 'A2', 'B1', 'B2']
export type AItem = [string, string, string, string[], string]
export type AListen = [string, string, string, string, string[], string, string]
// từ | nghĩa | emoji? | dạng từ? (số nhiều, quá khứ, giống, biến thể Áo)
export type AWord = [string, string, string?, string?]
export type ATable = { title: string; rows: string[][] } // hàng đầu = tiêu đề cột
export type ADialog = { title: string; lines: { who: string; cs: string; vi: string }[] }
export type AReading = { title: string; cs: string; vi: string; qs: AItem[] }
export type AdultData = { words: AWord[]; items: [AItem[], AItem[], AItem[]]; listen: AListen[]; tables: ATable[]; dialogs: ADialog[]; readings: AReading[] }

// Phần học thêm (viết trong cùng khối chữ):
//   # table: Tiêu đề   → các dòng „ô | ô | ô“ (dòng đầu là tiêu đề cột)
//   # dialog: Tiêu đề  → „Người nói: câu Séc | câu Việt“
//   # read: Tiêu đề    → các dòng văn bản Séc; # readvi → bản dịch; # rq → câu hỏi đọc hiểu (định dạng như # easy)
export const parseAdult = (text: string): AdultData => {
  const d: AdultData = { words: [], items: [[], [], []], listen: [], tables: [], dialogs: [], readings: [] }
  let sec = 'easy'
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line || line.startsWith('//')) continue
    if (line.startsWith('#')) {
      const h = line.slice(1).trim()
      const m = h.match(/^(table|dialog|read):\s*(.*)$/)
      if (m) {
        sec = m[1]
        if (sec === 'table') d.tables.push({ title: m[2], rows: [] })
        else if (sec === 'dialog') d.dialogs.push({ title: m[2], lines: [] })
        else d.readings.push({ title: m[2], cs: '', vi: '', qs: [] })
      } else sec = h
      continue
    }
    const p = line.split('|').map((x) => x.trim())
    const wrong = (s: string) => s.split(';').map((x) => x.trim()).filter(Boolean)
    const rd = d.readings[d.readings.length - 1]
    if (sec === 'words') d.words.push(p[3] ? [p[0], p[1], p[2] || undefined, p[3]] : [p[0], p[1], p[2] || undefined])
    else if (sec === 'listen') d.listen.push([p[0], p[1], p[2], p[3], wrong(p[4]), p[5] ?? '', p[6] ?? ''])
    else if (sec === 'table') d.tables[d.tables.length - 1].rows.push(p)
    else if (sec === 'dialog') { const i = p[0].indexOf(':'); d.dialogs[d.dialogs.length - 1].lines.push({ who: p[0].slice(0, i).trim(), cs: p[0].slice(i + 1).trim(), vi: p[1] ?? '' }) }
    else if (sec === 'read') rd.cs += (rd.cs ? ' ' : '') + line
    else if (sec === 'readvi') rd.vi += (rd.vi ? ' ' : '') + line
    else if (sec === 'rq') rd.qs.push([p[0], p[1], p[2], wrong(p[3]), p[4] ?? ''])
    else d.items[sec === 'medium' ? 1 : sec === 'hard' ? 2 : 0].push([p[0], p[1], p[2], wrong(p[3]), p[4] ?? ''])
  }
  return d
}

export type AdultMeta = {
  id: string
  cefr: Cefr
  lang?: ALang // mặc định tiếng Séc
  icon: string
  title: Bi
  theory: Bi[] // giải thích: cs = ví dụ / quy tắc tiếng Séc (có 🔊), vi = giải thích tiếng Việt
  phrases: Bi[] // mẫu câu dùng ngay
  remember: Bi
  tip: string // mẹo học (tiếng Việt)
  mistakes?: string[]
}

export type ALang = 'cs' | 'en' | 'de'
// câu lệnh trong bài theo ngôn ngữ đang học (phần tiếng Việt giữ nguyên, chỉ đổi tên tiếng)
const P: Record<ALang, { name: string; say: (w: string) => string; mean: (w: string) => string; ear: string; ok: string; rec: string; again: string; find: string; hint: string; rvp: string }> = {
  cs: { name: 'tiếng Séc', say: (w) => `Jak se řekne česky: „${w}“?`, mean: (w) => `Co znamená „${w}“?`, ear: '🎧 Poslechněte si slovo. Co znamená?', ok: 'Správně', rec: 'Nahrávka', again: 'Poslechněte si to ještě jednou.', find: 'Najděte odpověď v textu.', hint: 'Vzpomeňte si na výklad a slovíčka.', rvp: 'Referenční popis češtiny (zkouška pro trvalý pobyt / občanství)' },
  en: { name: 'tiếng Anh', say: (w) => `How do you say “${w}” in English?`, mean: (w) => `What does “${w}” mean?`, ear: '🎧 Listen to the word. What does it mean?', ok: 'Correct', rec: 'Recording', again: 'Listen again.', find: 'Find the answer in the text.', hint: 'Think of the lesson and the words.', rvp: 'Common European Framework (Cambridge / IELTS)' },
  de: { name: 'tiếng Đức', say: (w) => `Wie sagt man „${w}“ auf Deutsch?`, mean: (w) => `Was bedeutet „${w}“?`, ear: '🎧 Hör dir das Wort an. Was bedeutet es?', ok: 'Richtig', rec: 'Aufnahme', again: 'Hör noch einmal zu.', find: 'Finde die Antwort im Text.', hint: 'Denk an die Erklärung und die Wörter.', rvp: 'Gemeinsamer Europäischer Referenzrahmen (Goethe / ÖSD / telc)' },
}
// mã bài → ngôn ngữ: ena1-… = Anh, dea1-… = Đức, còn lại (cza1-…) = Séc
export const langOfId = (id: string): ALang => (/^en[ab][12]-/.test(id) ? 'en' : /^de[ab][12]-/.test(id) ? 'de' : 'cs')

// số câu khác nhau có thể sinh ra (để kiểm tra mỗi bài đủ ≥ 100 câu)
export const adultCount = (d: AdultData) => d.words.length * 3 + d.items.flat().length + d.listen.length + d.readings.reduce((n, r) => n + r.qs.length, 0)

export const adultLesson = (m: AdultMeta, text: string): Lesson & { cefr: Cefr; data: AdultData; lang: ALang } => {
  const d = parseAdult(text + '\n' + (ENRICH[m.id] ?? ''))
  const lang: ALang = m.lang ?? 'cs', p = P[lang]
  const HINT: Bi = { cs: p.hint, vi: 'Nhớ lại phần lý thuyết và bảng từ.' }
  const vocab = (rnd: () => number, mode: 'cs' | 'vi' | 'ear'): Exercise => {
    const w = pick(rnd, d.words)
    const others = shuffle(rnd, d.words.filter((o) => o[0] !== w[0] && o[1] !== w[1])).slice(0, 3)
    if (mode === 'vi')
      return {
        kind: 'choice', skill: `${m.id}-vocab`, choices: shuffle(rnd, [w[0], ...others.map((o) => o[0])]), answer: w[0],
        visual: w[2] ? { type: 'emoji', char: w[2] } : undefined,
        prompt: { cs: p.say(w[1]), vi: `„${w[1]}“ ${p.name} là gì?` },
        hint: HINT, explain: { cs: `${w[1]} = ${w[0]}`, vi: `${w[1]} = ${w[0]}` }, speak: { text: w[0], lang }, answerVi: w[1],
      }
    const ear = mode === 'ear'
    return {
      kind: 'choice', skill: `${m.id}-${ear ? 'listen' : 'vocab'}`, choices: shuffle(rnd, [w[1], ...others.map((o) => o[1])]), answer: w[1],
      prompt: ear ? { cs: p.ear, vi: '🎧 Bấm 🔊 nghe từ – nghĩa là gì?' } : { cs: p.mean(w[0]), vi: `„${w[0]}“ nghĩa là gì?` },
      hint: HINT, explain: { cs: `${w[0]} = ${w[1]}`, vi: `${w[0]} = ${w[1]}` }, speak: { text: w[0], lang },
      transcript: ear ? { cs: w[0], vi: w[1] } : undefined,
    }
  }
  const item = (rnd: () => number, level: Level): Exercise => {
    const pool = d.items[level === 'easy' ? 0 : level === 'medium' ? 1 : 2]
    const [q, qv, a, wrong, ev] = pick(rnd, pool.length ? pool : d.items.flat())
    return {
      kind: 'choice', skill: `${m.id}-${level}`, choices: shuffle(rnd, [a, ...wrong]), answer: a, prompt: { cs: q, vi: qv },
      hint: HINT, explain: { cs: `${p.ok}: ${a}`, vi: ev }, speak: { text: (lang === 'cs' ? q : q.replace(/\s*\([^)]*\)\s*$/, '')).replace(/_{2,}|…/g, ' … '), lang },
    }
  }
  const listen = (rnd: () => number): Exercise => {
    const [audio, q, qv, a, wrong, ev, avi] = pick(rnd, d.listen)
    return {
      kind: 'choice', skill: `${m.id}-listen`, choices: shuffle(rnd, [a, ...wrong]), answer: a,
      prompt: { cs: `🎧 ${q}`, vi: `🎧 Bấm 🔊 nghe, rồi trả lời: ${qv}` },
      hint: { cs: p.again, vi: 'Nghe lại lần nữa, chú ý từ khoá.' },
      explain: { cs: `${p.rec}: „${audio}“`, vi: `Bài nghe: „${audio}“${avi ? ` – ${avi}` : ''}. ${ev}` }, speak: { text: audio, lang },
      transcript: { cs: audio, vi: avi || '' },
    }
  }
  const reading = (rnd: () => number): Exercise => {
    const r = pick(rnd, d.readings)
    const [q, qv, a, wrong, ev] = pick(rnd, r.qs)
    return {
      kind: 'choice', skill: `${m.id}-read`, choices: shuffle(rnd, [a, ...wrong]), answer: a, prompt: { cs: `📄 ${q}`, vi: `Đọc đoạn văn rồi trả lời: ${qv}` },
      visual: { type: 'text', title: r.title, cs: r.cs, vi: r.vi },
      hint: { cs: p.find, vi: 'Tìm câu trả lời trong đoạn văn.' }, explain: { cs: `${p.ok}: ${a}`, vi: ev },
    }
  }
  const hasRead = d.readings.some((r) => r.qs.length)
  return {
    id: m.id, grade: 0, subject: 'adult', cefr: m.cefr, data: d, lang, icon: m.icon, title: m.title,
    rvp: `CEFR ${m.cefr} – ${p.rvp}`,
    theory: [...m.theory, ...(DAILY_THEORY[m.id] ?? [])], examples: [], terms: d.words.slice(0, 12).map(([cs, vi]) => ({ cs, vi })), parentTip: m.tip,
    remember: m.remember, phrases: m.phrases, mistakes: m.mistakes,
    gen(level, rnd) {
      const r = rnd()
      if (level === 'easy') return r < 0.5 && d.words.length >= 4 ? vocab(rnd, 'cs') : item(rnd, 'easy')
      if (level === 'medium') return r < 0.25 && d.words.length >= 4 ? vocab(rnd, 'vi') : r < 0.4 && d.listen.length ? listen(rnd) : r < 0.5 && hasRead ? reading(rnd) : item(rnd, 'medium')
      return r < 0.12 && d.words.length >= 4 ? vocab(rnd, 'ear') : r < 0.35 && d.listen.length ? listen(rnd) : r < 0.5 && hasRead ? reading(rnd) : item(rnd, 'hard')
    },
  }
}
