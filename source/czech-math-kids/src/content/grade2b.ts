// Toán lớp 2 – các chủ đề bổ sung
import type { Lesson, Exercise } from '../types'
import { int, pick, pl, je } from '../engine/util'

const inp = (answers: (string | number)[], skill: string, prompt: Exercise['prompt'], hint: Exercise['hint'], explain: Exercise['explain'], extra: Partial<Exercise> = {}, labels?: Exercise['prompt'][], suffix?: string): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: answers.map((a, i) => ({ answer: String(a), label: labels?.[i], suffix })), ...extra })
const cmp = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')

const num100: Lesson = {
  id: 'g2-num100', grade: 2, icon: '💯',
  title: { cs: 'Čísla do 100', vi: 'Các số đến 100' },
  rvp: 'RVP ZV – Číslo a početní operace, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Dvojciferné číslo má desítky a jednotky: 47 = 4 desítky a 7 jednotek.', vi: 'Số có 2 chữ số gồm chục và đơn vị: 47 = 4 chục và 7 đơn vị.' },
    { cs: 'Porovnáváme nejdřív desítky, potom jednotky.', vi: 'So sánh hàng chục trước, rồi hàng đơn vị.' },
    { cs: 'O 10 větší: desítek je o jednu víc (37 → 47).', vi: 'Lớn hơn 10: thêm 1 chục (37 → 47).' },
  ],
  examples: [{ cs: '58 > 49, protože 5 desítek > 4 desítky', vi: '58 > 49 vì 5 chục > 4 chục' }],
  terms: [{ cs: 'desítky', vi: 'chục' }, { cs: 'jednotky', vi: 'đơn vị' }, { cs: 'o 10 větší / menší', vi: 'lớn hơn / nhỏ hơn 10' }],
  remember: { cs: '47 = 40 + 7\n4 desítky, 7 jednotek', vi: '47 = 40 + 7\n4 chục, 7 đơn vị' },
  phrases: [{ cs: 'Kolik má desítek?', vi: 'Có mấy chục?' }, { cs: 'Kolik má jednotek?', vi: 'Có mấy đơn vị?' }, { cs: 'Které číslo je větší?', vi: 'Số nào lớn hơn?' }],
  mistakes: ['Đọc ngược số (47 thành 74).', 'So sánh hàng đơn vị trước hàng chục.'],
  parentTip: 'Tiền xu 10 Kč và 1 Kč là đồ dùng tuyệt vời: 47 Kč = 4 đồng 10 Kč và 7 đồng 1 Kč.',
  gen(level, rnd) {
    const n = int(rnd, 11, 99)
    if (level === 'easy')
      return inp([Math.floor(n / 10), n % 10], 'g2-place', { cs: `Kolik desítek a kolik jednotek má číslo ${n}?`, vi: `Số ${n} có mấy chục và mấy đơn vị?` },
        { cs: 'První číslice = desítky, druhá = jednotky.', vi: 'Chữ số đầu là chục, chữ số sau là đơn vị.' },
        { cs: `${n} = ${Math.floor(n / 10) * 10} + ${n % 10}`, vi: `${n} = ${Math.floor(n / 10)} chục và ${n % 10} đơn vị` }, {},
        [{ cs: 'desítky', vi: 'chục' }, { cs: 'jednotky', vi: 'đơn vị' }])
    if (level === 'medium') {
      const m = rnd() < 0.15 ? n : int(rnd, 11, 99)
      return { kind: 'choice', skill: 'g2-compare', choices: ['<', '=', '>'], answer: cmp(n, m),
        prompt: { cs: `Porovnej: ${n} ☐ ${m}`, vi: `So sánh: ${n} ☐ ${m}` }, hint: { cs: 'Nejdřív desítky.', vi: 'So sánh hàng chục trước.' },
        explain: { cs: `${n} ${cmp(n, m)} ${m}`, vi: `${n} ${cmp(n, m)} ${m}` } }
    }
    const up = rnd() < 0.5
    const k = up ? int(rnd, 10, 89) : int(rnd, 20, 99)
    const r = up ? k + 10 : k - 10
    return inp([r], 'g2-plus10', { cs: `Které číslo je o 10 ${up ? 'větší' : 'menší'} než ${k}?`, vi: `Số nào ${up ? 'lớn' : 'nhỏ'} hơn ${k} là 10?` },
      { cs: 'Změní se jen desítky.', vi: 'Chỉ hàng chục thay đổi.' }, { cs: `${k} ${up ? '+' : '−'} 10 = ${r}`, vi: `${k} ${up ? '+' : '−'} 10 = ${r}` })
  },
}

const units2: Lesson = {
  id: 'g2-units', grade: 2, icon: '📏',
  title: { cs: 'Jednotky: cm, m, kg, l', vi: 'Đơn vị đo: cm, m, kg, l' },
  rvp: 'RVP ZV – Závislosti, vztahy a práce s daty (jednotky), đầu ra cuối lớp 3; tùy bộ sách',
  theory: [
    { cs: 'Délku měříme v centimetrech (cm) a metrech (m). 1 m = 100 cm.', vi: 'Độ dài đo bằng xăng-ti-mét (cm) và mét (m). 1 m = 100 cm.' },
    { cs: 'Hmotnost měříme v kilogramech (kg).', vi: 'Khối lượng (cân nặng) đo bằng ki-lô-gam (kg).' },
    { cs: 'Objem tekutin měříme v litrech (l).', vi: 'Lượng chất lỏng đo bằng lít (l).' },
  ],
  examples: [{ cs: '2 m = 200 cm, 1 m 30 cm = 130 cm', vi: '2 m = 200 cm, 1 m 30 cm = 130 cm' }],
  terms: [{ cs: 'centimetr, metr', vi: 'xăng-ti-mét, mét' }, { cs: 'kilogram', vi: 'ki-lô-gam' }, { cs: 'litr', vi: 'lít' }, { cs: 'měříme', vi: 'đo' }, { cs: 'váží', vi: 'nặng' }],
  remember: { cs: '1 m = 100 cm', vi: '1 m = 100 cm' },
  phrases: [{ cs: 'Kolik to měří?', vi: 'Cái này dài bao nhiêu?' }, { cs: 'Kolik to váží?', vi: 'Cái này nặng bao nhiêu?' }, { cs: 'Jeden metr je sto centimetrů.', vi: 'Một mét bằng một trăm xăng-ti-mét.' }],
  mistakes: ['Nghĩ 1 m = 10 cm.', 'Dùng sai đơn vị: chai nước đo bằng l chứ không phải kg.'],
  parentTip: 'Đo đồ thật bằng thước dây: chiều cao của con (cm), cân túi đường 1 kg, chai nước 1 l.',
  gen(level, rnd) {
    if (level === 'easy') {
      const m = int(rnd, 1, 9)
      return inp([m * 100], 'g2-m-cm', { cs: `${m} m = ? cm`, vi: `${m} m = ? cm` }, { cs: '1 m = 100 cm', vi: '1 m = 100 cm' }, { cs: `${m} · 100 = ${m * 100}, tedy ${m} m = ${m * 100} cm`, vi: `${m} m = ${m * 100} cm` }, {}, undefined, 'cm')
    }
    if (level === 'medium') {
      const m = int(rnd, 1, 5), c = int(rnd, 1, 9) * 10
      return inp([m * 100 + c], 'g2-m-cm-mix', { cs: `${m} m ${c} cm = ? cm`, vi: `${m} m ${c} cm = ? cm` }, { cs: 'Metry převeď na centimetry a přičti.', vi: 'Đổi mét sang cm rồi cộng.' }, { cs: `${m * 100} + ${c} = ${m * 100 + c}`, vi: `${m * 100} + ${c} = ${m * 100 + c} cm` }, {}, undefined, 'cm')
    }
    const q = pick(rnd, [
      { cs: 'Kolik váží pytel brambor?', vi: 'Bao khoai tây nặng bao nhiêu?', a: '5 kg', o: ['5 l', '5 cm'] },
      { cs: 'Kolik vody je v kbelíku?', vi: 'Xô có bao nhiêu nước?', a: '10 l', o: ['10 kg', '10 m'] },
      { cs: 'Jak dlouhá je tužka?', vi: 'Bút chì dài bao nhiêu?', a: '15 cm', o: ['15 m', '15 kg'] },
      { cs: 'Jak vysoký je strom?', vi: 'Cái cây cao bao nhiêu?', a: '8 m', o: ['8 cm', '8 l'] },
      { cs: 'Kolik mléka je v krabici?', vi: 'Hộp sữa có bao nhiêu sữa?', a: '1 l', o: ['1 m', '1 cm'] },
      { cs: 'Kolik váží meloun?', vi: 'Quả dưa hấu nặng bao nhiêu?', a: '3 kg', o: ['3 cm', '3 l'] },
    ])
    return { kind: 'choice', skill: 'g2-unit-choose', choices: [q.a, ...q.o].sort(), answer: q.a,
      prompt: { cs: q.cs, vi: q.vi }, hint: { cs: 'Délka → cm, m. Hmotnost → kg. Tekutina → l.', vi: 'Dài → cm, m. Nặng → kg. Chất lỏng → l.' },
      explain: { cs: `Správně je ${q.a}.`, vi: `Đáp án đúng: ${q.a}.` } }
  },
}

const segment: Lesson = {
  id: 'g2-segment', grade: 2, icon: '📐',
  title: { cs: 'Geometrie: úsečka', vi: 'Hình học: đoạn thẳng' },
  rvp: 'RVP ZV – Geometrie v rovině (měří délku úsečky), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Úsečka je rovná čára mezi dvěma body, např. A a B. Píšeme AB.', vi: 'Đoạn thẳng là đường thẳng nối hai điểm, ví dụ A và B. Viết là AB.' },
    { cs: 'Délku měříme pravítkem v centimetrech.', vi: 'Đo độ dài bằng thước kẻ, đơn vị cm.' },
    { cs: 'Pravítko přiložíme nulou k bodu A.', vi: 'Đặt vạch số 0 của thước trùng điểm A.' },
  ],
  examples: [{ cs: 'Bod A je na 0, bod B na 7 → |AB| = 7 cm', vi: 'A ở vạch 0, B ở vạch 7 → AB dài 7 cm' }],
  terms: [{ cs: 'úsečka', vi: 'đoạn thẳng' }, { cs: 'bod', vi: 'điểm' }, { cs: 'pravítko', vi: 'thước kẻ' }, { cs: 'délka', vi: 'độ dài' }],
  remember: { cs: 'Měříme od nuly!', vi: 'Đo bắt đầu từ vạch số 0!' },
  phrases: [{ cs: 'Změř úsečku.', vi: 'Đo đoạn thẳng.' }, { cs: 'Přilož pravítko k bodu A.', vi: 'Đặt thước vào điểm A.' }, { cs: 'Jak dlouhá je úsečka?', vi: 'Đoạn thẳng dài bao nhiêu?' }],
  mistakes: ['Đặt thước từ vạch 1 thay vì vạch 0.', 'Quên viết đơn vị cm.'],
  parentTip: 'Cho con dùng thước thật đo các đoạn thẳng mẹ vẽ trên giấy.',
  gen(level, rnd) {
    if (level === 'easy') {
      const t = int(rnd, 2, 12)
      return inp([t], 'g2-measure', { cs: 'Jak dlouhá je úsečka AB?', vi: 'Đoạn thẳng AB dài bao nhiêu?' }, { cs: 'Podívej se, u kterého čísla končí bod B.', vi: 'Xem điểm B ở vạch số mấy.' }, { cs: `|AB| = ${t} cm`, vi: `AB dài ${t} cm` }, { visual: { type: 'ruler', from: 0, to: t } }, undefined, 'cm')
    }
    if (level === 'medium') {
      const f = int(rnd, 1, 6), t = int(rnd, f + 2, 12)
      return inp([t - f], 'g2-measure-offset', { cs: 'Jak dlouhá je úsečka AB? (Nezačíná na nule!)', vi: 'Đoạn AB dài bao nhiêu? (Không bắt đầu từ 0!)' }, { cs: 'Odečti: kde končí − kde začíná.', vi: 'Lấy vạch cuối trừ vạch đầu.' }, { cs: `${t} − ${f} = ${t - f}`, vi: `${t} − ${f} = ${t - f} cm` }, { visual: { type: 'ruler', from: f, to: t } }, undefined, 'cm')
    }
    const a = int(rnd, 3, 12), d = int(rnd, 1, 8), longer = rnd() < 0.5
    const r = longer ? a + d : Math.max(1, a - d)
    const dd = longer ? d : a - r
    return inp([r], 'g2-segment-word', { cs: `Úsečka AB měří ${a} cm. Úsečka CD je o ${dd} cm ${longer ? 'delší' : 'kratší'}. Kolik měří CD?`, vi: `Đoạn AB dài ${a} cm. Đoạn CD ${longer ? 'dài hơn' : 'ngắn hơn'} ${dd} cm. CD dài bao nhiêu?` },
      { cs: longer ? 'Delší → přičti.' : 'Kratší → odečti.', vi: longer ? 'Dài hơn → cộng.' : 'Ngắn hơn → trừ.' }, { cs: `${a} ${longer ? '+' : '−'} ${dd} = ${r}`, vi: `${a} ${longer ? '+' : '−'} ${dd} = ${r} cm` }, {}, undefined, 'cm')
  },
}

const word2: Lesson = {
  id: 'g2-word', grade: 2, icon: '📖',
  title: { cs: 'Slovní úlohy', vi: 'Bài toán có lời văn' },
  rvp: 'RVP ZV – Číslo a početní operace (řeší slovní úlohy), đầu ra cuối lớp 3',
  theory: [
    { cs: '„O 5 více“ → přičítáme 5. „O 5 méně“ → odčítáme 5.', vi: '„Nhiều hơn 5“ → cộng 5. „Ít hơn 5“ → trừ 5.' },
    { cs: '„3krát více“ nebo „po 4 v každé“ → násobíme.', vi: '„Gấp 3 lần“ hoặc „mỗi … có 4“ → làm phép nhân.' },
    { cs: '„Rozdělíme na stejné části“ → dělíme.', vi: '„Chia đều“ → làm phép chia.' },
  ],
  examples: [{ cs: 'V 1 krabici jsou 4 koláče. Ve 3 krabicích: 3 · 4 = 12 koláčů.', vi: '1 hộp có 4 bánh. 3 hộp: 3 · 4 = 12 bánh.' }],
  terms: [{ cs: 'o … více / méně', vi: 'nhiều hơn / ít hơn …' }, { cs: 'v každé', vi: 'trong mỗi' }, { cs: 'rozdělit', vi: 'chia' }, { cs: 'celkem', vi: 'tất cả' }],
  remember: { cs: 'Zápis → výpočet → odpověď', vi: 'Tóm tắt → phép tính → câu trả lời' },
  phrases: [{ cs: 'Co víme a na co se ptáme?', vi: 'Biết gì và hỏi gì?' }, { cs: 'Je to více, nebo méně?', vi: 'Nhiều hơn hay ít hơn?' }],
  mistakes: ['Nhầm „o 5 více“ (cộng 5) với „5krát více“ (nhân 5).'],
  parentTip: 'Đọc đề tiếng Việt cho con, rồi hỏi: „Thêm, bớt, gấp lên hay chia ra?“',
  gen(level, rnd) {
    const t = level === 'easy' ? 0 : level === 'medium' ? pick(rnd, [0, 1]) : pick(rnd, [1, 2])
    if (t === 0) {
      const a = int(rnd, 12, 60), more = rnd() < 0.5, d = more ? int(rnd, 3, 30) : int(rnd, 3, a - 2)
      const r = more ? a + d : a - d
      return inp([r], 'g2-word-more', { cs: `Jana má ${a} Kč. Pavel má o ${d} Kč ${more ? 'více' : 'méně'}. Kolik korun má Pavel?`, vi: `Jana có ${a} Kč. Pavel có ${more ? 'nhiều' : 'ít'} hơn ${d} Kč. Pavel có bao nhiêu tiền?` },
        { cs: more ? '„O … více“ → přičti.' : '„O … méně“ → odečti.', vi: more ? 'Nhiều hơn → cộng.' : 'Ít hơn → trừ.' }, { cs: `${a} ${more ? '+' : '−'} ${d} = ${r}`, vi: `${a} ${more ? '+' : '−'} ${d} = ${r} Kč` }, {}, undefined, 'Kč')
    }
    const x = int(rnd, 2, 5), y = int(rnd, 2, 10)
    const KOLAC: [string, string, string] = ['koláč', 'koláče', 'koláčů']
    const KRABICE: [string, string, string] = ['krabici', 'krabicích', 'krabicích']
    if (t === 1)
      return inp([x * y], 'g2-word-mul', { cs: `V jedné krabici ${je(x)} ${x} ${pl(x, KOLAC)}. Kolik koláčů je v ${y} ${pl(y, KRABICE)}?`, vi: `Một hộp có ${x} cái bánh. ${y} hộp có bao nhiêu cái bánh?` },
        { cs: `${y}krát po ${x}.`, vi: `${y} lần, mỗi lần ${x}.` }, { cs: `${y} · ${x} = ${x * y}`, vi: `${y} · ${x} = ${x * y} cái bánh` })
    return inp([y], 'g2-word-div', { cs: `Máma rozdělila ${x * y} ${pl(x * y, ['bonbon', 'bonbony', 'bonbonů'])} stejně do ${x} sáčků. Kolik bonbonů je v každém sáčku?`, vi: `Mẹ chia đều ${x * y} cái kẹo vào ${x} túi. Mỗi túi có mấy cái kẹo?` },
      { cs: 'Rozdělit stejně → dělit.', vi: 'Chia đều → làm phép chia.' }, { cs: `${x * y} : ${x} = ${y}`, vi: `${x * y} : ${x} = ${y} cái kẹo` })
  },
}

export const grade2b = [num100, units2, segment, word2]
