import type { Lesson, Exercise } from '../types'
import { int, pick } from '../engine/util'

const times: Lesson = {
  id: 'g3-times',
  grade: 3,
  icon: '✖️',
  title: { cs: 'Malá násobilka', vi: 'Bảng cửu chương (nhân trong phạm vi 100)' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Násobení je opakované sčítání: 3 · 4 = 4 + 4 + 4 = 12.', vi: 'Phép nhân là phép cộng lặp lại: 3 · 4 = 4 + 4 + 4 = 12.' },
    { cs: 'V české škole píšeme násobení tečkou: 3 · 4. Čteme „tři krát čtyři“.', vi: 'Ở trường Séc, phép nhân viết bằng dấu chấm: 3 · 4. Đọc là „tři krát čtyři“ (ba nhân bốn).' },
    { cs: 'Čísla, která násobíme, jsou činitelé. Výsledek je součin.', vi: 'Các số đem nhân là thừa số (činitel). Kết quả là tích (součin).' },
    { cs: 'Na pořadí činitelů nezáleží: 3 · 4 = 4 · 3.', vi: 'Đổi chỗ các thừa số thì tích không đổi: 3 · 4 = 4 · 3.' },
  ],
  examples: [
    { cs: '6 · 7 = 42 → „Šest krát sedm je čtyřicet dva.“', vi: '6 · 7 = 42 → „Sáu nhân bảy bằng bốn mươi hai.“' },
    { cs: '☐ · 5 = 35 → 7, protože 7 · 5 = 35.', vi: '☐ · 5 = 35 → 7, vì 7 · 5 = 35.' },
  ],
  terms: [
    { cs: 'násobení', vi: 'phép nhân' },
    { cs: 'krát', vi: 'nhân (… lần)' },
    { cs: 'činitel', vi: 'thừa số' },
    { cs: 'součin', vi: 'tích' },
    { cs: 'malá násobilka', vi: 'bảng cửu chương (đến 10 · 10)' },
  ],
  parentTip:
    'Học theo thứ tự dễ trước: · 2, · 5, · 10, rồi · 3, · 4, cuối cùng · 6, · 7, · 8, · 9. Mỗi ngày 5–10 phút là đủ, đều đặn quan trọng hơn học dồn. Cho con đọc to bằng tiếng Séc: „šest krát sedm je čtyřicet dva“.',
  gen(level, rnd): Exercise {
    const hint = { cs: 'Násobení je opakované sčítání. Zkus sčítat po skupinách.', vi: 'Nhân là cộng lặp lại. Thử cộng dồn từng nhóm.' }
    if (level === 'easy') {
      const a = pick(rnd, [1, 2, 5, 10]), b = int(rnd, 1, 10)
      const [x, y] = rnd() < 0.5 ? [a, b] : [b, a]
      return {
        kind: 'input', skill: 'g3-times-easy',
        prompt: { cs: `${x} · ${y} = ?`, vi: `${x} · ${y} = ?` },
        fields: [{ answer: String(x * y) }], hint,
        explain: { cs: `${x} · ${y} = ${x * y}`, vi: `${x} · ${y} = ${x * y}` },
      }
    }
    if (level === 'medium') {
      const x = int(rnd, 2, 10), y = int(rnd, 2, 10)
      return {
        kind: 'input', skill: 'g3-times-all',
        prompt: { cs: `${x} · ${y} = ?`, vi: `${x} · ${y} = ?` },
        fields: [{ answer: String(x * y) }], hint,
        explain: { cs: `${x} · ${y} = ${x * y}`, vi: `${x} · ${y} = ${x * y}` },
      }
    }
    if (rnd() < 0.5) {
      // nối phép tính với kết quả (tích khác nhau)
      const pairs: [string, string][] = []
      const used = new Set<number>()
      while (pairs.length < 4) {
        const x = int(rnd, 3, 9), y = int(rnd, 3, 9)
        if (used.has(x * y)) continue
        used.add(x * y)
        pairs.push([`${x} · ${y}`, String(x * y)])
      }
      return {
        kind: 'match', skill: 'g3-times-match', pairs,
        prompt: { cs: 'Spoj příklad se správným výsledkem.', vi: 'Nối phép tính với kết quả đúng.' },
        hint: { cs: 'Klepni na příklad a pak na výsledek.', vi: 'Chạm vào phép tính, rồi chạm vào kết quả.' },
        explain: { cs: pairs.map((p) => `${p[0]} = ${p[1]}`).join(', '), vi: pairs.map((p) => `${p[0]} = ${p[1]}`).join(', ') },
      }
    }
    const x = int(rnd, 2, 10), y = int(rnd, 2, 10)
    return {
      kind: 'input', skill: 'g3-times-missing',
      prompt: { cs: `Doplň: ☐ · ${y} = ${x * y}`, vi: `Điền số: ☐ · ${y} = ${x * y}` },
      fields: [{ answer: String(x) }],
      hint: { cs: `Kolikrát se ${y} vejde do ${x * y}?`, vi: `${x * y} gấp mấy lần ${y}?` },
      explain: { cs: `${x} · ${y} = ${x * y}, tedy ${x * y} : ${y} = ${x}.`, vi: `${x} · ${y} = ${x * y}, vậy ${x * y} : ${y} = ${x}.` },
    }
  },
}

const divRem: Lesson = {
  id: 'g3-divrem',
  grade: 3,
  icon: '➗',
  title: { cs: 'Dělení se zbytkem', vi: 'Phép chia có dư' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3; tùy bộ sách có thể học ở lớp 3 hoặc 4',
  theory: [
    { cs: 'Dělení píšeme dvojtečkou: 12 : 3 = 4. Čteme „dvanáct děleno třemi je čtyři“.', vi: 'Phép chia viết bằng dấu hai chấm: 12 : 3 = 4. Đọc là „dvanáct děleno třemi je čtyři“.' },
    { cs: 'Někdy dělení nevyjde beze zbytku: 17 : 5 = 3, zbytek 2, protože 3 · 5 = 15 a 17 − 15 = 2.', vi: 'Có khi chia không hết: 17 : 5 = 3, dư 2, vì 3 · 5 = 15 và 17 − 15 = 2.' },
    { cs: 'Zbytek musí být vždy menší než dělitel.', vi: 'Số dư luôn phải nhỏ hơn số chia.' },
  ],
  examples: [
    { cs: '23 : 4 = 5 (zb. 3), protože 5 · 4 = 20 a 23 − 20 = 3.', vi: '23 : 4 = 5 (dư 3), vì 5 · 4 = 20 và 23 − 20 = 3.' },
  ],
  terms: [
    { cs: 'dělení', vi: 'phép chia' },
    { cs: 'dělenec', vi: 'số bị chia' },
    { cs: 'dělitel', vi: 'số chia' },
    { cs: 'podíl', vi: 'thương' },
    { cs: 'zbytek (zb.)', vi: 'số dư' },
  ],
  parentTip:
    'Hỏi con: „Số nào trong bảng nhân với 5 gần 17 nhất mà không vượt quá?“ – đó là 15. Phần còn thiếu đến 17 chính là số dư. Chia kẹo thật cho các bạn là cách hiểu nhanh nhất.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const d = int(rnd, 2, 9), q = int(rnd, 2, 9), n = d * q
      return {
        kind: 'input', skill: 'g3-div-exact',
        prompt: { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` },
        fields: [{ answer: String(q) }],
        hint: { cs: `Které číslo krát ${d} je ${n}?`, vi: `Số nào nhân ${d} thì được ${n}?` },
        explain: { cs: `${n} : ${d} = ${q}, protože ${q} · ${d} = ${n}.`, vi: `${n} : ${d} = ${q}, vì ${q} · ${d} = ${n}.` },
      }
    }
    const d = int(rnd, 3, 9), q = int(rnd, 2, 9), r = int(rnd, 1, d - 1), n = q * d + r
    const fields = [
      { label: { cs: 'podíl', vi: 'thương' }, answer: String(q) },
      { label: { cs: 'zbytek', vi: 'số dư' }, answer: String(r) },
    ]
    const explain = {
      cs: `${n} : ${d} = ${q} (zb. ${r}), protože ${q} · ${d} = ${q * d} a ${n} − ${q * d} = ${r}.`,
      vi: `${n} : ${d} = ${q} (dư ${r}), vì ${q} · ${d} = ${q * d} và ${n} − ${q * d} = ${r}.`,
    }
    const hint = { cs: `Najdi největší násobek čísla ${d}, který není větší než ${n}.`, vi: `Tìm tích lớn nhất của ${d} mà không vượt quá ${n}.` }
    if (level === 'medium')
      return { kind: 'input', skill: 'g3-div-rem', prompt: { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` }, fields, hint, explain }
    return {
      kind: 'input', skill: 'g3-div-word', fields, hint, explain,
      prompt: {
        cs: `Máme ${n} bonbonů a rozdělíme je spravedlivě mezi ${d} ${d <= 4 ? 'děti' : 'dětí'}. Kolik dostane každé dítě a kolik bonbonů zbyde?`,
        vi: `Có ${n} cái kẹo chia đều cho ${d} bạn. Mỗi bạn được mấy cái và còn thừa mấy cái?`,
      },
    }
  },
}

// Sinh hai số 3 chữ số, cộng không nhớ / có nhớ
const noCarry = (rnd: () => number) => {
  const d = () => { const x = int(rnd, 0, 8); return [x, int(rnd, 0, 9 - x)] }
  const [a1, b1] = d(), [a2, b2] = d()
  const a3 = int(rnd, 1, 7), b3 = int(rnd, 1, 9 - a3)
  return [a3 * 100 + a2 * 10 + a1, b3 * 100 + b2 * 10 + b1]
}

const column: Lesson = {
  id: 'g3-col1000',
  grade: 3,
  icon: '🧮',
  title: { cs: 'Písemné sčítání a odčítání do 1000', vi: 'Đặt tính cộng, trừ trong phạm vi 1000' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Čísla píšeme pod sebe: jednotky pod jednotky, desítky pod desítky, stovky pod stovky.', vi: 'Viết các số thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm.' },
    { cs: 'Počítáme od jednotek. Když je součet větší než 9, napíšeme jednotky a 1 přičteme k dalšímu řádu.', vi: 'Tính từ hàng đơn vị. Nếu tổng lớn hơn 9, viết chữ số hàng đơn vị và nhớ 1 sang hàng tiếp theo.' },
    { cs: 'Odčítání se v české škole často počítá doplňováním: „8 a kolik je 12? 4, píšu 4, 1 si pamatuji.“', vi: 'Trường Séc thường dạy trừ bằng cách „đếm thêm“: „8 thêm mấy thành 12? 4, viết 4, nhớ 1.“ Hãy làm theo cách cô giáo dạy.' },
  ],
  examples: [
    { cs: '  356\n+ 278\n= 634 (6 + 8 = 14, píšu 4, 1 dál; 5 + 7 + 1 = 13, píšu 3, 1 dál; 3 + 2 + 1 = 6)', vi: '  356\n+ 278\n= 634 (6 + 8 = 14, viết 4 nhớ 1; 5 + 7 + 1 = 13, viết 3 nhớ 1; 3 + 2 + 1 = 6)' },
    { cs: '  532\n− 278\n= 254 (8 a 4 je 12; 7 + 1 = 8, 8 a 5 je 13; 2 + 1 = 3, 3 a 2 je 5)', vi: '  532\n− 278\n= 254 (8 thêm 4 thành 12; 7 + 1 = 8, 8 thêm 5 thành 13; 2 + 1 = 3, 3 thêm 2 thành 5)' },
  ],
  terms: [
    { cs: 'písemné sčítání', vi: 'cộng đặt tính (cộng viết)' },
    { cs: 'jednotky, desítky, stovky', vi: 'hàng đơn vị, hàng chục, hàng trăm' },
    { cs: 'řád', vi: 'hàng (chữ số)' },
    { cs: 'pamatuji si / jedna dál', vi: 'nhớ 1' },
    { cs: 'zkouška', vi: 'thử lại (kiểm tra kết quả)' },
  ],
  parentTip:
    'Quan trọng: cách trừ có nhớ ở Séc thường khác cách „mượn“ ở Việt Nam. Hãy xem vở của con để làm theo đúng cách cô dạy, tránh làm con rối. Luôn cho con „thử lại“ (zkouška): lấy kết quả cộng với số trừ phải ra số bị trừ.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const [a, b] = noCarry(rnd)
      return {
        kind: 'input', skill: 'g3-col-add', visual: { type: 'column', a, b, op: '+' },
        prompt: { cs: 'Sečti písemně.', vi: 'Đặt tính rồi cộng.' },
        fields: [{ answer: String(a + b) }],
        hint: { cs: 'Začni od jednotek vpravo.', vi: 'Bắt đầu từ hàng đơn vị bên phải.' },
        explain: { cs: `${a} + ${b} = ${a + b}`, vi: `${a} + ${b} = ${a + b}` },
      }
    }
    if (level === 'medium') {
      if (rnd() < 0.5) {
        let a = 0, b = 0
        do { a = int(rnd, 105, 699); b = int(rnd, 105, 999 - a) } while ((a % 10) + (b % 10) < 10 || a + b > 999)
        return {
          kind: 'input', skill: 'g3-col-add-carry', visual: { type: 'column', a, b, op: '+' },
          prompt: { cs: 'Sečti písemně.', vi: 'Đặt tính rồi cộng (có nhớ).' },
          fields: [{ answer: String(a + b) }],
          hint: { cs: 'Nezapomeň přičíst 1, kterou si pamatuješ.', vi: 'Đừng quên cộng số 1 đã nhớ.' },
          explain: { cs: `${a} + ${b} = ${a + b}`, vi: `${a} + ${b} = ${a + b}` },
        }
      }
      let a = 0, b = 0
      do { a = int(rnd, 300, 999); b = int(rnd, 101, a - 50) } while (a % 10 >= b % 10)
      return {
        kind: 'input', skill: 'g3-col-sub-carry', visual: { type: 'column', a, b, op: '−' },
        prompt: { cs: 'Odečti písemně.', vi: 'Đặt tính rồi trừ (có nhớ).' },
        fields: [{ answer: String(a - b) }],
        hint: { cs: `Zkouška: výsledek + ${b} musí dát ${a}.`, vi: `Thử lại: kết quả + ${b} phải bằng ${a}.` },
        explain: { cs: `${a} − ${b} = ${a - b}. Zkouška: ${a - b} + ${b} = ${a}.`, vi: `${a} − ${b} = ${a - b}. Thử lại: ${a - b} + ${b} = ${a}.` },
      }
    }
    const total = int(rnd, 300, 900), girls = int(rnd, 120, total - 100)
    const [boys, km1] = [total - girls, int(rnd, 150, 480)]
    if (rnd() < 0.5)
      return {
        kind: 'input', skill: 'g3-word-sub',
        prompt: {
          cs: `Ve škole je ${total} žáků. ${girls} z nich jsou dívky. Kolik je ve škole chlapců?`,
          vi: `Trường có ${total} học sinh, trong đó ${girls} bạn gái. Trường có bao nhiêu bạn trai?`,
        },
        fields: [{ answer: String(boys) }],
        hint: { cs: 'Od všech žáků odečti dívky.', vi: 'Lấy tổng số học sinh trừ đi số bạn gái.' },
        explain: { cs: `${total} − ${girls} = ${boys} chlapců`, vi: `${total} − ${girls} = ${boys} bạn trai` },
      }
    const km2 = int(rnd, 120, 999 - km1)
    return {
      kind: 'input', skill: 'g3-word-add',
      prompt: {
        cs: `Tatínek ujel ráno ${km1} km a odpoledne ${km2} km. Kolik kilometrů ujel celkem?`,
        vi: `Bố lái xe buổi sáng ${km1} km, buổi chiều ${km2} km. Cả ngày bố đi được bao nhiêu km?`,
      },
      fields: [{ answer: String(km1 + km2), suffix: 'km' }],
      hint: { cs: '„Celkem“ = sečti.', vi: '„Celkem“ = cộng lại.' },
      explain: { cs: `${km1} + ${km2} = ${km1 + km2} km`, vi: `${km1} + ${km2} = ${km1 + km2} km` },
    }
  },
}

export const grade3 = [times, divRem, column]
