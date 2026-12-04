// Toán lớp 1 – các chủ đề bổ sung
import type { Lesson, Exercise } from '../types'
import { int, pick, shuffle, pl, je } from '../engine/util'

const num = (n: number, skill: string, prompt: { cs: string; vi: string }, hint: { cs: string; vi: string }, explain: { cs: string; vi: string }, extra: Partial<Exercise> = {}): Exercise =>
  ({ kind: 'input', skill, prompt, fields: [{ answer: String(n) }], hint, explain, ...extra })

const count20: Lesson = {
  id: 'g1-count20', grade: 1, icon: '🔢',
  title: { cs: 'Čísla 0–20', vi: 'Các số từ 0 đến 20' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Počítáme předměty: jeden, dva, tři… dvacet.', vi: 'Đếm đồ vật: một, hai, ba… hai mươi.' },
    { cs: 'Číslo 14 je 1 desítka a 4 jednotky.', vi: 'Số 14 gồm 1 chục và 4 đơn vị.' },
    { cs: 'Číslo hned před: o 1 menší. Číslo hned za: o 1 větší.', vi: 'Số liền trước: bớt 1. Số liền sau: thêm 1.' },
  ],
  examples: [{ cs: '13 → před ním 12, za ním 14', vi: '13 → liền trước là 12, liền sau là 14' }],
  terms: [{ cs: 'počítej', vi: 'hãy đếm' }, { cs: 'hned před', vi: 'liền trước' }, { cs: 'hned za', vi: 'liền sau' }, { cs: 'desítka', vi: 'một chục' }],
  remember: { cs: 'Před číslem = o 1 méně.\nZa číslem = o 1 více.', vi: 'Liền trước = bớt 1.\nLiền sau = thêm 1.' },
  phrases: [{ cs: 'Spočítej to.', vi: 'Con đếm đi.' }, { cs: 'Jedenáct, dvanáct, třináct, čtrnáct, patnáct.', vi: 'Mười một, mười hai, mười ba, mười bốn, mười lăm.' }, { cs: 'Které číslo je hned za?', vi: 'Số nào liền sau?' }],
  mistakes: ['Đếm sót hoặc đếm một vật hai lần – cho con chỉ tay vào từng vật.', 'Nhầm „liền trước“ và „liền sau“.'],
  parentTip: 'Cho con đếm đồ thật trong nhà. Số 11–19 tiếng Séc đều có đuôi „-náct“ (jedenáct, dvanáct…), bấm 🔊 để nghe.',
  gen(level, rnd) {
    const e = pick(rnd, ['🍎', '⭐', '🐞', '🚗'])
    if (level === 'easy') {
      const n = int(rnd, 1, 10)
      return num(n, 'g1-count', { cs: 'Kolik jich je?', vi: 'Có bao nhiêu?' }, { cs: 'Ukazuj prstem a počítej.', vi: 'Chỉ tay vào từng hình và đếm.' }, { cs: `Je jich ${n}.`, vi: `Có ${n}.` }, { visual: { type: 'objects', emoji: e, groups: [n] } })
    }
    if (level === 'medium') {
      const n = int(rnd, 11, 20)
      return num(n, 'g1-count-teen', { cs: 'Kolik jich je? (Nahoře je jedna desítka.)', vi: 'Có bao nhiêu? (Nhóm trên là 1 chục = 10.)' }, { cs: 'Desítka je 10, přičti zbytek.', vi: 'Nhóm trên là 10, cộng thêm nhóm dưới.' }, { cs: `10 + ${n - 10} = ${n}`, vi: `10 + ${n - 10} = ${n}` }, { visual: { type: 'objects', emoji: e, groups: [10, n - 10].filter(Boolean) } })
    }
    const n = int(rnd, 1, 19), after = rnd() < 0.5 || n === 0
    const r = after ? n + 1 : n - 1
    return num(r, 'g1-neighbor', { cs: `Které číslo je hned ${after ? 'za' : 'před'} číslem ${n}?`, vi: `Số nào liền ${after ? 'sau' : 'trước'} số ${n}?` },
      { cs: after ? 'O jedno více.' : 'O jedno méně.', vi: after ? 'Thêm 1.' : 'Bớt 1.' }, { cs: `${n} ${after ? '+' : '−'} 1 = ${r}`, vi: `${n} ${after ? '+' : '−'} 1 = ${r}` })
  },
}

const add20: Lesson = {
  id: 'g1-add20', grade: 1, icon: '🔟',
  title: { cs: 'Sčítání a odčítání do 20', vi: 'Cộng, trừ trong phạm vi 20' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3; qua 10 tùy bộ sách lớp 1 hoặc 2',
  theory: [
    { cs: 'Bez přechodu: 13 + 4 → 3 + 4 = 7, tedy 17.', vi: 'Không qua chục: 13 + 4 → 3 + 4 = 7, vậy 17.' },
    { cs: 'Přes desítku: 8 + 5 → 8 + 2 = 10, 10 + 3 = 13.', vi: 'Qua chục: 8 + 5 → 8 + 2 = 10, rồi 10 + 3 = 13.' },
    { cs: 'Odčítání přes desítku: 13 − 5 → 13 − 3 = 10, 10 − 2 = 8.', vi: 'Trừ qua chục: 13 − 5 → 13 − 3 = 10, rồi 10 − 2 = 8.' },
  ],
  examples: [{ cs: '7 + 6 = 13', vi: '7 + 6 = 13' }],
  terms: [{ cs: 'přes desítku', vi: 'qua chục' }, { cs: 'doplň do deseti', vi: 'thêm cho đủ 10' }],
  remember: { cs: 'Nejdřív do 10, potom zbytek.', vi: 'Làm cho đủ 10 trước, rồi tính phần còn lại.' },
  phrases: [{ cs: 'Kolik chybí do deseti?', vi: 'Còn thiếu mấy để đủ 10?' }, { cs: 'Osm plus pět je třináct.', vi: 'Tám cộng năm bằng mười ba.' }],
  mistakes: ['Không tách số khi qua 10 → đếm ngón tay rất chậm. Tập „các cặp bằng 10“: 1+9, 2+8, 3+7…'],
  parentTip: 'Cho con thuộc các cặp số cộng lại bằng 10 trước – đó là chìa khóa của bài này.',
  gen(level, rnd) {
    const hint = { cs: 'Nejdřív doplň do 10.', vi: 'Làm tròn đến 10 trước.' }
    if (level === 'easy') {
      const plus = rnd() < 0.5
      const a = int(rnd, 11, 18), b = plus ? int(rnd, 1, 19 - a) : int(rnd, 1, a - 10)
      const r = plus ? a + b : a - b, op = plus ? '+' : '−'
      return num(r, 'g1-20-no-cross', { cs: `${a} ${op} ${b} = ?`, vi: `${a} ${op} ${b} = ?` }, { cs: 'Počítej jen s jednotkami.', vi: 'Chỉ tính hàng đơn vị.' }, { cs: `${a} ${op} ${b} = ${r}`, vi: `${a} ${op} ${b} = ${r}` })
    }
    if (level === 'medium') {
      let a = 0, b = 0
      do { a = int(rnd, 2, 9); b = int(rnd, 2, 9) } while (a + b <= 10)
      return num(a + b, 'g1-20-add-cross', { cs: `${a} + ${b} = ?`, vi: `${a} + ${b} = ?` }, hint, { cs: `${a} + ${10 - a} = 10, 10 + ${b - (10 - a)} = ${a + b}`, vi: `${a} + ${10 - a} = 10, 10 + ${b - (10 - a)} = ${a + b}` })
    }
    let a = 0, b = 0
    do { a = int(rnd, 11, 18); b = int(rnd, 2, 9) } while (a % 10 >= b || a - b < 1)
    const u = a - 10
    return num(a - b, 'g1-20-sub-cross', { cs: `${a} − ${b} = ?`, vi: `${a} − ${b} = ?` }, { cs: 'Nejdřív odečti do 10.', vi: 'Trừ về 10 trước.' }, { cs: `${a} − ${u} = 10, 10 − ${b - u} = ${a - b}`, vi: `${a} − ${u} = 10, 10 − ${b - u} = ${a - b}` })
  },
}

const word1: Lesson = {
  id: 'g1-word', grade: 1, icon: '📖',
  title: { cs: 'Slovní úlohy', vi: 'Bài toán có lời văn' },
  rvp: 'RVP ZV – Číslo a početní operace (řeší slovní úlohy), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Přečti úlohu. Co víme? Na co se ptáme?', vi: 'Đọc đề. Biết gì? Hỏi gì?' },
    { cs: 'Přibylo, přišli, koupil, celkem → sčítáme.', vi: 'Thêm, đến thêm, mua thêm, tất cả → làm phép cộng.' },
    { cs: 'Ubylo, odešli, snědl, zbylo → odčítáme.', vi: 'Bớt, đi mất, ăn mất, còn lại → làm phép trừ.' },
    { cs: 'Odpověď píšeme celou větou.', vi: 'Viết câu trả lời đầy đủ.' },
  ],
  examples: [{ cs: 'Měl jsem 9 bonbonů, 4 jsem snědl. 9 − 4 = 5. Zbylo mi 5 bonbonů.', vi: 'Có 9 cái kẹo, ăn 4 cái. 9 − 4 = 5. Còn 5 cái kẹo.' }],
  terms: [{ cs: 'slovní úloha', vi: 'bài toán có lời văn' }, { cs: 'zbylo', vi: 'còn lại' }, { cs: 'celkem', vi: 'tất cả' }, { cs: 'o kolik víc', vi: 'nhiều hơn bao nhiêu' }, { cs: 'odpověď', vi: 'câu trả lời' }],
  remember: { cs: 'Zápis → příklad → odpověď.', vi: 'Tóm tắt → phép tính → câu trả lời.' },
  phrases: [{ cs: 'Co víme?', vi: 'Mình biết gì?' }, { cs: 'Na co se ptáme?', vi: 'Đề hỏi gì?' }, { cs: 'Napiš odpověď.', vi: 'Viết câu trả lời.' }],
  mistakes: ['Thấy số là cộng ngay mà không đọc kỹ đề.', '„O kolik víc“ (nhiều hơn bao nhiêu) phải làm phép TRỪ.'],
  parentTip: 'Bấm 🔊 để nghe đề bằng tiếng Séc, sau đó mẹ đọc bản tiếng Việt và hỏi con: „Thêm vào hay bớt đi?“',
  gen(level, rnd) {
    const max = level === 'easy' ? 10 : 20
    const t = level === 'hard' ? pick(rnd, [0, 1, 2, 3]) : pick(rnd, [0, 1, 2])
    const JABLKO: [string, string, string] = ['jablko', 'jablka', 'jablek']
    const KULICKA: [string, string, string] = ['kuličku', 'kuličky', 'kuliček']
    const HOLKA: [string, string, string] = ['holčička', 'holčičky', 'holčiček']
    const KLUK: [string, string, string] = ['chlapec', 'chlapci', 'chlapců']
    const PASTELKA: [string, string, string] = ['pastelku', 'pastelky', 'pastelek']
    if (t === 0) {
      const a = int(rnd, 2, max - 2), b = int(rnd, 1, max - a)
      return num(a + b, 'g1-word-add', { cs: `Na talíři ${je(a)} ${a} ${pl(a, JABLKO)}. Máma přidala ještě ${b} ${pl(b, JABLKO)}. Kolik jablek je teď na talíři?`, vi: `Trên đĩa có ${a} quả táo. Mẹ để thêm ${b} quả. Bây giờ trên đĩa có bao nhiêu quả táo?` },
        { cs: 'Jablek přibylo.', vi: 'Táo được thêm vào.' }, { cs: `${a} + ${b} = ${a + b}`, vi: `${a} + ${b} = ${a + b}. Trên đĩa có ${a + b} quả táo.` })
    }
    if (t === 1) {
      const a = int(rnd, 3, max), b = int(rnd, 1, a - 1)
      return num(a - b, 'g1-word-sub', { cs: `Petr měl ${a} ${pl(a, KULICKA)}. ${b} ${pl(b, KULICKA)} prohrál. Kolik kuliček mu zbylo?`, vi: `Petr có ${a} viên bi. Bạn ấy thua mất ${b} viên. Petr còn lại bao nhiêu viên bi?` },
        { cs: 'Kuličky ubyly.', vi: 'Bi bị bớt đi.' }, { cs: `${a} − ${b} = ${a - b}`, vi: `${a} − ${b} = ${a - b}. Còn ${a - b} viên bi.` })
    }
    if (t === 2) {
      const a = int(rnd, 1, max - 1), b = int(rnd, 1, max - a)
      return num(a + b, 'g1-word-total', { cs: `Ve třídě ${je(a)} ${a} ${pl(a, HOLKA)} a ${b} ${pl(b, KLUK)}. Kolik je ve třídě dětí?`, vi: `Lớp có ${a} bạn gái và ${b} bạn trai. Lớp có tất cả bao nhiêu bạn?` },
        { cs: 'Děti jsou holčičky i chlapci dohromady.', vi: 'Tất cả = bạn gái + bạn trai.' }, { cs: `${a} + ${b} = ${a + b}`, vi: `${a} + ${b} = ${a + b}. Lớp có ${a + b} bạn.` })
    }
    const a = int(rnd, 5, 20), b = int(rnd, 1, a - 1)
    return num(a - b, 'g1-word-diff', { cs: `Anna má ${a} ${pl(a, PASTELKA)}. Tom má ${b} ${pl(b, PASTELKA)}. O kolik pastelek má Anna víc?`, vi: `Anna có ${a} bút chì màu. Tom có ${b} bút. Anna có nhiều hơn Tom bao nhiêu bút?` },
      { cs: '„O kolik víc“ → odčítáme.', vi: '„Nhiều hơn bao nhiêu“ → làm phép trừ.' }, { cs: `${a} − ${b} = ${a - b}`, vi: `${a} − ${b} = ${a - b}. Anna nhiều hơn ${a - b} bút.` })
  },
}

type Shape = 'kruh' | 'čtverec' | 'trojúhelník' | 'obdélník'
const SHAPES: { s: Shape; vi: string; corners: number; desc: string; descVi: string }[] = [
  { s: 'kruh', vi: 'hình tròn', corners: 0, desc: 'Je kulatý a nemá žádné rohy.', descVi: 'Tròn và không có góc nào.' },
  { s: 'čtverec', vi: 'hình vuông', corners: 4, desc: 'Má 4 stejně dlouhé strany.', descVi: 'Có 4 cạnh dài bằng nhau.' },
  { s: 'trojúhelník', vi: 'hình tam giác', corners: 3, desc: 'Má 3 strany a 3 rohy.', descVi: 'Có 3 cạnh và 3 góc.' },
  { s: 'obdélník', vi: 'hình chữ nhật', corners: 4, desc: 'Má 4 rohy, dvě strany delší a dvě kratší.', descVi: 'Có 4 góc, hai cạnh dài và hai cạnh ngắn.' },
]
const shapes: Lesson = {
  id: 'g1-shapes', grade: 1, icon: '🔺',
  title: { cs: 'Geometrické tvary', vi: 'Các hình học cơ bản' },
  rvp: 'RVP ZV – Geometrie v rovině a v prostoru, đầu ra cuối lớp 3',
  theory: SHAPES.map((x) => ({ cs: `${x.s} – ${x.desc}`, vi: `${x.s} = ${x.vi}: ${x.descVi}` })),
  examples: [{ cs: 'Okno má tvar obdélníku nebo čtverce.', vi: 'Cửa sổ có dạng hình chữ nhật hoặc hình vuông.' }],
  terms: SHAPES.map((x) => ({ cs: x.s as string, vi: x.vi })).concat([{ cs: 'roh (vrchol)', vi: 'góc (đỉnh)' }, { cs: 'strana', vi: 'cạnh' }]),
  remember: { cs: 'kruh, čtverec, trojúhelník, obdélník', vi: 'tròn, vuông, tam giác, chữ nhật' },
  phrases: [{ cs: 'Jaký je to tvar?', vi: 'Đây là hình gì?' }, { cs: 'Kolik má rohů?', vi: 'Có mấy góc?' }, { cs: 'Najdi doma něco kulatého.', vi: 'Tìm trong nhà thứ gì hình tròn.' }],
  mistakes: ['Nhầm hình vuông với hình chữ nhật: hình vuông có 4 cạnh BẰNG nhau.'],
  parentTip: 'Đi một vòng quanh nhà tìm đồ vật theo hình: đồng hồ (kruh), cửa (obdélník), bánh sandwich cắt chéo (trojúhelník).',
  gen(level, rnd) {
    const x = pick(rnd, SHAPES)
    const names = SHAPES.map((s) => s.s)
    if (level === 'easy')
      return { kind: 'choice', skill: 'g1-shape-name', choices: shuffle(rnd, names), answer: x.s, visual: { type: 'shape', shape: x.s },
        prompt: { cs: 'Jaký je to tvar?', vi: 'Đây là hình gì?' }, hint: { cs: 'Spočítej rohy.', vi: 'Đếm số góc.' }, explain: { cs: `Je to ${x.s}.`, vi: `Đây là ${x.s} (${x.vi}).` } }
    if (level === 'medium')
      return num(x.corners, 'g1-shape-corners', { cs: `Kolik rohů má ${x.s}?`, vi: `${x.s} (${x.vi}) có mấy góc?` }, { cs: 'Ukaž prstem na každý roh.', vi: 'Chỉ tay vào từng góc.' }, { cs: `${x.s} má ${x.corners} ${pl(x.corners, ['roh', 'rohy', 'rohů'])}.`, vi: `${x.vi} có ${x.corners} góc.` }, { visual: { type: 'shape', shape: x.s } })
    return { kind: 'choice', skill: 'g1-shape-desc', choices: shuffle(rnd, names), answer: x.s,
      prompt: { cs: `Který tvar to je? ${x.desc}`, vi: `Hình nào? ${x.descVi}` }, hint: { cs: 'Představ si ten tvar.', vi: 'Tưởng tượng hình đó.' }, explain: { cs: `${x.desc} → ${x.s}`, vi: `→ ${x.s} (${x.vi})` } }
  },
}

const DAYS = ['pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota', 'neděle']
const DAYS_VI = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật']
const days: Lesson = {
  id: 'g1-days', grade: 1, icon: '📅',
  title: { cs: 'Čas: dny v týdnu', vi: 'Thời gian: các ngày trong tuần' },
  rvp: 'RVP ZV – Závislosti, vztahy a práce s daty (orientace v čase), đầu ra cuối lớp 3',
  theory: [
    { cs: `Týden má 7 dní: ${DAYS.join(', ')}.`, vi: `Một tuần có 7 ngày: ${DAYS_VI.join(', ')}.` },
    { cs: 'Sobota a neděle je víkend.', vi: 'Thứ Bảy và Chủ nhật là cuối tuần (víkend).' },
    { cs: 'Včera – dnes – zítra. Pozítří = za dva dny.', vi: 'Hôm qua – hôm nay – ngày mai. Pozítří = ngày kia.' },
  ],
  examples: [{ cs: 'Dnes je úterý. Zítra bude středa.', vi: 'Hôm nay thứ Ba. Ngày mai là thứ Tư.' }],
  terms: DAYS.map((d, i) => ({ cs: d, vi: DAYS_VI[i] })).concat([{ cs: 'včera, dnes, zítra, pozítří', vi: 'hôm qua, hôm nay, ngày mai, ngày kia' }]),
  remember: { cs: DAYS.join(', '), vi: 'Thứ tự 7 ngày trong tuần – tuần ở Séc bắt đầu từ thứ Hai.' },
  phrases: [{ cs: 'Jaký je dnes den?', vi: 'Hôm nay thứ mấy?' }, { cs: 'Co bude zítra?', vi: 'Ngày mai là thứ mấy?' }, { cs: DAYS.join(', '), vi: 'Đọc 7 ngày trong tuần.' }],
  mistakes: ['Ở Séc tuần bắt đầu từ thứ Hai (pondělí), không phải Chủ nhật.', '„Středa“ là thứ Tư – dễ nhầm vì „střed“ nghĩa là „ở giữa“.'],
  parentTip: 'Mỗi sáng hỏi con „Jaký je dnes den?“ (Hôm nay thứ mấy?). Bấm 🔊 để nghe cách đọc 7 ngày.',
  gen(level, rnd) {
    const i = int(rnd, 0, 6)
    const opts = (right: string, all: string[]) => shuffle(rnd, [right, ...shuffle(rnd, all.filter((x) => x !== right)).slice(0, 2)])
    const form = rnd() < 0.5 ? 0 : level === 'easy' ? 1 : level === 'medium' ? 2 : 3
    if (form === 1) { // thứ tự trong tuần
      const ask = rnd() < 0.5
      const ord = DAYS.map((_, k) => `${k + 1}.`)
      return ask
        ? { kind: 'choice', skill: 'g1-days-order', choices: opts(ord[i], ord), answer: ord[i],
            prompt: { cs: `Kolikátý den v týdnu je ${DAYS[i]}?`, vi: `${DAYS_VI[i]} (${DAYS[i]}) là ngày thứ mấy trong tuần (tuần Séc bắt đầu từ thứ Hai)?` },
            hint: { cs: 'Týden začíná pondělím.', vi: 'Tuần bắt đầu từ pondělí (thứ Hai).' }, explain: { cs: `${DAYS[i]} je ${i + 1}. den.`, vi: `${DAYS[i]} là ngày thứ ${i + 1}.` } }
        : { kind: 'choice', skill: 'g1-days-order', choices: opts(DAYS[i], DAYS), answer: DAYS[i],
            prompt: { cs: `Který den je v týdnu ${i + 1}.?`, vi: `Ngày thứ ${i + 1} trong tuần (bắt đầu từ thứ Hai) là ngày nào?` },
            hint: { cs: 'Týden začíná pondělím.', vi: 'Tuần bắt đầu từ pondělí (thứ Hai).' }, explain: { cs: `${i + 1}. den je ${DAYS[i]}.`, vi: `Ngày thứ ${i + 1} là ${DAYS_VI[i]} (${DAYS[i]}).` } }
    }
    if (form === 2) { // pracovní den / víkend
      const ans = i < 5 ? 'pracovní den' : 'víkend'
      return { kind: 'choice', skill: 'g1-days-weekend', choices: ['pracovní den', 'víkend'], answer: ans,
        prompt: { cs: `Je ${DAYS[i]} pracovní den, nebo víkend?`, vi: `${DAYS_VI[i]} (${DAYS[i]}) là ngày đi học/đi làm hay cuối tuần?` },
        hint: { cs: 'Víkend je sobota a neděle.', vi: 'Cuối tuần là thứ Bảy và Chủ nhật.' }, explain: { cs: `${DAYS[i]}: ${ans}.`, vi: i < 5 ? 'Ngày đi học, đi làm.' : 'Cuối tuần.' } }
    }
    if (form === 3) { // za k dní / před k dny
      const fwd = rnd() < 0.6
      const k = int(rnd, 2, fwd ? 6 : 4)
      const j = (i + (fwd ? k : -k) + 7) % 7
      const cs = fwd ? `Dnes je ${DAYS[i]}. Jaký den bude za ${k} ${k < 5 ? 'dny' : 'dní'}?` : `Dnes je ${DAYS[i]}. Jaký den byl před ${k} dny?`
      return { kind: 'choice', skill: 'g1-days-k', choices: opts(DAYS[j], DAYS), answer: DAYS[j],
        prompt: { cs, vi: `Hôm nay là ${DAYS_VI[i]} (${DAYS[i]}). ${fwd ? `${k} ngày nữa` : `${k} ngày trước`} là thứ mấy?` },
        hint: { cs: `Počítej po dnech ${fwd ? 'dopředu' : 'dozadu'}.`, vi: `Đếm từng ngày ${fwd ? 'về sau' : 'lùi lại'}.` },
        explain: { cs: `${DAYS[i]} ${fwd ? '+' : '−'} ${k} → ${DAYS[j]}`, vi: `Là ${DAYS_VI[j]} (${DAYS[j]}).` } }
    }
    const shift = level === 'easy' ? 1 : level === 'medium' ? pick(rnd, [-1, 1]) : pick(rnd, [-1, 2, -2])
    const j = (i + shift + 7) % 7
    const word = { 1: ['zítra', 'ngày mai'], [-1]: ['včera', 'hôm qua'], 2: ['pozítří', 'ngày kia'], [-2]: ['předevčírem', 'hôm kia'] }[shift]!
    const choices = shuffle(rnd, [DAYS[j], ...shuffle(rnd, DAYS.filter((_, k) => k !== j)).slice(0, 2)])
    const verb = shift < 0 ? 'byl' : 'bude'
    return { kind: 'choice', skill: `g1-days-${shift}`, choices, answer: DAYS[j],
      prompt: { cs: `Dnes je ${DAYS[i]}. Jaký den ${verb} ${word[0]}?`, vi: `Hôm nay là ${DAYS_VI[i]} (${DAYS[i]}). ${word[1][0].toUpperCase() + word[1].slice(1)} là thứ mấy?` },
      hint: { cs: `Řekni dny popořadě: ${DAYS.join(', ')}.`, vi: 'Đọc các ngày theo thứ tự.' },
      explain: { cs: `${DAYS[i]} → ${word[0]}: ${DAYS[j]}`, vi: `${word[1]} là ${DAYS_VI[j]} (${DAYS[j]}).` } }
  },
}

export const grade1b = [count20, add20, word1, shapes, days]
