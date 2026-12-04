// Toán lớp 5 – các chủ đề bổ sung
import type { Lesson, Exercise } from '../types'
import { int, pick, fmt, shuffle , pl } from '../engine/util'

const inp = (answers: (string | number)[], skill: string, prompt: Exercise['prompt'], hint: Exercise['hint'], explain: Exercise['explain'], extra: Partial<Exercise> = {}, suffix?: string, labels?: Exercise['prompt'][]): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: answers.map((a, i) => ({ answer: String(a), suffix, label: labels?.[i] })), ...extra })
const cmp = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')
// số thập phân viết kiểu Séc: dấu phẩy
const dec = (x: number, places = 1) => x.toFixed(places).replace('.', ',')
const minus = (x: number) => (x < 0 ? `−${-x}` : String(x))

const ROUND = [
  { p: 1000, cs: 'tisíce', vi: 'hàng nghìn' }, { p: 10000, cs: 'desetitisíce', vi: 'hàng chục nghìn' },
  { p: 100000, cs: 'statisíce', vi: 'hàng trăm nghìn' }, { p: 1000000, cs: 'miliony', vi: 'hàng triệu' },
]
const big: Lesson = {
  id: 'g5-big', grade: 5, icon: '🌍',
  title: { cs: 'Čísla přes milion, zaokrouhlování', vi: 'Số lớn hơn một triệu, làm tròn' },
  rvp: 'RVP ZV – Číslo a početní operace (zaokrouhluje, provádí odhady), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Miliony, tisíce, jednotky: 3 456 789 = 3 miliony 456 tisíc 789.', vi: 'Triệu, nghìn, đơn vị: 3 456 789 = 3 triệu 456 nghìn 789.' },
    { cs: 'Zaokrouhlujeme podle číslice hned za místem zaokrouhlení: 0–4 dolů, 5–9 nahoru.', vi: 'Làm tròn theo chữ số ngay sau hàng cần làm tròn: 0–4 xuống, 5–9 lên.' },
    { cs: 'Znak ≐ znamená „přibližně se rovná“.', vi: 'Dấu ≐ nghĩa là „xấp xỉ bằng“.' },
  ],
  examples: [{ cs: '3 456 789 na tisíce ≐ 3 457 000', vi: '3 456 789 làm tròn đến nghìn ≐ 3 457 000' }],
  terms: [{ cs: 'milion', vi: 'triệu' }, { cs: 'zaokrouhli na tisíce', vi: 'làm tròn đến hàng nghìn' }, { cs: 'odhad', vi: 'ước lượng' }],
  remember: { cs: '0–4 dolů, 5–9 nahoru', vi: '0–4 làm tròn xuống, 5–9 làm tròn lên' },
  phrases: [{ cs: 'Zaokrouhli na tisíce.', vi: 'Làm tròn đến hàng nghìn.' }, { cs: 'Přečti to číslo.', vi: 'Đọc số này.' }],
  mistakes: ['Làm tròn xong quên thay các chữ số phía sau bằng 0.'],
  parentTip: 'Số dân các thành phố Séc (Praha khoảng 1,3 triệu) là ví dụ hay để tập làm tròn.',
  gen(level, rnd) {
    const n = int(rnd, 1000001, 9999999)
    if (level === 'medium') {
      const m = rnd() < 0.5 ? n + pick(rnd, [-1, 1]) * pick(rnd, [1000, 100000]) : int(rnd, 1000001, 9999999)
      return { kind: 'choice', skill: 'g5-big-compare', choices: ['<', '=', '>'], answer: cmp(n, m), prompt: { cs: `Porovnej: ${fmt(n)} ☐ ${fmt(m)}`, vi: `So sánh: ${fmt(n)} ☐ ${fmt(m)}` },
        hint: { cs: 'Od milionů dolů.', vi: 'So sánh từ hàng triệu.' }, explain: { cs: `${fmt(n)} ${cmp(n, m)} ${fmt(m)}`, vi: `${fmt(n)} ${cmp(n, m)} ${fmt(m)}` } }
    }
    const r = level === 'easy' ? ROUND[0] : pick(rnd, ROUND.slice(1))
    let k = n
    if (rnd() < 0.3) k = Math.floor(k / r.p) * r.p + r.p / 2
    const res = Math.floor(k / r.p + 0.5) * r.p
    const d = Math.floor((k % r.p) / (r.p / 10))
    return inp([res], `g5-round-${r.p}`, { cs: `Zaokrouhli ${fmt(k)} na ${r.cs}.`, vi: `Làm tròn ${fmt(k)} đến ${r.vi}.` },
      { cs: 'Podívej se na číslici hned za tímto místem.', vi: 'Nhìn chữ số ngay sau hàng này.' }, { cs: `Rozhoduje ${d} → ${d >= 5 ? 'nahoru' : 'dolů'}: ${fmt(k)} ≐ ${fmt(res)}`, vi: `Chữ số ${d} → làm tròn ${d >= 5 ? 'lên' : 'xuống'}: ${fmt(k)} ≐ ${fmt(res)}` })
  },
}

const written: Lesson = {
  id: 'g5-written', grade: 5, icon: '🧮',
  title: { cs: 'Písemné násobení a dělení', vi: 'Nhân, chia đặt tính' },
  rvp: 'RVP ZV – Číslo a početní operace (písemné početní operace), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Násobení víceciferným číslem: každý řádek posuneme o místo doleva, pak sečteme.', vi: 'Nhân với số nhiều chữ số: mỗi dòng tích riêng lùi sang trái 1 cột, rồi cộng.' },
    { cs: 'Dělení dvojciferným číslem: odhadneme, kolikrát se dělitel vejde.', vi: 'Chia cho số có 2 chữ số: ước lượng số chia chứa được mấy lần.' },
    { cs: 'Výsledek ověříme zkouškou.', vi: 'Kiểm tra lại bằng phép thử.' },
  ],
  examples: [{ cs: '1344 : 12 = 112. Zkouška: 112 · 12 = 1344.', vi: '1344 : 12 = 112. Thử lại: 112 · 12 = 1344.' }],
  terms: [{ cs: 'dílčí součin', vi: 'tích riêng' }, { cs: 'dvojciferný dělitel', vi: 'số chia có hai chữ số' }, { cs: 'odhad', vi: 'ước lượng' }, { cs: 'zkouška', vi: 'thử lại' }],
  remember: { cs: 'Zkouška dělení: podíl · dělitel + zbytek = dělenec', vi: 'Thử lại phép chia: thương · số chia + số dư = số bị chia' },
  phrases: [{ cs: 'Udělej odhad.', vi: 'Ước lượng trước.' }, { cs: 'Udělej zkoušku.', vi: 'Thử lại.' }],
  mistakes: ['Quên lùi dòng tích riêng.', 'Ước lượng thương quá lớn → số trừ âm.'],
  parentTip: 'Bài này dài, cho con làm ra giấy kẻ ô, app chỉ để nhập kết quả và kiểm tra.',
  gen(level, rnd) {
    if (level === 'easy') {
      const a = int(rnd, 102, 999), b = int(rnd, 12, 99)
      return inp([a * b], 'g5-mul-3x2', { cs: 'Vynásob písemně.', vi: 'Đặt tính rồi nhân.' }, { cs: 'Dva řádky, druhý posunutý.', vi: 'Hai dòng tích riêng, dòng hai lùi trái.' },
        { cs: `${a} · ${b % 10} = ${a * (b % 10)}, ${a} · ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}, celkem ${a * b}`, vi: `${a} · ${b % 10} = ${a * (b % 10)}, ${a} · ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}, cộng lại ${a * b}` }, { visual: { type: 'column', a, b, op: '·' } })
    }
    if (level === 'medium') {
      const d = int(rnd, 11, 39), q = int(rnd, 12, 99), n = d * q
      return inp([q], 'g5-div-2digit', { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` }, { cs: `Odhad: kolikrát se ${d} vejde do prvních číslic?`, vi: `Ước lượng: ${d} chứa được mấy lần trong mấy chữ số đầu?` }, { cs: `${n} : ${d} = ${q}. Zkouška: ${q} · ${d} = ${n}.`, vi: `${n} : ${d} = ${q}. Thử lại: ${q} · ${d} = ${n}.` })
    }
    const d = int(rnd, 3, 9), q = int(rnd, 112, 1100), r = int(rnd, 1, d - 1), n = q * d + r
    return inp([q, r], 'g5-div-rem', { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` }, { cs: 'Zbytek musí být menší než dělitel.', vi: 'Số dư phải nhỏ hơn số chia.' },
      { cs: `${n} : ${d} = ${q} (zb. ${r}). Zkouška: ${q} · ${d} + ${r} = ${n}.`, vi: `${n} : ${d} = ${q} (dư ${r}). Thử lại: ${q} · ${d} + ${r} = ${n}.` }, {}, undefined, [{ cs: 'podíl', vi: 'thương' }, { cs: 'zbytek', vi: 'số dư' }])
  },
}

const decimals: Lesson = {
  id: 'g5-decimals', grade: 5, icon: '🔟',
  title: { cs: 'Desetinná čísla (desetiny, setiny)', vi: 'Số thập phân (phần mười, phần trăm)' },
  rvp: 'RVP ZV – přečte zápis desetinného čísla a vyznačí ho na číselné ose, đầu ra cuối lớp 5; phép tính số thập phân tùy bộ sách',
  theory: [
    { cs: 'Desetinná čárka odděluje celé od desetin: 2,5 = 2 celé a 5 desetin.', vi: 'Ở Séc dùng dấu PHẨY thập phân: 2,5 = 2 đơn vị và 5 phần mười (giống Việt Nam).' },
    { cs: '1 desetina = 1/10 = 0,1. 1 setina = 1/100 = 0,01.', vi: '1 phần mười = 1/10 = 0,1. 1 phần trăm = 1/100 = 0,01.' },
    { cs: 'Porovnáváme nejdřív celé, potom desetiny, potom setiny: 0,5 > 0,45.', vi: 'So sánh phần nguyên trước, rồi phần mười, rồi phần trăm: 0,5 > 0,45.' },
    { cs: 'Sčítáme čárku pod čárku: 1,4 + 2,7 = 4,1.', vi: 'Cộng: viết dấu phẩy thẳng cột: 1,4 + 2,7 = 4,1.' },
  ],
  examples: [{ cs: '3/10 = 0,3; 7/100 = 0,07', vi: '3/10 = 0,3; 7/100 = 0,07' }],
  terms: [{ cs: 'desetinné číslo', vi: 'số thập phân' }, { cs: 'desetinná čárka', vi: 'dấu phẩy thập phân' }, { cs: 'desetina, setina', vi: 'phần mười, phần trăm' }, { cs: 'celá', vi: 'phần nguyên' }],
  remember: { cs: '0,1 = jedna desetina\n0,01 = jedna setina', vi: '0,1 = một phần mười\n0,01 = một phần trăm' },
  phrases: [{ cs: 'Dvě celé pět desetin.', vi: 'Hai phẩy năm (2,5).' }, { cs: 'Kde je desetinná čárka?', vi: 'Dấu phẩy ở đâu?' }],
  mistakes: ['Nghĩ 0,45 > 0,5 vì 45 > 5. Viết thêm số 0: 0,50 và 0,45 rồi so sánh.', 'Cộng không thẳng dấu phẩy.'],
  parentTip: 'Giá tiền (12,50 Kč cũ), cân nặng 1,5 kg, chiều dài 1,2 m – số thập phân có khắp nơi.',
  gen(level, rnd) {
    if (level === 'easy') {
      const hundred = rnd() < 0.4, n = hundred ? int(rnd, 1, 99) : int(rnd, 1, 9)
      const v = hundred ? dec(n / 100, 2) : dec(n / 10, 1)
      return inp([v], hundred ? 'g5-dec-hundredths' : 'g5-dec-tenths', { cs: `Zapiš desetinným číslem: ${n}/${hundred ? 100 : 10}`, vi: `Viết dưới dạng số thập phân: ${n}/${hundred ? 100 : 10}` },
        { cs: hundred ? 'Setiny = dvě místa za čárkou.' : 'Desetiny = jedno místo za čárkou.', vi: hundred ? 'Phần trăm = 2 chữ số sau dấu phẩy.' : 'Phần mười = 1 chữ số sau dấu phẩy.' },
        { cs: `${n}/${hundred ? 100 : 10} = ${v}`, vi: `${n}/${hundred ? 100 : 10} = ${v}` })
    }
    if (level === 'medium') {
      const ah = int(rnd, 1, 99), bh = rnd() < 0.5 ? int(rnd, 1, 9) * 10 : int(rnd, 1, 99)
      const show = (h: number) => (h % 10 === 0 ? dec(h / 100, 1) : dec(h / 100, 2))
      const A = show(ah), B = show(bh), c = cmp(ah, bh)
      return { kind: 'choice', skill: 'g5-dec-compare', choices: ['<', '=', '>'], answer: c,
        prompt: { cs: `Porovnej: ${A} ☐ ${B}`, vi: `So sánh: ${A} ☐ ${B}` }, hint: { cs: 'Doplň nuly, aby měla obě čísla stejně míst.', vi: 'Thêm số 0 để hai số có cùng số chữ số sau dấu phẩy.' },
        explain: { cs: `${dec(ah / 100, 2)} ${c} ${dec(bh / 100, 2)}`, vi: `${dec(ah / 100, 2)} ${c} ${dec(bh / 100, 2)}` } }
    }
    const plus = rnd() < 0.6
    const x = int(rnd, 11, 89), y = plus ? int(rnd, 11, 89) : int(rnd, 1, x - 1)
    const r = plus ? x + y : x - y
    const op = plus ? '+' : '−'
    return inp([dec(r / 10)], plus ? 'g5-dec-add' : 'g5-dec-sub', { cs: `${dec(x / 10)} ${op} ${dec(y / 10)} = ?`, vi: `${dec(x / 10)} ${op} ${dec(y / 10)} = ?` },
      { cs: 'Čárka pod čárku, počítej jako s celými čísly.', vi: 'Thẳng dấu phẩy, tính như số tự nhiên rồi đặt lại dấu phẩy.' }, { cs: `${dec(x / 10)} ${op} ${dec(y / 10)} = ${dec(r / 10)}`, vi: `${dec(x / 10)} ${op} ${dec(y / 10)} = ${dec(r / 10)}` })
  },
}

const negative: Lesson = {
  id: 'g5-negative', grade: 5, icon: '🌡️',
  title: { cs: 'Záporná čísla', vi: 'Số âm' },
  rvp: 'RVP ZV – porozumí významu znaku „−“ pro zápis celého záporného čísla (teploměr, číselná osa), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Čísla menší než nula jsou záporná: −1, −2, −3…', vi: 'Các số nhỏ hơn 0 là số âm: −1, −2, −3…' },
    { cs: 'Na teploměru: −5 °C je chladněji než 2 °C.', vi: 'Trên nhiệt kế: −5 °C lạnh hơn 2 °C.' },
    { cs: 'Na číselné ose jsou záporná čísla vlevo od nuly. Čím víc vlevo, tím menší.', vi: 'Trên trục số, số âm nằm bên trái số 0. Càng về bên trái càng nhỏ.' },
  ],
  examples: [{ cs: '−4 < −1 < 0 < 3', vi: '−4 < −1 < 0 < 3' }],
  terms: [{ cs: 'záporné číslo', vi: 'số âm' }, { cs: 'kladné číslo', vi: 'số dương' }, { cs: 'teploměr', vi: 'nhiệt kế' }, { cs: 'stupeň Celsia', vi: 'độ C' }, { cs: 'pod nulou', vi: 'dưới 0 độ' }],
  remember: { cs: 'Vlevo na ose = menší.\n−5 < −2', vi: 'Bên trái trên trục số = nhỏ hơn.\n−5 < −2' },
  phrases: [{ cs: 'Venku je pět stupňů pod nulou.', vi: 'Ngoài trời âm 5 độ.' }, { cs: 'Oteplilo se o tři stupně.', vi: 'Trời ấm lên 3 độ.' }],
  mistakes: ['Nghĩ −5 lớn hơn −2 vì 5 > 2.'],
  parentTip: 'Mùa đông ở Séc có nhiều ngày dưới 0 độ – xem dự báo thời tiết cùng con.',
  gen(level, rnd) {
    if (level === 'easy') {
      const a = int(rnd, -9, 9)
      let b = int(rnd, -9, 9)
      while (b === a) b = int(rnd, -9, 9)
      const choices = [minus(a), minus(b)], ans = minus(Math.min(a, b))
      return { kind: 'choice', skill: 'g5-neg-smaller', choices, answer: ans,
        prompt: { cs: `Které číslo je menší: ${choices[0]}, nebo ${choices[1]}?`, vi: `Số nào nhỏ hơn: ${choices[0]} hay ${choices[1]}?` },
        hint: { cs: 'Které je na číselné ose víc vlevo?', vi: 'Số nào nằm xa hơn về bên trái trục số?' }, explain: { cs: `${minus(Math.min(a, b))} < ${minus(Math.max(a, b))}`, vi: `${minus(Math.min(a, b))} < ${minus(Math.max(a, b))}` } }
    }
    const start = int(rnd, -8, 5), change = int(rnd, 2, 9), up = rnd() < 0.5
    const end = up ? start + change : start - change
    const opts = new Set([minus(end), minus(up ? start - change : start + change), minus(-end), minus(end + (up ? -1 : 1))])
    const choices = shuffle(rnd, [...opts]).slice(0, 4)
    if (!choices.includes(minus(end))) choices[0] = minus(end)
    if (level === 'medium')
      return { kind: 'choice', skill: 'g5-neg-axis', choices: shuffle(rnd, choices), answer: minus(end),
        prompt: { cs: `Které číslo je o ${change} ${up ? 'větší' : 'menší'} než ${minus(start)}?`, vi: `Số nào ${up ? 'lớn' : 'nhỏ'} hơn ${minus(start)} là ${change}?` },
        hint: { cs: `Posuň se na ose o ${change} ${up ? 'doprava' : 'doleva'}.`, vi: `Dịch ${change} bước sang ${up ? 'phải' : 'trái'} trên trục số.` }, explain: { cs: `${minus(start)} ${up ? '+' : '−'} ${change} = ${minus(end)}`, vi: `${minus(start)} ${up ? '+' : '−'} ${change} = ${minus(end)}` } }
    return { kind: 'choice', skill: 'g5-neg-thermo', choices: shuffle(rnd, choices), answer: minus(end),
      prompt: { cs: `Ráno bylo ${minus(start)} °C. Přes den se ${up ? 'oteplilo' : 'ochladilo'} o ${change} °C. Kolik stupňů je teď?`, vi: `Buổi sáng ${minus(start)} °C. Trong ngày trời ${up ? 'ấm lên' : 'lạnh đi'} ${change} °C. Bây giờ bao nhiêu độ?` },
      hint: { cs: up ? 'Oteplilo se → nahoru.' : 'Ochladilo se → dolů.', vi: up ? 'Ấm lên → cộng (đi lên).' : 'Lạnh đi → trừ (đi xuống).' }, explain: { cs: `${minus(start)} ${up ? '+' : '−'} ${change} = ${minus(end)} °C`, vi: `${minus(start)} ${up ? '+' : '−'} ${change} = ${minus(end)} °C` } }
  },
}

const AREA: [string, string, number][] = [['dm²', 'cm²', 100], ['m²', 'dm²', 100], ['cm²', 'mm²', 100], ['m²', 'cm²', 10000], ['t', 'kg', 1000], ['kg', 'g', 1000]]
const units5: Lesson = {
  id: 'g5-units', grade: 5, icon: '📦',
  title: { cs: 'Jednotky obsahu a hmotnosti', vi: 'Đơn vị diện tích và khối lượng' },
  rvp: 'RVP ZV – Geometrie v rovině (užívá základní jednotky obsahu), đầu ra cuối lớp 5',
  theory: [
    { cs: '1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm² = 10 000 cm²', vi: '1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm² = 10 000 cm²' },
    { cs: 'U obsahu je převodní číslo 100 (ne 10!), protože 10 · 10 = 100.', vi: 'Đơn vị diện tích đổi theo 100 (không phải 10!), vì 10 · 10 = 100.' },
    { cs: '1 t = 1000 kg, 1 kg = 1000 g', vi: '1 tấn = 1000 kg, 1 kg = 1000 g' },
  ],
  examples: [{ cs: '3 dm² = 300 cm²', vi: '3 dm² = 300 cm²' }],
  terms: [{ cs: 'čtvereční metr (m²)', vi: 'mét vuông' }, { cs: 'čtvereční decimetr (dm²)', vi: 'đề-xi-mét vuông' }, { cs: 'tuna', vi: 'tấn' }],
  remember: { cs: 'Délka: · 10\nObsah: · 100', vi: 'Độ dài: đổi theo 10\nDiện tích: đổi theo 100' },
  phrases: [{ cs: 'Převeď na čtvereční centimetry.', vi: 'Đổi sang xăng-ti-mét vuông.' }],
  mistakes: ['Đổi đơn vị diện tích theo 10 (giống độ dài) – sai, phải theo 100.'],
  parentTip: 'Vẽ hình vuông 1 dm × 1 dm trên giấy kẻ ô 1 cm: con đếm được 100 ô = 100 cm².',
  gen(level, rnd) {
    const [b, s, k] = level === 'easy' ? pick(rnd, AREA.slice(0, 3)) : pick(rnd, AREA)
    const x = int(rnd, 2, 9)
    if (level === 'hard')
      return inp([x], 'g5-unit-back', { cs: `${x * k} ${s} = ? ${b}`, vi: `${fmt(x * k)} ${s} = ? ${b}` }, { cs: `Z menší jednotky na větší → děl ${k}.`, vi: `Từ đơn vị nhỏ sang lớn → chia ${fmt(k)}.` }, { cs: `${x * k} : ${k} = ${x}`, vi: `${fmt(x * k)} : ${fmt(k)} = ${x}` }, {}, b)
    return inp([x * k], 'g5-unit', { cs: `${x} ${b} = ? ${s}`, vi: `${x} ${b} = ? ${s}` }, { cs: `1 ${b} = ${fmt(k)} ${s}`, vi: `1 ${b} = ${fmt(k)} ${s}` }, { cs: `${x} · ${k} = ${x * k}`, vi: `${x} · ${fmt(k)} = ${fmt(x * k)} ${s}` }, {}, s)
  },
}

const logic: Lesson = {
  id: 'g5-logic', grade: 5, icon: '🧠',
  title: { cs: 'Číselné řady a logické úlohy', vi: 'Dãy số và bài toán tư duy' },
  rvp: 'RVP ZV – Nestandardní aplikační úlohy a problémy, đầu ra cuối lớp 5',
  theory: [
    { cs: 'V číselné řadě hledáme pravidlo: o kolik nebo kolikrát se čísla mění.', vi: 'Trong dãy số, tìm quy luật: mỗi số tăng/giảm bao nhiêu hoặc gấp mấy lần.' },
    { cs: 'Logické úlohy: kresli si obrázek nebo tabulku.', vi: 'Bài tư duy: vẽ hình hoặc lập bảng để suy nghĩ.' },
  ],
  examples: [{ cs: '3, 6, 9, 12, … → +3 → 15', vi: '3, 6, 9, 12, … → mỗi lần +3 → 15' }],
  terms: [{ cs: 'číselná řada', vi: 'dãy số' }, { cs: 'pravidlo', vi: 'quy luật' }, { cs: 'pokračuj', vi: 'viết tiếp' }],
  remember: { cs: 'Najdi pravidlo, ověř ho na všech číslech.', vi: 'Tìm quy luật, kiểm tra với tất cả các số trong dãy.' },
  phrases: [{ cs: 'Jaké je pravidlo?', vi: 'Quy luật là gì?' }, { cs: 'Které číslo bude další?', vi: 'Số tiếp theo là số mấy?' }],
  mistakes: ['Chỉ nhìn 2 số đầu mà không kiểm tra quy luật với các số sau.'],
  parentTip: 'Đố con tự nghĩ dãy số cho mẹ đoán – con sẽ hiểu quy luật sâu hơn.',
  gen(level, rnd) {
    if (level === 'easy') {
      const s = int(rnd, 1, 20), d = int(rnd, 2, 9)
      const seq = [0, 1, 2, 3].map((i) => s + i * d)
      return inp([s + 4 * d], 'g5-seq-add', { cs: `Pokračuj v řadě: ${seq.join(', ')}, ?`, vi: `Viết số tiếp theo: ${seq.join(', ')}, ?` }, { cs: 'O kolik se čísla zvětšují?', vi: 'Mỗi số tăng bao nhiêu?' }, { cs: `Pravidlo +${d}: ${seq[3]} + ${d} = ${s + 4 * d}`, vi: `Quy luật +${d}: ${seq[3]} + ${d} = ${s + 4 * d}` })
    }
    if (level === 'medium') {
      const s = int(rnd, 1, 5), m = pick(rnd, [2, 3])
      const seq = [0, 1, 2, 3].map((i) => s * m ** i)
      return inp([s * m ** 4], 'g5-seq-mul', { cs: `Pokračuj v řadě: ${seq.join(', ')}, ?`, vi: `Viết số tiếp theo: ${seq.join(', ')}, ?` }, { cs: 'Kolikrát se čísla zvětšují?', vi: 'Mỗi số gấp mấy lần số trước?' }, { cs: `Pravidlo ·${m}: ${seq[3]} · ${m} = ${s * m ** 4}`, vi: `Quy luật ·${m}: ${seq[3]} · ${m} = ${s * m ** 4}` })
    }
    if (rnd() < 0.5) {
      // tuổi: hai anh em
      const y = int(rnd, 3, 9), d = int(rnd, 2, 6), sum = 2 * y + d
      return inp([y + d], 'g5-logic-age', { cs: `Bratr je o ${d} ${pl(d, ['rok', 'roky', 'let'])} starší než sestra. Dohromady mají ${sum} ${pl(sum, ['rok', 'roky', 'let'])}. Kolik let je bratrovi?`, vi: `Anh lớn hơn em gái ${d} tuổi. Tổng tuổi hai anh em là ${sum}. Anh bao nhiêu tuổi?` },
        { cs: 'Odečti rozdíl a zbytek rozděl na dvě stejné části.', vi: 'Lấy tổng trừ hiệu, rồi chia đôi để ra tuổi em.' }, { cs: `(${sum} − ${d}) : 2 = ${y} (sestra), ${y} + ${d} = ${y + d}`, vi: `(${sum} − ${d}) : 2 = ${y} (em gái), ${y} + ${d} = ${y + d}` })
    }
    const legs = pick(rnd, [[2, 4]]), hens = int(rnd, 2, 9), rabbits = int(rnd, 2, 9)
    return inp([rabbits], 'g5-logic-legs', { cs: `Na dvoře jsou slepice a králíci, dohromady ${hens + rabbits} zvířat a ${hens * legs[0] + rabbits * legs[1]} nohou. Kolik je králíků?`, vi: `Trong sân có gà và thỏ, tổng ${hens + rabbits} con và ${hens * 2 + rabbits * 4} chân. Có bao nhiêu con thỏ?` },
      { cs: 'Kdyby byly všechno slepice, kolik by bylo nohou? Každý králík má o 2 nohy víc.', vi: 'Giả sử tất cả là gà thì có bao nhiêu chân? Mỗi con thỏ hơn gà 2 chân.' },
      { cs: `${hens + rabbits} · 2 = ${(hens + rabbits) * 2}, ${hens * 2 + rabbits * 4} − ${(hens + rabbits) * 2} = ${rabbits * 2}, ${rabbits * 2} : 2 = ${rabbits}`, vi: `${hens + rabbits} · 2 = ${(hens + rabbits) * 2}, ${hens * 2 + rabbits * 4} − ${(hens + rabbits) * 2} = ${rabbits * 2}, ${rabbits * 2} : 2 = ${rabbits} con thỏ` })
  },
}

export const grade5b = [big, written, decimals, negative, units5, logic]
