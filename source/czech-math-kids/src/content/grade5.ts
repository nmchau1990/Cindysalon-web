import type { Lesson, Exercise } from '../types'
import { int, pick, fmt , pl } from '../engine/util'

const order: Lesson = {
  id: 'g5-order',
  grade: 5,
  icon: '🔢',
  title: { cs: 'Pořadí početních výkonů', vi: 'Thứ tự thực hiện phép tính' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 5',
  theory: [
    { cs: '1. Nejdříve počítáme v závorkách.', vi: '1. Tính trong ngoặc trước.' },
    { cs: '2. Potom násobíme a dělíme (zleva doprava).', vi: '2. Sau đó nhân và chia (từ trái sang phải).' },
    { cs: '3. Nakonec sčítáme a odčítáme (zleva doprava).', vi: '3. Cuối cùng cộng và trừ (từ trái sang phải).' },
    { cs: 'Násobení píšeme tečkou (·), dělení dvojtečkou (:).', vi: 'Ở Séc, nhân viết bằng dấu chấm (·), chia viết bằng dấu hai chấm (:).' },
  ],
  examples: [
    { cs: '3 + 4 · 5 = 3 + 20 = 23 (ne 35!)', vi: '3 + 4 · 5 = 3 + 20 = 23 (không phải 35!)' },
    { cs: '(3 + 4) · 5 = 7 · 5 = 35', vi: '(3 + 4) · 5 = 7 · 5 = 35' },
  ],
  terms: [
    { cs: 'pořadí početních výkonů', vi: 'thứ tự thực hiện phép tính' },
    { cs: 'závorka', vi: 'dấu ngoặc' },
    { cs: 'výraz', vi: 'biểu thức' },
    { cs: 'vypočítej', vi: 'hãy tính' },
    { cs: 'zleva doprava', vi: 'từ trái sang phải' },
  ],
  parentTip:
    'Lỗi hay gặp nhất là tính từ trái sang phải mà quên „nhân chia trước, cộng trừ sau“. Bảo con gạch chân phép nhân/chia trước khi tính, rồi viết từng bước ra giấy.',
  gen(level, rnd): Exercise {
    const ex = (expr: string, steps: string[], ans: number, skill: string): Exercise => ({
      kind: 'input', skill,
      prompt: { cs: `Vypočítej: ${expr}`, vi: `Tính: ${expr}` },
      fields: [{ answer: String(ans) }],
      hint: { cs: 'Závorky → násobení a dělení → sčítání a odčítání.', vi: 'Ngoặc → nhân, chia → cộng, trừ.' },
      explain: { cs: [expr, ...steps].join(' = '), vi: [expr, ...steps].join(' = ') },
    })
    if (level === 'easy') {
      const a = int(rnd, 2, 30), b = int(rnd, 2, 9), c = int(rnd, 2, 9)
      return ex(`${a} + ${b} · ${c}`, [`${a} + ${b * c}`, String(a + b * c)], a + b * c, 'g5-order-mul-first')
    }
    if (level === 'medium') {
      if (rnd() < 0.5) {
        const a = int(rnd, 2, 20), b = int(rnd, 2, 20), c = int(rnd, 2, 9)
        return ex(`(${a} + ${b}) · ${c}`, [`${a + b} · ${c}`, String((a + b) * c)], (a + b) * c, 'g5-order-brackets')
      }
      const a = int(rnd, 3, 9), b = int(rnd, 3, 9), d = int(rnd, 2, 9), k = int(rnd, 1, Math.floor((a * b) / d))
      const c = d * k
      return ex(`${a} · ${b} − ${c} : ${d}`, [`${a * b} − ${k}`, String(a * b - k)], a * b - k, 'g5-order-mixed')
    }
    const a = int(rnd, 2, 9), c = int(rnd, 2, 15), b = c + int(rnd, 1, 10), e = int(rnd, 2, 9), d = e * int(rnd, 2, 12)
    const r = a * (b - c) + d / e
    return ex(`${a} · (${b} − ${c}) + ${d} : ${e}`, [`${a} · ${b - c} + ${d / e}`, `${a * (b - c)} + ${d / e}`, String(r)], r, 'g5-order-full')
  },
}

const fractions: Lesson = {
  id: 'g5-fractions',
  grade: 5,
  icon: '🍕',
  title: { cs: 'Zlomky – část celku', vi: 'Phân số – một phần của cái toàn thể' },
  rvp: 'RVP ZV M-5-1-05 (část celku, zápis zlomku) và so sánh, cộng trừ phân số cùng mẫu – đầu ra cuối lớp 5',
  theory: [
    { cs: 'Zlomek ukazuje část celku. 3/4: celek rozdělíme na 4 stejné části a vezmeme 3.', vi: 'Phân số chỉ một phần của cái toàn thể. 3/4: chia cái bánh thành 4 phần bằng nhau và lấy 3 phần.' },
    { cs: 'Číslo nahoře je čitatel, číslo dole je jmenovatel.', vi: 'Số ở trên là tử số (čitatel), số ở dưới là mẫu số (jmenovatel).' },
    { cs: 'Část z čísla: 3/4 z 20 → 20 : 4 = 5 a 5 · 3 = 15.', vi: 'Tìm phân số của một số: 3/4 của 20 → 20 : 4 = 5, rồi 5 · 3 = 15.' },
    { cs: 'Zlomky se stejným jmenovatelem sčítáme a odčítáme tak, že počítáme jen s čitateli: 1/5 + 2/5 = 3/5.', vi: 'Cộng, trừ phân số cùng mẫu: chỉ cộng/trừ tử số, giữ nguyên mẫu: 1/5 + 2/5 = 3/5.' },
  ],
  examples: [
    { cs: '2/3 z 12 = 12 : 3 · 2 = 8', vi: '2/3 của 12 = 12 : 3 · 2 = 8' },
    { cs: '5/8 − 2/8 = 3/8', vi: '5/8 − 2/8 = 3/8' },
  ],
  terms: [
    { cs: 'zlomek', vi: 'phân số' },
    { cs: 'čitatel', vi: 'tử số' },
    { cs: 'jmenovatel', vi: 'mẫu số' },
    { cs: 'celek', vi: 'cái toàn thể (một đơn vị)' },
    { cs: 'polovina, třetina, čtvrtina', vi: 'một nửa, một phần ba, một phần tư' },
    { cs: '3/4 z 20', vi: '3/4 của 20' },
  ],
  parentTip:
    'Dùng bánh pizza, thanh sô-cô-la hoặc gấp giấy để con thấy „phần bằng nhau“. Chữ „z“ trong „3/4 z 20“ nghĩa là „của“.',
  gen(level, rnd): Exercise {
    if (level === 'easy') {
      const den = pick(rnd, [2, 3, 4, 5, 6, 8]), num = int(rnd, 1, den - 1)
      return {
        kind: 'input', skill: 'g5-frac-read', visual: { type: 'fraction', num, den },
        prompt: { cs: 'Jaká část obdélníku je vybarvená? Napiš zlomek (např. 2/5).', vi: 'Phần tô màu là bao nhiêu phần của hình? Viết phân số (ví dụ 2/5).' },
        fields: [{ answer: `${num}/${den}`, equiv: true }],
        hint: { cs: 'Kolik je všech dílů? To je jmenovatel. Kolik je vybarvených? To je čitatel.', vi: 'Có tất cả mấy phần? Đó là mẫu số. Mấy phần được tô? Đó là tử số.' },
        explain: { cs: `Celek má ${den} ${pl(den, ['díl', 'díly', 'dílů'])}, vybarvené jsou ${num}: ${num}/${den}.`, vi: `Hình có ${den} phần, tô màu ${num} phần: ${num}/${den}.` },
      }
    }
    if (level === 'medium') {
      const den = pick(rnd, [2, 3, 4, 5, 6, 8, 10]), num = int(rnd, 1, den - 1), m = int(rnd, 2, 12), n = den * m
      return {
        kind: 'input', skill: 'g5-frac-of',
        prompt: { cs: `Kolik je ${num}/${den} z ${n}?`, vi: `${num}/${den} của ${n} là bao nhiêu?` },
        fields: [{ answer: String(num * m) }],
        hint: { cs: `Nejdřív vyděl ${n} : ${den}, pak vynásob ${num}.`, vi: `Lấy ${n} : ${den} trước, rồi nhân với ${num}.` },
        explain: { cs: `${n} : ${den} = ${m}, ${m} · ${num} = ${num * m}`, vi: `${n} : ${den} = ${m}, ${m} · ${num} = ${num * m}` },
      }
    }
    const den = pick(rnd, [5, 6, 7, 8, 9, 10, 12])
    if (rnd() < 0.5) {
      const a = int(rnd, 1, den - 2), b = int(rnd, 1, den - 1 - a)
      const plus = rnd() < 0.5
      const [x, y] = plus ? [a, b] : [a + b, b]
      const r = plus ? a + b : a
      const op = plus ? '+' : '−'
      return {
        kind: 'input', skill: 'g5-frac-addsub',
        prompt: { cs: `${x}/${den} ${op} ${y}/${den} = ?`, vi: `${x}/${den} ${op} ${y}/${den} = ?` },
        fields: [{ answer: `${r}/${den}`, equiv: true }],
        hint: { cs: 'Jmenovatel zůstává stejný, počítej jen s čitateli.', vi: 'Giữ nguyên mẫu số, chỉ tính tử số.' },
        explain: { cs: `${x} ${op} ${y} = ${r}, takže ${r}/${den}.`, vi: `${x} ${op} ${y} = ${r}, nên kết quả là ${r}/${den}.` },
      }
    }
    const a = int(rnd, 1, den - 1), b = int(rnd, 1, den - 1)
    const s = a < b ? '<' : a > b ? '>' : '='
    return {
      kind: 'choice', skill: 'g5-frac-compare', choices: ['<', '=', '>'], answer: s,
      prompt: { cs: `Porovnej: ${a}/${den} ☐ ${b}/${den}`, vi: `So sánh: ${a}/${den} ☐ ${b}/${den}` },
      hint: { cs: 'Stejný jmenovatel → větší je ten, který má větší čitatel.', vi: 'Cùng mẫu số → phân số nào có tử số lớn hơn thì lớn hơn.' },
      explain: { cs: `${a} ${s} ${b}, proto ${a}/${den} ${s} ${b}/${den}.`, vi: `${a} ${s} ${b}, nên ${a}/${den} ${s} ${b}/${den}.` },
    }
  },
}

const area: Lesson = {
  id: 'g5-area',
  grade: 5,
  icon: '📐',
  title: { cs: 'Obvod a obsah obdélníku a čtverce', vi: 'Chu vi và diện tích hình chữ nhật, hình vuông' },
  rvp: 'RVP ZV – Geometrie v rovině, đầu ra cuối lớp 5; công thức diện tích tùy bộ sách',
  theory: [
    { cs: 'Obvod je délka čáry kolem obrazce. Obdélník: o = 2 · (a + b). Čtverec: o = 4 · a.', vi: 'Chu vi là độ dài đường bao quanh hình. Hình chữ nhật: o = 2 · (a + b). Hình vuông: o = 4 · a.' },
    { cs: 'Obsah je velikost plochy uvnitř. Obdélník: S = a · b. Čtverec: S = a · a.', vi: 'Diện tích là độ lớn phần mặt bên trong. Hình chữ nhật: S = a · b. Hình vuông: S = a · a.' },
    { cs: 'Obvod měříme v cm, m. Obsah měříme ve čtverečních jednotkách: cm², m².', vi: 'Chu vi đo bằng cm, m. Diện tích đo bằng đơn vị vuông: cm², m².' },
  ],
  examples: [
    { cs: 'Obdélník 6 cm × 4 cm: o = 2 · (6 + 4) = 20 cm, S = 6 · 4 = 24 cm²', vi: 'Hình chữ nhật 6 cm × 4 cm: chu vi = 2 · (6 + 4) = 20 cm, diện tích = 6 · 4 = 24 cm²' },
  ],
  terms: [
    { cs: 'obvod (o)', vi: 'chu vi' },
    { cs: 'obsah (S)', vi: 'diện tích' },
    { cs: 'obdélník', vi: 'hình chữ nhật' },
    { cs: 'čtverec', vi: 'hình vuông' },
    { cs: 'strana', vi: 'cạnh' },
    { cs: 'čtvereční centimetr (cm²)', vi: 'xăng-ti-mét vuông' },
  ],
  parentTip:
    'Cho con đo thật: chu vi cái bàn (đi một vòng quanh mép), diện tích tờ giấy kẻ ô (đếm ô vuông). Con hay nhầm chu vi với diện tích – nhắc: chu vi là „hàng rào“, diện tích là „cỏ bên trong“.',
  gen(level, rnd): Exercise {
    const sq = rnd() < 0.3
    const a = int(rnd, 2, 12), b = sq ? a : int(rnd, 2, 12)
    const shape = sq ? { cs: 'čtverce', vi: 'hình vuông' } : { cs: 'obdélníku', vi: 'hình chữ nhật' }
    if (level === 'easy') {
      const o = 2 * (a + b)
      return {
        kind: 'input', skill: 'g5-perimeter', visual: { type: 'rect', a, b, unit: 'cm' },
        prompt: { cs: `Vypočítej obvod ${shape.cs}.`, vi: `Tính chu vi ${shape.vi}.` },
        fields: [{ answer: String(o), suffix: 'cm' }],
        hint: { cs: 'Sečti délky všech čtyř stran.', vi: 'Cộng độ dài cả bốn cạnh.' },
        explain: { cs: `o = 2 · (${a} + ${b}) = ${o} cm`, vi: `Chu vi = 2 · (${a} + ${b}) = ${o} cm` },
      }
    }
    if (level === 'medium') {
      return {
        kind: 'input', skill: 'g5-area', visual: { type: 'rect', a, b, unit: 'cm' },
        prompt: { cs: `Vypočítej obsah ${shape.cs}.`, vi: `Tính diện tích ${shape.vi}.` },
        fields: [{ answer: String(a * b), suffix: 'cm²' }],
        hint: { cs: 'Obsah = délka · šířka.', vi: 'Diện tích = chiều dài · chiều rộng.' },
        explain: { cs: `S = ${a} · ${b} = ${a * b} cm²`, vi: `Diện tích = ${a} · ${b} = ${a * b} cm²` },
      }
    }
    if (rnd() < 0.5) {
      const x = int(rnd, 8, 40), y = int(rnd, 5, 30), o = 2 * (x + y)
      return {
        kind: 'input', skill: 'g5-perimeter-word',
        prompt: {
          cs: `Zahrada má tvar obdélníku ${x} m × ${y} m. Kolik metrů pletiva potřebujeme na oplocení celé zahrady?`,
          vi: `Khu vườn hình chữ nhật ${x} m × ${y} m. Cần bao nhiêu mét lưới để rào quanh cả khu vườn?`,
        },
        fields: [{ answer: String(o), suffix: 'm' }],
        hint: { cs: 'Plot vede kolem zahrady – počítáš obvod.', vi: 'Hàng rào chạy quanh vườn – con đang tính chu vi.' },
        explain: { cs: `o = 2 · (${x} + ${y}) = ${fmt(o)} m`, vi: `Chu vi = 2 · (${x} + ${y}) = ${fmt(o)} m` },
      }
    }
    const x = int(rnd, 3, 12), y = int(rnd, 2, 10), o = 2 * (x + y)
    return {
      kind: 'input', skill: 'g5-perimeter-reverse',
      prompt: {
        cs: `Obdélník má obvod ${o} cm. Strana a měří ${x} cm. Jak dlouhá je strana b?`,
        vi: `Hình chữ nhật có chu vi ${o} cm. Cạnh a dài ${x} cm. Cạnh b dài bao nhiêu?`,
      },
      fields: [{ answer: String(y), suffix: 'cm' }],
      hint: { cs: `Polovina obvodu je a + b = ${o / 2} cm.`, vi: `Nửa chu vi là a + b = ${o / 2} cm.` },
      explain: { cs: `${o} : 2 = ${o / 2}, ${o / 2} − ${x} = ${y} cm`, vi: `${o} : 2 = ${o / 2}, ${o / 2} − ${x} = ${y} cm` },
    }
  },
}

export const grade5 = [order, fractions, area]
