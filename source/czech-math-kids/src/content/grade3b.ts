// Toán lớp 3 – các chủ đề bổ sung
import type { Lesson, Exercise } from '../types'
import { int, pick, pl } from '../engine/util'

const inp = (answers: (string | number)[], skill: string, prompt: Exercise['prompt'], hint: Exercise['hint'], explain: Exercise['explain'], extra: Partial<Exercise> = {}, labels?: Exercise['prompt'][], suffix?: string): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: answers.map((a, i) => ({ answer: String(a), label: labels?.[i], suffix })), ...extra })
const cmp = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')

const num1000: Lesson = {
  id: 'g3-num1000', grade: 3, icon: '🔢',
  title: { cs: 'Čísla do 1000', vi: 'Các số đến 1000' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Trojciferné číslo: 347 = 3 stovky, 4 desítky, 7 jednotek.', vi: 'Số có 3 chữ số: 347 = 3 trăm, 4 chục, 7 đơn vị.' },
    { cs: 'Porovnáváme od stovek.', vi: 'So sánh từ hàng trăm trước.' },
    { cs: 'Zaokrouhlení na desítky: 0–4 dolů, 5–9 nahoru. 347 ≐ 350.', vi: 'Làm tròn đến chục: 0–4 xuống, 5–9 lên. 347 ≐ 350.' },
  ],
  examples: [{ cs: '603 = 6 stovek, 0 desítek, 3 jednotky', vi: '603 = 6 trăm, 0 chục, 3 đơn vị' }],
  terms: [{ cs: 'stovky, desítky, jednotky', vi: 'trăm, chục, đơn vị' }, { cs: 'trojciferné číslo', vi: 'số có ba chữ số' }, { cs: 'zaokrouhli', vi: 'làm tròn' }],
  remember: { cs: '347 = 300 + 40 + 7', vi: '347 = 300 + 40 + 7' },
  phrases: [{ cs: 'Kolik má stovek?', vi: 'Có mấy trăm?' }, { cs: 'Tři sta čtyřicet sedm.', vi: 'Ba trăm bốn mươi bảy.' }],
  mistakes: ['Số có chữ số 0 ở giữa (603) viết thành 63.', 'So sánh từ hàng đơn vị.'],
  parentTip: 'Tiếng Séc đọc số giống tiếng Việt: trăm – chục – đơn vị (tři sta čtyřicet sedm). Bấm 🔊 để nghe.',
  gen(level, rnd) {
    const n = int(rnd, 101, 999)
    if (level === 'easy')
      return { ...inp([Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10], 'g3-place', { cs: `Kolik stovek, desítek a jednotek má číslo ${n}?`, vi: `Số ${n} có mấy trăm, mấy chục, mấy đơn vị? (ghi 3 hay 300 đều được)` },
        { cs: 'První číslice = stovky.', vi: 'Chữ số đầu là hàng trăm.' }, { cs: `${n} = ${Math.floor(n / 100)} ${pl(Math.floor(n / 100), ['stovka', 'stovky', 'stovek'])}, ${Math.floor(n / 10) % 10} ${pl(Math.floor(n / 10) % 10, ['desítka', 'desítky', 'desítek'])}, ${n % 10} ${pl(n % 10, ['jednotka', 'jednotky', 'jednotek'])} = ${Math.floor(n / 100) * 100} + ${(Math.floor(n / 10) % 10) * 10} + ${n % 10}`, vi: `${n} = ${Math.floor(n / 100)} trăm, ${Math.floor(n / 10) % 10} chục, ${n % 10} đơn vị = ${Math.floor(n / 100) * 100} + ${(Math.floor(n / 10) % 10) * 10} + ${n % 10}` }, {},
        [{ cs: 'stovky', vi: 'trăm' }, { cs: 'desítky', vi: 'chục' }, { cs: 'jednotky', vi: 'đơn vị' }]),
        fields: [100, 10, 1].map((p, i) => ({ label: [{ cs: 'stovky', vi: 'trăm' }, { cs: 'desítky', vi: 'chục' }, { cs: 'jednotky', vi: 'đơn vị' }][i], answer: String(Math.floor(n / p) % 10), alt: [String((Math.floor(n / p) % 10) * p)] })) }
    if (level === 'medium') {
      const m = rnd() < 0.5 ? Math.floor(n / 100) * 100 + int(rnd, 0, 99) : int(rnd, 101, 999)
      return { kind: 'choice', skill: 'g3-compare', choices: ['<', '=', '>'], answer: cmp(n, m), prompt: { cs: `Porovnej: ${n} ☐ ${m}`, vi: `So sánh: ${n} ☐ ${m}` },
        hint: { cs: 'Nejdřív stovky, pak desítky.', vi: 'So sánh trăm trước, rồi chục.' }, explain: { cs: `${n} ${cmp(n, m)} ${m}`, vi: `${n} ${cmp(n, m)} ${m}` } }
    }
    const to100 = rnd() < 0.5, p = to100 ? 100 : 10
    let k = n
    if (k % p === 0) k += 1
    const r = Math.floor(k / p + 0.5) * p
    return inp([r], to100 ? 'g3-round-100' : 'g3-round-10', { cs: `Zaokrouhli ${k} na ${to100 ? 'stovky' : 'desítky'}.`, vi: `Làm tròn ${k} đến hàng ${to100 ? 'trăm' : 'chục'}.` },
      { cs: '0–4 dolů, 5–9 nahoru.', vi: '0–4 xuống, 5–9 lên.' }, { cs: `${k} ≐ ${r}`, vi: `${k} ≐ ${r}` })
  },
}

const divTable: Lesson = {
  id: 'g3-div', grade: 3, icon: '➗',
  title: { cs: 'Dělení v oboru násobilek', vi: 'Phép chia trong bảng' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Dělení je opak násobení: 7 · 6 = 42 → 42 : 6 = 7 a 42 : 7 = 6.', vi: 'Chia là ngược của nhân: 7 · 6 = 42 → 42 : 6 = 7 và 42 : 7 = 6.' },
    { cs: 'Kdo umí násobilku, umí i dělit.', vi: 'Thuộc bảng nhân là chia được.' },
  ],
  examples: [{ cs: '56 : 8 = 7, protože 7 · 8 = 56', vi: '56 : 8 = 7, vì 7 · 8 = 56' }],
  terms: [{ cs: 'děleno', vi: 'chia cho' }, { cs: 'podíl', vi: 'thương' }, { cs: 'dělenec, dělitel', vi: 'số bị chia, số chia' }],
  remember: { cs: 'a · b = c → c : b = a', vi: 'a · b = c → c : b = a' },
  phrases: [{ cs: 'Kolik je čtyřicet dva děleno šesti?', vi: '42 chia 6 bằng mấy?' }, { cs: 'Které číslo krát šest je čtyřicet dva?', vi: 'Số nào nhân 6 bằng 42?' }],
  mistakes: ['Chưa thuộc bảng nhân → chia sai. Ôn bảng nhân trước.'],
  parentTip: 'Mỗi phép nhân trong bảng cửu chương cho con 2 phép chia. Hỏi xen kẽ nhân và chia.',
  gen(level, rnd) {
    const d = level === 'easy' ? pick(rnd, [2, 5, 10]) : int(rnd, 2, 10)
    const q = int(rnd, level === 'easy' ? 1 : 2, 10), n = d * q
    if (level === 'hard' && rnd() < 0.5)
      return inp([n], 'g3-div-missing', { cs: `Doplň: ☐ : ${d} = ${q}`, vi: `Điền số: ☐ : ${d} = ${q}` }, { cs: `Které číslo vydělené ${d} dá ${q}? Vynásob.`, vi: `Số nào chia ${d} được ${q}? Hãy nhân.` }, { cs: `${q} · ${d} = ${n}, tedy ${n} : ${d} = ${q}`, vi: `${q} · ${d} = ${n}, vậy ${n} : ${d} = ${q}` })
    return inp([q], 'g3-div-table', { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` }, { cs: `Které číslo krát ${d} je ${n}?`, vi: `Số nào nhân ${d} bằng ${n}?` }, { cs: `${n} : ${d} = ${q}, protože ${q} · ${d} = ${n}`, vi: `${n} : ${d} = ${q}, vì ${q} · ${d} = ${n}` })
  },
}

// [đơn vị lớn, đơn vị nhỏ, hệ số, tên Việt]
const CONV: [string, string, number, string][] = [
  ['m', 'cm', 100, 'mét → xăng-ti-mét'], ['m', 'dm', 10, 'mét → đề-xi-mét'], ['dm', 'cm', 10, 'đề-xi-mét → xăng-ti-mét'], ['cm', 'mm', 10, 'xăng-ti-mét → mi-li-mét'],
  ['km', 'm', 1000, 'ki-lô-mét → mét'], ['kg', 'g', 1000, 'ki-lô-gam → gam'], ['h', 'min', 60, 'giờ → phút'], ['min', 's', 60, 'phút → giây'], ['den', 'h', 24, 'ngày → giờ'],
]
const units3: Lesson = {
  id: 'g3-units', grade: 3, icon: '⚖️',
  title: { cs: 'Jednotky délky, hmotnosti a času', vi: 'Đơn vị độ dài, khối lượng, thời gian' },
  rvp: 'RVP ZV – Závislosti, vztahy a práce s daty (převody jednotek), đầu ra cuối lớp 3/5; tùy bộ sách',
  theory: [
    { cs: '1 km = 1000 m, 1 m = 10 dm = 100 cm, 1 dm = 10 cm, 1 cm = 10 mm', vi: '1 km = 1000 m, 1 m = 10 dm = 100 cm, 1 dm = 10 cm, 1 cm = 10 mm' },
    { cs: '1 kg = 1000 g', vi: '1 kg = 1000 g' },
    { cs: '1 den = 24 h, 1 h = 60 min, 1 min = 60 s', vi: '1 ngày = 24 giờ, 1 giờ = 60 phút, 1 phút = 60 giây' },
  ],
  examples: [{ cs: '3 m = 300 cm, 2 h = 120 min', vi: '3 m = 300 cm, 2 giờ = 120 phút' }],
  terms: [{ cs: 'milimetr, centimetr, decimetr, metr, kilometr', vi: 'mm, cm, dm, m, km' }, { cs: 'gram, kilogram', vi: 'gam, ki-lô-gam' }, { cs: 'sekunda, minuta, hodina, den', vi: 'giây, phút, giờ, ngày' }, { cs: 'převeď', vi: 'đổi đơn vị' }],
  remember: { cs: 'Z větší jednotky na menší → násobíme.\nZ menší na větší → dělíme.', vi: 'Đổi từ đơn vị lớn sang nhỏ → nhân.\nTừ nhỏ sang lớn → chia.' },
  phrases: [{ cs: 'Převeď na centimetry.', vi: 'Đổi sang xăng-ti-mét.' }, { cs: 'Kolik minut má hodina?', vi: 'Một giờ có bao nhiêu phút?' }],
  mistakes: ['Thời gian không theo hệ 10: 1 giờ = 60 phút chứ không phải 100.', 'Nhân khi phải chia (đổi từ nhỏ sang lớn).'],
  parentTip: 'Dán bảng đổi đơn vị ở bàn học. Cho con đổi đơn vị của đồ thật: cân 1 kg đường = 1000 g.',
  gen(level, rnd) {
    const [big, small, k, vi] = pick(rnd, level === 'easy' ? CONV.slice(0, 4) : CONV)
    const bigCs = big === 'den' ? 'den' : big
    if (level !== 'hard') {
      const x = int(rnd, 2, 9)
      return inp([x * k], `g3-conv-${small}`, { cs: `${x} ${bigCs === 'den' ? pl(x, ['den', 'dny', 'dní']) : bigCs} = ? ${small}`, vi: `${x} ${big === 'den' ? 'ngày' : big} = ? ${small} (${vi})` },
        { cs: `1 ${bigCs} = ${k} ${small}`, vi: `1 ${big === 'den' ? 'ngày' : big} = ${k} ${small}` }, { cs: `${x} · ${k} = ${x * k}`, vi: `${x} · ${k} = ${x * k} ${small}` }, {}, undefined, small)
    }
    const x = int(rnd, 2, 9)
    return inp([x], `g3-conv-back-${small}`, { cs: `${x * k} ${small} = ? ${bigCs === 'den' ? 'dní' : bigCs}`, vi: `${x * k} ${small} = ? ${big === 'den' ? 'ngày' : big}` },
      { cs: `Z menší na větší → děl ${k}.`, vi: `Từ nhỏ sang lớn → chia ${k}.` }, { cs: `${x * k} : ${k} = ${x}`, vi: `${x * k} : ${k} = ${x}` })
  },
}

const perimeter3: Lesson = {
  id: 'g3-perimeter', grade: 3, icon: '🔷',
  title: { cs: 'Rovinné útvary a obvod', vi: 'Hình phẳng và chu vi' },
  rvp: 'RVP ZV – Geometrie v rovině (obvod jako součet délek stran), đầu ra cuối lớp 3/5',
  theory: [
    { cs: 'Obvod je součet délek všech stran.', vi: 'Chu vi là tổng độ dài tất cả các cạnh.' },
    { cs: 'Trojúhelník: o = a + b + c.', vi: 'Tam giác: chu vi = a + b + c.' },
    { cs: 'Čtverec: o = 4 · a. Obdélník: o = 2 · (a + b).', vi: 'Hình vuông: chu vi = 4 · a. Hình chữ nhật: chu vi = 2 · (a + b).' },
  ],
  examples: [{ cs: 'Trojúhelník 3 cm, 4 cm, 5 cm: o = 3 + 4 + 5 = 12 cm', vi: 'Tam giác 3 cm, 4 cm, 5 cm: chu vi = 3 + 4 + 5 = 12 cm' }],
  terms: [{ cs: 'obvod', vi: 'chu vi' }, { cs: 'strana', vi: 'cạnh' }, { cs: 'trojúhelník', vi: 'tam giác' }, { cs: 'čtverec, obdélník', vi: 'hình vuông, hình chữ nhật' }],
  remember: { cs: 'Obvod = všechny strany dohromady.', vi: 'Chu vi = cộng tất cả các cạnh.' },
  phrases: [{ cs: 'Sečti všechny strany.', vi: 'Cộng tất cả các cạnh.' }, { cs: 'Jaký je obvod?', vi: 'Chu vi là bao nhiêu?' }],
  mistakes: ['Hình chữ nhật chỉ cộng 2 cạnh.', 'Quên đơn vị.'],
  parentTip: 'Lấy sợi dây quấn quanh mép quyển sách rồi đo sợi dây – đó là chu vi.',
  gen(level, rnd) {
    if (level === 'easy') {
      const a = int(rnd, 2, 12), b = int(rnd, 2, 12), c = int(rnd, Math.abs(a - b) + 1, a + b - 1)
      return inp([a + b + c], 'g3-per-triangle', { cs: `Trojúhelník má strany ${a} cm, ${b} cm a ${c} cm. Jaký je jeho obvod?`, vi: `Tam giác có các cạnh ${a} cm, ${b} cm và ${c} cm. Chu vi là bao nhiêu?` },
        { cs: 'Sečti všechny tři strany.', vi: 'Cộng cả ba cạnh.' }, { cs: `o = ${a} + ${b} + ${c} = ${a + b + c} cm`, vi: `Chu vi = ${a} + ${b} + ${c} = ${a + b + c} cm` }, {}, undefined, 'cm')
    }
    if (level === 'medium') {
      const sq = rnd() < 0.4, a = int(rnd, 2, 12), b = sq ? a : int(rnd, 2, 12)
      return inp([2 * (a + b)], sq ? 'g3-per-square' : 'g3-per-rect', { cs: `Vypočítej obvod ${sq ? 'čtverce' : 'obdélníku'}.`, vi: `Tính chu vi ${sq ? 'hình vuông' : 'hình chữ nhật'}.` },
        { cs: 'Sečti všechny 4 strany.', vi: 'Cộng cả 4 cạnh.' }, { cs: `o = ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm`, vi: `Chu vi = ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm` }, { visual: { type: 'rect', a, b, unit: 'cm' } }, undefined, 'cm')
    }
    const a = int(rnd, 2, 15)
    return inp([a], 'g3-per-square-back', { cs: `Čtverec má obvod ${4 * a} cm. Jak dlouhá je jeho strana?`, vi: `Hình vuông có chu vi ${4 * a} cm. Cạnh dài bao nhiêu?` },
      { cs: 'Čtverec má 4 stejné strany → děl 4.', vi: 'Hình vuông có 4 cạnh bằng nhau → chia 4.' }, { cs: `${4 * a} : 4 = ${a} cm`, vi: `${4 * a} : 4 = ${a} cm` }, {}, undefined, 'cm')
  },
}

const word3: Lesson = {
  id: 'g3-word', grade: 3, icon: '🛒',
  title: { cs: 'Slovní úlohy z praxe', vi: 'Bài toán thực tế' },
  rvp: 'RVP ZV – Číslo a početní operace (řeší slovní úlohy), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Úlohy na dva kroky: nejdřív jeden výpočet, pak druhý.', vi: 'Bài toán hai bước: tính bước 1 trước, rồi bước 2.' },
    { cs: 'Nakupování: cena za kus · počet kusů = cena celkem.', vi: 'Mua hàng: giá một cái · số cái = tổng tiền.' },
    { cs: 'Zbytek peněz: kolik mám − kolik zaplatím.', vi: 'Tiền thừa: tiền có − tiền phải trả.' },
  ],
  examples: [{ cs: '3 knihy po 85 Kč: 3 · 85 = 255 Kč. Ze 300 Kč zbyde 300 − 255 = 45 Kč.', vi: '3 quyển sách giá 85 Kč: 3 · 85 = 255 Kč. Có 300 Kč thì còn 300 − 255 = 45 Kč.' }],
  terms: [{ cs: 'po … Kč', vi: 'mỗi cái … Kč' }, { cs: 'zaplatit', vi: 'trả tiền' }, { cs: 'zbyde', vi: 'còn lại' }, { cs: 'celkem', vi: 'tổng cộng' }],
  remember: { cs: 'Co víme? Na co se ptáme? Výpočet. Odpověď.', vi: 'Biết gì? Hỏi gì? Phép tính. Trả lời.' },
  phrases: [{ cs: 'Kolik to bude stát celkem?', vi: 'Tổng cộng hết bao nhiêu tiền?' }, { cs: 'Kolik ti zbyde?', vi: 'Con còn lại bao nhiêu?' }],
  mistakes: ['Quên bước thứ hai (chỉ tính tổng tiền mà quên tính tiền thừa).'],
  parentTip: 'Cho con xem hóa đơn siêu thị thật và tính lại tổng tiền.',
  gen(level, rnd) {
    if (level === 'easy') {
      const p = int(rnd, 12, 99), n = int(rnd, 2, 9)
      return inp([p * n], 'g3-word-buy', { cs: `Jeden lístek do kina stojí ${p} Kč. Kolik zaplatí rodina za ${n} ${pl(n, ['lístek', 'lístky', 'lístků'])}?`, vi: `Một vé xem phim giá ${p} Kč. Gia đình mua ${n} vé hết bao nhiêu tiền?` },
        { cs: 'Cena za kus · počet.', vi: 'Giá một vé · số vé.' }, { cs: `${n} · ${p} = ${n * p} Kč`, vi: `${n} · ${p} = ${n * p} Kč` }, {}, undefined, 'Kč')
    }
    if (level === 'medium') {
      const n = int(rnd, 2, 9), q = int(rnd, 5, 40), total = n * q
      return inp([q], 'g3-word-share', { cs: n <= 4 ? `${n} kamarádi zaplatili za pizzu dohromady ${total} Kč a rozdělili se rovným dílem. Kolik zaplatil každý?` : `${n} kamarádů zaplatilo za pizzu dohromady ${total} Kč a rozdělilo se rovným dílem. Kolik zaplatil každý?`, vi: `${n} bạn trả chung ${total} Kč tiền pizza, chia đều. Mỗi bạn trả bao nhiêu?` },
        { cs: 'Rovným dílem → děl.', vi: 'Chia đều → làm phép chia.' }, { cs: `${total} : ${n} = ${q} Kč`, vi: `${total} : ${n} = ${q} Kč` }, {}, undefined, 'Kč')
    }
    const n = int(rnd, 2, 4), p = int(rnd, 30, 99)
    const cost = n * p, have = Math.ceil((cost + 1) / 100) * 100 + pick(rnd, [0, 100, 200])
    return inp([have - cost], 'g3-word-change', { cs: `Máš ${have} Kč. Koupíš ${n} knihy po ${p} Kč. Kolik ti zbyde?`, vi: `Con có ${have} Kč. Con mua ${n} quyển sách, mỗi quyển ${p} Kč. Con còn lại bao nhiêu?` },
      { cs: 'Nejdřív spočítej cenu knih, potom odečti.', vi: 'Tính tiền sách trước, rồi lấy tiền có trừ đi.' }, { cs: `${n} · ${p} = ${cost}, ${have} − ${cost} = ${have - cost} Kč`, vi: `${n} · ${p} = ${cost}, ${have} − ${cost} = ${have - cost} Kč` }, {}, undefined, 'Kč')
  },
}

export const grade3b = [num1000, divTable, units3, perimeter3, word3]
