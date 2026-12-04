// Toán lớp 6 và 7 (2. stupeň)
import type { Lesson } from '../types'
import { int, pick, pl } from '../engine/util'
import { choice, frac, gcd, inp, lcm, mathLesson, nf, num, par, sg } from './upper-util'

// ============================ LỚP 6 ============================
const dec6 = mathLesson({
  id: 'g6-dec', grade: 6, icon: '🔢',
  title: { cs: 'Desetinná čísla – počítání', vi: 'Số thập phân – cộng, trừ, nhân, chia' },
  theory: [
    { cs: 'Při sčítání a odčítání píšeme desetinné čárky pod sebe.', vi: 'Cộng, trừ: đặt các dấu phẩy thẳng cột với nhau.' },
    { cs: 'Při násobení sečteme počet desetinných míst obou činitelů.', vi: 'Nhân: kết quả có số chữ số thập phân bằng tổng số chữ số thập phân của hai thừa số.' },
    { cs: 'Násobení 10, 100, 1000 posune čárku doprava, dělení doleva.', vi: 'Nhân với 10, 100, 1000 → dời dấu phẩy sang phải; chia → dời sang trái.' },
  ],
  terms: [{ cs: 'desetinná čárka', vi: 'dấu phẩy thập phân' }, { cs: 'desetinné místo', vi: 'chữ số thập phân' }, { cs: 'činitel, součin', vi: 'thừa số, tích' }],
  remember: { cs: '2,4 · 3 = 7,2  ·  45,6 : 100 = 0,456', vi: 'Nhân: đếm chữ số thập phân. Chia cho 100: dời phẩy sang trái 2 chữ số.' },
  phrases: [{ cs: 'Napiš čárky pod sebe.', vi: 'Viết các dấu phẩy thẳng cột.' }],
  mistakes: ['Không thẳng cột dấu phẩy khi cộng 3,5 + 12,25.', 'Nhân xong quên đếm số chữ số thập phân.'],
  parentTip: 'Ở Séc dùng dấu phẩy cho số thập phân (3,5), không dùng dấu chấm.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 11, 999) / 10, b = int(rnd, 101, 9999) / 100
    const add = rnd() < 0.5 || b > a
    const [x, y] = add ? [a, b] : [a, b]
    const r = add ? x + y : x - y
    return inp([r], 'g6-dec-addsub', { cs: `${num(x)} ${add ? '+' : '−'} ${num(y)} = ?`, vi: `${num(x)} ${add ? '+' : '−'} ${num(y)} = ?` },
      { cs: 'Čárky pod sebe, chybějící místa doplň nulou.', vi: 'Đặt dấu phẩy thẳng cột, thiếu chữ số thì thêm 0.' },
      { cs: `${num(x)} ${add ? '+' : '−'} ${num(y)} = ${num(r)}`, vi: `${num(x)} ${add ? '+' : '−'} ${num(y)} = ${num(r)}` })
  }
  if (level === 'medium') {
    const a = int(rnd, 11, 99) / 10, b = pick(rnd, [int(rnd, 2, 9), int(rnd, 11, 49) / 10])
    const r = Math.round(a * b * 100) / 100
    return inp([r], 'g6-dec-mul', { cs: `Vynásob: ${num(a)} · ${num(b)}`, vi: `Tính: ${num(a)} · ${num(b)}` },
      { cs: 'Násob jako celá čísla, pak spočítej desetinná místa.', vi: 'Nhân như số tự nhiên, rồi đếm chữ số thập phân để đặt dấu phẩy.' },
      { cs: `${num(a)} · ${num(b)} = ${num(r)}`, vi: `${num(a)} · ${num(b)} = ${num(r)}` })
  }
  if (rnd() < 0.5) {
    let a = int(rnd, 101, 99999) / 100
    while (Number.isInteger(a)) a = int(rnd, 101, 99999) / 100
    const p = pick(rnd, [10, 100, 1000]), mul = rnd() < 0.5
    const r = mul ? Math.round(a * p * 100) / 100 : Math.round((a / p) * 1e6) / 1e6
    const z = String(p).length - 1
    return inp([r], 'g6-dec-pow10', { cs: `${num(a)} ${mul ? '·' : ':'} ${p} = ?`, vi: `${num(a)} ${mul ? '·' : ':'} ${p} = ?` },
      { cs: `Posuň čárku o ${z} ${z === 1 ? 'místo' : 'místa'} ${mul ? 'doprava' : 'doleva'}.`, vi: `Dời dấu phẩy ${z} chữ số sang ${mul ? 'phải' : 'trái'}.` },
      { cs: `${num(a)} ${mul ? '·' : ':'} ${p} = ${num(r)}`, vi: `${num(a)} ${mul ? '·' : ':'} ${p} = ${num(r)}` })
  }
  const d = int(rnd, 2, 9), q = int(rnd, 11, 999) / 10, n = Math.round(q * d * 10) / 10
  return inp([q], 'g6-dec-div', { cs: `Vyděl: ${num(n)} : ${d}`, vi: `Tính: ${num(n)} : ${d}` },
    { cs: 'Děl jako obvykle, čárku napiš, když ji v dělenci přejdeš.', vi: 'Chia bình thường, khi chia qua dấu phẩy của số bị chia thì viết dấu phẩy vào thương.' },
    { cs: `Zkouška: ${num(q)} · ${d} = ${num(n)}, proto ${num(n)} : ${d} = ${num(q)}.`, vi: `${num(n)} : ${d} = ${num(q)}. Thử lại: ${num(q)} · ${d} = ${num(n)}.` })
})

const DIV = [2, 3, 4, 5, 6, 9, 10]
const RULE: Record<number, [string, string]> = {
  2: ['poslední číslice je sudá', 'chữ số tận cùng chẵn'], 3: ['ciferný součet je dělitelný 3', 'tổng các chữ số chia hết cho 3'],
  4: ['poslední dvojčíslí je dělitelné 4', 'hai chữ số cuối chia hết cho 4'], 5: ['končí 0 nebo 5', 'tận cùng là 0 hoặc 5'],
  6: ['je dělitelné 2 i 3', 'chia hết cho cả 2 và 3'], 9: ['ciferný součet je dělitelný 9', 'tổng các chữ số chia hết cho 9'], 10: ['končí nulou', 'tận cùng là 0'],
}
const divis = mathLesson({
  id: 'g6-nsd', grade: 6, icon: '➗',
  title: { cs: 'Dělitelnost, NSD a nsn', vi: 'Tính chia hết, ƯCLN và BCNN' },
  theory: [
    { cs: 'Číslo dělitelné 3 má ciferný součet dělitelný 3 (stejně pro 9).', vi: 'Số chia hết cho 3 khi tổng các chữ số chia hết cho 3 (tương tự với 9).' },
    { cs: 'D(a, b) = největší společný dělitel, n(a, b) = nejmenší společný násobek.', vi: 'D(a, b) = ước chung lớn nhất (ƯCLN), n(a, b) = bội chung nhỏ nhất (BCNN).' },
    { cs: 'Prvočíslo má právě dva dělitele: 1 a samo sebe (2, 3, 5, 7, 11, 13…).', vi: 'Số nguyên tố có đúng hai ước: 1 và chính nó (2, 3, 5, 7, 11, 13…).' },
  ],
  terms: [{ cs: 'dělitel, násobek', vi: 'ước, bội' }, { cs: 'prvočíslo, číslo složené', vi: 'số nguyên tố, hợp số' }, { cs: 'ciferný součet', vi: 'tổng các chữ số' }],
  remember: { cs: 'D(12, 18) = 6  ·  n(12, 18) = 36', vi: 'ƯCLN(12, 18) = 6 · BCNN(12, 18) = 36' },
  phrases: [{ cs: 'Rozlož číslo na prvočísla.', vi: 'Phân tích số ra thừa số nguyên tố.' }],
  mistakes: ['Nhầm ƯCLN (D) với BCNN (n) – ký hiệu Séc khác Việt Nam.'],
  parentTip: 'Ở Séc viết D(a, b) cho ƯCLN và n(a, b) cho BCNN. Mẹo: D là số nhỏ, n là số lớn.',
}, (level, rnd) => {
  if (level === 'easy') {
    const k = pick(rnd, DIV)
    const n = rnd() < 0.5 ? k * int(rnd, 12, 400) : int(rnd, 100, 4000)
    const yes = n % k === 0
    return choice(rnd, yes ? 'ano' : 'ne', ['ano', 'ne'], 'g6-nsd-rule', { cs: `Je číslo ${nf(n)} dělitelné ${k}?`, vi: `Số ${nf(n)} có chia hết cho ${k} không?` },
      { cs: `Pravidlo: ${RULE[k][0]}.`, vi: `Dấu hiệu: ${RULE[k][1]}.` },
      { cs: `${nf(n)} : ${k} ${yes ? `= ${nf(n / k)}` : 'nevychází beze zbytku'}.`, vi: `${yes ? 'Có' : 'Không'}: ${nf(n)} : ${k} ${yes ? `= ${nf(n / k)}` : 'có dư ' + (n % k)}.` })
  }
  let a = 0, b = 0
  while (gcd(a, b) < 2 || a === b) { const g = pick(rnd, [2, 3, 4, 5, 6, 8, 9, 12]); a = g * int(rnd, 2, 9); b = g * int(rnd, 2, 9) }
  if (level === 'medium')
    return inp([gcd(a, b)], 'g6-nsd-gcd', { cs: `Urči D(${a}, ${b}) – největší společný dělitel.`, vi: `Tìm ƯCLN của ${a} và ${b}.` },
      { cs: 'Vypiš dělitele obou čísel a najdi největší společný.', vi: 'Liệt kê các ước của hai số, chọn ước chung lớn nhất.' },
      { cs: `D(${a}, ${b}) = ${gcd(a, b)}.`, vi: `ƯCLN(${a}, ${b}) = ${gcd(a, b)}.` })
  return inp([lcm(a, b)], 'g6-nsd-lcm', { cs: `Urči n(${a}, ${b}) – nejmenší společný násobek.`, vi: `Tìm BCNN của ${a} và ${b}.` },
    { cs: 'n(a, b) = a · b : D(a, b)', vi: 'BCNN = a · b : ƯCLN' },
    { cs: `${a} · ${b} : ${gcd(a, b)} = ${lcm(a, b)}.`, vi: `BCNN = ${a} · ${b} : ${gcd(a, b)} = ${lcm(a, b)}.` })
})

const angles = mathLesson({
  id: 'g6-angles', grade: 6, icon: '📐',
  title: { cs: 'Úhly a jejich velikost', vi: 'Góc và số đo góc' },
  theory: [
    { cs: '1° = 60′ (minut). Pravý úhel má 90°, přímý 180°.', vi: '1° = 60′ (phút). Góc vuông 90°, góc bẹt 180°.' },
    { cs: 'Vedlejší úhly mají dohromady 180°. Vrcholové úhly jsou stejně velké.', vi: 'Hai góc kề bù có tổng 180°. Hai góc đối đỉnh bằng nhau.' },
    { cs: 'Úhly ostrý (< 90°), pravý (90°), tupý (90°–180°), přímý (180°).', vi: 'Góc nhọn (< 90°), vuông (90°), tù (90°–180°), bẹt (180°).' },
  ],
  terms: [{ cs: 'úhel vedlejší', vi: 'góc kề bù' }, { cs: 'úhel vrcholový', vi: 'góc đối đỉnh' }, { cs: 'úhloměr', vi: 'thước đo góc' }],
  remember: { cs: '1° = 60′ · vedlejší úhly: α + β = 180°', vi: '1° = 60′ · góc kề bù: α + β = 180°' },
  phrases: [{ cs: 'Změř úhel úhloměrem.', vi: 'Đo góc bằng thước đo góc.' }],
  mistakes: ['Tưởng 1° = 100′ – thật ra 1° = 60′.'],
  parentTip: 'Đơn vị phút góc (′) giống phút đồng hồ: 60 phút = 1 độ.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 15, 165)
    return inp([180 - a], 'g6-angles-supp', { cs: `Úhel α = ${a}°. Jak velký je úhel k němu vedlejší?`, vi: `Góc α = ${a}°. Góc kề bù với nó bằng bao nhiêu độ?` },
      { cs: 'Vedlejší úhly mají dohromady 180°.', vi: 'Hai góc kề bù cộng lại bằng 180°.' },
      { cs: `180° − ${a}° = ${180 - a}°`, vi: `180° − ${a}° = ${180 - a}°` }, {}, '°')
  }
  if (level === 'medium') {
    const d = int(rnd, 1, 9), m = pick(rnd, [10, 15, 20, 30, 45, 50])
    if (rnd() < 0.5)
      return inp([d * 60 + m], 'g6-angles-min', { cs: `Převeď na minuty: ${d}° ${m}′`, vi: `Đổi ra phút: ${d}° ${m}′` },
        { cs: '1° = 60′', vi: '1° = 60′' }, { cs: `${d} · 60 + ${m} = ${d * 60 + m}′`, vi: `${d} · 60 + ${m} = ${d * 60 + m}′` }, {}, '′')
    return inp([d, m], 'g6-angles-deg', { cs: `Převeď na stupně a minuty: ${d * 60 + m}′`, vi: `Đổi ra độ và phút: ${d * 60 + m}′` },
      { cs: 'Kolikrát se 60 vejde do počtu minut?', vi: 'Số phút chia cho 60 được mấy?' }, { cs: `${d * 60 + m}′ = ${d}° ${m}′`, vi: `${d * 60 + m}′ = ${d}° ${m}′` }, {}, undefined,
      [{ cs: 'stupně (°)', vi: 'độ' }, { cs: 'minuty (′)', vi: 'phút' }])
  }
  const a = int(rnd, 10, 80), am = int(rnd, 5, 55), b = int(rnd, 10, 80), bm = int(rnd, 5, 55)
  const tot = (a + b) * 60 + am + bm
  return inp([Math.floor(tot / 60), tot % 60], 'g6-angles-add', { cs: `Sečti úhly: ${a}° ${am}′ + ${b}° ${bm}′`, vi: `Cộng hai góc: ${a}° ${am}′ + ${b}° ${bm}′` },
    { cs: 'Sečti zvlášť stupně a minuty. 60′ převeď na 1°.', vi: 'Cộng riêng độ và phút. Đủ 60′ thì đổi thành 1°.' },
    { cs: `${a + b}° ${am + bm}′ = ${Math.floor(tot / 60)}° ${tot % 60}′`, vi: `${a + b}° ${am + bm}′ = ${Math.floor(tot / 60)}° ${tot % 60}′` }, {}, undefined,
    [{ cs: 'stupně (°)', vi: 'độ' }, { cs: 'minuty (′)', vi: 'phút' }])
})

const triangle = mathLesson({
  id: 'g6-triangle', grade: 6, icon: '🔺',
  title: { cs: 'Trojúhelník', vi: 'Tam giác' },
  theory: [
    { cs: 'Součet vnitřních úhlů trojúhelníku je 180°.', vi: 'Tổng ba góc trong tam giác bằng 180°.' },
    { cs: 'Trojúhelníková nerovnost: součet dvou stran je vždy větší než třetí strana.', vi: 'Bất đẳng thức tam giác: tổng hai cạnh luôn lớn hơn cạnh thứ ba.' },
    { cs: 'Rovnoramenný trojúhelník má dva stejné úhly při základně.', vi: 'Tam giác cân có hai góc ở đáy bằng nhau.' },
  ],
  terms: [{ cs: 'rovnoramenný, rovnostranný', vi: 'cân, đều' }, { cs: 'ostroúhlý, pravoúhlý, tupoúhlý', vi: 'nhọn, vuông, tù' }, { cs: 'výška, těžnice', vi: 'đường cao, đường trung tuyến' }],
  remember: { cs: 'α + β + γ = 180°', vi: 'α + β + γ = 180°' },
  phrases: [{ cs: 'Kolik stupňů chybí do 180?', vi: 'Còn thiếu bao nhiêu độ nữa thì đủ 180?' }],
  mistakes: ['Tính góc thứ ba nhưng quên trừ cả hai góc đã biết.'],
  parentTip: 'Cắt một tam giác giấy, xé 3 góc ghép lại sẽ thành đường thẳng (180°) – con nhớ rất lâu.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 20, 100), b = int(rnd, 20, 150 - a)
    return inp([180 - a - b], 'g6-triangle-angle', { cs: `V trojúhelníku je α = ${a}°, β = ${b}°. Urči γ.`, vi: `Tam giác có α = ${a}°, β = ${b}°. Tính γ.` },
      { cs: 'Součet úhlů je 180°.', vi: 'Tổng ba góc là 180°.' },
      { cs: `γ = 180° − ${a}° − ${b}° = ${180 - a - b}°`, vi: `γ = 180° − ${a}° − ${b}° = ${180 - a - b}°` }, {}, '°')
  }
  if (level === 'medium') {
    const a = int(rnd, 25, 80), b = pick(rnd, [90 - a, int(rnd, 20, 170 - a - 10)])
    const c = 180 - a - b, mx = Math.max(a, b, c)
    const t = mx === 90 ? 'pravoúhlý' : mx > 90 ? 'tupoúhlý' : 'ostroúhlý'
    const tv: Record<string, string> = { pravoúhlý: 'tam giác vuông', tupoúhlý: 'tam giác tù', ostroúhlý: 'tam giác nhọn' }
    return choice(rnd, t, ['ostroúhlý', 'pravoúhlý', 'tupoúhlý'], 'g6-triangle-type', { cs: `Trojúhelník má úhly ${a}° a ${b}°. Jaký je?`, vi: `Tam giác có hai góc ${a}° và ${b}°. Đó là tam giác gì?` },
      { cs: 'Dopočítej třetí úhel a podívej se na největší.', vi: 'Tính góc thứ ba rồi xem góc lớn nhất.' },
      { cs: `Třetí úhel je ${c}°, největší úhel ${mx}° → ${t}.`, vi: `Góc thứ ba ${c}°, góc lớn nhất ${mx}° → ${tv[t]}.` })
  }
  if (rnd() < 0.5) {
    const top = 2 * int(rnd, 10, 80)
    return inp([(180 - top) / 2], 'g6-triangle-iso', { cs: `Rovnoramenný trojúhelník má úhel při hlavním vrcholu ${top}°. Jak velký je úhel při základně?`, vi: `Tam giác cân có góc ở đỉnh ${top}°. Mỗi góc ở đáy bằng bao nhiêu?` },
      { cs: 'Úhly při základně jsou stejné.', vi: 'Hai góc ở đáy bằng nhau.' },
      { cs: `(180° − ${top}°) : 2 = ${(180 - top) / 2}°`, vi: `(180° − ${top}°) : 2 = ${(180 - top) / 2}°` }, {}, '°')
  }
  const a = int(rnd, 2, 12), b = int(rnd, 2, 12), c = pick(rnd, [a + b, a + b + int(rnd, 1, 4), Math.abs(a - b) + 1, int(rnd, Math.abs(a - b) + 1, a + b - 1)])
  const ok = a + b > c && a + c > b && b + c > a
  return choice(rnd, ok ? 'ano' : 'ne', ['ano', 'ne'], 'g6-triangle-ineq', { cs: `Lze sestrojit trojúhelník se stranami ${a} cm, ${b} cm, ${c} cm?`, vi: `Có dựng được tam giác với ba cạnh ${a} cm, ${b} cm, ${c} cm không?` },
    { cs: 'Součet dvou kratších stran musí být větší než nejdelší strana.', vi: 'Tổng hai cạnh ngắn phải lớn hơn cạnh dài nhất.' },
    { cs: ok ? 'Ano, každé dvě strany jsou dohromady delší než třetí.' : 'Ne, dvě kratší strany nejsou dohromady delší než nejdelší strana.', vi: ok ? 'Được, tổng hai cạnh bất kỳ lớn hơn cạnh còn lại.' : 'Không, tổng hai cạnh ngắn không lớn hơn cạnh dài nhất.' })
})

const cuboid = mathLesson({
  id: 'g6-cuboid', grade: 6, icon: '📦',
  title: { cs: 'Objem a povrch kvádru a krychle', vi: 'Thể tích và diện tích toàn phần hình hộp, hình lập phương' },
  theory: [
    { cs: 'Objem kvádru V = a · b · c, krychle V = a · a · a.', vi: 'Thể tích hình hộp chữ nhật V = a · b · c, hình lập phương V = a · a · a.' },
    { cs: 'Povrch kvádru S = 2 · (ab + bc + ac), krychle S = 6 · a · a.', vi: 'Diện tích toàn phần hình hộp S = 2 · (ab + bc + ac), hình lập phương S = 6 · a · a.' },
    { cs: 'Objem je v cm³, m³…, povrch v cm², m²…', vi: 'Thể tích đo bằng cm³, m³…, diện tích bằng cm², m²…' },
  ],
  terms: [{ cs: 'kvádr, krychle', vi: 'hình hộp chữ nhật, hình lập phương' }, { cs: 'objem, povrch', vi: 'thể tích, diện tích toàn phần' }, { cs: 'hrana, stěna', vi: 'cạnh, mặt' }],
  remember: { cs: 'V = a · b · c  ·  S = 2(ab + bc + ac)', vi: 'V = a · b · c · S = 2(ab + bc + ac)' },
  phrases: [{ cs: 'Kolik krychliček se vejde do krabice?', vi: 'Hộp này chứa được bao nhiêu khối lập phương nhỏ?' }],
  mistakes: ['Nhầm thể tích (cm³) với diện tích (cm²).', 'Tính diện tích toàn phần quên nhân 2.'],
  parentTip: 'Đo hộp sữa hay hộp giày ở nhà rồi tính thể tích cùng con.',
}, (level, rnd) => {
  if (level === 'easy') {
    const a = int(rnd, 2, 12)
    return inp([a ** 3], 'g6-cuboid-cube', { cs: `Krychle má hranu ${a} cm. Jaký má objem?`, vi: `Hình lập phương cạnh ${a} cm. Thể tích bằng bao nhiêu?` },
      { cs: 'V = a · a · a', vi: 'V = a · a · a' }, { cs: `V = ${a} · ${a} · ${a} = ${a ** 3} cm³`, vi: `V = ${a} · ${a} · ${a} = ${a ** 3} cm³` }, {}, 'cm³')
  }
  const a = int(rnd, 2, 15), b = int(rnd, 2, 12), c = int(rnd, 2, 10)
  if (level === 'medium')
    return inp([a * b * c], 'g6-cuboid-vol', { cs: `Kvádr má rozměry ${a} cm, ${b} cm, ${c} cm. Vypočítej objem.`, vi: `Hình hộp kích thước ${a} cm, ${b} cm, ${c} cm. Tính thể tích.` },
      { cs: 'V = a · b · c', vi: 'V = a · b · c' }, { cs: `V = ${a} · ${b} · ${c} = ${a * b * c} cm³`, vi: `V = ${a} · ${b} · ${c} = ${a * b * c} cm³` }, {}, 'cm³')
  const s = 2 * (a * b + b * c + a * c)
  return inp([s], 'g6-cuboid-surf', { cs: `Kvádr má rozměry ${a} cm, ${b} cm, ${c} cm. Vypočítej povrch.`, vi: `Hình hộp kích thước ${a} cm, ${b} cm, ${c} cm. Tính diện tích toàn phần.` },
    { cs: 'S = 2 · (ab + bc + ac)', vi: 'S = 2 · (ab + bc + ac)' },
    { cs: `S = 2 · (${a * b} + ${b * c} + ${a * c}) = ${s} cm²`, vi: `S = 2 · (${a * b} + ${b * c} + ${a * c}) = ${s} cm²` }, {}, 'cm²')
})

type Conv = [string, string, number] // từ, sang, hệ số
const CONV: Record<'easy' | 'medium' | 'hard', Conv[]> = {
  easy: [['l', 'ml', 1000], ['dm³', 'l', 1], ['hl', 'l', 100], ['l', 'dl', 10], ['cl', 'ml', 10]],
  medium: [['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100], ['m²', 'cm²', 10000], ['ha', 'a', 100], ['a', 'm²', 100]],
  hard: [['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['m³', 'l', 1000], ['ha', 'm²', 10000], ['km²', 'ha', 100], ['cm³', 'ml', 1]],
}
const units6 = mathLesson({
  id: 'g6-units', grade: 6, icon: '📏',
  title: { cs: 'Jednotky obsahu a objemu', vi: 'Đổi đơn vị diện tích và thể tích' },
  theory: [
    { cs: 'Jednotky obsahu: převodní číslo 100 (1 m² = 100 dm²).', vi: 'Đơn vị diện tích: mỗi bậc gấp 100 (1 m² = 100 dm²).' },
    { cs: 'Jednotky objemu: převodní číslo 1000 (1 m³ = 1000 dm³). 1 dm³ = 1 l, 1 cm³ = 1 ml.', vi: 'Đơn vị thể tích: mỗi bậc gấp 1000 (1 m³ = 1000 dm³). 1 dm³ = 1 lít, 1 cm³ = 1 ml.' },
    { cs: '1 a (ar) = 100 m², 1 ha (hektar) = 100 a = 10 000 m².', vi: '1 a (a) = 100 m², 1 ha (héc-ta) = 100 a = 10 000 m².' },
  ],
  terms: [{ cs: 'převod jednotek', vi: 'đổi đơn vị' }, { cs: 'ar, hektar', vi: 'a, héc-ta' }, { cs: 'litr, mililitr', vi: 'lít, mi-li-lít' }],
  remember: { cs: 'obsah × 100 · objem × 1000 · 1 dm³ = 1 l', vi: 'diện tích × 100 · thể tích × 1000 · 1 dm³ = 1 lít' },
  phrases: [{ cs: 'Je to větší, nebo menší jednotka?', vi: 'Đây là đơn vị lớn hơn hay nhỏ hơn?' }],
  mistakes: ['Đổi m² sang dm² mà nhân 10 thay vì 100.'],
  parentTip: 'Hỏi con: chai nước 1,5 l bằng bao nhiêu ml? Căn phòng bao nhiêu m²?',
}, (level, rnd) => {
  const [from, to, k] = pick(rnd, CONV[level])
  const big = rnd() < 0.5
  if (big) {
    const x = level === 'easy' ? int(rnd, 2, 15) : int(rnd, 2, 40) / (rnd() < 0.3 ? 10 : 1)
    const r = Math.round(x * k * 1000) / 1000
    return inp([r], `g6-units-${level}`, { cs: `${num(x)} ${from} = ? ${to}`, vi: `${num(x)} ${from} = ? ${to}` },
      { cs: `1 ${from} = ${nf(k)} ${to} → násob.`, vi: `1 ${from} = ${nf(k)} ${to} → nhân.` }, { cs: `${num(x)} · ${nf(k)} = ${num(r)} ${to}`, vi: `${num(x)} · ${nf(k)} = ${num(r)} ${to}` }, {}, to)
  }
  const y = int(rnd, 2, 90) * (k >= 100 ? k / 10 : k)
  const r = Math.round((y / k) * 1000) / 1000
  return inp([r], `g6-units-${level}`, { cs: `${nf(y)} ${to} = ? ${from}`, vi: `${nf(y)} ${to} = ? ${from}` },
    { cs: `1 ${from} = ${nf(k)} ${to} → děl.`, vi: `1 ${from} = ${nf(k)} ${to} → chia.` }, { cs: `${nf(y)} : ${nf(k)} = ${num(r)} ${from}`, vi: `${nf(y)} : ${nf(k)} = ${num(r)} ${from}` }, {}, from)
})

// ============================ LỚP 7 ============================
const fr7 = mathLesson({
  id: 'g7-frac', grade: 7, icon: '🍕',
  title: { cs: 'Zlomky – počítání', vi: 'Phân số – rút gọn, cộng, trừ, nhân, chia' },
  theory: [
    { cs: 'Krácení: čitatele i jmenovatele vydělíme stejným číslem.', vi: 'Rút gọn: chia cả tử và mẫu cho cùng một số.' },
    { cs: 'Sčítání: zlomky převedeme na společného jmenovatele.', vi: 'Cộng, trừ: quy đồng mẫu số.' },
    { cs: 'Násobení: čitatel · čitatel, jmenovatel · jmenovatel. Dělení: násobíme převrácenou hodnotou.', vi: 'Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với phân số đảo ngược.' },
  ],
  terms: [{ cs: 'čitatel, jmenovatel', vi: 'tử số, mẫu số' }, { cs: 'krácení, rozšiřování', vi: 'rút gọn, nhân cả tử và mẫu' }, { cs: 'převrácené číslo', vi: 'số nghịch đảo' }],
  remember: { cs: 'a/b : c/d = a/b · d/c', vi: 'a/b : c/d = a/b · d/c' },
  phrases: [{ cs: 'Výsledek zkrať na základní tvar.', vi: 'Rút gọn kết quả đến tối giản.' }],
  mistakes: ['Cộng tử với tử, mẫu với mẫu: 1/2 + 1/3 ≠ 2/5.'],
  parentTip: 'Đáp án viết dạng a/b đã rút gọn, ví dụ 3/4. Nếu ra số nguyên thì viết số nguyên.',
}, (level, rnd) => {
  if (level === 'easy') {
    let n = 1, d = 1
    while (gcd(n, d) !== 1 || n >= d) { n = int(rnd, 1, 8); d = int(rnd, 2, 9) }
    const k = int(rnd, 2, 9)
    return inp([frac(n, d)], 'g7-frac-reduce', { cs: `Zkrať na základní tvar: ${n * k}/${d * k}`, vi: `Rút gọn phân số: ${n * k}/${d * k}` },
      { cs: 'Najdi největší číslo, kterým lze vydělit čitatele i jmenovatele.', vi: 'Tìm số lớn nhất chia hết cả tử và mẫu.' },
      { cs: `${n * k}/${d * k} = ${n}/${d} (krátíme ${k})`, vi: `${n * k}/${d * k} = ${n}/${d} (chia cả tử và mẫu cho ${k})` })
  }
  const a = int(rnd, 1, 7), b = int(rnd, 2, 9), c = int(rnd, 1, 7), d = int(rnd, 2, 9)
  if (level === 'medium') {
    const plus = rnd() < 0.6 || a * d <= c * b
    const N = plus ? a * d + c * b : a * d - c * b, D = b * d
    return inp([frac(N, D)], 'g7-frac-add', { cs: `${a}/${b} ${plus ? '+' : '−'} ${c}/${d} = ? (výsledek v základním tvaru)`, vi: `${a}/${b} ${plus ? '+' : '−'} ${c}/${d} = ? (rút gọn kết quả)` },
      { cs: `Společný jmenovatel: ${lcm(b, d)}.`, vi: `Mẫu số chung: ${lcm(b, d)}.` },
      { cs: `${a}/${b} ${plus ? '+' : '−'} ${c}/${d} = ${a * d}/${D} ${plus ? '+' : '−'} ${c * b}/${D} = ${N}/${D} = ${frac(N, D)}`, vi: `Quy đồng: ${a * d}/${D} ${plus ? '+' : '−'} ${c * b}/${D} = ${N}/${D} = ${frac(N, D)}` })
  }
  const mul = rnd() < 0.5
  const N = mul ? a * c : a * d, D = mul ? b * d : b * c
  return inp([frac(N, D)], mul ? 'g7-frac-mul' : 'g7-frac-div', { cs: `${a}/${b} ${mul ? '·' : ':'} ${c}/${d} = ? (výsledek v základním tvaru)`, vi: `${a}/${b} ${mul ? '·' : ':'} ${c}/${d} = ? (rút gọn kết quả)` },
    { cs: mul ? 'Čitatel krát čitatel, jmenovatel krát jmenovatel.' : 'Děl = násob převráceným zlomkem.', vi: mul ? 'Tử nhân tử, mẫu nhân mẫu.' : 'Chia = nhân với phân số đảo ngược.' },
    { cs: mul ? `${a}/${b} · ${c}/${d} = ${N}/${D} = ${frac(N, D)}` : `${a}/${b} · ${d}/${c} = ${N}/${D} = ${frac(N, D)}`, vi: mul ? `${a}/${b} · ${c}/${d} = ${N}/${D} = ${frac(N, D)}` : `${a}/${b} · ${d}/${c} = ${N}/${D} = ${frac(N, D)}` })
})

const int7 = mathLesson({
  id: 'g7-int', grade: 7, icon: '🌡️',
  title: { cs: 'Celá čísla (kladná a záporná)', vi: 'Số nguyên (dương và âm)' },
  theory: [
    { cs: 'Odčítání záporného čísla = přičtení kladného: 5 − (−3) = 5 + 3.', vi: 'Trừ một số âm = cộng số dương: 5 − (−3) = 5 + 3.' },
    { cs: 'Násobení a dělení: stejná znaménka → +, různá znaménka → −.', vi: 'Nhân, chia: cùng dấu → dương, khác dấu → âm.' },
    { cs: 'Absolutní hodnota je vzdálenost od nuly: |−7| = 7.', vi: 'Giá trị tuyệt đối là khoảng cách tới số 0: |−7| = 7.' },
  ],
  terms: [{ cs: 'kladné, záporné číslo', vi: 'số dương, số âm' }, { cs: 'absolutní hodnota', vi: 'giá trị tuyệt đối' }, { cs: 'číselná osa', vi: 'trục số' }],
  remember: { cs: '(−) · (−) = +   ·   (−) · (+) = −', vi: 'âm · âm = dương · âm · dương = âm' },
  phrases: [{ cs: 'Pozor na znaménko!', vi: 'Cẩn thận dấu!' }],
  mistakes: ['5 − (−3) tính thành 2 (đúng là 8).', 'Quên dấu âm khi nhân hai số khác dấu.'],
  parentTip: 'Dùng nhiệt kế: −3 °C ấm hơn −8 °C. Trên bàn phím có nút − để nhập số âm.',
}, (level, rnd) => {
  const r = () => int(rnd, 1, 20) * (rnd() < 0.5 ? -1 : 1)
  if (level === 'easy') {
    const a = r(), b = r()
    return inp([a + b], 'g7-int-add', { cs: `${par(a)} + ${par(b)} = ?`, vi: `${par(a)} + ${par(b)} = ?` },
      { cs: 'Představ si číselnou osu nebo teploměr.', vi: 'Hình dung trục số hoặc nhiệt kế.' }, { cs: `${par(a)} + ${par(b)} = ${sg(a + b)}`, vi: `${par(a)} + ${par(b)} = ${sg(a + b)}` })
  }
  if (level === 'medium') {
    const a = r(), b = r()
    return inp([a - b], 'g7-int-sub', { cs: `${par(a)} − ${par(b)} = ?`, vi: `${par(a)} − ${par(b)} = ?` },
      { cs: 'Odečíst číslo = přičíst číslo opačné.', vi: 'Trừ một số = cộng với số đối của nó.' }, { cs: `${par(a)} + ${par(-b)} = ${sg(a - b)}`, vi: `${par(a)} + ${par(-b)} = ${sg(a - b)}` })
  }
  const a = int(rnd, 2, 12) * (rnd() < 0.5 ? -1 : 1), b = int(rnd, 2, 12) * (rnd() < 0.5 ? -1 : 1)
  if (rnd() < 0.5)
    return inp([a * b], 'g7-int-mul', { cs: `${par(a)} · ${par(b)} = ?`, vi: `${par(a)} · ${par(b)} = ?` },
      { cs: 'Stejná znaménka → plus, různá → mínus.', vi: 'Cùng dấu → dương, khác dấu → âm.' }, { cs: `${par(a)} · ${par(b)} = ${sg(a * b)}`, vi: `${par(a)} · ${par(b)} = ${sg(a * b)}` })
  return inp([a], 'g7-int-quot', { cs: `${par(a * b)} : ${par(b)} = ?`, vi: `${par(a * b)} : ${par(b)} = ?` },
    { cs: 'Stejná znaménka → plus, různá → mínus.', vi: 'Cùng dấu → dương, khác dấu → âm.' }, { cs: `${par(a * b)} : ${par(b)} = ${sg(a)}`, vi: `${par(a * b)} : ${par(b)} = ${sg(a)}` })
})

const ratio = mathLesson({
  id: 'g7-ratio', grade: 7, icon: '🗺️',
  title: { cs: 'Poměr a měřítko mapy', vi: 'Tỉ số và tỉ lệ bản đồ' },
  theory: [
    { cs: 'Poměr 12 : 18 zkrátíme jako zlomek: 2 : 3.', vi: 'Tỉ số 12 : 18 rút gọn như phân số: 2 : 3.' },
    { cs: 'Rozdělit 50 v poměru 2 : 3: 50 : 5 = 10 → 20 a 30.', vi: 'Chia 50 theo tỉ số 2 : 3: 50 : 5 = 10 → 20 và 30.' },
    { cs: 'Měřítko 1 : 50 000 znamená, že 1 cm na mapě = 50 000 cm = 500 m ve skutečnosti.', vi: 'Tỉ lệ 1 : 50 000 nghĩa là 1 cm trên bản đồ = 50 000 cm = 500 m ngoài thực tế.' },
  ],
  terms: [{ cs: 'poměr', vi: 'tỉ số' }, { cs: 'měřítko mapy', vi: 'tỉ lệ bản đồ' }, { cs: 'základní tvar', vi: 'dạng tối giản' }],
  remember: { cs: '1 km = 100 000 cm', vi: '1 km = 100 000 cm' },
  phrases: [{ cs: 'Kolik dílů je dohromady?', vi: 'Tổng cộng có bao nhiêu phần?' }],
  mistakes: ['Đổi cm sang km sai số chữ số 0 (1 km = 100 000 cm).'],
  parentTip: 'Lấy bản đồ du lịch có tỉ lệ, đo khoảng cách hai thành phố bằng thước rồi cùng con tính ra km.',
}, (level, rnd) => {
  if (level === 'easy') {
    let a = 1, b = 1
    while (gcd(a, b) !== 1 || a === b) { a = int(rnd, 1, 9); b = int(rnd, 1, 9) }
    const k = int(rnd, 2, 12)
    return inp([a, b], 'g7-ratio-simplify', { cs: `Uprav poměr na základní tvar: ${a * k} : ${b * k}`, vi: `Rút gọn tỉ số: ${a * k} : ${b * k}` },
      { cs: 'Vyděl oba členy stejným číslem.', vi: 'Chia cả hai số cho cùng một số.' }, { cs: `${a * k} : ${b * k} = ${a} : ${b} (dělíme ${k})`, vi: `${a * k} : ${b * k} = ${a} : ${b} (chia cho ${k})` }, {}, undefined,
      [{ cs: '1. člen', vi: 'số thứ nhất' }, { cs: '2. člen', vi: 'số thứ hai' }])
  }
  if (level === 'medium') {
    const a = int(rnd, 1, 7), b = int(rnd, 1, 7), part = int(rnd, 2, 30), tot = (a + b) * part
    return inp([a * part, b * part], 'g7-ratio-split', { cs: `Rozděl ${tot} Kč v poměru ${a} : ${b}.`, vi: `Chia ${tot} Kč theo tỉ số ${a} : ${b}.` },
      { cs: `Celkem ${a + b} ${pl(a + b, ['díl', 'díly', 'dílů'])}.`, vi: `Tổng cộng ${a + b} phần.` },
      { cs: `1 díl = ${tot} : ${a + b} = ${part} Kč → ${a * part} Kč a ${b * part} Kč`, vi: `1 phần = ${tot} : ${a + b} = ${part} Kč → ${a * part} Kč và ${b * part} Kč` }, {}, 'Kč',
      [{ cs: '1. část', vi: 'phần 1' }, { cs: '2. část', vi: 'phần 2' }])
  }
  const m = pick(rnd, [10000, 25000, 50000, 100000, 200000]), cm = int(rnd, 2, 15)
  const km = (cm * m) / 100000
  return inp([km], 'g7-ratio-map', { cs: `Mapa má měřítko 1 : ${nf(m)}. Vzdálenost na mapě je ${cm} cm. Kolik km je to ve skutečnosti?`, vi: `Bản đồ tỉ lệ 1 : ${nf(m)}. Khoảng cách trên bản đồ ${cm} cm. Ngoài thực tế là bao nhiêu km?` },
    { cs: '1 km = 100 000 cm.', vi: '1 km = 100 000 cm.' },
    { cs: `${cm} · ${nf(m)} = ${nf(cm * m)} cm = ${num(km)} km`, vi: `${cm} · ${nf(m)} = ${nf(cm * m)} cm = ${num(km)} km` }, {}, 'km')
})

const prop = mathLesson({
  id: 'g7-prop', grade: 7, icon: '⚖️',
  title: { cs: 'Přímá a nepřímá úměrnost, trojčlenka', vi: 'Tỉ lệ thuận, tỉ lệ nghịch, quy tắc tam suất' },
  theory: [
    { cs: 'Přímá úměrnost: kolikrát víc jednoho, tolikrát víc druhého (víc rohlíků → víc peněz).', vi: 'Tỉ lệ thuận: đại lượng này gấp bao nhiêu lần thì đại lượng kia cũng gấp bấy nhiêu (mua nhiều bánh → nhiều tiền).' },
    { cs: 'Nepřímá úměrnost: kolikrát víc jednoho, tolikrát méně druhého (víc dělníků → méně dní).', vi: 'Tỉ lệ nghịch: đại lượng này gấp lên thì đại lượng kia giảm đi bấy nhiêu lần (nhiều thợ → ít ngày).' },
    { cs: 'Trojčlenka: nejdřív spočítáme hodnotu pro 1 kus.', vi: 'Quy tắc tam suất: tính giá trị cho 1 đơn vị trước.' },
  ],
  terms: [{ cs: 'přímá úměrnost', vi: 'tỉ lệ thuận' }, { cs: 'nepřímá úměrnost', vi: 'tỉ lệ nghịch' }, { cs: 'trojčlenka', vi: 'quy tắc tam suất' }],
  remember: { cs: 'přímá: dělíme a násobíme · nepřímá: násobíme a dělíme', vi: 'thuận: chia rồi nhân · nghịch: nhân rồi chia' },
  phrases: [{ cs: 'Když je víc…, je víc, nebo méně…?', vi: 'Khi cái này nhiều hơn thì cái kia nhiều hơn hay ít hơn?' }],
  mistakes: ['Bài tỉ lệ nghịch nhưng tính như tỉ lệ thuận.'],
  parentTip: 'Hỏi con trước: nhiều người làm thì nhanh hơn hay chậm hơn? Từ đó biết thuận hay nghịch.',
}, (level, rnd) => {
  if (level === 'easy') {
    const p = int(rnd, 3, 25), n = int(rnd, 2, 6), m = int(rnd, 3, 12)
    return inp([p * m], 'g7-prop-direct', { cs: `${n} ${pl(n, ['sešit', 'sešity', 'sešitů'])} stojí ${p * n} Kč. Kolik stojí ${m} ${pl(m, ['sešit', 'sešity', 'sešitů'])}?`, vi: `${n} quyển vở giá ${p * n} Kč. ${m} quyển giá bao nhiêu?` },
      { cs: 'Nejdřív cena 1 sešitu.', vi: 'Tính giá 1 quyển trước.' }, { cs: `1 sešit: ${p * n} : ${n} = ${p} Kč, ${m} ${pl(m, ['sešit', 'sešity', 'sešitů'])}: ${p} · ${m} = ${p * m} Kč`, vi: `1 quyển: ${p * n} : ${n} = ${p} Kč, ${m} quyển: ${p} · ${m} = ${p * m} Kč` }, {}, 'Kč')
  }
  if (level === 'medium') {
    const total = pick(rnd, [12, 24, 36, 48, 60, 72]), ds = [2, 3, 4, 6, 8, 12].filter((x) => total % x === 0)
    const a = pick(rnd, ds), b = pick(rnd, ds.filter((x) => x !== a))
    return inp([total / b], 'g7-prop-inverse', { cs: `${a} ${pl(a, ['dělník', 'dělníci', 'dělníků'])} by práci ${a <= 4 ? 'udělali' : 'udělalo'} za ${total / a} ${pl(total / a, ['den', 'dny', 'dní'])}. Za kolik dní ji ${b <= 4 ? 'udělají' : 'udělá'} ${b} ${pl(b, ['dělník', 'dělníci', 'dělníků'])}?`, vi: `${a} công nhân làm xong việc trong ${total / a} ngày. ${b} công nhân làm xong trong mấy ngày?` },
      { cs: 'Víc dělníků → méně dní (nepřímá úměrnost).', vi: 'Nhiều thợ hơn → ít ngày hơn (tỉ lệ nghịch).' },
      { cs: `${a} · ${total / a} = ${total} dní pro 1 dělníka, ${total} : ${b} = ${total / b}`, vi: `1 người cần ${a} · ${total / a} = ${total} ngày, ${b} người: ${total} : ${b} = ${total / b} ngày` }, {}, 'dní')
  }
  const items: [string, string, string][] = [
    ['počet stejných rohlíků a jejich cena', 'số bánh mì và tổng tiền', 'přímá'], ['rychlost auta a doba jízdy na stejnou vzdálenost', 'vận tốc và thời gian đi cùng quãng đường', 'nepřímá'],
    ['počet malířů a doba malování', 'số thợ sơn và thời gian sơn', 'nepřímá'], ['ujetá vzdálenost a spotřeba benzínu', 'quãng đường và lượng xăng tiêu thụ', 'přímá'],
    ['počet kg jablek a cena', 'số kg táo và giá tiền', 'přímá'], ['počet dětí a kolik bonbonů dostane každé (stejný sáček)', 'số trẻ và số kẹo mỗi bé (cùng một túi)', 'nepřímá'],
  ]
  const [cs, vi, t] = pick(rnd, items)
  return choice(rnd, t, ['přímá', 'nepřímá'], 'g7-prop-type', { cs: `Jaká je úměrnost: ${cs}?`, vi: `Đây là tỉ lệ gì: ${vi}?` },
    { cs: 'Když jedno roste, roste i druhé?', vi: 'Khi một đại lượng tăng thì đại lượng kia tăng hay giảm?' },
    { cs: `${t === 'přímá' ? 'Přímá' : 'Nepřímá'} úměrnost.`, vi: t === 'přímá' ? 'Tỉ lệ thuận: cùng tăng.' : 'Tỉ lệ nghịch: một cái tăng, cái kia giảm.' })
})

const pct = mathLesson({
  id: 'g7-pct', grade: 7, icon: '💯',
  title: { cs: 'Procenta', vi: 'Phần trăm' },
  theory: [
    { cs: '1 % je setina celku. Celek je 100 %.', vi: '1 % là một phần trăm của tổng. Tổng là 100 %.' },
    { cs: 'Procentová část = základ · počet procent : 100.', vi: 'Giá trị phần trăm = số gốc · số phần trăm : 100.' },
    { cs: 'Sleva 20 % → zaplatíme 80 % původní ceny.', vi: 'Giảm giá 20 % → chỉ trả 80 % giá cũ.' },
  ],
  terms: [{ cs: 'základ', vi: 'số gốc (100 %)' }, { cs: 'procentová část', vi: 'giá trị phần trăm' }, { cs: 'počet procent', vi: 'số phần trăm' }, { cs: 'sleva, zdražení', vi: 'giảm giá, tăng giá' }],
  remember: { cs: '1 % = základ : 100', vi: '1 % = số gốc : 100' },
  phrases: [{ cs: 'Kolik je 1 %?', vi: '1 % là bao nhiêu?' }],
  mistakes: ['Giảm giá 20 % mà lấy 20 % làm giá phải trả.'],
  parentTip: 'Đi siêu thị Séc thấy biển „sleva 30 %“ – cho con tính giá sau giảm.',
}, (level, rnd) => {
  if (level === 'easy') {
    const p = pick(rnd, [5, 10, 20, 25, 30, 40, 50, 75]), z = int(rnd, 2, 40) * 20
    return inp([(z * p) / 100], 'g7-pct-part', { cs: `Kolik je ${p} % z ${z}?`, vi: `${p} % của ${z} là bao nhiêu?` },
      { cs: '1 % = základ : 100', vi: '1 % = số gốc : 100' }, { cs: `${z} : 100 · ${p} = ${num((z * p) / 100)}`, vi: `${z} : 100 · ${p} = ${num((z * p) / 100)}` })
  }
  if (level === 'medium') {
    const p = pick(rnd, [10, 20, 25, 40, 50, 60, 75, 80]), z = int(rnd, 2, 20) * 20, c = (z * p) / 100
    if (rnd() < 0.5)
      return inp([p], 'g7-pct-rate', { cs: `Kolik procent je ${num(c)} z ${z}?`, vi: `${num(c)} là bao nhiêu phần trăm của ${z}?` },
        { cs: 'Část : základ · 100', vi: 'Phần : số gốc · 100' }, { cs: `${num(c)} : ${z} · 100 = ${p} %`, vi: `${num(c)} : ${z} · 100 = ${p} %` }, {}, '%')
    return inp([z], 'g7-pct-base', { cs: `${p} % je ${num(c)}. Kolik je celek (100 %)?`, vi: `${p} % là ${num(c)}. Toàn bộ (100 %) là bao nhiêu?` },
      { cs: 'Nejdřív spočítej 1 %.', vi: 'Tính 1 % trước.' }, { cs: `1 % = ${num(c)} : ${p} = ${num(c / p)}, 100 % = ${z}`, vi: `1 % = ${num(c)} : ${p} = ${num(c / p)}, 100 % = ${z}` })
  }
  const p = pick(rnd, [10, 15, 20, 25, 30, 40]), price = int(rnd, 2, 50) * 20, up = rnd() < 0.3
  const res = (price * (100 + (up ? p : -p))) / 100
  return inp([res], 'g7-pct-discount', { cs: `Bunda stála ${nf(price)} Kč. Cena se ${up ? 'zvýšila' : 'snížila'} o ${p} %. Kolik stojí teď?`, vi: `Áo khoác giá ${nf(price)} Kč. Giá ${up ? 'tăng' : 'giảm'} ${p} %. Giá bây giờ là bao nhiêu?` },
    { cs: up ? `Nová cena je ${100 + p} % původní.` : `Zaplatíme ${100 - p} % původní ceny.`, vi: up ? `Giá mới bằng ${100 + p} % giá cũ.` : `Chỉ trả ${100 - p} % giá cũ.` },
    { cs: `${nf(price)} · ${100 + (up ? p : -p)} : 100 = ${nf(res)} Kč`, vi: `${nf(price)} · ${100 + (up ? p : -p)} : 100 = ${nf(res)} Kč` }, {}, 'Kč')
})

const area7 = mathLesson({
  id: 'g7-area', grade: 7, icon: '▱',
  title: { cs: 'Obsah rovnoběžníku, trojúhelníku a lichoběžníku', vi: 'Diện tích hình bình hành, tam giác, hình thang' },
  theory: [
    { cs: 'Rovnoběžník: S = a · v (strana krát výška k ní).', vi: 'Hình bình hành: S = a · h (cạnh nhân chiều cao ứng với cạnh đó).' },
    { cs: 'Trojúhelník: S = a · v : 2.', vi: 'Tam giác: S = a · h : 2.' },
    { cs: 'Lichoběžník: S = (a + c) · v : 2, kde a, c jsou základny.', vi: 'Hình thang: S = (a + c) · h : 2, với a, c là hai đáy.' },
  ],
  terms: [{ cs: 'rovnoběžník', vi: 'hình bình hành' }, { cs: 'lichoběžník, základna', vi: 'hình thang, đáy' }, { cs: 'výška', vi: 'chiều cao' }],
  remember: { cs: 'S▱ = a · v · S△ = a · v : 2 · S⏢ = (a + c) · v : 2', vi: 'Bình hành a · h · tam giác a · h : 2 · thang (a + c) · h : 2' },
  phrases: [{ cs: 'Která výška patří k této straně?', vi: 'Chiều cao nào ứng với cạnh này?' }],
  mistakes: ['Lấy cạnh bên thay cho chiều cao.', 'Tam giác quên chia 2.'],
  parentTip: 'Kiểm tra con luôn ghi đơn vị cm² cho diện tích.',
}, (level, rnd) => {
  const a = int(rnd, 3, 20), v = int(rnd, 2, 15)
  if (level === 'easy')
    return inp([a * v], 'g7-area-par', { cs: `Rovnoběžník má stranu a = ${a} cm a výšku k ní v = ${v} cm. Vypočítej obsah.`, vi: `Hình bình hành có cạnh a = ${a} cm, chiều cao h = ${v} cm. Tính diện tích.` },
      { cs: 'S = a · v', vi: 'S = a · h' }, { cs: `S = ${a} · ${v} = ${a * v} cm²`, vi: `S = ${a} · ${v} = ${a * v} cm²` }, {}, 'cm²')
  if (level === 'medium') {
    const vv = 2 * int(rnd, 1, 9)
    return inp([(a * vv) / 2], 'g7-area-tri', { cs: `Trojúhelník má stranu a = ${a} cm a výšku k ní v = ${vv} cm. Vypočítej obsah.`, vi: `Tam giác có cạnh a = ${a} cm, chiều cao h = ${vv} cm. Tính diện tích.` },
      { cs: 'S = a · v : 2', vi: 'S = a · h : 2' }, { cs: `S = ${a} · ${vv} : 2 = ${(a * vv) / 2} cm²`, vi: `S = ${a} · ${vv} : 2 = ${(a * vv) / 2} cm²` }, {}, 'cm²')
  }
  const c = int(rnd, 2, a + 6), vv = (a + c) % 2 ? 2 * int(rnd, 1, 8) : int(rnd, 2, 15)
  const s = ((a + c) * vv) / 2
  return inp([s], 'g7-area-trap', { cs: `Lichoběžník má základny a = ${a} cm, c = ${c} cm a výšku v = ${vv} cm. Vypočítej obsah.`, vi: `Hình thang có hai đáy a = ${a} cm, c = ${c} cm, chiều cao h = ${vv} cm. Tính diện tích.` },
    { cs: 'S = (a + c) · v : 2', vi: 'S = (a + c) · h : 2' }, { cs: `S = (${a} + ${c}) · ${vv} : 2 = ${s} cm²`, vi: `S = (${a} + ${c}) · ${vv} : 2 = ${s} cm²` }, {}, 'cm²')
})

const prism = mathLesson({
  id: 'g7-prism', grade: 7, icon: '🔷',
  title: { cs: 'Hranoly – objem a povrch', vi: 'Hình lăng trụ – thể tích và diện tích' },
  theory: [
    { cs: 'Objem hranolu V = S_p · v (obsah podstavy krát výška hranolu).', vi: 'Thể tích lăng trụ V = S_đáy · h (diện tích đáy nhân chiều cao).' },
    { cs: 'Povrch S = 2 · S_p + S_pl (dvě podstavy + plášť).', vi: 'Diện tích toàn phần = 2 · S_đáy + S_xung quanh.' },
    { cs: 'Plášť = obvod podstavy · výška hranolu.', vi: 'Diện tích xung quanh = chu vi đáy · chiều cao.' },
  ],
  terms: [{ cs: 'hranol, podstava', vi: 'lăng trụ, mặt đáy' }, { cs: 'plášť', vi: 'mặt xung quanh' }, { cs: 'trojboký hranol', vi: 'lăng trụ tam giác' }],
  remember: { cs: 'V = S_p · v', vi: 'V = S_đáy · h' },
  phrases: [{ cs: 'Co je podstava tohoto hranolu?', vi: 'Đáy của lăng trụ này là hình gì?' }],
  mistakes: ['Nhầm chiều cao của tam giác đáy với chiều cao lăng trụ.'],
  parentTip: 'Thanh sô-cô-la Toblerone là lăng trụ tam giác – ví dụ con thích nhất.',
}, (level, rnd) => {
  const v = int(rnd, 3, 20)
  if (level === 'easy') {
    const sp = int(rnd, 5, 60)
    return inp([sp * v], 'g7-prism-vol', { cs: `Hranol má obsah podstavy ${sp} cm² a výšku ${v} cm. Jaký má objem?`, vi: `Lăng trụ có diện tích đáy ${sp} cm², chiều cao ${v} cm. Thể tích bằng bao nhiêu?` },
      { cs: 'V = S_p · v', vi: 'V = S_đáy · h' }, { cs: `V = ${sp} · ${v} = ${sp * v} cm³`, vi: `V = ${sp} · ${v} = ${sp * v} cm³` }, {}, 'cm³')
  }
  const [a, b, c] = pick(rnd, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]])
  if (level === 'medium')
    return inp([(a * b * v) / 2], 'g7-prism-tri', { cs: `Podstavou hranolu je pravoúhlý trojúhelník s odvěsnami ${a} cm a ${b} cm. Výška hranolu je ${v} cm. Vypočítej objem.`, vi: `Đáy lăng trụ là tam giác vuông có hai cạnh góc vuông ${a} cm và ${b} cm. Chiều cao lăng trụ ${v} cm. Tính thể tích.` },
      { cs: 'S_p = a · b : 2, pak V = S_p · v.', vi: 'S_đáy = a · b : 2, rồi V = S_đáy · h.' }, { cs: `S_p = ${a} · ${b} : 2 = ${(a * b) / 2} cm², V = ${(a * b) / 2} · ${v} = ${(a * b * v) / 2} cm³`, vi: `S_đáy = ${(a * b) / 2} cm², V = ${(a * b) / 2} · ${v} = ${(a * b * v) / 2} cm³` }, {}, 'cm³')
  const s = a * b + (a + b + c) * v
  return inp([s], 'g7-prism-surf', { cs: `Podstavou hranolu je pravoúhlý trojúhelník se stranami ${a}, ${b} a ${c} cm (přepona ${c} cm). Výška hranolu je ${v} cm. Vypočítej povrch.`, vi: `Đáy lăng trụ là tam giác vuông cạnh ${a}, ${b}, ${c} cm (cạnh huyền ${c} cm). Chiều cao lăng trụ ${v} cm. Tính diện tích toàn phần.` },
    { cs: 'S = 2 · S_p + obvod podstavy · v', vi: 'S = 2 · S_đáy + chu vi đáy · h' },
    { cs: `2 · ${(a * b) / 2} + ${a + b + c} · ${v} = ${s} cm²`, vi: `2 · ${(a * b) / 2} + ${a + b + c} · ${v} = ${s} cm²` }, {}, 'cm²')
})

export const math67: Lesson[] = [dec6, divis, angles, triangle, cuboid, units6, fr7, int7, ratio, prop, pct, area7, prism]
