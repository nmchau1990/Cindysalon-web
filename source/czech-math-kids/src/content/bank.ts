// Mẫu bài cho các môn kiến thức (Prvouka, Přírodověda, Vlastivěda) và môn tiếng Anh.
import type { Bi, Exercise, Lesson, Level } from '../types'
import { pick, shuffle } from '../engine/util'
import { EXTRA } from './bank-extra'

// Một câu hỏi: [câu hỏi Séc, câu hỏi Việt, đáp án đúng, các đáp án sai, giải thích tiếng Việt]
// Câu được xếp từ dễ đến khó: 1/3 đầu = Dễ, 1/3 giữa = Trung bình, 1/3 cuối = Nâng cao.
export type Item = [string, string, string, string[], string]
type Meta = Omit<Lesson, 'gen' | 'examples'> & { examples?: Bi[]; speakLang?: 'en' | 'de' }

const slice = <T,>(arr: T[], level: Level) => {
  const t = Math.ceil(arr.length / 3)
  const part = level === 'easy' ? arr.slice(0, t) : level === 'medium' ? arr.slice(t, 2 * t) : arr.slice(2 * t)
  return part.length ? part : arr
}

// bài dạng ngân hàng câu (câu bổ sung đã được trộn sẵn trong gen)
export const BANKED = new Set<string>()
export const bankLesson = (meta: Meta, items: Item[]): Lesson => (BANKED.add(meta.id), {
  examples: [],
  ...meta,
  gen(level, rnd): Exercise {
    const ex = EXTRA[meta.id]
    const lvPool = ex ? [...slice(items, level), ...ex[level === 'easy' ? 0 : level === 'medium' ? 1 : 2]] : slice(items, level)
    const [q, qv, a, wrong, ev] = pick(rnd, lvPool)
    return {
      kind: 'choice', skill: `${meta.id}-${level}`, choices: shuffle(rnd, [a, ...wrong]), answer: a,
      prompt: { cs: q, vi: qv },
      ...(meta.speakLang ? { speak: { text: q.replace(/_{2,}|…/g, '...'), lang: meta.speakLang } } : {}),
      hint: { cs: 'Přečti otázku ještě jednou a vzpomeň si na výklad.', vi: 'Đọc lại câu hỏi và nhớ lại phần lý thuyết.' },
      explain: { cs: `Správně: ${a}.`, vi: ev },
    }
  },
})

// Điền chữ cái còn thiếu (luyện chính tả). Chữ sai lấy khác loại (nguyên âm ↔ phụ âm) để không có 2 đáp án đúng.
const VOW = 'aeiouyäöü', CONS = 'bcdfghklmnprstvwz'
const missingLetter = (id: string, w: Word, rnd: () => number, lang: 'en' | 'de'): Exercise | null => {
  const [en, cs, vi] = w
  const start = /^(der|die|das) /.test(en) ? 4 : 0
  const pos = [...en].map((c, i) => (i >= start && /[a-zäöüß]/.test(c) ? i : -1)).filter((i) => i >= 0)
  if (pos.length < 3) return null
  const i = pick(rnd, pos), c = en[i]
  if (c === 'ß') return null
  const pool = [...(VOW.includes(c) ? CONS : VOW)].filter((o) => o !== c && !(lang === 'en' && 'äöü'.includes(o)))
  const blank = en.slice(0, i) + '_' + en.slice(i + 1)
  return {
    kind: 'choice', skill: `${id}-spell`, choices: shuffle(rnd, [c, ...shuffle(rnd, pool).slice(0, 2)]), answer: c,
    prompt: { cs: `Doplň chybějící písmeno: ${blank} (${cs})`, vi: `Điền chữ còn thiếu: ${blank} (${vi})` },
    hint: { cs: 'Poslechni si slovo 🔊.', vi: 'Bấm 🔊 nghe từ đó.' },
    explain: { cs: `Správně: ${en}`, vi: `Viết đúng: ${en}` }, speak: { text: en, lang },
  }
}

// Từ vựng tiếng Anh: [tiếng Anh, tiếng Séc, tiếng Việt, hình]
export type Word = [string, string, string, string?]
const LANG = { en: { cs: 'anglicky', vi: 'tiếng Anh' }, de: { cs: 'německy', vi: 'tiếng Đức' } }
export const vocabLesson = (meta: Meta, words: Word[], extra?: (level: Level, rnd: () => number) => Exercise | null, lang: 'en' | 'de' = 'en'): Lesson => ({
  examples: [],
  ...meta,
  vocabLang: lang,
  vocab: words.map(([en, cs, vi, e]) => ({ en, cs, vi, e })),
  gen(level, rnd): Exercise {
    const x = extra?.(level, rnd)
    if (x) return x
    const w = pick(rnd, words)
    if (level !== 'easy' && rnd() < 0.4) { const m = missingLetter(meta.id, w, rnd, lang); if (m) return m }
    const others = shuffle(rnd, words.filter((o) => o !== w)).slice(0, 3)
    const [en, cs, vi, e] = w
    if (level === 'easy' && e)
      return {
        kind: 'choice', skill: `${meta.id}-picture`, choices: shuffle(rnd, [en, ...others.map((o) => o[0])]), answer: en, visual: { type: 'emoji', char: e },
        prompt: { cs: `Co je to ${LANG[lang].cs}?`, vi: `Hình này ${LANG[lang].vi} là gì?` },
        hint: { cs: `Česky: ${cs}`, vi: `Tiếng Séc: ${cs} – tiếng Việt: ${vi}` },
        explain: { cs: `${cs} = ${en}`, vi: `${vi} = ${en}` }, speak: { text: `Co je to ${LANG[lang].cs}?`, lang: 'cs' },
      }
    if (level !== 'hard')
      return {
        kind: 'choice', skill: `${meta.id}-cs-en`, choices: shuffle(rnd, [en, ...others.map((o) => o[0])]), answer: en,
        prompt: { cs: `Jak se řekne ${LANG[lang].cs} „${cs}“?`, vi: `„${cs}“ (${vi}) ${LANG[lang].vi} là gì?` },
        hint: { cs: 'Vzpomeň si na slovíčka.', vi: 'Nhớ lại bảng từ vựng.' },
        explain: { cs: `${cs} = ${en}`, vi: `${vi} = ${en}` },
      }
    return {
      kind: 'choice', skill: `${meta.id}-en-cs`, choices: shuffle(rnd, [cs, ...others.map((o) => o[1])]), answer: cs,
      prompt: { cs: `Co znamená „${en}“?`, vi: `„${en}“ nghĩa là gì?` },
      hint: { cs: 'Poslechni si slovo 🔊.', vi: 'Bấm 🔊 nghe từ đó.' },
      explain: { cs: `${en} = ${cs}`, vi: `${en} = ${cs} (${vi})` }, speak: { text: en, lang },
    }
  },
})
