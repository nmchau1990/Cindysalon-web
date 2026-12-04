// Môn Tiếng Séc (Český jazyk) – mỗi lớp một bài trọng tâm.
import type { Lesson, Exercise } from '../types'
import { pick, shuffle } from '../engine/util'

// ---------- Lớp 1: chữ cái đầu, âm tiết ----------
// [hình, từ, nghĩa tiếng Việt, số âm tiết, cách tách]
const PIC: [string, string, string, number, string][] = [
  ['🐟', 'ryba', 'con cá', 2, 'ry-ba'], ['🐱', 'kočka', 'con mèo', 2, 'koč-ka'], ['🐶', 'pes', 'con chó', 1, 'pes'],
  ['🏠', 'dům', 'ngôi nhà', 1, 'dům'], ['🐭', 'myš', 'con chuột', 1, 'myš'], ['🌳', 'strom', 'cái cây', 1, 'strom'],
  ['🚗', 'auto', 'ô tô', 2, 'au-to'], ['🍌', 'banán', 'quả chuối', 2, 'ba-nán'], ['🐸', 'žába', 'con ếch', 2, 'žá-ba'],
  ['🐘', 'slon', 'con voi', 1, 'slon'], ['🍋', 'citron', 'quả chanh', 2, 'ci-tron'], ['🐝', 'včela', 'con ong', 2, 'vče-la'],
  ['🌙', 'měsíc', 'mặt trăng', 2, 'mě-síc'], ['🎈', 'balonek', 'quả bóng bay', 3, 'ba-lo-nek'], ['🐢', 'želva', 'con rùa', 2, 'žel-va'],
  ['🦒', 'žirafa', 'hươu cao cổ', 3, 'ži-ra-fa'], ['🦉', 'sova', 'con cú', 2, 'so-va'], ['🐻', 'medvěd', 'con gấu', 2, 'med-věd'],
  ['🦋', 'motýl', 'con bướm', 2, 'mo-týl'], ['🐊', 'krokodýl', 'cá sấu', 3, 'kro-ko-dýl'], ['🍓', 'jahoda', 'quả dâu tây', 3, 'ja-ho-da'],
  ['🚂', 'lokomotiva', 'đầu máy tàu hỏa', 5, 'lo-ko-mo-ti-va'], ['🍫', 'čokoláda', 'sô-cô-la', 4, 'čo-ko-lá-da'],
  ['📺', 'televize', 'ti vi', 4, 'te-le-vi-ze'], ['🦜', 'papoušek', 'con vẹt', 3, 'pa-pou-šek'], ['🍅', 'rajče', 'quả cà chua', 2, 'raj-če'],
]
export const CZ_PICTURES = PIC
const LETTERS = 'ABCČDEHJKLMNOPRŘSŠTUVZŽ'.split('')

const letters: Lesson = {
  id: 'cz1-letters', grade: 1, subject: 'czech', icon: '🔤',
  title: { cs: 'Písmena a slabiky', vi: 'Chữ cái và âm tiết' },
  rvp: 'RVP ZV – Český jazyk a literatura, đầu ra cuối lớp 3 (čtení, psaní)',
  theory: [
    { cs: 'Slova se skládají ze slabik. Slabiku vytleskáme: ry-ba (2 slabiky).', vi: 'Từ được ghép từ các âm tiết. Vỗ tay theo từng âm tiết: ry-ba (2 âm tiết).' },
    { cs: 'Každá slabika má samohlásku: a, e, i, o, u, y (nebo dvojhlásku au, ou).', vi: 'Mỗi âm tiết có một nguyên âm: a, e, i, o, u, y (hoặc nguyên âm đôi au, ou).' },
    { cs: 'První hláska slova je první písmeno: ryba → R.', vi: 'Âm đầu tiên của từ là chữ cái đầu: ryba → R.' },
  ],
  examples: [{ cs: 'čo-ko-lá-da = 4 slabiky', vi: 'čo-ko-lá-da = 4 âm tiết' }],
  terms: [
    { cs: 'písmeno', vi: 'chữ cái' }, { cs: 'slabika', vi: 'âm tiết' }, { cs: 'slovo', vi: 'từ' },
    { cs: 'samohláska', vi: 'nguyên âm' }, { cs: 'souhláska', vi: 'phụ âm' },
  ],
  parentTip: 'Cho con vỗ tay theo từng âm tiết khi đọc từ. Bố mẹ bấm 🔊 để nghe cách đọc chuẩn tiếng Séc rồi cùng con lặp lại.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const [e, w, vi] = pick(rnd, PIC)
      const ans = w[0].toUpperCase()
      const choices = shuffle(rnd, [ans, ...shuffle(rnd, LETTERS.filter((l) => l !== ans)).slice(0, 3)])
      return {
        kind: 'choice', skill: 'cz1-first-letter', choices, answer: ans, visual: { type: 'emoji', char: e },
        prompt: { cs: 'Jakým písmenem začíná slovo na obrázku?', vi: `Từ chỉ hình này bắt đầu bằng chữ gì? (mẹ đọc cho con: „${w}“ = ${vi})` },
        hint: { cs: 'Řekni slovo nahlas a poslouchej první hlásku.', vi: 'Đọc to từ đó và nghe âm đầu tiên.' },
        explain: { cs: `${w} → ${ans}`, vi: `${w} (${vi}) → ${ans}` },
      }
    }
    if (level === 'medium') {
      const [e, w, vi, n, split] = pick(rnd, PIC)
      return {
        kind: 'input', skill: 'cz1-syllables', visual: { type: 'emoji', char: e },
        prompt: { cs: `Kolik slabik má slovo „${w}“?`, vi: `Từ „${w}“ (${vi}) có mấy âm tiết?` },
        fields: [{ answer: String(n) }],
        hint: { cs: 'Vytleskej slovo po slabikách.', vi: 'Vỗ tay theo từng âm tiết.' },
        explain: { cs: `${split} = ${n}`, vi: `${split} = ${n} âm tiết` },
      }
    }
    const n = pick(rnd, [1, 2, 3, 4])
    const right = pick(rnd, PIC.filter((p) => p[3] === n))
    const others = shuffle(rnd, PIC.filter((p) => p[3] !== n)).slice(0, 2)
    const opts = shuffle(rnd, [right, ...others])
    return {
      kind: 'choice', skill: 'cz1-pick-syllables', choices: opts.map((p) => p[1]), answer: right[1],
      prompt: { cs: `Které slovo má ${n} ${n === 1 ? 'slabiku' : n <= 4 ? 'slabiky' : 'slabik'}?`, vi: `Từ nào có ${n} âm tiết?` },
      hint: { cs: 'Vytleskej každé slovo.', vi: 'Vỗ tay từng từ một.' },
      explain: { cs: opts.map((p) => `${p[4]} (${p[3]})`).join(', '), vi: opts.map((p) => `${p[4]} (${p[3]})`).join(', ') },
    }
  },
}

// ---------- Lớp 2: y/i sau phụ âm cứng, mềm ----------
const HARD = ['h', 'ch', 'k', 'r', 'd', 't', 'n']
const SOFT = ['ž', 'š', 'č', 'ř', 'c', 'j', 'ď', 'ť', 'ň']
// [từ có chỗ trống, đáp án, từ đầy đủ, nghĩa]
const YI: [string, string, string, string][] = [
  ['k_tara', 'y', 'kytara', 'đàn ghi-ta'], ['r_ba', 'y', 'ryba', 'con cá'], ['ch_ba', 'y', 'chyba', 'lỗi sai'], ['t_gr', 'y', 'tygr', 'con hổ'],
  ['r_s', 'y', 'rys', 'con linh miêu'], ['d_ně', 'ý', 'dýně', 'quả bí ngô'], ['h_bat', 'ý', 'hýbat', 'cử động'], ['ch_tat', 'y', 'chytat', 'bắt'],
  ['n_ní', 'y', 'nyní', 'bây giờ'], ['k_selý', 'y', 'kyselý', 'chua'], ['t_č', 'y', 'tyč', 'cái gậy'],
  ['ž_rafa', 'i', 'žirafa', 'hươu cao cổ'], ['š_pka', 'i', 'šipka', 'mũi tên'], ['č_slo', 'í', 'číslo', 'con số'], ['ř_dit', 'í', 'řídit', 'lái xe'],
  ['c_bule', 'i', 'cibule', 'củ hành'], ['j_dlo', 'í', 'jídlo', 'đồ ăn'], ['kř_da', 'í', 'křída', 'phấn viết'], ['c_rkus', 'i', 'cirkus', 'rạp xiếc'],
  ['š_dlo', 'í', 'šídlo', 'cái dùi'], ['č_tanka', 'í', 'čítanka', 'sách tập đọc'], ['j_skra', 'i', 'jiskra', 'tia lửa'], ['ž_vot', 'i', 'život', 'cuộc sống'],
  ['c_tron', 'i', 'citron', 'quả chanh'],
]
export const CZ_YI = YI
const consonantBefore = (w: string) => {
  const i = w.indexOf('_')
  return w.slice(i - 2, i) === 'ch' ? 'ch' : w[i - 1]
}

const yi: Lesson = {
  id: 'cz2-yi', grade: 2, subject: 'czech', icon: '✍️',
  title: { cs: 'Tvrdé a měkké souhlásky (y/i)', vi: 'Phụ âm cứng, phụ âm mềm (viết y hay i)' },
  rvp: 'RVP ZV – Český jazyk, jazyková výchova (pravopis), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Tvrdé souhlásky: h, ch, k, r, d, t, n. Po nich píšeme tvrdé y/ý.', vi: 'Phụ âm cứng: h, ch, k, r, d, t, n. Sau chúng viết y/ý („y cứng“).' },
    { cs: 'Měkké souhlásky: ž, š, č, ř, c, j, ď, ť, ň. Po nich píšeme měkké i/í.', vi: 'Phụ âm mềm: ž, š, č, ř, c, j, ď, ť, ň. Sau chúng viết i/í („i mềm“).' },
    { cs: 'Y a i se vyslovují stejně – proto se musíme naučit pravidlo.', vi: 'Y và i đọc giống hệt nhau – vì vậy phải nhớ quy tắc, không nghe ra được.' },
  ],
  examples: [{ cs: 'k → kytara (y), č → číslo (í)', vi: 'k (cứng) → kytara (y), č (mềm) → číslo (í)' }],
  terms: [
    { cs: 'tvrdá souhláska', vi: 'phụ âm cứng' }, { cs: 'měkká souhláska', vi: 'phụ âm mềm' },
    { cs: 'tvrdé y, měkké i', vi: 'y cứng, i mềm' }, { cs: 'pravopis', vi: 'chính tả' },
  ],
  parentTip: 'Cho con học thuộc 2 dãy như bài vè: phụ âm cứng „h, ch, k, r, d, t, n“ và phụ âm mềm „ž, š, č, ř, c, j, ď, ť, ň“. Bấm 🔊 ở phần lý thuyết để nghe đọc từng dãy.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const hard = rnd() < 0.5
      const c = pick(rnd, hard ? HARD : SOFT)
      const ans = hard ? 'y / ý' : 'i / í'
      return {
        kind: 'choice', skill: 'cz2-rule', choices: ['y / ý', 'i / í'], answer: ans,
        prompt: { cs: `Co píšeme po souhlásce ${c.toUpperCase()}?`, vi: `Sau phụ âm ${c.toUpperCase()} viết gì?` },
        hint: { cs: `Je ${c} tvrdá, nebo měkká?`, vi: `${c} là phụ âm cứng hay mềm?` },
        explain: { cs: `${c} je ${hard ? 'tvrdá' : 'měkká'} souhláska → ${ans}`, vi: `${c} là phụ âm ${hard ? 'cứng' : 'mềm'} → viết ${ans}` },
      }
    }
    const [gap, ans, full, vi] = pick(rnd, YI)
    const long = ans === 'í' || ans === 'ý'
    const choices = level === 'medium' ? (long ? ['í', 'ý'] : ['i', 'y']) : ['i', 'í', 'y', 'ý']
    const c = consonantBefore(gap)
    const hard = HARD.includes(c)
    return {
      kind: 'choice', skill: level === 'medium' ? 'cz2-word' : 'cz2-word-long', choices, answer: ans,
      prompt: { cs: `Doplň: ${gap}`, vi: `Điền chữ còn thiếu: ${gap} (${vi})` },
      hint: { cs: `Před mezerou je ${c}. Je tvrdá, nebo měkká?`, vi: `Trước chỗ trống là „${c}“. Cứng hay mềm?` },
      explain: { cs: `${c} je ${hard ? 'tvrdá' : 'měkká'} → ${full}`, vi: `${c} là phụ âm ${hard ? 'cứng' : 'mềm'} → ${full} (${vi})` },
    }
  },
}

// ---------- Lớp 3: vyjmenovaná slova po B ----------
const B_LIST = 'by, být, bydlit, obyvatel, byt, příbytek, nábytek, dobytek, bystrý, bylina, kobyla, býk, Přibyslav'
const BY: [string, string, string, string][] = [
  ['b_dlit', 'y', 'bydlit', 'sinh sống'], ['ob_vatel', 'y', 'obyvatel', 'cư dân'], ['b_lina', 'y', 'bylina', 'cây thảo dược'],
  ['kob_la', 'y', 'kobyla', 'ngựa cái'], ['b_k', 'ý', 'býk', 'bò đực'], ['b_strý', 'y', 'bystrý', 'nhanh trí'], ['náb_tek', 'y', 'nábytek', 'đồ nội thất'],
  ['příb_tek', 'y', 'příbytek', 'chỗ ở'], ['dob_tek', 'y', 'dobytek', 'gia súc'], ['b_valý', 'ý', 'bývalý', 'cũ, trước đây'],
  ['b_lý', 'í', 'bílý', 'màu trắng'], ['b_tva', 'i', 'bitva', 'trận đánh'], ['b_skup', 'i', 'biskup', 'giám mục'],
  ['kab_na', 'i', 'kabina', 'buồng lái'], ['b_čík', 'i', 'bičík', 'cái roi nhỏ'], ['ob_lí', 'i', 'obilí', 'ngũ cốc'],
]
export const CZ_BY = BY
const vyjm: Lesson = {
  id: 'cz3-vyjm-b', grade: 3, subject: 'czech', icon: '📜',
  title: { cs: 'Vyjmenovaná slova po B', vi: 'Các từ „liệt kê“ sau chữ B' },
  rvp: 'RVP ZV – Český jazyk, pravopis vyjmenovaných slov, đầu ra cuối lớp 3; thứ tự B, L, M, P, S, V, Z tùy bộ sách',
  theory: [
    { cs: 'Po B píšeme obvykle i/í. Tvrdé y/ý píšeme jen ve vyjmenovaných slovech a slovech příbuzných.', vi: 'Sau B thường viết i/í. Chỉ viết y/ý trong các „từ liệt kê“ (vyjmenovaná slova) và các từ cùng họ với chúng.' },
    { cs: `Vyjmenovaná slova po B: ${B_LIST}.`, vi: `Danh sách sau B: ${B_LIST}. (Con phải học thuộc như bài hát.)` },
    { cs: 'Slova příbuzná: bydlit → bydliště, být → bývalý.', vi: 'Từ cùng họ cũng viết y: bydlit → bydliště (nơi ở), být → bývalý (cũ).' },
  ],
  examples: [{ cs: 'bylina (y) – vyjmenované; bílý (í) – není', vi: 'bylina (y) – có trong danh sách; bílý (í) – không có' }],
  terms: [
    { cs: 'vyjmenovaná slova', vi: 'các từ liệt kê (phải học thuộc)' }, { cs: 'slovo příbuzné', vi: 'từ cùng họ' },
    { cs: 'obojetné souhlásky: b, f, l, m, p, s, v, z', vi: 'phụ âm „lưỡng tính“: sau chúng có thể là y hoặc i' },
  ],
  parentTip: 'Trẻ Séc học thuộc danh sách này như một bài vè. Bấm 🔊 ở dòng danh sách để nghe, đọc cùng con mỗi tối 2–3 lần.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const yWords = BY.filter((x) => x[1] === 'y' || x[1] === 'ý').slice(0, 9).map((x) => x[2])
      const iWords = BY.filter((x) => x[1] === 'i' || x[1] === 'í').map((x) => x[2])
      const ans = pick(rnd, yWords)
      const choices = shuffle(rnd, [ans, ...shuffle(rnd, iWords).slice(0, 2)])
      return {
        kind: 'choice', skill: 'cz3-which', choices, answer: ans,
        prompt: { cs: 'Které slovo je vyjmenované (nebo příbuzné) po B?', vi: 'Từ nào thuộc nhóm „từ liệt kê“ sau B (viết y)?' },
        hint: { cs: `Vzpomeň si: ${B_LIST}`, vi: 'Nhớ lại danh sách: by, být, bydlit…' },
        explain: { cs: `${ans} – píšeme y.`, vi: `${ans} – thuộc danh sách, viết y.` },
      }
    }
    const [gap, ans, full, vi] = pick(rnd, BY)
    const long = ans === 'í' || ans === 'ý'
    const choices = level === 'medium' ? (long ? ['í', 'ý'] : ['i', 'y']) : ['i', 'í', 'y', 'ý']
    const isY = ans === 'y' || ans === 'ý'
    return {
      kind: 'choice', skill: 'cz3-fill', choices, answer: ans,
      prompt: { cs: `Doplň: ${gap}`, vi: `Điền chữ còn thiếu: ${gap} (${vi})` },
      hint: { cs: 'Je to vyjmenované slovo nebo slovo příbuzné?', vi: 'Từ này có trong danh sách (hoặc cùng họ) không?' },
      explain: { cs: `${full} – ${isY ? 'vyjmenované / příbuzné slovo → y' : 'není vyjmenované → i'}`, vi: `${full} – ${isY ? 'thuộc danh sách / cùng họ → y' : 'không thuộc danh sách → i'}` },
    }
  },
}

// ---------- Lớp 4: từ loại ----------
export const DRUHY = [
  { n: 1, cs: 'podstatné jméno', vi: 'danh từ', w: ['pes', 'škola', 'strom', 'kniha', 'Praha', 'maminka'] },
  { n: 2, cs: 'přídavné jméno', vi: 'tính từ', w: ['velký', 'modrý', 'krásný', 'rychlý', 'zelená', 'malé'] },
  { n: 3, cs: 'zájmeno', vi: 'đại từ', w: ['já', 'ty', 'on', 'my', 'ona', 'vy'] },
  { n: 4, cs: 'číslovka', vi: 'số từ', w: ['pět', 'tři', 'deset', 'první', 'sto', 'dvakrát'] },
  { n: 5, cs: 'sloveso', vi: 'động từ', w: ['běží', 'píše', 'skáče', 'čte', 'spát', 'zpívat'] },
  { n: 6, cs: 'příslovce', vi: 'trạng từ', w: ['rychle', 'dnes', 'venku', 'včera', 'tady', 'pomalu'] },
  { n: 7, cs: 'předložka', vi: 'giới từ', w: ['v', 'na', 'pod', 'před', 'nad', 'u'] },
  { n: 8, cs: 'spojka', vi: 'liên từ', w: ['a', 'ale', 'nebo', 'protože', 'když', 'že'] },
  { n: 9, cs: 'částice', vi: 'tiểu từ', w: ['ať', 'kéž', 'nechť'] },
  { n: 10, cs: 'citoslovce', vi: 'thán từ', w: ['haf', 'bum', 'au', 'jéje', 'mňau', 'hop'] },
]
const druhy: Lesson = {
  id: 'cz4-druhy', grade: 4, subject: 'czech', icon: '🏷️',
  title: { cs: 'Slovní druhy', vi: 'Từ loại (10 loại từ)' },
  rvp: 'RVP ZV – Český jazyk, tvarosloví (určuje slovní druhy), đầu ra cuối lớp 5',
  theory: [
    { cs: 'V češtině je 10 slovních druhů. Mají svá čísla 1–10.', vi: 'Tiếng Séc có 10 từ loại, được đánh số từ 1 đến 10. Ở trường con hay phải viết số thay cho tên.' },
    { cs: '1 podstatná jména, 2 přídavná jména, 3 zájmena, 4 číslovky, 5 slovesa.', vi: '1 danh từ, 2 tính từ, 3 đại từ, 4 số từ, 5 động từ.' },
    { cs: '6 příslovce, 7 předložky, 8 spojky, 9 částice, 10 citoslovce.', vi: '6 trạng từ, 7 giới từ, 8 liên từ, 9 tiểu từ, 10 thán từ.' },
  ],
  examples: [{ cs: 'Pes (1) rychle (6) běží (5).', vi: 'Pes (1 – con chó) rychle (6 – nhanh) běží (5 – chạy).' }],
  terms: DRUHY.map((d) => ({ cs: `${d.n} ${d.cs}`, vi: d.vi })),
  parentTip: 'Hỏi câu hỏi để đoán từ loại: danh từ trả lời „kdo? co?“ (ai? cái gì?), tính từ „jaký?“ (như thế nào?), động từ „co dělá?“ (làm gì?).',
  gen(level, rnd): Exercise {
    const pool = level === 'easy' ? DRUHY.filter((d) => [1, 2, 5].includes(d.n)) : level === 'medium' ? DRUHY.filter((d) => d.n <= 6) : DRUHY
    const d = pick(rnd, pool)
    const w = pick(rnd, d.w)
    if (level === 'hard')
      return {
        kind: 'input', skill: 'cz4-number',
        prompt: { cs: `Jaký slovní druh je „${w}“? Napiš číslo 1–10.`, vi: `„${w}“ là từ loại số mấy? Viết số 1–10.` },
        fields: [{ answer: String(d.n) }],
        hint: { cs: '1 podst., 2 příd., 3 zájm., 4 čísl., 5 slov., 6 přísl., 7 předl., 8 spoj., 9 část., 10 cit.', vi: '1 danh, 2 tính, 3 đại, 4 số, 5 động, 6 trạng, 7 giới, 8 liên, 9 tiểu, 10 thán.' },
        explain: { cs: `„${w}“ = ${d.n} ${d.cs}`, vi: `„${w}“ = ${d.n} ${d.cs} (${d.vi})` },
      }
    const choices = shuffle(rnd, (level === 'easy' ? pool : shuffle(rnd, pool.filter((x) => x !== d)).slice(0, 3).concat(d)).map((x) => x.cs))
    return {
      kind: 'choice', skill: `cz4-${level}`, choices, answer: d.cs,
      prompt: { cs: `Jaký slovní druh je „${w}“?`, vi: `„${w}“ là từ loại gì?` },
      hint: { cs: 'Zeptej se: Kdo? Co? Jaký? Co dělá?', vi: 'Hỏi: Ai? Cái gì? Như thế nào? Làm gì?' },
      explain: { cs: `„${w}“ = ${d.n} ${d.cs}`, vi: `„${w}“ = ${d.cs} (${d.vi})` },
    }
  },
}

// ---------- Lớp 5: 7 cách (pády) ----------
export const PADY = [
  { n: 1, q: 'kdo? co?', vi: 'ai? cái gì? (chủ ngữ)' },
  { n: 2, q: 'koho? čeho?', vi: 'của ai? của cái gì? / không có ai, cái gì' },
  { n: 3, q: 'komu? čemu?', vi: 'cho ai? cho cái gì? / đến chỗ ai' },
  { n: 4, q: 'koho? co?', vi: 'ai? cái gì? (tân ngữ – thấy ai, cái gì)' },
  { n: 5, q: 'oslovujeme, voláme', vi: 'gọi, xưng hô' },
  { n: 6, q: 'o kom? o čem?', vi: 'về ai? về cái gì?' },
  { n: 7, q: 's kým? s čím?', vi: 'với ai? với cái gì?' },
]
const PHRASES: [string, number, string][] = [
  ['bez mámy', 2, 'không có mẹ'], ['u stolu', 2, 'cạnh cái bàn'], ['do školy', 2, 'vào trường'], ['z lesa', 2, 'từ trong rừng'],
  ['k babičce', 3, 'đến nhà bà'], ['proti větru', 3, 'ngược gió'], ['kvůli dešti', 3, 'vì trời mưa'],
  ['pro sestru', 4, 'cho chị/em gái'], ['přes ulici', 4, 'qua đường'],
  ['Petře!', 5, 'Petr ơi!'], ['Mamko!', 5, 'Mẹ ơi!'],
  ['o kamarádovi', 6, 'về người bạn'], ['po obědě', 6, 'sau bữa trưa'],
  ['s tátou', 7, 'với bố'], ['za domem', 7, 'sau nhà'], ['před školou', 7, 'trước cổng trường'], ['pod stromem', 7, 'dưới gốc cây'],
]
export const CZ_PHRASES = PHRASES
const pady: Lesson = {
  id: 'cz5-pady', grade: 5, subject: 'czech', icon: '🧩',
  title: { cs: 'Pády podstatných jmen', vi: '7 cách (pády) của danh từ' },
  rvp: 'RVP ZV – Český jazyk, tvarosloví (určuje mluvnické kategorie), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Čeština má 7 pádů. Každý pád poznáme podle otázky.', vi: 'Tiếng Séc có 7 cách (pád). Đuôi danh từ thay đổi theo cách. Nhận ra cách bằng câu hỏi.' },
    ...PADY.map((p) => ({ cs: `${p.n}. pád – ${p.q}`, vi: `Cách ${p.n} – ${p.vi}` })),
    { cs: 'Předložka často napoví pád: bez + 2. pád, k + 3. pád, o + 6. pád, s + 7. pád.', vi: 'Giới từ giúp đoán cách: bez (không có) + cách 2, k (đến) + cách 3, o (về) + cách 6, s (với) + cách 7.' },
  ],
  examples: [{ cs: 's tátou → s kým? → 7. pád', vi: 's tátou (với bố) → s kým? → cách 7' }],
  terms: [{ cs: 'pád', vi: 'cách (ngữ pháp)' }, { cs: 'podstatné jméno', vi: 'danh từ' }, { cs: 'předložka', vi: 'giới từ' }, { cs: 'skloňování', vi: 'biến cách' }],
  parentTip: 'Đây là phần khó nhất của tiếng Séc, kể cả với người lớn. Bố mẹ chỉ cần thuộc 7 câu hỏi (bấm 🔊 để nghe) và hỏi con đúng câu hỏi đó.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const p = pick(rnd, PADY)
      const choices = shuffle(rnd, [p, ...shuffle(rnd, PADY.filter((x) => x.n !== p.n && x.q !== p.q)).slice(0, 3)]).map((x) => x.q)
      return {
        kind: 'choice', skill: 'cz5-question', choices, answer: p.q,
        prompt: { cs: `Na jakou otázku odpovídá ${p.n}. pád?`, vi: `Cách ${p.n} trả lời câu hỏi nào?` },
        hint: { cs: 'Kdo co, koho čeho, komu čemu, koho co, oslovujeme, o kom o čem, s kým s čím.', vi: 'Đọc lại thứ tự 7 câu hỏi.' },
        explain: { cs: `${p.n}. pád – ${p.q}`, vi: `Cách ${p.n} – ${p.q} (${p.vi})` },
      }
    }
    if (level === 'medium') {
      const [ph, n, vi] = pick(rnd, PHRASES)
      return {
        kind: 'input', skill: 'cz5-phrase',
        prompt: { cs: `V jakém pádě je „${ph}“? Napiš číslo 1–7.`, vi: `„${ph}“ (${vi}) ở cách mấy? Viết số 1–7.` },
        fields: [{ answer: String(n) }],
        hint: { cs: 'Polož si otázku i s předložkou.', vi: 'Đặt câu hỏi kèm cả giới từ.' },
        explain: { cs: `${ph} → ${PADY[n - 1].q} → ${n}. pád`, vi: `${ph} → ${PADY[n - 1].q} → cách ${n}` },
      }
    }
    const p = pick(rnd, PADY.filter((x) => x.n !== 1 && x.n !== 4))
    return {
      kind: 'input', skill: 'cz5-number',
      prompt: p.q.startsWith('oslov') ? { cs: 'Když někoho oslovujeme nebo voláme, který je to pád?', vi: 'Khi gọi, xưng hô với ai đó thì là cách mấy?' } : { cs: `Ptáme se „${p.q}“. Který je to pád?`, vi: `Câu hỏi „${p.q}“ là cách mấy?` },
      fields: [{ answer: String(p.n) }],
      hint: { cs: 'Řekni si pády popořadě.', vi: 'Đọc 7 cách theo thứ tự.' },
      explain: { cs: `${p.q} → ${p.n}. pád`, vi: `${p.q} → cách ${p.n}` },
    }
  },
}

export const czech = [letters, yi, vyjm, druhy, pady]
