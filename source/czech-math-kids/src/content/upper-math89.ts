// Toán lớp 8 và 9 (2. stupeň) – bám dạng bài thi vào cấp 3 (přijímačky)
import type { Lesson } from '../types'
import { int, pick, shuffle , pl } from '../engine/util'
import { choice, frac, inp, mathLesson, nf, num, par, sg } from './upper-util'

const SUP: Record<string, string> = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }
const sup = (n: number) => String(n).split('').map((c) => SUP[c]).join('')
// hạng tử "kx" có dấu: term(3,'x',true) = "3x", term(-1,'x') = "− x" khi không đứng đầu
const term = (k: number, v: string, first = false) => {
  const body = `${Math.abs(k) === 1 && v ? '' : Math.abs(k)}${v}`
  if (first) return k < 0 ? `−${body}` : body
  return k < 0 ? ` − ${body}` : ` + ${body}`
}
const lin = (k: number, q: number, v = 'x') => (k ? term(k, v, true) + (q ? term(q, '') : '') : sg(q))
const TRIPLES: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [20, 21, 29]]
const PI = '3,14'

// ============================ LỚP 8 ============================
const pow = mathLesson({
  id: 'g8-pow', grade: 8, icon: '²',
  title: { cs: 'Mocniny a odmocniny', vi: 'Lũy thừa và căn bậc hai' },
  theory: [
    { cs: 'a² = a · a (druhá mocnina), a³ = a · a · a (třetí mocnina).', vi: 'a² = a · a (bình phương), a³ = a · a · a (lập phương).' },
    { cs: '√a je číslo, jehož druhá mocnina je a: √49 = 7.', vi: '√a là số mà bình phương lên bằng a: √49 = 7.' },
    { cs: 'Záporné číslo na sudou mocninu je kladné, na lichou záporné: (−2)³ = −8.', vi: 'Số âm mũ chẵn ra dương, mũ lẻ ra âm: (−2)³ = −8.' },
  ],
  terms: [{ cs: 'mocnina, mocnitel, základ', vi: 'lũy thừa, số mũ, cơ số' }, { cs: 'druhá odmocnina', vi: 'căn bậc hai' }, { cs: 'zápis a · 10ⁿ', vi: 'dạng a · 10ⁿ' }],
  remember: { cs: '11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225', vi: 'Thuộc bình phương từ 11 đến 20 giúp làm bài thi nhanh' },
  phrases: [{ cs: 'Kolik je třináct na druhou?', vi: '13 bình phương bằng bao nhiêu?' }],
  mistakes: ['Tính 3² = 6 (đúng là 9).', '−2² và (−2)² khác nhau: −4 và 4.'],
  parentTip: 'Cho con học thuộc bình phương 11–20, đề thi vào cấp 3 hay dùng.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 11, 25)
    return inp([a * a], 'g8-pow-sq', { cs: `${a}² = ?`, vi: `${a}² = ?` }, { cs: `${a}² = ${a} · ${a}`, vi: `${a}² = ${a} · ${a}` }, { cs: `${a} · ${a} = ${a * a}`, vi: `${a} · ${a} = ${a * a}` })
  }
  if (level === 'medium') {
    const a = rnd() < 0.7 ? int(rnd, 4, 25) : int(rnd, 3, 9) * 10
    return inp([a], 'g8-pow-sqrt', { cs: `√${nf(a * a)} = ?`, vi: `√${nf(a * a)} = ?` }, { cs: 'Které číslo na druhou dá toto číslo?', vi: 'Số nào bình phương lên bằng số này?' }, { cs: `${a}² = ${nf(a * a)}, proto √${nf(a * a)} = ${a}`, vi: `Vì ${a}² = ${nf(a * a)} nên √${nf(a * a)} = ${a}` })
  }
  const base = pick(rnd, [-5, -4, -3, -2, 2, 3, 4, 5, 10]), e = base === 10 ? int(rnd, 3, 6) : int(rnd, 2, Math.abs(base) <= 2 ? 6 : 4)
  const r = base ** e
  return inp([r], 'g8-pow-power', { cs: `${par(base)}${sup(e)} = ?`, vi: `${par(base)}${sup(e)} = ?` },
    { cs: base < 0 ? 'Sudý mocnitel → kladný výsledek, lichý → záporný.' : `Vynásob ${base} celkem ${e}krát.`, vi: base < 0 ? 'Số mũ chẵn → kết quả dương, lẻ → âm.' : `Nhân ${base} với chính nó ${e} lần.` },
    { cs: `${Array(e).fill(par(base)).join(' · ')} = ${sg(r)}`, vi: `${Array(e).fill(par(base)).join(' · ')} = ${sg(r)}` })
})

const pyth = mathLesson({
  id: 'g8-pyth', grade: 8, icon: '📐',
  title: { cs: 'Pythagorova věta', vi: 'Định lý Pi-ta-go' },
  theory: [
    { cs: 'V pravoúhlém trojúhelníku platí c² = a² + b² (c je přepona – nejdelší strana).', vi: 'Trong tam giác vuông: c² = a² + b² (c là cạnh huyền – cạnh dài nhất).' },
    { cs: 'Odvěsnu spočítáme: a² = c² − b².', vi: 'Tính cạnh góc vuông: a² = c² − b².' },
    { cs: 'Platí-li c² = a² + b², je trojúhelník pravoúhlý.', vi: 'Nếu c² = a² + b² thì tam giác là tam giác vuông.' },
  ],
  terms: [{ cs: 'přepona', vi: 'cạnh huyền' }, { cs: 'odvěsna', vi: 'cạnh góc vuông' }, { cs: 'pravoúhlý trojúhelník', vi: 'tam giác vuông' }],
  remember: { cs: 'c² = a² + b²', vi: 'c² = a² + b²' },
  phrases: [{ cs: 'Která strana je přepona?', vi: 'Cạnh nào là cạnh huyền?' }],
  mistakes: ['Tính cạnh góc vuông mà vẫn cộng (phải trừ).', 'Quên lấy căn ở bước cuối.'],
  parentTip: 'Bộ ba 3–4–5 và 5–12–13 xuất hiện rất nhiều trong đề thi.',
}, (level, rnd) => {
  const [a0, b0, c0] = pick(rnd, TRIPLES), k = a0 > 10 ? 1 : int(rnd, 1, 3)
  const [a, b, c] = [a0 * k, b0 * k, c0 * k]
  if (level === 'easy')
    return inp([c], 'g8-pyth-hyp', { cs: `Odvěsny pravoúhlého trojúhelníku měří ${a} cm a ${b} cm. Jak dlouhá je přepona?`, vi: `Hai cạnh góc vuông dài ${a} cm và ${b} cm. Cạnh huyền dài bao nhiêu?` },
      { cs: 'c² = a² + b²', vi: 'c² = a² + b²' }, { cs: `c² = ${a * a} + ${b * b} = ${c * c}, c = ${c} cm`, vi: `c² = ${a * a} + ${b * b} = ${c * c}, c = ${c} cm` }, {}, 'cm')
  if (level === 'medium')
    return inp([a], 'g8-pyth-leg', { cs: `Přepona měří ${c} cm, jedna odvěsna ${b} cm. Jak dlouhá je druhá odvěsna?`, vi: `Cạnh huyền ${c} cm, một cạnh góc vuông ${b} cm. Cạnh góc vuông còn lại dài bao nhiêu?` },
      { cs: 'a² = c² − b²', vi: 'a² = c² − b²' }, { cs: `a² = ${c * c} − ${b * b} = ${a * a}, a = ${a} cm`, vi: `a² = ${c * c} − ${b * b} = ${a * a}, a = ${a} cm` }, {}, 'cm')
  const cc = rnd() < 0.5 ? c : c + pick(rnd, [-1, 1])
  const ok = a * a + b * b === cc * cc
  return choice(rnd, ok ? 'ano' : 'ne', ['ano', 'ne'], 'g8-pyth-check', { cs: `Je trojúhelník se stranami ${a}, ${b} a ${cc} cm pravoúhlý?`, vi: `Tam giác có ba cạnh ${a}, ${b}, ${cc} cm có phải tam giác vuông không?` },
    { cs: 'Porovnej c² a a² + b².', vi: 'So sánh c² với a² + b².' },
    { cs: `${a}² + ${b}² = ${a * a + b * b}, ${cc}² = ${cc * cc} → ${ok ? 'ano' : 'ne'}`, vi: `${a}² + ${b}² = ${a * a + b * b}, ${cc}² = ${cc * cc} → ${ok ? 'có' : 'không'}` })
})

const expr = mathLesson({
  id: 'g8-expr', grade: 8, icon: '🔤',
  title: { cs: 'Výrazy a vzorce (a + b)²', vi: 'Biểu thức và hằng đẳng thức (a + b)²' },
  theory: [
    { cs: 'Sčítat lze jen stejné členy: 5a + 3a = 8a, ale 5a + 3b nesečteme.', vi: 'Chỉ cộng được các hạng tử đồng dạng: 5a + 3a = 8a, còn 5a + 3b thì không.' },
    { cs: '(a + b)² = a² + 2ab + b²,  (a − b)² = a² − 2ab + b².', vi: '(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b².' },
    { cs: '(a + b)(a − b) = a² − b².', vi: '(a + b)(a − b) = a² − b².' },
  ],
  terms: [{ cs: 'výraz, proměnná', vi: 'biểu thức, biến' }, { cs: 'člen, koeficient', vi: 'hạng tử, hệ số' }, { cs: 'roznásobit, vytknout', vi: 'nhân phá ngoặc, đặt nhân tử chung' }],
  remember: { cs: '(a + b)² = a² + 2ab + b²', vi: '(a + b)² = a² + 2ab + b²' },
  phrases: [{ cs: 'Dosaď za x.', vi: 'Thay x bằng số.' }],
  mistakes: ['(x + 3)² viết thành x² + 9 (thiếu 6x).'],
  parentTip: 'Ba hằng đẳng thức đầu giống Việt Nam – chỉ khác tên gọi bằng tiếng Séc.',
}, (level, rnd) => {
  if (level === 'easy') {
    const k = int(rnd, 2, 9) * (rnd() < 0.2 ? -1 : 1), q = int(rnd, -12, 12) || 4, x = int(rnd, -5, 9)
    const r = k * x + q
    return inp([r], 'g8-expr-value', { cs: `Urči hodnotu výrazu ${lin(k, q)} pro x = ${sg(x)}.`, vi: `Tính giá trị biểu thức ${lin(k, q)} khi x = ${sg(x)}.` },
      { cs: 'Dosaď číslo za x (do závorky, je-li záporné).', vi: 'Thay x bằng số (số âm thì đặt trong ngoặc).' },
      { cs: `${k} · ${par(x)} ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${sg(r)}`, vi: `${k} · ${par(x)} ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${sg(r)}` })
  }
  if (level === 'medium') {
    const a = int(rnd, 2, 9), b = int(rnd, 1, 9), c = int(rnd, 1, 8), d = int(rnd, 1, 9)
    const sx = a - c, sy = b + d * (rnd() < 0.5 ? 1 : -1)
    const dd = sy - b
    return inp([sx, sy], 'g8-expr-like', { cs: `Zjednoduš: ${a}x + ${b}y − ${c}x ${dd < 0 ? '−' : '+'} ${Math.abs(dd)}y = ☐x + ☐y`, vi: `Thu gọn: ${a}x + ${b}y − ${c}x ${dd < 0 ? '−' : '+'} ${Math.abs(dd)}y = ☐x + ☐y` },
      { cs: 'Sečti zvlášť členy s x a zvlášť s y.', vi: 'Cộng riêng các hạng tử chứa x và chứa y.' },
      { cs: `x: ${a} − ${c} = ${sg(sx)}, y: ${b} ${dd < 0 ? '−' : '+'} ${Math.abs(dd)} = ${sg(sy)}`, vi: `x: ${a} − ${c} = ${sg(sx)}, y: ${b} ${dd < 0 ? '−' : '+'} ${Math.abs(dd)} = ${sg(sy)}` }, {}, undefined,
      [{ cs: 'u x', vi: 'hệ số x' }, { cs: 'u y', vi: 'hệ số y' }])
  }
  const b = int(rnd, 1, 9), t = int(rnd, 0, 2)
  if (t === 2)
    return inp([b * b], 'g8-expr-diff', { cs: `Roznásob: (x + ${b})(x − ${b}) = x² − ☐`, vi: `Nhân phá ngoặc: (x + ${b})(x − ${b}) = x² − ☐` },
      { cs: '(a + b)(a − b) = a² − b²', vi: '(a + b)(a − b) = a² − b²' }, { cs: `(x + ${b})(x − ${b}) = x² − ${b * b}`, vi: `(x + ${b})(x − ${b}) = x² − ${b * b}` })
  const s = t === 0 ? '+' : '−'
  return inp([2 * b, b * b], 'g8-expr-square', { cs: `Roznásob: (x ${s} ${b})² = x² ${s} ☐x + ☐`, vi: `Khai triển: (x ${s} ${b})² = x² ${s} ☐x + ☐` },
    { cs: `(a ${s} b)² = a² ${s} 2ab + b²`, vi: `(a ${s} b)² = a² ${s} 2ab + b²` },
    { cs: `(x ${s} ${b})² = x² ${s} ${2 * b}x + ${b * b}`, vi: `(x ${s} ${b})² = x² ${s} ${2 * b}x + ${b * b}` }, {}, undefined, [{ cs: 'u x', vi: 'hệ số của x' }, { cs: 'číslo', vi: 'số hạng tự do' }])
})

const eq = mathLesson({
  id: 'g8-eq', grade: 8, icon: '⚖️',
  title: { cs: 'Lineární rovnice', vi: 'Phương trình bậc nhất' },
  theory: [
    { cs: 'Rovnice je jako váha: co uděláme na jedné straně, uděláme i na druhé.', vi: 'Phương trình như cái cân: làm gì ở vế này thì làm y vậy ở vế kia.' },
    { cs: 'Členy s x převedeme na jednu stranu, čísla na druhou (se změnou znaménka).', vi: 'Chuyển các hạng tử chứa x sang một vế, số sang vế kia (đổi dấu).' },
    { cs: 'Na konci uděláme zkoušku – dosadíme výsledek.', vi: 'Cuối cùng thử lại – thay nghiệm vào phương trình.' },
  ],
  terms: [{ cs: 'rovnice, neznámá', vi: 'phương trình, ẩn' }, { cs: 'kořen rovnice', vi: 'nghiệm' }, { cs: 'zkouška', vi: 'thử lại' }, { cs: 'levá / pravá strana', vi: 'vế trái / vế phải' }],
  remember: { cs: 'Převádíme na druhou stranu → měníme znaménko.', vi: 'Chuyển vế → đổi dấu.' },
  phrases: [{ cs: 'Udělej zkoušku.', vi: 'Thử lại đi.' }],
  mistakes: ['Chuyển vế quên đổi dấu.', 'Nhân phá ngoặc quên nhân số hạng thứ hai.'],
  parentTip: 'Giống phương trình ở Việt Nam. Ở Séc bắt buộc viết „Zkouška“ (thử lại) – nhắc con.',
}, (level, rnd) => {
  const x = int(rnd, -9, 12) || 3
  if (level === 'easy') {
    if (rnd() < 0.5) {
      const a = int(rnd, -15, 20) || 7
      return inp([x], 'g8-eq-add', { cs: `Vyřeš rovnici: x ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${sg(x + a)}`, vi: `Giải phương trình: x ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${sg(x + a)}` },
        { cs: `Převeď ${sg(a)} na druhou stranu.`, vi: `Chuyển ${sg(a)} sang vế phải.` }, { cs: `x = ${sg(x + a)} ${a < 0 ? '+' : '−'} ${Math.abs(a)}, x = ${sg(x)}`, vi: `x = ${sg(x + a)} ${a < 0 ? '+' : '−'} ${Math.abs(a)}, x = ${sg(x)}` })
    }
    const a = int(rnd, 2, 12)
    return inp([x], 'g8-eq-mul', { cs: `Vyřeš rovnici: ${a}x = ${sg(a * x)}`, vi: `Giải phương trình: ${a}x = ${sg(a * x)}` },
      { cs: `Vyděl obě strany číslem ${a}.`, vi: `Chia hai vế cho ${a}.` }, { cs: `x = ${sg(a * x)} : ${a}, x = ${sg(x)}`, vi: `x = ${sg(a * x)} : ${a}, x = ${sg(x)}` })
  }
  if (level === 'medium') {
    const a = int(rnd, 2, 9), b = int(rnd, -20, 20) || 5, c = a * x + b
    return inp([x], 'g8-eq-two', { cs: `Vyřeš rovnici: ${lin(a, b)} = ${sg(c)}`, vi: `Giải phương trình: ${lin(a, b)} = ${sg(c)}` },
      { cs: 'Nejdřív převeď číslo, potom vyděl.', vi: 'Chuyển số sang vế phải trước, rồi chia.' },
      { cs: `${a}x = ${sg(c)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${sg(a * x)}, x = ${sg(x)}`, vi: `${a}x = ${sg(c - b)}, x = ${sg(c - b)} : ${a}, x = ${sg(x)}` })
  }
  let a = 0, c = 0
  while (a === c) { a = int(rnd, 2, 6); c = int(rnd, 1, 7) }
  const b = int(rnd, -6, 6) || 2, d = a * (x + b) - c * x
  return inp([x], 'g8-eq-brackets', { cs: `Vyřeš rovnici: ${a}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${lin(c, d)}`, vi: `Giải phương trình: ${a}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${lin(c, d)}` },
    { cs: 'Roznásob závorku, x na jednu stranu, čísla na druhou.', vi: 'Nhân phá ngoặc, đưa x về một vế, số về vế kia.' },
    { cs: `${lin(a, a * b)} = ${lin(c, d)} → ${sg(a - c)}x = ${sg(d - a * b)} → x = ${sg(x)}`, vi: `${lin(a, a * b)} = ${lin(c, d)} → ${sg(a - c)}x = ${sg(d - a * b)} → x = ${sg(x)}` })
})

const circle = mathLesson({
  id: 'g8-circle', grade: 8, icon: '⭕',
  title: { cs: 'Kruh a kružnice', vi: 'Hình tròn và đường tròn' },
  theory: [
    { cs: 'Obvod kruhu o = 2 · π · r = π · d.', vi: 'Chu vi hình tròn C = 2 · π · r = π · d.' },
    { cs: 'Obsah kruhu S = π · r².', vi: 'Diện tích hình tròn S = π · r².' },
    { cs: `Ve škole počítáme π ≐ ${PI}.`, vi: `Ở trường lấy π ≐ ${PI}.` },
  ],
  terms: [{ cs: 'poloměr r, průměr d', vi: 'bán kính r, đường kính d' }, { cs: 'kružnice, kruh', vi: 'đường tròn, hình tròn' }, { cs: 'Ludolfovo číslo π', vi: 'số pi' }],
  remember: { cs: `o = 2πr · S = πr² · π ≐ ${PI}`, vi: `C = 2πr · S = πr² · π ≐ ${PI}` },
  phrases: [{ cs: 'Je to poloměr, nebo průměr?', vi: 'Đây là bán kính hay đường kính?' }],
  mistakes: ['Đề cho đường kính mà dùng luôn làm bán kính.'],
  parentTip: 'Đáp án là số thập phân có dấu phẩy, ví dụ 31,4.',
}, (level, rnd) => {
  const r = int(rnd, 1, 20)
  if (level === 'easy') {
    const useD = rnd() < 0.4, o = (628 * r) / 100
    return inp([o], 'g8-circle-perim', { cs: useD ? `Kruh má průměr ${2 * r} cm. Vypočítej obvod (π ≐ ${PI}).` : `Kruh má poloměr ${r} cm. Vypočítej obvod (π ≐ ${PI}).`, vi: useD ? `Hình tròn đường kính ${2 * r} cm. Tính chu vi (π ≐ ${PI}).` : `Hình tròn bán kính ${r} cm. Tính chu vi (π ≐ ${PI}).` },
      { cs: 'o = 2 · π · r', vi: 'C = 2 · π · r' }, { cs: `o = 2 · ${PI} · ${r} = ${num(o)} cm`, vi: `C = 2 · ${PI} · ${r} = ${num(o)} cm` }, {}, 'cm')
  }
  if (level === 'medium') {
    const s = (314 * r * r) / 100
    return inp([s], 'g8-circle-area', { cs: `Kruh má poloměr ${r} cm. Vypočítej obsah (π ≐ ${PI}).`, vi: `Hình tròn bán kính ${r} cm. Tính diện tích (π ≐ ${PI}).` },
      { cs: 'S = π · r²', vi: 'S = π · r²' }, { cs: `S = ${PI} · ${r}² = ${PI} · ${r * r} = ${num(s)} cm²`, vi: `S = ${PI} · ${r * r} = ${num(s)} cm²` }, {}, 'cm²')
  }
  const o = (628 * r) / 100
  return inp([r], 'g8-circle-radius', { cs: `Obvod kruhu je ${num(o)} cm. Jaký je poloměr (π ≐ ${PI})?`, vi: `Chu vi hình tròn là ${num(o)} cm. Bán kính bằng bao nhiêu (π ≐ ${PI})?` },
    { cs: 'r = o : (2 · π)', vi: 'r = C : (2 · π)' }, { cs: `r = ${num(o)} : 6,28 = ${r} cm`, vi: `r = ${num(o)} : 6,28 = ${r} cm` }, {}, 'cm')
})

const cyl = mathLesson({
  id: 'g8-cyl', grade: 8, icon: '🥫',
  title: { cs: 'Válec', vi: 'Hình trụ' },
  theory: [
    { cs: 'Objem válce V = π · r² · v.', vi: 'Thể tích hình trụ V = π · r² · h.' },
    { cs: 'Povrch S = 2 · π · r² + 2 · π · r · v = 2πr(r + v).', vi: 'Diện tích toàn phần S = 2πr² + 2πrh = 2πr(r + h).' },
    { cs: '1 dm³ = 1 litr.', vi: '1 dm³ = 1 lít.' },
  ],
  terms: [{ cs: 'válec, podstava, plášť', vi: 'hình trụ, đáy, mặt xung quanh' }, { cs: 'výška válce', vi: 'chiều cao hình trụ' }],
  remember: { cs: 'V = π r² v', vi: 'V = π r² h' },
  phrases: [{ cs: 'Kolik litrů se vejde do hrnce?', vi: 'Nồi này chứa được bao nhiêu lít?' }],
  mistakes: ['Quên bình phương bán kính.', 'Đổi dm³ sang lít sai.'],
  parentTip: 'Đo cái nồi hoặc lon nước ngọt rồi tính thể tích – rất trực quan.',
}, (level, rnd) => {
  const r = int(rnd, 1, 10), v = int(rnd, 2, 20)
  if (level === 'easy') {
    const V = (314 * r * r * v) / 100
    return inp([V], 'g8-cyl-vol', { cs: `Válec má poloměr podstavy ${r} cm a výšku ${v} cm. Vypočítej objem (π ≐ ${PI}).`, vi: `Hình trụ bán kính đáy ${r} cm, chiều cao ${v} cm. Tính thể tích (π ≐ ${PI}).` },
      { cs: 'V = π · r² · v', vi: 'V = π · r² · h' }, { cs: `V = ${PI} · ${r * r} · ${v} = ${num(V)} cm³`, vi: `V = ${PI} · ${r * r} · ${v} = ${num(V)} cm³` }, {}, 'cm³')
  }
  if (level === 'medium') {
    const S = (628 * r * (r + v)) / 100
    return inp([S], 'g8-cyl-surf', { cs: `Válec má poloměr ${r} cm a výšku ${v} cm. Vypočítej povrch (π ≐ ${PI}).`, vi: `Hình trụ bán kính ${r} cm, chiều cao ${v} cm. Tính diện tích toàn phần (π ≐ ${PI}).` },
      { cs: 'S = 2 · π · r · (r + v)', vi: 'S = 2 · π · r · (r + h)' }, { cs: `S = 2 · ${PI} · ${r} · ${r + v} = ${num(S)} cm²`, vi: `S = 2 · ${PI} · ${r} · ${r + v} = ${num(S)} cm²` }, {}, 'cm²')
  }
  const V = (314 * r * r * v) / 100
  return inp([V], 'g8-cyl-litres', { cs: `Sud tvaru válce má poloměr ${r} dm a výšku ${v} dm. Kolik litrů vody se do něj vejde (π ≐ ${PI})?`, vi: `Thùng hình trụ bán kính ${r} dm, cao ${v} dm. Chứa được bao nhiêu lít nước (π ≐ ${PI})?` },
    { cs: 'Spočítej objem v dm³, 1 dm³ = 1 l.', vi: 'Tính thể tích bằng dm³, 1 dm³ = 1 lít.' }, { cs: `V = ${PI} · ${r * r} · ${v} = ${num(V)} dm³ = ${num(V)} l`, vi: `V = ${PI} · ${r * r} · ${v} = ${num(V)} dm³ = ${num(V)} lít` }, {}, 'l')
})

const stats = mathLesson({
  id: 'g8-stats', grade: 8, icon: '📊',
  title: { cs: 'Statistika: průměr, medián, modus', vi: 'Thống kê: trung bình cộng, trung vị, mốt' },
  theory: [
    { cs: 'Aritmetický průměr = součet hodnot : počet hodnot.', vi: 'Trung bình cộng = tổng các giá trị : số giá trị.' },
    { cs: 'Medián je prostřední hodnota po seřazení podle velikosti.', vi: 'Trung vị là giá trị ở giữa sau khi sắp xếp từ nhỏ đến lớn.' },
    { cs: 'Modus je hodnota, která se vyskytuje nejčastěji.', vi: 'Mốt là giá trị xuất hiện nhiều lần nhất.' },
  ],
  terms: [{ cs: 'průměr', vi: 'trung bình cộng' }, { cs: 'medián', vi: 'trung vị' }, { cs: 'modus', vi: 'mốt' }, { cs: 'četnost', vi: 'tần số' }],
  remember: { cs: 'Medián: nejdřív seřadit!', vi: 'Trung vị: phải sắp xếp trước!' },
  phrases: [{ cs: 'Seřaď čísla od nejmenšího.', vi: 'Xếp các số từ nhỏ đến lớn.' }],
  mistakes: ['Tìm trung vị mà không sắp xếp dãy số trước.'],
  parentTip: 'Lấy điểm số (známky) của con trong học kỳ để tính trung bình – ở Séc điểm 1 là giỏi nhất.',
}, (level, rnd) => {
  if (level === 'easy') {
    const n = int(rnd, 4, 6), avg = int(rnd, 3, 30)
    const xs = Array.from({ length: n - 1 }, () => avg + int(rnd, -5, 5))
    xs.push(avg * n - xs.reduce((s, x) => s + x, 0))
    if (xs.some((x) => x < 0)) return inp([avg * n / n], 'g8-stats-mean', { cs: `Urči průměr čísel ${Array(n).fill(avg).join(', ')}.`, vi: `Tính trung bình cộng của ${Array(n).fill(avg).join(', ')}.` }, { cs: 'Sečti a vyděl počtem.', vi: 'Cộng lại rồi chia cho số các số.' }, { cs: `${avg * n} : ${n} = ${avg}`, vi: `${avg * n} : ${n} = ${avg}` })
    const sh = shuffle(rnd, xs)
    return inp([avg], 'g8-stats-mean', { cs: `Urči aritmetický průměr čísel ${sh.join(', ')}.`, vi: `Tính trung bình cộng của các số ${sh.join(', ')}.` },
      { cs: 'Sečti všechna čísla a vyděl jejich počtem.', vi: 'Cộng tất cả rồi chia cho số các số.' },
      { cs: `(${sh.join(' + ')}) : ${n} = ${avg * n} : ${n} = ${avg}`, vi: `(${sh.join(' + ')}) : ${n} = ${avg * n} : ${n} = ${avg}` })
  }
  if (level === 'medium') {
    const n = pick(rnd, [5, 7, 9]), xs = Array.from({ length: n }, () => int(rnd, 1, 40))
    const s = [...xs].sort((a, b) => a - b), med = s[(n - 1) / 2]
    return inp([med], 'g8-stats-median', { cs: `Urči medián čísel ${xs.join(', ')}.`, vi: `Tìm trung vị của các số ${xs.join(', ')}.` },
      { cs: 'Seřaď čísla a najdi prostřední.', vi: 'Sắp xếp rồi tìm số ở chính giữa.' },
      { cs: `Seřazeno: ${s.join(', ')} → medián ${med}`, vi: `Sau khi xếp: ${s.join(', ')} → trung vị ${med}` })
  }
  const vals = shuffle(rnd, [1, 2, 3, 4, 5]).slice(0, 4), mode = vals[0]
  const xs = shuffle(rnd, [mode, mode, mode, vals[1], vals[1], vals[2], vals[3]])
  return choice(rnd, String(mode), vals.slice(1).map(String), 'g8-stats-mode', { cs: `Známky ve třídě: ${xs.join(', ')}. Který je modus?`, vi: `Điểm của cả lớp: ${xs.join(', ')}. Mốt là điểm nào?` },
    { cs: 'Která známka je tam nejčastěji?', vi: 'Điểm nào xuất hiện nhiều lần nhất?' },
    { cs: `Známka ${mode} je tam třikrát – nejčastěji.`, vi: `Điểm ${mode} xuất hiện 3 lần – nhiều nhất.` })
})

// ============================ LỚP 9 ============================
const sys = mathLesson({
  id: 'g9-sys', grade: 9, icon: '🧩',
  title: { cs: 'Soustavy dvou rovnic', vi: 'Hệ hai phương trình bậc nhất hai ẩn' },
  theory: [
    { cs: 'Dosazovací metoda: z jedné rovnice vyjádříme x a dosadíme do druhé.', vi: 'Phương pháp thế: rút x từ một phương trình rồi thế vào phương trình kia.' },
    { cs: 'Sčítací metoda: rovnice vynásobíme tak, aby se po sečtení jedna neznámá odečetla.', vi: 'Phương pháp cộng: nhân các phương trình sao cho cộng lại thì một ẩn bị triệt tiêu.' },
    { cs: 'Výsledek je dvojice [x; y]. Uděláme zkoušku v obou rovnicích.', vi: 'Nghiệm là cặp [x; y]. Thử lại ở cả hai phương trình.' },
  ],
  terms: [{ cs: 'soustava rovnic', vi: 'hệ phương trình' }, { cs: 'dosazovací metoda', vi: 'phương pháp thế' }, { cs: 'sčítací metoda', vi: 'phương pháp cộng đại số' }],
  remember: { cs: 'Zkouška v OBOU rovnicích.', vi: 'Thử lại ở CẢ HAI phương trình.' },
  phrases: [{ cs: 'Vyjádři x z první rovnice.', vi: 'Rút x từ phương trình thứ nhất.' }],
  mistakes: ['Chỉ thử lại một phương trình.'],
  parentTip: 'Cách giải giống Việt Nam; người Séc viết nghiệm dạng [x; y].',
}, (level, rnd) => {
  const x = int(rnd, -5, 9), y = int(rnd, -5, 9)
  let a1 = 1, b1 = 1, a2 = 1, b2 = -1
  if (level !== 'easy') {
    do {
      a1 = int(rnd, 1, level === 'hard' ? 6 : 3); b1 = int(rnd, -5, 5) || 1; a2 = int(rnd, 1, level === 'hard' ? 6 : 3); b2 = int(rnd, -5, 5) || -1
    } while (a1 * b2 - a2 * b1 === 0)
  }
  const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y
  const e = (a: number, b: number, c: number) => `${term(a, 'x', true)}${term(b, 'y')} = ${sg(c)}`
  return inp([x, y], `g9-sys-${level}`, { cs: `Vyřeš soustavu: ${e(a1, b1, c1)}; ${e(a2, b2, c2)}`, vi: `Giải hệ: ${e(a1, b1, c1)}; ${e(a2, b2, c2)}` },
    { cs: level === 'easy' ? 'Sečti obě rovnice – y se odečte.' : 'Použij dosazovací nebo sčítací metodu.', vi: level === 'easy' ? 'Cộng hai phương trình – y bị triệt tiêu.' : 'Dùng phương pháp thế hoặc cộng.' },
    { cs: `x = ${sg(x)}, y = ${sg(y)}. Zkouška: ${a1} · ${par(x)} + ${par(b1)} · ${par(y)} = ${sg(c1)}`, vi: `x = ${sg(x)}, y = ${sg(y)}. Thử lại: ${a1} · ${par(x)} + ${par(b1)} · ${par(y)} = ${sg(c1)}` }, {}, undefined,
    [{ cs: 'x =', vi: 'x =' }, { cs: 'y =', vi: 'y =' }])
})

const func = mathLesson({
  id: 'g9-func', grade: 9, icon: '📈',
  title: { cs: 'Lineární funkce', vi: 'Hàm số bậc nhất' },
  theory: [
    { cs: 'Lineární funkce y = kx + q. Grafem je přímka.', vi: 'Hàm số bậc nhất y = kx + q. Đồ thị là một đường thẳng.' },
    { cs: 'k > 0 → funkce je rostoucí, k < 0 → klesající.', vi: 'k > 0 → hàm đồng biến (tăng), k < 0 → nghịch biến (giảm).' },
    { cs: 'Graf protíná osu y v bodě [0; q], osu x tam, kde y = 0.', vi: 'Đồ thị cắt trục y tại [0; q], cắt trục x tại điểm có y = 0.' },
  ],
  terms: [{ cs: 'rostoucí, klesající', vi: 'đồng biến, nghịch biến' }, { cs: 'průsečík s osou', vi: 'giao điểm với trục' }, { cs: 'směrnice k', vi: 'hệ số góc k' }],
  remember: { cs: 'y = kx + q', vi: 'y = kx + q' },
  phrases: [{ cs: 'Dosaď x do předpisu funkce.', vi: 'Thay x vào công thức hàm số.' }],
  mistakes: ['Nhầm giao điểm với trục x và trục y.'],
  parentTip: 'Người Séc viết tọa độ điểm trong ngoặc vuông: [2; 5].',
}, (level, rnd) => {
  const k = (int(rnd, 1, 5)) * (rnd() < 0.4 ? -1 : 1), q = int(rnd, -9, 9)
  if (level === 'easy') {
    if (rnd() < 0.4)
      return choice(rnd, k > 0 ? 'rostoucí' : 'klesající', ['rostoucí', 'klesající'], 'g9-func-mono', { cs: `Je funkce y = ${lin(k, q)} rostoucí, nebo klesající?`, vi: `Hàm số y = ${lin(k, q)} đồng biến hay nghịch biến?` },
        { cs: 'Podívej se na znaménko čísla u x.', vi: 'Xem dấu của hệ số k (số đứng trước x).' }, { cs: `k = ${sg(k)} ${k > 0 ? '> 0 → rostoucí' : '< 0 → klesající'}`, vi: `k = ${sg(k)} ${k > 0 ? '> 0 → đồng biến' : '< 0 → nghịch biến'}` })
    const x = int(rnd, -5, 6)
    return inp([k * x + q], 'g9-func-value', { cs: `Funkce y = ${lin(k, q)}. Urči y pro x = ${sg(x)}.`, vi: `Cho hàm số y = ${lin(k, q)}. Tính y khi x = ${sg(x)}.` },
      { cs: 'Dosaď x do předpisu.', vi: 'Thay x vào công thức.' }, { cs: `y = ${k} · ${par(x)} ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${sg(k * x + q)}`, vi: `y = ${k} · ${par(x)} ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${sg(k * x + q)}` })
  }
  if (level === 'medium') {
    if (rnd() < 0.5)
      return inp([q], 'g9-func-yaxis', { cs: `Ve kterém bodě [0; y] protíná graf funkce y = ${lin(k, q)} osu y? Napiš y.`, vi: `Đồ thị hàm số y = ${lin(k, q)} cắt trục y tại điểm [0; y]. Tìm y.` },
        { cs: 'Dosaď x = 0.', vi: 'Thay x = 0.' }, { cs: `x = 0 → y = ${sg(q)}`, vi: `x = 0 → y = ${sg(q)}` })
    const x0 = int(rnd, -6, 6), qq = -k * x0
    return inp([x0], 'g9-func-xaxis', { cs: `Ve kterém bodě [x; 0] protíná graf funkce y = ${lin(k, qq)} osu x? Napiš x.`, vi: `Đồ thị hàm số y = ${lin(k, qq)} cắt trục x tại điểm [x; 0]. Tìm x.` },
      { cs: 'Polož y = 0 a vyřeš rovnici.', vi: 'Cho y = 0 rồi giải phương trình.' }, { cs: `0 = ${lin(k, qq)} → x = ${sg(x0)}`, vi: `0 = ${lin(k, qq)} → x = ${sg(x0)}` })
  }
  const x1 = int(rnd, -4, 3), x2 = x1 + int(rnd, 1, 4)
  const y1 = k * x1 + q, y2 = k * x2 + q
  return inp([k], 'g9-func-slope', { cs: `Přímka prochází body [${sg(x1)}; ${sg(y1)}] a [${sg(x2)}; ${sg(y2)}]. Urči k v předpisu y = kx + q.`, vi: `Đường thẳng đi qua [${sg(x1)}; ${sg(y1)}] và [${sg(x2)}; ${sg(y2)}]. Tìm k trong y = kx + q.` },
    { cs: 'k = (y₂ − y₁) : (x₂ − x₁)', vi: 'k = (y₂ − y₁) : (x₂ − x₁)' }, { cs: `k = (${sg(y2)} − ${par(y1)}) : (${sg(x2)} − ${par(x1)}) = ${sg(y2 - y1)} : ${x2 - x1} = ${sg(k)}`, vi: `k = ${sg(y2 - y1)} : ${x2 - x1} = ${sg(k)}` })
})

const sim = mathLesson({
  id: 'g9-sim', grade: 9, icon: '🔍',
  title: { cs: 'Podobnost trojúhelníků', vi: 'Tam giác đồng dạng' },
  theory: [
    { cs: 'Podobné trojúhelníky mají stejné úhly a strany v poměru k (poměr podobnosti).', vi: 'Hai tam giác đồng dạng có các góc bằng nhau và các cạnh tỉ lệ theo hệ số k.' },
    { cs: 'a′ = k · a, b′ = k · b, c′ = k · c.', vi: "a′ = k · a, b′ = k · b, c′ = k · c." },
    { cs: 'Obsahy podobných útvarů jsou v poměru k².', vi: 'Diện tích hai hình đồng dạng tỉ lệ theo k².' },
  ],
  terms: [{ cs: 'podobnost', vi: 'đồng dạng' }, { cs: 'poměr podobnosti k', vi: 'tỉ số đồng dạng k' }, { cs: 'věta uu, sss, sus', vi: 'trường hợp g-g, c-c-c, c-g-c' }],
  remember: { cs: 'strany · k · obsah · k²', vi: 'cạnh nhân k · diện tích nhân k²' },
  phrases: [{ cs: 'Které strany si odpovídají?', vi: 'Cạnh nào tương ứng với cạnh nào?' }],
  mistakes: ['Diện tích cũng nhân k (đúng phải nhân k²).'],
  parentTip: 'Bóng cây và bóng người lúc nắng là ví dụ đồng dạng ngoài đời.',
}, (level, rnd) => {
  const k = pick(rnd, [2, 3, 4, 1.5, 2.5, 0.5]), a = 2 * int(rnd, 2, 9), b = 2 * int(rnd, 2, 9)
  if (level === 'easy')
    return inp([k * b], 'g9-sim-side', { cs: `△ABC ~ △A′B′C′ s poměrem k = ${num(k)}. Strana b = ${b} cm. Jak dlouhá je b′?`, vi: `△ABC đồng dạng △A′B′C′ với k = ${num(k)}. Cạnh b = ${b} cm. Tính b′.` },
      { cs: "b′ = k · b", vi: "b′ = k · b" }, { cs: `b′ = ${num(k)} · ${b} = ${num(k * b)} cm`, vi: `b′ = ${num(k)} · ${b} = ${num(k * b)} cm` }, {}, 'cm')
  if (level === 'medium')
    return inp([k * b], 'g9-sim-find', { cs: `Trojúhelníky jsou podobné. a = ${a} cm, a′ = ${num(k * a)} cm, b = ${b} cm. Urči b′.`, vi: `Hai tam giác đồng dạng. a = ${a} cm, a′ = ${num(k * a)} cm, b = ${b} cm. Tính b′.` },
      { cs: "Nejdřív k = a′ : a.", vi: "Tính k = a′ : a trước." }, { cs: `k = ${num(k * a)} : ${a} = ${num(k)}, b′ = ${num(k)} · ${b} = ${num(k * b)} cm`, vi: `k = ${num(k)}, b′ = ${num(k)} · ${b} = ${num(k * b)} cm` }, {}, 'cm')
  const kk = int(rnd, 2, 5), s = int(rnd, 2, 20)
  return inp([kk * kk * s], 'g9-sim-area', { cs: `Poměr podobnosti dvou trojúhelníků je k = ${kk}. Menší má obsah ${s} cm². Jaký obsah má větší?`, vi: `Hai tam giác đồng dạng với k = ${kk}. Tam giác nhỏ có diện tích ${s} cm². Diện tích tam giác lớn là bao nhiêu?` },
    { cs: 'Obsahy jsou v poměru k².', vi: 'Diện tích tỉ lệ theo k².' }, { cs: `${s} · ${kk}² = ${s} · ${kk * kk} = ${kk * kk * s} cm²`, vi: `${s} · ${kk * kk} = ${kk * kk * s} cm²` }, {}, 'cm²')
})

const solids = mathLesson({
  id: 'g9-solids', grade: 9, icon: '🍦',
  title: { cs: 'Jehlan, kužel, koule', vi: 'Hình chóp, hình nón, hình cầu' },
  theory: [
    { cs: 'Jehlan: V = S_p · v : 3.', vi: 'Hình chóp: V = S_đáy · h : 3.' },
    { cs: 'Kužel: V = π · r² · v : 3.', vi: 'Hình nón: V = π · r² · h : 3.' },
    { cs: 'Koule: V = 4/3 · π · r³,  S = 4 · π · r².', vi: 'Hình cầu: V = 4/3 · π · r³, S = 4 · π · r².' },
  ],
  terms: [{ cs: 'jehlan', vi: 'hình chóp' }, { cs: 'kužel', vi: 'hình nón' }, { cs: 'koule', vi: 'hình cầu' }],
  remember: { cs: 'jehlan a kužel = třetina hranolu a válce', vi: 'chóp và nón = 1/3 lăng trụ và trụ cùng đáy, cùng chiều cao' },
  phrases: [{ cs: 'Nezapomeň dělit třemi.', vi: 'Đừng quên chia 3.' }],
  mistakes: ['Hình chóp, hình nón quên chia 3.'],
  parentTip: 'Kem ốc quế là hình nón, quả bóng là hình cầu – ví dụ dễ nhớ.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 2, 12), v = 3 * int(rnd, 1, 8)
    return inp([(a * a * v) / 3], 'g9-solids-pyr', { cs: `Pravidelný čtyřboký jehlan má podstavnou hranu ${a} cm a výšku ${v} cm. Vypočítej objem.`, vi: `Hình chóp tứ giác đều cạnh đáy ${a} cm, chiều cao ${v} cm. Tính thể tích.` },
      { cs: 'V = a · a · v : 3', vi: 'V = a · a · h : 3' }, { cs: `V = ${a * a} · ${v} : 3 = ${(a * a * v) / 3} cm³`, vi: `V = ${a * a} · ${v} : 3 = ${(a * a * v) / 3} cm³` }, {}, 'cm³')
  }
  if (level === 'medium') {
    const r = int(rnd, 1, 10), v = 3 * int(rnd, 1, 6), V = (314 * r * r * (v / 3)) / 100
    return inp([V], 'g9-solids-cone', { cs: `Kužel má poloměr ${r} cm a výšku ${v} cm. Vypočítej objem (π ≐ ${PI}).`, vi: `Hình nón bán kính ${r} cm, chiều cao ${v} cm. Tính thể tích (π ≐ ${PI}).` },
      { cs: 'V = π · r² · v : 3', vi: 'V = π · r² · h : 3' }, { cs: `V = ${PI} · ${r * r} · ${v} : 3 = ${num(V)} cm³`, vi: `V = ${PI} · ${r * r} · ${v} : 3 = ${num(V)} cm³` }, {}, 'cm³')
  }
  const r = 3 * int(rnd, 1, 4), V = (4 * 314 * r * r * r) / 300
  return inp([V], 'g9-solids-sphere', { cs: `Koule má poloměr ${r} cm. Vypočítej objem (π ≐ ${PI}).`, vi: `Hình cầu bán kính ${r} cm. Tính thể tích (π ≐ ${PI}).` },
    { cs: 'V = 4/3 · π · r³', vi: 'V = 4/3 · π · r³' }, { cs: `V = 4 · ${PI} · ${r ** 3} : 3 = ${num(V)} cm³`, vi: `V = 4 · ${PI} · ${r ** 3} : 3 = ${num(V)} cm³` }, {}, 'cm³')
})

const fin = mathLesson({
  id: 'g9-fin', grade: 9, icon: '🏦',
  title: { cs: 'Finanční matematika: úrok', vi: 'Toán tài chính: lãi suất' },
  theory: [
    { cs: 'Úrok = jistina · úroková míra : 100 (za 1 rok).', vi: 'Tiền lãi = tiền gốc · lãi suất : 100 (cho 1 năm).' },
    { cs: 'Z úroku z vkladu se platí daň 15 %.', vi: 'Tiền lãi tiết kiệm ở Séc bị đánh thuế 15 %.' },
    { cs: 'Jednoduché úročení: úrok je každý rok stejný.', vi: 'Lãi đơn: tiền lãi mỗi năm như nhau.' },
  ],
  terms: [{ cs: 'jistina', vi: 'tiền gốc' }, { cs: 'úrok, úroková míra (p. a.)', vi: 'tiền lãi, lãi suất (một năm)' }, { cs: 'daň z úroku', vi: 'thuế trên tiền lãi' }, { cs: 'vklad, úvěr', vi: 'tiền gửi, khoản vay' }],
  remember: { cs: 'čistý úrok = 85 % úroku', vi: 'lãi thực nhận = 85 % tiền lãi' },
  phrases: [{ cs: 'Kolik dostaneš po zdanění?', vi: 'Sau thuế con nhận được bao nhiêu?' }],
  mistakes: ['Quên trừ thuế 15 %.'],
  parentTip: 'Bài này rất thực tế: cùng con xem lãi suất tiết kiệm của ngân hàng Séc.',
}, (level, rnd) => {
  const p = int(rnd, 1, 6)
  if (level === 'easy') {
    const j = int(rnd, 1, 50) * 1000
    return inp([(j * p) / 100], 'g9-fin-interest', { cs: `Vklad ${nf(j)} Kč, úroková míra ${p} % ročně. Jaký je úrok za 1 rok?`, vi: `Gửi ${nf(j)} Kč, lãi suất ${p} %/năm. Tiền lãi sau 1 năm là bao nhiêu?` },
      { cs: 'jistina · p : 100', vi: 'tiền gốc · lãi suất : 100' }, { cs: `${nf(j)} · ${p} : 100 = ${nf((j * p) / 100)} Kč`, vi: `${nf(j)} · ${p} : 100 = ${nf((j * p) / 100)} Kč` }, {}, 'Kč')
  }
  if (level === 'medium') {
    const j = int(rnd, 1, 30) * 1000, n = int(rnd, 2, 5), u = (j * p * n) / 100
    return inp([j + u], 'g9-fin-years', { cs: `Půjčka ${nf(j)} Kč na ${n} ${pl(n, ['rok', 'roky', 'let'])} s jednoduchým úrokem ${p} % ročně. Kolik se vrací celkem?`, vi: `Vay ${nf(j)} Kč trong ${n} năm, lãi đơn ${p} %/năm. Tổng số tiền phải trả là bao nhiêu?` },
      { cs: 'Úrok za 1 rok krát počet let, pak přičti jistinu.', vi: 'Lãi 1 năm nhân số năm, rồi cộng tiền gốc.' },
      { cs: `úrok ${nf(j)} · ${p} · ${n} : 100 = ${nf(u)} Kč, celkem ${nf(j + u)} Kč`, vi: `lãi ${nf(u)} Kč, tổng ${nf(j + u)} Kč` }, {}, 'Kč')
  }
  const k = int(rnd, 1, 10), j = 20000 * k, u = (j * p) / 100
  return inp([(u * 85) / 100], 'g9-fin-tax', { cs: `Vklad ${nf(j)} Kč, úrok ${p} % ročně, daň z úroku 15 %. Kolik korun úroku dostaneš po zdanění za 1 rok?`, vi: `Gửi ${nf(j)} Kč, lãi ${p} %/năm, thuế 15 % trên tiền lãi. Sau 1 năm nhận được bao nhiêu tiền lãi sau thuế?` },
    { cs: 'Spočítej úrok, pak vezmi 85 %.', vi: 'Tính tiền lãi, rồi lấy 85 %.' }, { cs: `úrok ${nf(u)} Kč, po zdanění ${nf(u)} · 0,85 = ${nf((u * 85) / 100)} Kč`, vi: `lãi ${nf(u)} Kč, sau thuế ${nf(u)} · 0,85 = ${nf((u * 85) / 100)} Kč` }, {}, 'Kč')
})

const WORK: [number, number, number][] = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 3, 2], [12, 4, 3], [15, 10, 6], [8, 24, 6]]
const word9 = mathLesson({
  id: 'g9-word', grade: 9, icon: '🚗',
  title: { cs: 'Slovní úlohy o pohybu a společné práci', vi: 'Bài toán chuyển động và làm chung công việc' },
  theory: [
    { cs: 'Dráha s = v · t (rychlost krát čas).', vi: 'Quãng đường s = v · t (vận tốc nhân thời gian).' },
    { cs: 'Pohyb proti sobě: vzdálenost = (v₁ + v₂) · t.', vi: 'Chuyển động ngược chiều gặp nhau: khoảng cách = (v₁ + v₂) · t.' },
    { cs: 'Společná práce: za 1 hodinu udělá první 1/a práce, druhý 1/b práce.', vi: 'Làm chung: trong 1 giờ người thứ nhất làm 1/a công việc, người thứ hai làm 1/b.' },
  ],
  terms: [{ cs: 'rychlost, dráha, čas', vi: 'vận tốc, quãng đường, thời gian' }, { cs: 'proti sobě, za sebou', vi: 'ngược chiều, cùng chiều' }, { cs: 'společná práce', vi: 'làm chung' }],
  remember: { cs: 's = v · t · 1/a + 1/b = 1/t', vi: 's = v · t · 1/a + 1/b = 1/t' },
  phrases: [{ cs: 'Nakresli si obrázek.', vi: 'Vẽ sơ đồ ra.' }],
  mistakes: ['Bài làm chung lấy trung bình cộng thời gian của hai người.'],
  parentTip: 'Dạng bài này năm nào cũng có trong đề thi vào cấp 3 – cho con vẽ sơ đồ trước khi tính.',
}, (level, rnd) => {
  if (level === 'easy') {
    const v = int(rnd, 4, 25) * 5, t = int(rnd, 2, 6)
    return inp([v * t], 'g9-word-dist', { cs: `Auto jede rychlostí ${v} km/h. Kolik km ujede za ${t} h?`, vi: `Ô tô đi với vận tốc ${v} km/h. Trong ${t} giờ đi được bao nhiêu km?` },
      { cs: 's = v · t', vi: 's = v · t' }, { cs: `s = ${v} · ${t} = ${v * t} km`, vi: `s = ${v} · ${t} = ${v * t} km` }, {}, 'km')
  }
  if (level === 'medium') {
    const v1 = int(rnd, 6, 18) * 5, v2 = int(rnd, 4, 16) * 5, t = int(rnd, 1, 4), d = (v1 + v2) * t
    return inp([t], 'g9-word-meet', { cs: `Dvě auta vyjela současně proti sobě z míst vzdálených ${d} km rychlostmi ${v1} km/h a ${v2} km/h. Za kolik hodin se potkají?`, vi: `Hai ô tô cùng lúc chạy ngược chiều từ hai nơi cách nhau ${d} km, vận tốc ${v1} km/h và ${v2} km/h. Sau mấy giờ hai xe gặp nhau?` },
      { cs: 'Za hodinu se přiblíží o v₁ + v₂.', vi: 'Mỗi giờ hai xe lại gần nhau thêm v₁ + v₂.' }, { cs: `t = ${d} : (${v1} + ${v2}) = ${t} h`, vi: `t = ${d} : (${v1} + ${v2}) = ${t} giờ` }, {}, 'h')
  }
  const [a, b, t] = pick(rnd, WORK)
  return inp([t], 'g9-word-work', { cs: `První čerpadlo napustí bazén za ${a} ${pl(a, ['hodinu', 'hodiny', 'hodin'])}, druhé za ${b} ${pl(b, ['hodinu', 'hodiny', 'hodin'])}. Za kolik hodin ho napustí obě společně?`, vi: `Máy bơm thứ nhất bơm đầy bể trong ${a} giờ, máy thứ hai trong ${b} giờ. Cả hai cùng bơm thì mấy giờ đầy bể?` },
    { cs: `Za 1 h: 1/${a} + 1/${b} bazénu.`, vi: `Trong 1 giờ: 1/${a} + 1/${b} bể.` }, { cs: `1/${a} + 1/${b} = 1/${t} → ${t} h`, vi: `1/${a} + 1/${b} = 1/${t} → ${t} giờ` }, {}, 'h')
})

const trig = mathLesson({
  id: 'g9-trig', grade: 9, icon: '📏',
  title: { cs: 'Goniometrické funkce v pravoúhlém trojúhelníku', vi: 'Tỉ số lượng giác trong tam giác vuông' },
  theory: [
    { cs: 'sin α = protilehlá odvěsna : přepona.', vi: 'sin α = cạnh đối : cạnh huyền.' },
    { cs: 'cos α = přilehlá odvěsna : přepona.', vi: 'cos α = cạnh kề : cạnh huyền.' },
    { cs: 'tg α = protilehlá odvěsna : přilehlá odvěsna.', vi: 'tg α (tan) = cạnh đối : cạnh kề.' },
  ],
  terms: [{ cs: 'protilehlá odvěsna', vi: 'cạnh đối' }, { cs: 'přilehlá odvěsna', vi: 'cạnh kề' }, { cs: 'přepona', vi: 'cạnh huyền' }],
  remember: { cs: 'sin = p/c · cos = a/c · tg = p/a', vi: 'sin = đối/huyền · cos = kề/huyền · tg = đối/kề' },
  phrases: [{ cs: 'Která odvěsna leží naproti úhlu α?', vi: 'Cạnh góc vuông nào nằm đối diện góc α?' }],
  mistakes: ['Nhầm cạnh đối và cạnh kề.'],
  parentTip: 'Một số trường Séc dạy phần này ở lớp 9, một số để lên cấp 3.',
}, (level, rnd) => {
  const [a0, b0, c0] = pick(rnd, TRIPLES.slice(0, 5)), k = int(rnd, 1, 3)
  const [a, b, c] = [a0 * k, b0 * k, c0 * k]
  if (level === 'easy') {
    const f = pick(rnd, ['sin', 'cos', 'tg'] as const)
    const [n, d] = f === 'sin' ? [a, c] : f === 'cos' ? [b, c] : [a, b]
    return inp([frac(n, d)], `g9-trig-${f}`, { cs: `V pravoúhlém trojúhelníku je protilehlá odvěsna k úhlu α ${a} cm, přilehlá ${b} cm, přepona ${c} cm. Urči ${f} α (zlomek v základním tvaru).`, vi: `Tam giác vuông: cạnh đối góc α = ${a} cm, cạnh kề = ${b} cm, cạnh huyền = ${c} cm. Tính ${f} α (phân số tối giản).` },
      { cs: f === 'sin' ? 'protilehlá : přepona' : f === 'cos' ? 'přilehlá : přepona' : 'protilehlá : přilehlá', vi: f === 'sin' ? 'đối : huyền' : f === 'cos' ? 'kề : huyền' : 'đối : kề' },
      { cs: `${f} α = ${n}/${d} = ${frac(n, d)}`, vi: `${f} α = ${n}/${d} = ${frac(n, d)}` })
  }
  if (level === 'medium') {
    const f = pick(rnd, ['sin α', 'cos α', 'tg α'])
    const A: Record<string, string> = { 'sin α': 'protilehlá : přepona', 'cos α': 'přilehlá : přepona', 'tg α': 'protilehlá : přilehlá' }
    return choice(rnd, A[f], Object.values(A), 'g9-trig-def', { cs: `Čemu se rovná ${f}?`, vi: `${f} bằng tỉ số nào?` },
      { cs: 'Přepona je naproti pravému úhlu.', vi: 'Cạnh huyền nằm đối diện góc vuông.' }, { cs: `${f} = ${A[f]}`, vi: `${f} = ${A[f].replace('protilehlá', 'cạnh đối').replace('přilehlá', 'cạnh kề').replace('přepona', 'cạnh huyền')}` })
  }
  const m = int(rnd, 1, 10), cc = 5 * m
  const sinv = rnd() < 0.5 ? 0.6 : 0.8
  return inp([cc * sinv], 'g9-trig-side', { cs: `Přepona měří ${cc} cm a sin α = ${num(sinv)}. Jak dlouhá je odvěsna protilehlá k α?`, vi: `Cạnh huyền ${cc} cm, sin α = ${num(sinv)}. Cạnh đối góc α dài bao nhiêu?` },
    { cs: 'protilehlá = přepona · sin α', vi: 'cạnh đối = cạnh huyền · sin α' }, { cs: `${cc} · ${num(sinv)} = ${num(cc * sinv)} cm`, vi: `${cc} · ${num(sinv)} = ${num(cc * sinv)} cm` }, {}, 'cm')
})

export const math89: Lesson[] = [pow, pyth, expr, eq, circle, cyl, stats, sys, func, sim, solids, fin, word9, trig]
