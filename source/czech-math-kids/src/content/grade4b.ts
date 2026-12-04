// Toán lớp 4 – các chủ đề bổ sung
import type { Lesson, Exercise } from '../types'
import { int, pick, fmt, shuffle } from '../engine/util'

const inp = (answers: (string | number)[], skill: string, prompt: Exercise['prompt'], hint: Exercise['hint'], explain: Exercise['explain'], extra: Partial<Exercise> = {}, suffix?: string): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: answers.map((a) => ({ answer: String(a), suffix })), ...extra })
const cmp = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')
const PLACES = [
  { p: 1, cs: 'jednotek', vi: 'đơn vị' }, { p: 10, cs: 'desítek', vi: 'chục' }, { p: 100, cs: 'stovek', vi: 'trăm' },
  { p: 1000, cs: 'tisíců', vi: 'nghìn' }, { p: 10000, cs: 'desetitisíců', vi: 'chục nghìn' }, { p: 100000, cs: 'statisíců', vi: 'trăm nghìn' },
]

const million: Lesson = {
  id: 'g4-million', grade: 4, icon: '🏙️',
  title: { cs: 'Čísla do milionu', vi: 'Các số đến một triệu' },
  rvp: 'RVP ZV – Číslo a početní operace (čte, zapisuje a porovnává přirozená čísla), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Velká čísla píšeme po trojicích s mezerou: 45 327, 308 150.', vi: 'Số lớn viết tách nhóm 3 chữ số bằng khoảng trắng: 45 327, 308 150 (ở Séc không dùng dấu chấm).' },
    { cs: 'Řády zprava: jednotky, desítky, stovky, tisíce, desetitisíce, statisíce.', vi: 'Các hàng từ phải sang: đơn vị, chục, trăm, nghìn, chục nghìn, trăm nghìn.' },
    { cs: 'Porovnáváme od nejvyššího řádu.', vi: 'So sánh từ hàng cao nhất.' },
  ],
  examples: [{ cs: '45 327: číslice 5 je na místě tisíců.', vi: '45 327: chữ số 5 ở hàng nghìn.' }],
  terms: [{ cs: 'jednotky, desítky, stovky', vi: 'đơn vị, chục, trăm' }, { cs: 'tisíce, desetitisíce, statisíce', vi: 'nghìn, chục nghìn, trăm nghìn' }, { cs: 'milion', vi: 'một triệu' }, { cs: 'řád', vi: 'hàng' }],
  remember: { cs: '1 000 000 = milion\nPíšeme po trojicích: 452 108', vi: '1 000 000 = một triệu\nViết tách nhóm ba: 452 108' },
  phrases: [{ cs: 'Přečti to číslo.', vi: 'Đọc số này.' }, { cs: 'Která číslice je na místě tisíců?', vi: 'Chữ số nào ở hàng nghìn?' }],
  mistakes: ['Đếm hàng từ bên trái thay vì bên phải.', 'Viết dấu chấm phân cách (45.327) – ở Séc dùng khoảng trắng.'],
  parentTip: 'Giá nhà, xe trên quảng cáo là ví dụ hay để đọc số lớn bằng tiếng Séc cùng con.',
  gen(level, rnd) {
    const n = int(rnd, 10000, 999999)
    if (level === 'easy') {
      const pl = pick(rnd, PLACES.slice(1, 6).filter((x) => x.p <= n))
      const d = Math.floor(n / pl.p) % 10
      return inp([d], 'g4-digit', { cs: `Která číslice je v čísle ${fmt(n)} na místě ${pl.cs}?`, vi: `Trong số ${fmt(n)}, chữ số nào ở hàng ${pl.vi}?` },
        { cs: 'Počítej řády zprava: jednotky, desítky, stovky…', vi: 'Đếm hàng từ phải sang: đơn vị, chục, trăm…' }, { cs: `Na místě ${pl.cs} je ${d}.`, vi: `Hàng ${pl.vi} là chữ số ${d}.` })
    }
    if (level === 'medium') {
      const m = rnd() < 0.5 ? n + pick(rnd, [-1, 1]) * pick(rnd, [10, 100, 1000, 9000]) : int(rnd, 10000, 999999)
      return { kind: 'choice', skill: 'g4-compare', choices: ['<', '=', '>'], answer: cmp(n, m), prompt: { cs: `Porovnej: ${fmt(n)} ☐ ${fmt(m)}`, vi: `So sánh: ${fmt(n)} ☐ ${fmt(m)}` },
        hint: { cs: 'Porovnávej od nejvyššího řádu.', vi: 'So sánh từ hàng cao nhất.' }, explain: { cs: `${fmt(n)} ${cmp(n, m)} ${fmt(m)}`, vi: `${fmt(n)} ${cmp(n, m)} ${fmt(m)}` } }
    }
    const step = pick(rnd, [100, 1000, 10000]), up = rnd() < 0.5
    const r = up ? n + step : n - step
    return inp([r], 'g4-plus-step', { cs: `Které číslo je o ${fmt(step)} ${up ? 'větší' : 'menší'} než ${fmt(n)}?`, vi: `Số nào ${up ? 'lớn' : 'nhỏ'} hơn ${fmt(n)} là ${fmt(step)}?` },
      { cs: 'Změní se hlavně jeden řád.', vi: 'Chủ yếu chỉ một hàng thay đổi.' }, { cs: `${n} ${up ? '+' : '−'} ${step} = ${r}`, vi: `${fmt(n)} ${up ? '+' : '−'} ${fmt(step)} = ${fmt(r)}` })
  },
}

const fractions4: Lesson = {
  id: 'g4-fractions', grade: 4, icon: '🥧',
  title: { cs: 'Zlomky – část celku', vi: 'Phân số – một phần của tổng thể' },
  rvp: 'RVP ZV M-5-1-05 (modeluje a určí část celku, zápis zlomku), đầu ra cuối lớp 5; tùy bộ sách lớp 4 hoặc 5',
  theory: [
    { cs: 'Celek rozdělíme na stejné díly. 1/4 je jeden ze čtyř dílů.', vi: 'Chia một vật thành các phần bằng nhau. 1/4 là một trong bốn phần.' },
    { cs: 'Polovina = 1/2, třetina = 1/3, čtvrtina = 1/4.', vi: 'Một nửa = 1/2, một phần ba = 1/3, một phần tư = 1/4.' },
    { cs: '1/4 z 12 = 12 : 4 = 3.', vi: '1/4 của 12 = 12 : 4 = 3.' },
  ],
  examples: [{ cs: 'Polovina z 10 je 5.', vi: 'Một nửa của 10 là 5.' }],
  terms: [{ cs: 'zlomek', vi: 'phân số' }, { cs: 'polovina, třetina, čtvrtina', vi: 'một nửa, một phần ba, một phần tư' }, { cs: 'celek', vi: 'tổng thể' }, { cs: 'díl', vi: 'phần' }],
  remember: { cs: '1/n z čísla = číslo : n', vi: '1/n của một số = số đó : n' },
  phrases: [{ cs: 'Rozděl to na stejné díly.', vi: 'Chia thành các phần bằng nhau.' }, { cs: 'Kolik je polovina z deseti?', vi: 'Một nửa của 10 là bao nhiêu?' }],
  mistakes: ['Các phần không bằng nhau vẫn gọi là phân số.', 'Lấy số nhân với mẫu thay vì chia.'],
  parentTip: 'Cắt bánh, chia kẹo thật: „một phần ba số kẹo cho em“.',
  gen(level, rnd) {
    const den = pick(rnd, [2, 3, 4, 5, 6, 8])
    if (level === 'easy') {
      const num = int(rnd, 1, den - 1)
      const ex = inp([`${num}/${den}`], 'g4-frac-read', { cs: 'Jaká část je vybarvená? Napiš zlomek.', vi: 'Phần tô màu là bao nhiêu? Viết phân số.' },
        { cs: 'Dole: kolik dílů celkem. Nahoře: kolik vybarvených.', vi: 'Dưới: tổng số phần. Trên: số phần tô màu.' }, { cs: `${num}/${den}`, vi: `${num}/${den}` }, { visual: { type: 'fraction', num, den } })
      ex.fields![0].equiv = true
      return ex
    }
    const m = int(rnd, 2, 10), n = den * m
    if (level === 'medium')
      return inp([m], 'g4-frac-unit-of', { cs: `Kolik je 1/${den} z ${n}?`, vi: `1/${den} của ${n} là bao nhiêu?` }, { cs: `Vyděl ${n} : ${den}.`, vi: `Lấy ${n} : ${den}.` }, { cs: `${n} : ${den} = ${m}`, vi: `${n} : ${den} = ${m}` })
    const a = int(rnd, 1, den - 1), b = int(rnd, 1, den - 1)
    return { kind: 'choice', skill: 'g4-frac-compare', choices: ['<', '=', '>'], answer: cmp(a, b), prompt: { cs: `Porovnej: ${a}/${den} ☐ ${b}/${den}`, vi: `So sánh: ${a}/${den} ☐ ${b}/${den}` },
      hint: { cs: 'Stejný jmenovatel → porovnej čitatele.', vi: 'Cùng mẫu → so sánh tử số.' }, explain: { cs: `${a}/${den} ${cmp(a, b)} ${b}/${den}`, vi: `${a}/${den} ${cmp(a, b)} ${b}/${den}` } }
  },
}

const CONV4: [string, string, number, string][] = [
  ['km', 'm', 1000, 'km → m'], ['t', 'kg', 1000, 'tấn → kg'], ['kg', 'g', 1000, 'kg → g'], ['l', 'ml', 1000, 'lít → ml'], ['h', 'min', 60, 'giờ → phút'], ['m', 'cm', 100, 'm → cm'],
]
const units4: Lesson = {
  id: 'g4-units', grade: 4, icon: '⚖️',
  title: { cs: 'Jednotky a převody', vi: 'Đơn vị đo và đổi đơn vị' },
  rvp: 'RVP ZV – Závislosti, vztahy a práce s daty (převody jednotek), đầu ra cuối lớp 5',
  theory: [
    { cs: '1 km = 1000 m, 1 t = 1000 kg, 1 kg = 1000 g, 1 l = 1000 ml', vi: '1 km = 1000 m, 1 tấn = 1000 kg, 1 kg = 1000 g, 1 l = 1000 ml' },
    { cs: '1 h = 60 min', vi: '1 giờ = 60 phút' },
    { cs: 'Smíšené jednotky: 2 km 350 m = 2350 m.', vi: 'Đơn vị kép: 2 km 350 m = 2350 m.' },
  ],
  examples: [{ cs: '3 t = 3000 kg, 1 h 15 min = 75 min', vi: '3 tấn = 3000 kg, 1 giờ 15 phút = 75 phút' }],
  terms: [{ cs: 'tuna (t)', vi: 'tấn' }, { cs: 'mililitr (ml)', vi: 'mi-li-lít' }, { cs: 'převod jednotek', vi: 'đổi đơn vị' }],
  remember: { cs: 'kilo = 1000\nmili = tisícina', vi: '„kilo“ = 1000\n„mili“ = một phần nghìn' },
  phrases: [{ cs: 'Převeď na metry.', vi: 'Đổi sang mét.' }, { cs: 'Kolik gramů má kilogram?', vi: 'Một ki-lô-gam có bao nhiêu gam?' }],
  mistakes: ['2 km 50 m viết thành 250 m (đúng là 2050 m).', 'Giờ – phút theo hệ 60.'],
  parentTip: 'Đọc nhãn chai nước (ml, l), gói đường (g, kg) trong bếp cùng con.',
  gen(level, rnd) {
    const [big, small, k, vi] = pick(rnd, CONV4)
    if (level === 'easy') {
      const x = int(rnd, 2, 9)
      return inp([x * k], `g4-conv`, { cs: `${x} ${big} = ? ${small}`, vi: `${x} ${big} = ? ${small} (${vi})` }, { cs: `1 ${big} = ${k} ${small}`, vi: `1 ${big} = ${k} ${small}` }, { cs: `${x} · ${k} = ${x * k}`, vi: `${x} · ${k} = ${x * k} ${small}` }, {}, small)
    }
    if (level === 'medium') {
      const x = int(rnd, 1, 9), y = int(rnd, 1, k - 1)
      const yy = k === 60 ? int(rnd, 5, 55) : y
      return inp([x * k + yy], 'g4-conv-mixed', { cs: `${x} ${big} ${yy} ${small} = ? ${small}`, vi: `${x} ${big} ${yy} ${small} = ? ${small}` }, { cs: `Převeď ${big} na ${small} a přičti.`, vi: `Đổi ${big} sang ${small} rồi cộng.` }, { cs: `${x} · ${k} + ${yy} = ${x * k + yy}`, vi: `${x} · ${k} + ${yy} = ${x * k + yy} ${small}` }, {}, small)
    }
    const x = int(rnd, 2, 9)
    return inp([x], 'g4-conv-back', { cs: `${x * k} ${small} = ? ${big}`, vi: `${x * k} ${small} = ? ${big}` }, { cs: `Děl ${k}.`, vi: `Chia cho ${k}.` }, { cs: `${x * k} : ${k} = ${x}`, vi: `${x * k} : ${k} = ${x}` }, {}, big)
  },
}

const GEO_Q: { cs: string; vi: string; a: string; o: string[]; ex: string; exVi: string }[] = [
  { cs: 'Dvě přímky, které se nikdy neprotnou, jsou…', vi: 'Hai đường thẳng không bao giờ cắt nhau là…', a: 'rovnoběžky', o: ['kolmice', 'úsečky'], ex: 'Rovnoběžky se nikdy neprotnou.', exVi: 'Hai đường song song (rovnoběžky) không bao giờ cắt nhau.' },
  { cs: 'Dvě přímky, které svírají pravý úhel, jsou…', vi: 'Hai đường thẳng tạo thành góc vuông là…', a: 'kolmice', o: ['rovnoběžky', 'polopřímky'], ex: 'Kolmice svírají pravý úhel.', exVi: 'Hai đường vuông góc (kolmice) tạo góc vuông.' },
  { cs: 'Kolik pravých úhlů má obdélník?', vi: 'Hình chữ nhật có mấy góc vuông?', a: '4', o: ['2', '3'], ex: 'Obdélník má 4 pravé úhly.', exVi: 'Hình chữ nhật có 4 góc vuông.' },
  { cs: 'Čím rýsujeme kolmici?', vi: 'Dùng dụng cụ gì để vẽ đường vuông góc?', a: 'trojúhelník s ryskou', o: ['kružítko', 'guma'], ex: 'Kolmici rýsujeme trojúhelníkem s ryskou.', exVi: 'Vẽ đường vuông góc bằng thước ê-ke có vạch giữa (trojúhelník s ryskou).' },
  { cs: 'Čím rýsujeme kružnici?', vi: 'Dùng dụng cụ gì để vẽ đường tròn?', a: 'kružítko', o: ['pravítko', 'trojúhelník s ryskou'], ex: 'Kružnici rýsujeme kružítkem.', exVi: 'Vẽ đường tròn bằng com-pa (kružítko).' },
  { cs: 'Protilehlé strany obdélníku jsou…', vi: 'Các cạnh đối diện của hình chữ nhật là…', a: 'rovnoběžné', o: ['kolmé', 'různě dlouhé'], ex: 'Protilehlé strany obdélníku jsou rovnoběžné a stejně dlouhé.', exVi: 'Cạnh đối diện của hình chữ nhật song song và dài bằng nhau.' },
]
const geometry4: Lesson = {
  id: 'g4-geometry', grade: 4, icon: '📐',
  title: { cs: 'Rovnoběžky, kolmice, čtvercová síť', vi: 'Song song, vuông góc, lưới ô vuông' },
  rvp: 'RVP ZV – Geometrie v rovině (rovnoběžky, kolmice; obsah ve čtvercové síti), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Rovnoběžky jsou přímky, které se nikdy neprotnou.', vi: 'Đường thẳng song song (rovnoběžky) không bao giờ cắt nhau.' },
    { cs: 'Kolmice svírají pravý úhel. Rýsujeme je trojúhelníkem s ryskou.', vi: 'Đường vuông góc (kolmice) tạo góc vuông, vẽ bằng ê-ke có vạch giữa.' },
    { cs: 'Obsah ve čtvercové síti: spočítáme čtverečky uvnitř.', vi: 'Diện tích trên lưới ô vuông: đếm số ô vuông bên trong.' },
  ],
  examples: [{ cs: 'Obdélník 4 × 3 čtverečky má obsah 12 čtverečků.', vi: 'Hình chữ nhật 4 × 3 ô có diện tích 12 ô vuông.' }],
  terms: [{ cs: 'rovnoběžky', vi: 'đường song song' }, { cs: 'kolmice', vi: 'đường vuông góc' }, { cs: 'pravý úhel', vi: 'góc vuông' }, { cs: 'kružítko', vi: 'com-pa' }, { cs: 'trojúhelník s ryskou', vi: 'ê-ke có vạch giữa' }, { cs: 'čtvercová síť', vi: 'lưới ô vuông' }],
  remember: { cs: 'rovnoběžky ‖   kolmice ⊥', vi: 'song song ‖   vuông góc ⊥' },
  phrases: [{ cs: 'Narýsuj kolmici.', vi: 'Vẽ đường vuông góc.' }, { cs: 'Spočítej čtverečky.', vi: 'Đếm số ô vuông.' }],
  mistakes: ['Nhầm „rovnoběžky“ (song song) và „kolmice“ (vuông góc).'],
  parentTip: 'Tìm đường song song và vuông góc trong nhà: mép bàn, khung cửa, đường kẻ vở.',
  gen(level, rnd) {
    if (level === 'medium') {
      const q = pick(rnd, GEO_Q)
      return { kind: 'choice', skill: 'g4-geo-concept', choices: shuffle(rnd, [q.a, ...q.o]), answer: q.a, prompt: { cs: q.cs, vi: q.vi }, hint: { cs: 'Vzpomeň si na výklad.', vi: 'Nhớ lại phần lý thuyết.' }, explain: { cs: q.ex, vi: q.exVi } }
    }
    const a = int(rnd, 2, 8), b = int(rnd, 2, 6)
    if (level === 'easy')
      return inp([a * b], 'g4-grid-area', { cs: 'Kolik čtverečků zabírá obdélník?', vi: 'Hình chữ nhật chiếm bao nhiêu ô vuông?' }, { cs: 'Spočítej řádky a sloupce a vynásob.', vi: 'Đếm số hàng và số cột rồi nhân.' }, { cs: `${a} · ${b} = ${a * b}`, vi: `${a} · ${b} = ${a * b} ô` }, { visual: { type: 'grid', a, b } })
    return inp([2 * (a + b)], 'g4-grid-perimeter', { cs: 'Jaký obvod má obdélník? (Strana čtverečku je 1 cm.)', vi: 'Chu vi hình chữ nhật là bao nhiêu? (Mỗi ô vuông cạnh 1 cm.)' }, { cs: 'Spočítej strany čtverečků po obvodu.', vi: 'Đếm các cạnh ô vuông quanh mép hình.' }, { cs: `2 · (${a} + ${b}) = ${2 * (a + b)} cm`, vi: `2 · (${a} + ${b}) = ${2 * (a + b)} cm` }, { visual: { type: 'grid', a, b } }, 'cm')
  },
}

const word4: Lesson = {
  id: 'g4-word', grade: 4, icon: '🚌',
  title: { cs: 'Slovní úlohy', vi: 'Bài toán có lời văn' },
  rvp: 'RVP ZV – Nestandardní aplikační úlohy a slovní úlohy, đầu ra cuối lớp 5',
  theory: [
    { cs: 'Přečti úlohu dvakrát. Zapiš, co víš.', vi: 'Đọc đề hai lần. Ghi lại những gì đã biết.' },
    { cs: 'Rozmysli pořadí výpočtů.', vi: 'Suy nghĩ thứ tự các bước tính.' },
    { cs: 'Na konci zkontroluj, zda výsledek dává smysl.', vi: 'Cuối cùng kiểm tra kết quả có hợp lý không.' },
  ],
  examples: [{ cs: 'Autobus má 48 míst. Kolik autobusů potřebuje 150 dětí? 150 : 48 = 3 zb. 6 → 4 autobusy.', vi: 'Xe buýt 48 chỗ. 150 bạn cần mấy xe? 150 : 48 = 3 dư 6 → cần 4 xe.' }],
  terms: [{ cs: 'zápis', vi: 'tóm tắt' }, { cs: 'výpočet', vi: 'phép tính' }, { cs: 'odpověď', vi: 'câu trả lời' }, { cs: 'zkouška', vi: 'thử lại' }],
  remember: { cs: 'Zápis → výpočet → zkouška → odpověď', vi: 'Tóm tắt → tính → thử lại → trả lời' },
  phrases: [{ cs: 'Co víme?', vi: 'Biết gì?' }, { cs: 'Dává výsledek smysl?', vi: 'Kết quả có hợp lý không?' }],
  mistakes: ['Bài „cần mấy xe“ có dư thì phải thêm 1 xe.'],
  parentTip: 'Hỏi con: „Kết quả này có hợp lý không?“ – ví dụ 1 quyển vở giá 5 000 Kč là vô lý.',
  gen(level, rnd) {
    if (level === 'easy') {
      const p = int(rnd, 120, 450), n = int(rnd, 3, 9)
      return inp([p * n], 'g4-word-mul', { cs: `Vstupenka do ZOO stojí ${p} Kč. Kolik zaplatí třída za ${n} vstupenek?`.replace(`${n} vstupenek`, n <= 4 ? `${n} vstupenky` : `${n} vstupenek`), vi: `Vé vào sở thú giá ${p} Kč. Cả lớp mua ${n} vé hết bao nhiêu tiền?` },
        { cs: 'Cena · počet', vi: 'Giá · số vé' }, { cs: `${n} · ${p} = ${p * n} Kč`, vi: `${n} · ${p} = ${p * n} Kč` }, {}, 'Kč')
    }
    if (level === 'medium') {
      const d = int(rnd, 3, 8), q = int(rnd, 25, 120), total = d * q
      return inp([q], 'g4-word-div', { cs: `Cyklista ujel za ${d} dny ${total} km. Každý den ujel stejně. Kolik kilometrů ujel za den?`.replace(`${d} dny`, d <= 4 ? `${d} dny` : `${d} dní`), vi: `Người đi xe đạp đi ${total} km trong ${d} ngày, mỗi ngày đi như nhau. Mỗi ngày đi bao nhiêu km?` },
        { cs: 'Stejně každý den → děl.', vi: 'Mỗi ngày như nhau → chia.' }, { cs: `${total} : ${d} = ${q} km`, vi: `${total} : ${d} = ${q} km` }, {}, 'km')
    }
    const seats = pick(rnd, [30, 40, 45, 50]), kids = int(rnd, seats + 5, seats * 5 - 1)
    const full = Math.floor(kids / seats), need = kids % seats ? full + 1 : full
    return inp([need], 'g4-word-buses', { cs: `Do autobusu se vejde ${seats} dětí. Kolik autobusů potřebuje ${kids} dětí?`, vi: `Mỗi xe buýt chở được ${seats} bạn. ${kids} bạn cần mấy xe?` },
      { cs: 'Když něco zbyde, potřebuješ ještě jeden autobus.', vi: 'Nếu còn dư người thì cần thêm 1 xe.' }, { cs: `${kids} : ${seats} = ${full}${kids % seats ? ` zb. ${kids % seats} → ${need}` : ''}`, vi: `${kids} : ${seats} = ${full}${kids % seats ? ` dư ${kids % seats} → cần ${need} xe` : ' xe'}` })
  },
}

export const grade4b = [million, fractions4, units4, geometry4, word4]
