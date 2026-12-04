import type { Lesson, Exercise } from '../types'
import { int, pick } from '../engine/util'

const addSub10: Lesson = {
  id: 'g1-add10',
  grade: 1,
  icon: '➕',
  title: { cs: 'Sčítání a odčítání do 10', vi: 'Cộng và trừ trong phạm vi 10' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Sčítáme, když se věci přidávají. Znak + čteme „plus“.', vi: 'Ta làm phép cộng khi thêm đồ vật vào. Dấu + đọc là „plus“.' },
    { cs: 'Odčítáme, když věci ubývají. Znak − čteme „mínus“.', vi: 'Ta làm phép trừ khi đồ vật bớt đi. Dấu − đọc là „mínus“.' },
    { cs: 'Výsledek sčítání je součet. Výsledek odčítání je rozdíl.', vi: 'Kết quả phép cộng là tổng (součet). Kết quả phép trừ là hiệu (rozdíl).' },
  ],
  examples: [
    { cs: '3 + 2 = 5 → „Tři plus dva je pět.“', vi: '3 + 2 = 5 → „Ba cộng hai bằng năm.“' },
    { cs: '7 − 4 = 3 → „Sedm mínus čtyři je tři.“', vi: '7 − 4 = 3 → „Bảy trừ bốn bằng ba.“' },
  ],
  terms: [
    { cs: 'sčítání', vi: 'phép cộng' },
    { cs: 'odčítání', vi: 'phép trừ' },
    { cs: 'součet', vi: 'tổng' },
    { cs: 'rozdíl', vi: 'hiệu' },
    { cs: 'je / rovná se', vi: 'bằng' },
    { cs: 'Kolik je…?', vi: '… bằng bao nhiêu?' },
  ],
  parentTip:
    'Cho con dùng đồ vật thật (kẹo, bút, ngón tay) trước, rồi mới viết số. Đọc phép tính bằng tiếng Séc cùng con: „tři plus dva je pět“. Khi con sai, rủ con đếm lại cùng mẹ thay vì nói „sai rồi“.',
  gen(level, rnd): Exercise {
    const hint = { cs: 'Počítej na prstech nebo si nakresli kolečka.', vi: 'Đếm bằng ngón tay hoặc vẽ các vòng tròn ra giấy.' }
    if (level === 'easy') {
      const a = int(rnd, 1, 5), b = int(rnd, 1, 5)
      return {
        kind: 'input', skill: 'g1-add-objects',
        prompt: { cs: `Kolik je dohromady? ${a} + ${b} = ?`, vi: `Tất cả có bao nhiêu? ${a} + ${b} = ?` },
        visual: { type: 'objects', emoji: pick(rnd, ['🍎', '⭐', '🐟', '🎈']), groups: [a, b] },
        fields: [{ answer: String(a + b) }],
        hint,
        explain: { cs: `K ${a} přidáme ${b} a máme ${a + b}.`, vi: `${a} thêm ${b} được ${a + b}.` },
      }
    }
    if (level === 'medium') {
      const plus = rnd() < 0.5
      const c = int(rnd, 2, 10), a = plus ? int(rnd, 1, c - 1) : c, b = plus ? c - a : int(rnd, 1, c - 1)
      const res = plus ? c : a - b
      const op = plus ? '+' : '−'
      return {
        kind: 'input', skill: plus ? 'g1-add10' : 'g1-sub10',
        prompt: { cs: `${a} ${op} ${b} = ?`, vi: `${a} ${op} ${b} = ?` },
        fields: [{ answer: String(res) }],
        hint,
        explain: { cs: `${a} ${op} ${b} = ${res}`, vi: `${a} ${op} ${b} = ${res}` },
      }
    }
    // hard: tìm số còn thiếu
    const c = int(rnd, 3, 10), a = int(rnd, 1, c - 1), b = c - a
    if (rnd() < 0.5)
      return {
        kind: 'input', skill: 'g1-missing',
        prompt: { cs: `Doplň číslo: ${a} + ☐ = ${c}`, vi: `Điền số còn thiếu: ${a} + ☐ = ${c}` },
        fields: [{ answer: String(b) }],
        hint: { cs: `Kolik musíš přidat k ${a}, abys měl ${c}?`, vi: `Phải thêm bao nhiêu vào ${a} để được ${c}?` },
        explain: { cs: `${a} + ${b} = ${c}, protože ${c} − ${a} = ${b}.`, vi: `${a} + ${b} = ${c}, vì ${c} − ${a} = ${b}.` },
      }
    return {
      kind: 'input', skill: 'g1-missing',
      prompt: { cs: `Doplň číslo: ☐ − ${a} = ${b}`, vi: `Điền số còn thiếu: ☐ − ${a} = ${b}` },
      fields: [{ answer: String(c) }],
      hint: { cs: `Z jakého čísla odebereš ${a} a zbude ${b}?`, vi: `Số nào bớt đi ${a} thì còn ${b}?` },
      explain: { cs: `${c} − ${a} = ${b}, protože ${b} + ${a} = ${c}.`, vi: `${c} − ${a} = ${b}, vì ${b} + ${a} = ${c}.` },
    }
  },
}

const compare20: Lesson = {
  id: 'g1-compare20',
  grade: 1,
  icon: '⚖️',
  title: { cs: 'Porovnávání čísel do 20', vi: 'So sánh số trong phạm vi 20' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Znak > znamená „je větší než“. Znak < znamená „je menší než“. Znak = znamená „rovná se“.', vi: 'Dấu > nghĩa là „lớn hơn“. Dấu < nghĩa là „nhỏ hơn“. Dấu = nghĩa là „bằng“.' },
    { cs: 'Špička znaku ukazuje vždy na menší číslo.', vi: 'Đầu nhọn của dấu luôn chỉ vào số nhỏ hơn.' },
    { cs: 'Na číselné ose jsou větší čísla vpravo.', vi: 'Trên tia số, số lớn hơn nằm bên phải.' },
  ],
  examples: [
    { cs: '8 > 5 → „Osm je větší než pět.“', vi: '8 > 5 → „Tám lớn hơn năm.“' },
    { cs: '12 < 17 → „Dvanáct je menší než sedmnáct.“', vi: '12 < 17 → „Mười hai nhỏ hơn mười bảy.“' },
  ],
  terms: [
    { cs: 'porovnej', vi: 'hãy so sánh' },
    { cs: 'větší', vi: 'lớn hơn' },
    { cs: 'menší', vi: 'nhỏ hơn' },
    { cs: 'stejně / rovná se', vi: 'bằng nhau' },
    { cs: 'číselná osa', vi: 'tia số' },
  ],
  parentTip:
    'Mẹo dễ nhớ: dấu > < như „miệng cá sấu“ luôn há về phía số lớn hơn. Cho con so sánh hai nắm kẹo thật trước, sau đó mới so sánh số viết.',
  gen(level, rnd): Exercise {
    const choices = ['<', '=', '>']
    const sign = (x: number, y: number) => (x < y ? '<' : x > y ? '>' : '=')
    const hint = { cs: 'Které číslo je na číselné ose dál vpravo?', vi: 'Số nào nằm xa hơn về bên phải trên tia số?' }
    if (level === 'hard') {
      const x = int(rnd, 1, 10), y = int(rnd, 1, 10), z = int(rnd, 2, 20)
      const s = x + y
      return {
        kind: 'choice', skill: 'g1-compare-expr', choices,
        prompt: { cs: `Porovnej: ${x} + ${y} ☐ ${z}`, vi: `So sánh: ${x} + ${y} ☐ ${z}` },
        answer: sign(s, z),
        hint: { cs: `Nejdřív spočítej ${x} + ${y}.`, vi: `Tính ${x} + ${y} trước.` },
        explain: { cs: `${x} + ${y} = ${s}, takže ${s} ${sign(s, z)} ${z}.`, vi: `${x} + ${y} = ${s}, nên ${s} ${sign(s, z)} ${z}.` },
      }
    }
    const max = level === 'easy' ? 10 : 20
    const a = int(rnd, 0, max), b = rnd() < 0.15 ? a : int(rnd, 0, max)
    return {
      kind: 'choice', skill: 'g1-compare', choices,
      prompt: { cs: `Porovnej: ${a} ☐ ${b}`, vi: `So sánh: ${a} ☐ ${b}` },
      visual: level === 'easy' && a > 0 && b > 0 ? { type: 'objects', emoji: '🍬', groups: [a, b] } : undefined,
      answer: sign(a, b),
      hint,
      explain: { cs: `${a} ${sign(a, b)} ${b}`, vi: `${a} ${sign(a, b)} ${b}` },
    }
  },
}

const money: Lesson = {
  id: 'g1-money',
  grade: 1,
  icon: '🪙',
  title: { cs: 'Počítáme s korunami', vi: 'Tính tiền với đồng korun' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'V Česku platíme korunami. Píšeme Kč.', vi: 'Ở Séc trả tiền bằng korun, viết tắt là Kč.' },
    { cs: 'Mince: 1 Kč, 2 Kč, 5 Kč, 10 Kč, 20 Kč a 50 Kč.', vi: 'Các đồng xu: 1 Kč, 2 Kč, 5 Kč, 10 Kč, 20 Kč và 50 Kč.' },
    { cs: 'Když chceme zjistit, kolik peněz máme, hodnoty mincí sečteme.', vi: 'Muốn biết có bao nhiêu tiền, ta cộng giá trị các đồng xu lại.' },
  ],
  examples: [
    { cs: '5 Kč + 2 Kč + 1 Kč = 8 Kč', vi: '5 Kč + 2 Kč + 1 Kč = 8 Kč' },
    { cs: 'Mám 10 Kč, koupím lízátko za 6 Kč. Zbydou mi 4 Kč.', vi: 'Con có 10 Kč, mua kẹo mút giá 6 Kč. Con còn lại 4 Kč.' },
  ],
  terms: [
    { cs: 'koruna (Kč)', vi: 'đồng korun' },
    { cs: 'mince', vi: 'đồng xu' },
    { cs: 'stojí', vi: 'có giá' },
    { cs: 'zaplatit', vi: 'trả tiền' },
    { cs: 'zbyde / zbydou', vi: 'còn lại' },
    { cs: 'celkem', vi: 'tổng cộng' },
  ],
  parentTip:
    'Chơi trò „đi chợ“ ở nhà bằng xu thật: mẹ bán hàng, con trả tiền và tính tiền thừa. Nói giá bằng tiếng Séc: „stojí pět korun“.',
  gen(level, rnd): Exercise {
    if (level !== 'hard') {
      const pool = level === 'easy' ? [1, 2, 5] : [1, 2, 5, 10]
      const limit = level === 'easy' ? 10 : 20
      const values: number[] = []
      const n = int(rnd, 2, level === 'easy' ? 3 : 4)
      let guard = 0
      while (values.length < n && guard++ < 50) {
        const v = pick(rnd, pool)
        if (values.reduce((s, x) => s + x, 0) + v <= limit) values.push(v)
      }
      values.sort((a, b) => b - a)
      const sum = values.reduce((s, x) => s + x, 0)
      return {
        kind: 'input', skill: 'g1-coins',
        prompt: { cs: 'Kolik je to korun?', vi: 'Tất cả là bao nhiêu korun?' },
        visual: { type: 'coins', values },
        fields: [{ answer: String(sum), suffix: 'Kč' }],
        hint: { cs: 'Začni od největší mince a přičítej.', vi: 'Bắt đầu từ đồng xu lớn nhất rồi cộng dần.' },
        explain: { cs: `${values.join(' + ')} = ${sum} Kč`, vi: `${values.join(' + ')} = ${sum} Kč` },
      }
    }
    if (rnd() < 0.5) {
      const have = pick(rnd, [10, 20]), price = int(rnd, 2, have - 1)
      return {
        kind: 'input', skill: 'g1-money-change',
        prompt: {
          cs: `Máš ${have} Kč. Lízátko stojí ${price} Kč. Kolik ti zbyde?`,
          vi: `Con có ${have} Kč. Cây kẹo mút giá ${price} Kč. Con còn lại bao nhiêu tiền?`,
        },
        fields: [{ answer: String(have - price), suffix: 'Kč' }],
        hint: { cs: 'Peníze ubývají – budeš odčítat.', vi: 'Tiền bị bớt đi – con làm phép trừ.' },
        explain: { cs: `${have} − ${price} = ${have - price} Kč`, vi: `${have} − ${price} = ${have - price} Kč` },
      }
    }
    const a = int(rnd, 2, 9), b = int(rnd, 2, 20 - a)
    return {
      kind: 'input', skill: 'g1-money-total',
      prompt: {
        cs: `Rohlík stojí ${a} Kč a jogurt ${b} Kč. Kolik zaplatíš celkem?`,
        vi: `Bánh mì rohlík giá ${a} Kč, sữa chua giá ${b} Kč. Con phải trả tổng cộng bao nhiêu?`,
      },
      fields: [{ answer: String(a + b), suffix: 'Kč' }],
      hint: { cs: '„Celkem“ znamená sečíst.', vi: '„Celkem“ (tổng cộng) nghĩa là cộng lại.' },
      explain: { cs: `${a} + ${b} = ${a + b} Kč`, vi: `${a} + ${b} = ${a + b} Kč` },
    }
  },
}

export const grade1 = [addSub10, compare20, money]
