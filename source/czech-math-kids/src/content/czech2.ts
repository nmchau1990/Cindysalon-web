// Tiếng Séc – các chủ đề bổ sung lớp 1–5
import type { Lesson, Exercise, Bi } from '../types'
import { int, pick, shuffle } from '../engine/util'
import { CZ_PICTURES, DRUHY } from './czech'

const ch = (skill: string, choices: string[], answer: string, prompt: Bi, hint: Bi, explain: Bi, extra: Partial<Exercise> = {}): Exercise =>
  ({ kind: 'choice', skill, choices, answer, prompt, hint, explain, ...extra })
const inp = (answer: string | number, skill: string, prompt: Bi, hint: Bi, explain: Bi): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: [{ answer: String(answer) }] })
const others = <T,>(rnd: () => number, all: T[], not: T, n: number) => shuffle(rnd, all.filter((x) => x !== not)).slice(0, n)

// ======================= LỚP 1 =======================
const SENT_Q: [string, string, string, string[], string][] = [
  ['Máma vaří polévku.', 'Kdo vaří polévku?', 'máma', ['táta', 'babička'], 'Mẹ nấu súp. – Ai nấu súp?'],
  ['Pes běží na zahradu.', 'Kam běží pes?', 'na zahradu', ['do školy', 'domů'], 'Con chó chạy ra vườn. – Con chó chạy đi đâu?'],
  ['Ema má modrý míč.', 'Jaký míč má Ema?', 'modrý', ['červený', 'žlutý'], 'Ema có quả bóng màu xanh. – Bóng của Ema màu gì?'],
  ['Táta jede do práce autem.', 'Čím jede táta?', 'autem', ['vlakem', 'na kole'], 'Bố đi làm bằng ô tô. – Bố đi bằng gì?'],
  ['Kočka spí na gauči.', 'Kde spí kočka?', 'na gauči', ['na stromě', 'v kuchyni'], 'Con mèo ngủ trên ghế sofa. – Mèo ngủ ở đâu?'],
  ['Babička peče koláč.', 'Co peče babička?', 'koláč', ['chleba', 'dort'], 'Bà nướng bánh. – Bà nướng gì?'],
]
const read1: Lesson = {
  id: 'cz1-read', grade: 1, subject: 'czech', icon: '📚',
  title: { cs: 'Čtení slov a vět', vi: 'Đọc từ và câu' },
  rvp: 'RVP ZV – Český jazyk, komunikační a slohová výchova (čte s porozuměním), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Slova čteme po slabikách: ko-č-ka → kočka.', vi: 'Đọc từ theo từng âm tiết rồi ghép lại: koč-ka → kočka.' },
    { cs: 'Věta začíná velkým písmenem a končí tečkou.', vi: 'Câu bắt đầu bằng chữ hoa và kết thúc bằng dấu chấm.' },
    { cs: 'Po přečtení se zeptáme: Kdo? Co? Kde? Kam?', vi: 'Đọc xong thì hỏi: Ai? Cái gì? Ở đâu? Đi đâu?' },
  ],
  examples: [{ cs: 'Pes běží na zahradu. → Kam běží pes? → na zahradu', vi: 'Con chó chạy ra vườn. → Chó chạy đi đâu? → ra vườn' }],
  terms: [{ cs: 'přečti', vi: 'hãy đọc' }, { cs: 'kdo, co, kde, kam', vi: 'ai, cái gì, ở đâu, đi đâu' }, { cs: 'věta', vi: 'câu' }],
  remember: { cs: 'Kdo? Co? Kde? Kam? Jaký?', vi: 'Ai? Cái gì? Ở đâu? Đi đâu? Như thế nào?' },
  phrases: [{ cs: 'Přečti mi to nahlas.', vi: 'Đọc to cho mẹ nghe.' }, { cs: 'O čem to bylo?', vi: 'Câu chuyện nói về gì?' }],
  mistakes: ['Đọc đúng từng chữ nhưng không hiểu nghĩa – sau mỗi câu hãy hỏi lại con.'],
  parentTip: 'Bấm 🔊 cho con nghe câu trước, rồi để con tự đọc lại. Bố mẹ đọc dòng tiếng Việt để biết câu hỏi nghĩa là gì.',
  gen(level, rnd) {
    if (level === 'easy') {
      const p = pick(rnd, CZ_PICTURES)
      return ch('cz1-read-word', shuffle(rnd, [p[1], ...others(rnd, CZ_PICTURES, p, 2).map((x) => x[1])]), p[1],
        { cs: 'Které slovo patří k obrázku?', vi: `Từ nào đúng với hình? (${p[2]})` }, { cs: 'Přečti každé slovo po slabikách.', vi: 'Đọc từng từ theo âm tiết.' }, { cs: `${p[4]} → ${p[1]}`, vi: `${p[1]} = ${p[2]}` }, { visual: { type: 'emoji', char: p[0] } })
    }
    if (level === 'medium') {
      const p = pick(rnd, CZ_PICTURES.filter((x) => x[3] >= 2))
      const parts = p[4].split('-')
      const shown = parts.length === 2 ? [parts[1], parts[0]] : shuffle(rnd, parts)
      return ch('cz1-read-syllables', shuffle(rnd, [p[1], ...others(rnd, CZ_PICTURES, p, 2).map((x) => x[1])]), p[1],
        { cs: `Slož slabiky do slova: ${shown.join(' · ')}`, vi: `Ghép các âm tiết thành từ: ${shown.join(' · ')}` }, { cs: 'Zkus slabiky přehodit.', vi: 'Thử đổi chỗ các âm tiết.' }, { cs: `${p[4]} → ${p[1]}`, vi: `${p[1]} = ${p[2]}` })
    }
    const [s, q, a, o, vi] = pick(rnd, SENT_Q)
    return ch('cz1-read-sentence', shuffle(rnd, [a, ...o]), a, { cs: `Přečti: „${s}“ ${q}`, vi }, { cs: 'Přečti větu ještě jednou.', vi: 'Đọc lại câu một lần nữa.' }, { cs: `${q} → ${a}`, vi: `→ ${a}` })
  },
}

const LETTER_PAIRS = 'a b c č d ď e f g h i j k l m n ň o p r ř s š t ť u v y z ž'.split(' ')
const SENTS1 = ['Máma vaří.', 'Pes štěká.', 'Ema maluje.', 'Táta čte noviny.', 'Kočka pije mléko.', 'Venku svítí slunce.', 'Jdeme do školy.', 'Babička plete.']
const lower1 = (s: string) => s[0].toLowerCase() + s.slice(1)
const letters2: Lesson = {
  id: 'cz1-capitals', grade: 1, subject: 'czech', icon: '🔠',
  title: { cs: 'Malá a velká písmena, začátek věty', vi: 'Chữ thường, chữ hoa, đầu câu' },
  rvp: 'RVP ZV – Český jazyk, psaní a pravopis, đầu ra cuối lớp 3',
  theory: [
    { cs: 'Každé písmeno má malou a velkou podobu: a – A, ř – Ř.', vi: 'Mỗi chữ cái có dạng thường và dạng hoa: a – A, ř – Ř.' },
    { cs: 'Věta začíná velkým písmenem.', vi: 'Câu bắt đầu bằng chữ hoa.' },
    { cs: 'Na konci věty píšeme tečku.', vi: 'Cuối câu đặt dấu chấm.' },
  ],
  examples: [{ cs: 'Máma vaří.  (ne: máma vaří)', vi: 'Máma vaří. (không viết: máma vaří)' }],
  terms: [{ cs: 'malé písmeno', vi: 'chữ thường' }, { cs: 'velké písmeno', vi: 'chữ hoa' }, { cs: 'tečka', vi: 'dấu chấm' }, { cs: 'věta', vi: 'câu' }],
  remember: { cs: 'Velké písmeno na začátku, tečka na konci.', vi: 'Chữ hoa ở đầu câu, dấu chấm ở cuối câu.' },
  phrases: [{ cs: 'Napiš velké písmeno.', vi: 'Viết chữ hoa.' }, { cs: 'Nezapomeň na tečku.', vi: 'Đừng quên dấu chấm.' }],
  mistakes: ['Quên dấu móc (háček) trên chữ hoa: Ř, Š, Č, Ž.'],
  parentTip: 'Khi con viết câu, kiểm tra 2 điều: chữ đầu viết hoa chưa, cuối câu có dấu chấm chưa.',
  gen(level, rnd) {
    if (level === 'easy') {
      const l = pick(rnd, LETTER_PAIRS)
      const up = rnd() < 0.5
      const ans = up ? l.toUpperCase() : l
      const pool = LETTER_PAIRS.map((x) => (up ? x.toUpperCase() : x))
      return ch('cz1-case', shuffle(rnd, [ans, ...others(rnd, pool, ans, 2)]), ans,
        { cs: up ? `Jaké je velké písmeno k „${l}“?` : `Jaké je malé písmeno k „${l.toUpperCase()}“?`, vi: up ? `Chữ hoa của „${l}“ là chữ nào?` : `Chữ thường của „${l.toUpperCase()}“ là chữ nào?` },
        { cs: 'Pozor na háčky a čárky.', vi: 'Chú ý dấu móc và dấu phẩy trên chữ.' }, { cs: `${l} – ${l.toUpperCase()}`, vi: `${l} – ${l.toUpperCase()}` })
    }
    const s = pick(rnd, SENTS1)
    if (level === 'medium') {
      const opts = [s, lower1(s), s.slice(0, -1)]
      return ch('cz1-sentence', shuffle(rnd, opts), s, { cs: 'Která věta je napsaná správně?', vi: 'Câu nào viết đúng?' },
        { cs: 'Velké písmeno na začátku, tečka na konci.', vi: 'Chữ hoa đầu câu, dấu chấm cuối câu.' }, { cs: `Správně: ${s}`, vi: `Đúng: ${s}` })
    }
    const n = int(rnd, 2, 4)
    const text = shuffle(rnd, SENTS1).slice(0, n).join(' ')
    return inp(n, 'cz1-count-sentences', { cs: `Kolik vět je v textu? „${text}“`, vi: `Đoạn văn có mấy câu? „${text}“` }, { cs: 'Spočítej tečky.', vi: 'Đếm số dấu chấm.' }, { cs: `Počet teček: ${n} → ${n} věty`, vi: `Có ${n} dấu chấm → ${n} câu` })
  },
}

// ======================= LỚP 2 =======================
const NEXT: [string, string][] = [['B', 'C'], ['C', 'Č'], ['Č', 'D'], ['F', 'G'], ['G', 'H'], ['H', 'CH'], ['CH', 'I'], ['I', 'J'], ['J', 'K'], ['K', 'L'], ['L', 'M'], ['R', 'Ř'], ['Ř', 'S'], ['S', 'Š'], ['U', 'V'], ['Y', 'Z'], ['Z', 'Ž']]
const ORDER = 'a b c č d ď e f g h ch i j k l m n ň o p q r ř s š t ť u v w x y z ž'.split(' ')
const WORDS_ABC = ['auto', 'banán', 'citron', 'čokoláda', 'dům', 'experiment', 'farma', 'guma', 'hrad', 'chleba', 'jablko', 'kočka', 'lev', 'motýl', 'nos', 'okno', 'pes', 'ryba', 'řeka', 'sova', 'škola', 'tygr', 'ulice', 'voda', 'zebra', 'žába']
const first = (w: string) => (w.startsWith('ch') ? 'ch' : w[0])
const abc: Lesson = {
  id: 'cz2-abc', grade: 2, subject: 'czech', icon: '🔤',
  title: { cs: 'Abeceda', vi: 'Bảng chữ cái' },
  rvp: 'RVP ZV – Český jazyk (řadí slova podle abecedy), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Česká abeceda: a, b, c, č, d, ď, e, f, g, h, ch, i, j, k, l, m, n, ň, o, p, q, r, ř, s, š, t, ť, u, v, w, x, y, z, ž', vi: 'Bảng chữ cái tiếng Séc (bấm 🔊 để nghe).' },
    { cs: 'CH je jedno písmeno a stojí za H.', vi: 'CH là MỘT chữ cái, đứng sau H.' },
    { cs: 'Slova řadíme podle prvního písmene.', vi: 'Sắp xếp từ theo chữ cái đầu tiên.' },
  ],
  examples: [{ cs: 'auto, hrad, chleba, kočka', vi: 'auto, hrad, chleba, kočka (H trước CH, CH trước K)' }],
  terms: [{ cs: 'abeceda', vi: 'bảng chữ cái' }, { cs: 'podle abecedy', vi: 'theo thứ tự chữ cái' }, { cs: 'seřaď', vi: 'sắp xếp' }],
  remember: { cs: '… h, ch, i …', vi: 'Nhớ: CH đứng giữa H và I.' },
  phrases: [{ cs: 'Řekni abecedu.', vi: 'Con đọc bảng chữ cái.' }, { cs: 'Které písmeno je další?', vi: 'Chữ tiếp theo là chữ gì?' }],
  mistakes: ['Đặt CH sau C (như tiếng Việt) – trong tiếng Séc CH đứng sau H.'],
  parentTip: 'Tiếng Séc có thêm chữ có dấu (č, ř, š, ž…) và chữ CH. Bấm 🔊 ở dòng bảng chữ cái để nghe.',
  gen(level, rnd) {
    if (level === 'easy') {
      const [l, n] = pick(rnd, NEXT)
      const pool = NEXT.map((x) => x[1])
      return ch('cz2-abc-next', shuffle(rnd, [n, ...others(rnd, pool, n, 2)]), n, { cs: `Které písmeno je v abecedě hned po ${l}?`, vi: `Chữ nào đứng ngay sau ${l} trong bảng chữ cái?` },
        { cs: 'Řekni si abecedu.', vi: 'Đọc bảng chữ cái.' }, { cs: `${l} → ${n}`, vi: `${l} → ${n}` })
    }
    const ws = shuffle(rnd, WORDS_ABC).filter((w, i, a) => a.findIndex((x) => first(x) === first(w)) === i).slice(0, 3)
    const sorted = [...ws].sort((a, b) => ORDER.indexOf(first(a)) - ORDER.indexOf(first(b)))
    const firstOne = level === 'medium'
    const ans = firstOne ? sorted[0] : sorted[2]
    return ch(firstOne ? 'cz2-abc-first' : 'cz2-abc-last', shuffle(rnd, ws), ans, { cs: `Které slovo je podle abecedy ${firstOne ? 'první' : 'poslední'}?`, vi: `Từ nào đứng ${firstOne ? 'đầu tiên' : 'cuối cùng'} theo thứ tự chữ cái?` },
      { cs: 'Porovnej první písmena.', vi: 'So sánh chữ cái đầu.' }, { cs: sorted.join(', '), vi: sorted.join(', ') })
  },
}

const VETY: { t: string; vi: string; s: string[] }[] = [
  { t: 'oznamovací', vi: 'câu kể', s: ['Venku prší.', 'Máme nové auto.', 'Babička bydlí na vesnici.', 'Zítra jedeme na výlet.'] },
  { t: 'tázací', vi: 'câu hỏi', s: ['Kdy přijdeš domů?', 'Máš rád zmrzlinu?', 'Kde je moje taška?', 'Jak se jmenuješ?'] },
  { t: 'rozkazovací', vi: 'câu mệnh lệnh', s: ['Zavři okno!', 'Ukliď si pokoj!', 'Pojď sem!', 'Napiš úkol!'] },
  { t: 'přací', vi: 'câu cầu chúc', s: ['Kéž by bylo léto!', 'Ať se ti daří!', 'Ať je zítra hezky!', 'Kéž bych vyhrál!'] },
]
const vety: Lesson = {
  id: 'cz2-vety', grade: 2, subject: 'czech', icon: '❓',
  title: { cs: 'Druhy vět', vi: 'Các kiểu câu' },
  rvp: 'RVP ZV – Český jazyk (rozlišuje druhy vět podle postoje mluvčího), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Věta oznamovací něco oznamuje. Končí tečkou.', vi: 'Câu kể (oznamovací) thông báo điều gì đó. Kết thúc bằng dấu chấm.' },
    { cs: 'Věta tázací se ptá. Končí otazníkem.', vi: 'Câu hỏi (tázací). Kết thúc bằng dấu chấm hỏi.' },
    { cs: 'Věta rozkazovací rozkazuje. Věta přací něco přeje. Obě končí často vykřičníkem.', vi: 'Câu mệnh lệnh (rozkazovací) và câu cầu chúc (přací) thường kết thúc bằng dấu chấm than.' },
  ],
  examples: [{ cs: 'Prší. / Prší? / Zavři okno! / Kéž by pršelo!', vi: 'Trời mưa. / Trời mưa à? / Đóng cửa sổ lại! / Ước gì trời mưa!' }],
  terms: VETY.map((v) => ({ cs: `věta ${v.t}`, vi: v.vi })).concat([{ cs: 'tečka, otazník, vykřičník', vi: 'dấu chấm, chấm hỏi, chấm than' }]),
  remember: { cs: '. oznamovací   ? tázací   ! rozkazovací, přací', vi: '. câu kể   ? câu hỏi   ! mệnh lệnh, cầu chúc' },
  phrases: [{ cs: 'Jaká je to věta?', vi: 'Đây là kiểu câu gì?' }, { cs: 'Jaké znaménko dáme na konec?', vi: 'Cuối câu đặt dấu gì?' }],
  mistakes: ['Nhầm câu cầu chúc („Kéž…“, „Ať…“) với câu mệnh lệnh – câu cầu chúc thể hiện mong ước.'],
  parentTip: 'Đọc to các câu với giọng khác nhau (kể, hỏi, ra lệnh) để con cảm nhận.',
  gen(level, rnd) {
    const v = pick(rnd, VETY), s = pick(rnd, v.s)
    if (level === 'easy') {
      const end = s.slice(-1)
      return ch('cz2-vety-mark', ['.', '?', '!'], end, { cs: `Jaké znaménko patří na konec? „${s.slice(0, -1)} ☐“`, vi: `Cuối câu đặt dấu gì? „${s.slice(0, -1)} ☐“` },
        { cs: 'Oznamuje, ptá se, nebo rozkazuje či přeje?', vi: 'Câu kể, câu hỏi, hay mệnh lệnh/cầu chúc?' }, { cs: `${s} – věta ${v.t}`, vi: `${s} – ${v.vi}` })
    }
    const pool = level === 'medium' ? VETY.slice(0, 3) : VETY
    const vv = level === 'medium' && v === VETY[3] ? VETY[0] : v
    const ss = vv === v ? s : pick(rnd, vv.s)
    return ch(`cz2-vety-${level}`, pool.map((x) => x.t), vv.t, { cs: `Jaká je to věta? „${ss}“`, vi: `Đây là kiểu câu gì? „${ss}“` },
      { cs: 'Podívej se na znaménko a na smysl věty.', vi: 'Nhìn dấu cuối câu và ý nghĩa câu.' }, { cs: `věta ${vv.t}`, vi: `${vv.vi} (${vv.t})` })
  },
}

const PROPER: [string, string][] = [['Praha', 'thủ đô Praha'], ['Brno', 'thành phố Brno'], ['Vltava', 'sông Vltava'], ['Sněžka', 'núi Sněžka'], ['Petr', 'tên người'], ['Eva', 'tên người'], ['Alík', 'tên con chó'], ['Micka', 'tên con mèo'], ['Česko', 'nước Séc'], ['Labe', 'sông Labe']]
const COMMON: [string, string][] = [['město', 'thành phố'], ['řeka', 'dòng sông'], ['hora', 'ngọn núi'], ['kluk', 'cậu bé'], ['holka', 'cô bé'], ['pes', 'con chó'], ['kočka', 'con mèo'], ['země', 'đất nước']]
const SENT_PROPER: [string, string][] = [['Náš pes se jmenuje Alík.', 'Alík'], ['Jedeme na výlet do Brna.', 'Brna'], ['Moje kamarádka se jmenuje Eva.', 'Eva'], ['Vltava teče přes Prahu.', 'Prahu'], ['Bydlíme v Česku.', 'Česku'], ['Na Sněžce leží sníh.', 'Sněžce']]
const names: Lesson = {
  id: 'cz2-names', grade: 2, subject: 'czech', icon: '🏷️',
  title: { cs: 'Vlastní jména', vi: 'Danh từ riêng (viết hoa)' },
  rvp: 'RVP ZV – Český jazyk (odůvodňuje a píše správně velká písmena ve vlastních jménech), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Vlastní jména píšeme s velkým písmenem: jména lidí, zvířat, měst, řek, hor a států.', vi: 'Danh từ riêng viết hoa chữ đầu: tên người, tên con vật, thành phố, sông, núi, quốc gia.' },
    { cs: 'Obecná jména píšeme s malým písmenem: město, řeka, pes.', vi: 'Danh từ chung viết thường: město (thành phố), řeka (sông), pes (con chó).' },
  ],
  examples: [{ cs: 'řeka Vltava, pes Alík, město Brno', vi: 'sông Vltava, chó Alík, thành phố Brno' }],
  terms: [{ cs: 'vlastní jméno', vi: 'danh từ riêng' }, { cs: 'obecné jméno', vi: 'danh từ chung' }],
  remember: { cs: 'Jméno konkrétního člověka, zvířete nebo místa → velké písmeno.', vi: 'Tên riêng của một người, con vật hay địa danh cụ thể → viết hoa.' },
  phrases: [{ cs: 'Je to vlastní jméno?', vi: 'Đây có phải tên riêng không?' }, { cs: 'Napiš to s velkým písmenem.', vi: 'Viết hoa chữ đầu.' }],
  mistakes: ['Viết thường tên thành phố khi đổi đuôi (v Praze, do Brna) – vẫn phải viết hoa.'],
  parentTip: 'Tên người Việt cũng viết hoa như vậy – cho con viết tên cả nhà.',
  gen(level, rnd) {
    if (level === 'easy') {
      const [w, vi] = pick(rnd, PROPER)
      return ch('cz2-names-pick', shuffle(rnd, [w, w.toLowerCase()]), w, { cs: 'Které slovo je napsané správně?', vi: `Từ nào viết đúng? (${vi})` },
        { cs: 'Je to vlastní jméno?', vi: 'Đây có phải tên riêng không?' }, { cs: `${w} je vlastní jméno → velké písmeno.`, vi: `${w} là tên riêng → viết hoa.` })
    }
    if (level === 'medium') {
      const proper = rnd() < 0.5
      const [w, vi] = pick(rnd, proper ? PROPER : COMMON)
      const ans = proper ? 'velké písmeno' : 'malé písmeno'
      return ch('cz2-names-which', ['velké písmeno', 'malé písmeno'], ans, { cs: `Jak napíšeme na začátku slova „${w.toLowerCase()}“ uprostřed věty?`, vi: `Từ „${w.toLowerCase()}“ (${vi}) ở giữa câu viết hoa hay thường?` },
        { cs: 'Vlastní jméno, nebo obecné?', vi: 'Tên riêng hay danh từ chung?' }, { cs: `${proper ? w : w.toLowerCase()} – ${proper ? 'vlastní' : 'obecné'} jméno`, vi: `${proper ? 'Tên riêng → viết hoa' : 'Danh từ chung → viết thường'}` })
    }
    const [s, w] = pick(rnd, SENT_PROPER)
    const wrong1 = s.replace(w, w.toLowerCase()), wrong2 = s[0].toLowerCase() + s.slice(1)
    return ch('cz2-names-sentence', shuffle(rnd, [s, wrong1, wrong2]), s, { cs: 'Která věta je napsaná správně?', vi: 'Câu nào viết đúng?' },
      { cs: 'Zkontroluj začátek věty i vlastní jména.', vi: 'Kiểm tra chữ đầu câu và tên riêng.' }, { cs: `Správně: ${s}`, vi: `Đúng: ${s}` })
  },
}

// ======================= LỚP 3 =======================
const VYJM: Record<string, { list: string; w: [string, string, string, string][] }> = {
  L: { list: 'slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýtko, lýko, lyže, pelyněk, plyš',
    w: [['ml_n', 'ý', 'mlýn', 'cối xay'], ['sl_šet', 'y', 'slyšet', 'nghe thấy'], ['l_že', 'y', 'lyže', 'ván trượt tuyết'], ['l_tko', 'ý', 'lýtko', 'bắp chân'], ['pol_kat', 'y', 'polykat', 'nuốt'], ['pl_š', 'y', 'plyš', 'vải nhung'],
      ['l_pa', 'í', 'lípa', 'cây đoạn'], ['l_ška', 'i', 'liška', 'con cáo'], ['mal_na', 'i', 'malina', 'quả mâm xôi'], ['l_st', 'i', 'list', 'chiếc lá']] },
  M: { list: 'my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď, mýtit, zamykat, smýkat, dmýchat, chmýří, nachomýtnout se, Litomyšl',
    w: [['m_š', 'y', 'myš', 'con chuột'], ['m_dlo', 'ý', 'mýdlo', 'xà phòng (từ mýt)'], ['hm_z', 'y', 'hmyz', 'côn trùng'], ['zam_kat', 'y', 'zamykat', 'khóa cửa'], ['hlem_žď', 'ý', 'hlemýžď', 'con ốc sên'],
      ['m_č', 'í', 'míč', 'quả bóng'], ['m_lý', 'i', 'milý', 'dễ thương'], ['m_nce', 'i', 'mince', 'đồng xu']] },
  P: { list: 'pýcha, pytel, pysk, netopýr, slepýš, pyl, kopyto, klopýtat, třpytit se, zpytovat, pýřit se, pykat',
    w: [['p_tel', 'y', 'pytel', 'cái bao'], ['netop_r', 'ý', 'netopýr', 'con dơi'], ['kop_to', 'y', 'kopyto', 'móng guốc'], ['p_cha', 'ý', 'pýcha', 'niềm tự hào'],
      ['p_smeno', 'í', 'písmeno', 'chữ cái'], ['p_la', 'i', 'pila', 'cái cưa'], ['pap_r', 'í', 'papír', 'giấy'], ['p_rko', 'í', 'pírko', 'lông vũ']] },
  S: { list: 'syn, sytý, sýr, syrový, sychravý, usychat, sýkora, sýček, sysel, syčet, sypat',
    w: [['s_n', 'y', 'syn', 'con trai'], ['s_r', 'ý', 'sýr', 'phô mai'], ['s_kora', 'ý', 'sýkora', 'chim sẻ ngô'], ['s_pat', 'y', 'sypat', 'rắc, đổ'],
      ['s_ť', 'í', 'síť', 'cái lưới'], ['s_lnice', 'i', 'silnice', 'đường cái'], ['s_dlo', 'í', 'sídlo', 'trụ sở']] },
  V: { list: 'vy, vysoký, výt, výskat, zvykat, žvýkat, vydra, výr, vyžle, povyk, výheň',
    w: [['v_soký', 'y', 'vysoký', 'cao'], ['v_dra', 'y', 'vydra', 'con rái cá'], ['žv_kat', 'ý', 'žvýkat', 'nhai'], ['zv_kat', 'y', 'zvykat', 'quen dần'],
      ['v_dlička', 'i', 'vidlička', 'cái nĩa'], ['v_ko', 'í', 'víko', 'cái nắp'], ['v_la', 'í', 'víla', 'nàng tiên']] },
  Z: { list: 'brzy, jazyk, nazývat se, Ruzyně',
    w: [['jaz_k', 'y', 'jazyk', 'cái lưỡi, ngôn ngữ'], ['brz_', 'y', 'brzy', 'sớm'], ['naz_vat', 'ý', 'nazývat', 'gọi tên'],
      ['z_ma', 'i', 'zima', 'mùa đông'], ['z_tra', 'í', 'zítra', 'ngày mai']] },
}
export const CZ_VYJM = VYJM
const isY = (a: string) => a === 'y' || a === 'ý'
const vyjm2: Lesson = {
  id: 'cz3-vyjm-lz', grade: 3, subject: 'czech', icon: '📜',
  title: { cs: 'Vyjmenovaná slova po L, M, P, S, V, Z', vi: 'Từ liệt kê sau L, M, P, S, V, Z' },
  rvp: 'RVP ZV – Český jazyk, pravopis vyjmenovaných slov, đầu ra cuối lớp 3; thứ tự tùy bộ sách',
  theory: Object.entries(VYJM).map(([k, v]) => ({ cs: `Po ${k}: ${v.list}`, vi: `Sau ${k}: các từ này và từ cùng họ viết y.` })),
  examples: [{ cs: 'myš (y) – vyjmenované; míč (í) – není', vi: 'myš – có trong danh sách → y; míč – không có → í' }],
  terms: [{ cs: 'vyjmenovaná slova', vi: 'từ liệt kê' }, { cs: 'slovo příbuzné', vi: 'từ cùng họ' }, { cs: 'obojetné souhlásky', vi: 'b, f, l, m, p, s, v, z – sau chúng có thể là y hoặc i' }],
  remember: { cs: 'Obojetné souhlásky: b, f, l, m, p, s, v, z', vi: 'Sau 8 phụ âm này có thể viết y hoặc i → phải nhớ danh sách.' },
  phrases: Object.entries(VYJM).map(([k, v]) => ({ cs: v.list, vi: `Danh sách sau ${k}` })),
  mistakes: ['Quên từ cùng họ: mýt → mýdlo cũng viết ý.', 'Từ có tiền tố vy-/vý- (vyskočit, výlet) luôn viết y.'],
  parentTip: 'Mỗi tối đọc một danh sách (bấm 🔊 ở phần Mẹ dạy con). Trẻ Séc học thuộc như bài vè.',
  gen(level, rnd) {
    const L = pick(rnd, Object.keys(VYJM))
    const set = VYJM[L]
    if (level === 'easy') {
      const y = set.w.filter((x) => isY(x[1])), i = set.w.filter((x) => !isY(x[1]))
      const a = pick(rnd, y)
      return ch('cz3-lz-which', shuffle(rnd, [a[2], ...shuffle(rnd, i).slice(0, 2).map((x) => x[2])]), a[2], { cs: `Které slovo je vyjmenované (nebo příbuzné) po ${L}?`, vi: `Từ nào thuộc nhóm từ liệt kê sau ${L}?` },
        { cs: `Po ${L}: ${set.list}`, vi: 'Đọc lại danh sách.' }, { cs: `${a[2]} – píšeme ${a[1]}.`, vi: `${a[2]} (${a[3]}) – viết ${a[1]}.` })
    }
    const [gap, ans, full, vi] = pick(rnd, set.w)
    const long = ans === 'í' || ans === 'ý'
    return ch(level === 'medium' ? 'cz3-lz-fill' : 'cz3-lz-fill4', level === 'medium' ? (long ? ['í', 'ý'] : ['i', 'y']) : ['i', 'í', 'y', 'ý'], ans,
      { cs: `Doplň: ${gap}`, vi: `Điền chữ còn thiếu: ${gap} (${vi})` }, { cs: `Je to vyjmenované slovo po ${L}?`, vi: `Từ này có trong danh sách sau ${L} không?` },
      { cs: `${full} – ${isY(ans) ? 'vyjmenované / příbuzné → y' : 'není vyjmenované → i'}`, vi: `${full} – ${isY(ans) ? 'thuộc danh sách → y' : 'không thuộc danh sách → i'}` })
  },
}

const PAIRS: [string, string][] = [['b', 'p'], ['d', 't'], ['ď', 'ť'], ['z', 's'], ['ž', 'š'], ['v', 'f'], ['h', 'ch'], ['g', 'k']]
const PAIR_WORDS: [string, string, string, string, string][] = [
  ['hra_', 'hrady', 'd', 'hrad', 'lâu đài'], ['zu_', 'zuby', 'b', 'zub', 'cái răng'], ['du_', 'duby', 'b', 'dub', 'cây sồi'], ['plo_', 'ploty', 't', 'plot', 'hàng rào'],
  ['mrá_', 'mrazy', 'z', 'mráz', 'giá rét'], ['le_', 'lesy', 's', 'les', 'khu rừng'], ['nů_', 'nože', 'ž', 'nůž', 'con dao'], ['ko_', 'koše', 'š', 'koš', 'cái giỏ'],
  ['obra_', 'obrazy', 'z', 'obraz', 'bức tranh'], ['chlé_', 'chleba', 'b', 'chléb', 'bánh mì'], ['kru_', 'kruhy', 'h', 'kruh', 'hình tròn'], ['sou_', 'soudy', 'd', 'soud', 'tòa án'],
  ['kro_', 'kroky', 'k', 'krok', 'bước chân'], ['sní_', 'sněhu', 'h', 'sníh', 'tuyết'],
]
export const CZ_PAIRS = PAIR_WORDS
const pairOf = (c: string) => PAIRS.find((p) => p.includes(c))!
const pairs: Lesson = {
  id: 'cz3-pairs', grade: 3, subject: 'czech', icon: '👯',
  title: { cs: 'Párové souhlásky', vi: 'Phụ âm cặp (b/p, d/t, z/s…)' },
  rvp: 'RVP ZV – Český jazyk (píše správně slova s párovými souhláskami), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Párové souhlásky: b–p, d–t, ď–ť, z–s, ž–š, v–f, h–ch, g–k.', vi: 'Các cặp phụ âm: b–p, d–t, ď–ť, z–s, ž–š, v–f, h–ch, g–k. Ở cuối từ chúng nghe giống nhau.' },
    { cs: 'Na konci slova slyšíme hrad jako „hrat“. Správné písmeno zjistíme jiným tvarem: hrad → hrady.', vi: 'Cuối từ „hrad“ nghe như „hrat“. Muốn biết viết d hay t, đổi sang dạng khác: hrad → hrady (nghe rõ d).' },
  ],
  examples: [{ cs: 'zu_ → zuby → zub', vi: 'zu_ → zuby (nhiều cái răng) → zub' }],
  terms: [{ cs: 'párová souhláska', vi: 'phụ âm cặp' }, { cs: 'jiný tvar slova', vi: 'dạng khác của từ' }],
  remember: { cs: 'Neslyšíš? Řekni slovo jinak: hrad → hrady.', vi: 'Không nghe rõ? Đổi từ sang dạng khác: hrad → hrady.' },
  phrases: [{ cs: 'Řekni to v množném čísle.', vi: 'Nói từ đó ở số nhiều.' }, { cs: 'Jak to slyšíš?', vi: 'Con nghe thấy âm gì?' }],
  mistakes: ['Viết theo âm nghe cuối từ (zup thay vì zub).'],
  parentTip: 'Mẹo: thêm đuôi số nhiều -y/-e (hrady, zuby, nože) thì nghe rõ phụ âm.',
  gen(level, rnd) {
    if (level === 'easy') {
      const p = pick(rnd, PAIRS), i = rnd() < 0.5 ? 0 : 1
      const ans = p[1 - i]
      const pool = PAIRS.flat()
      return ch('cz3-pair-which', shuffle(rnd, [ans, ...others(rnd, pool.filter((x) => x !== p[i]), ans, 2)]), ans, { cs: `Jaká je párová souhláska k ${p[i].toUpperCase()}?`, vi: `Phụ âm cặp với ${p[i].toUpperCase()} là gì?` },
        { cs: 'b–p, d–t, ď–ť, z–s, ž–š, v–f, h–ch, g–k', vi: 'b–p, d–t, ď–ť, z–s, ž–š, v–f, h–ch, g–k' }, { cs: `${p[0]} – ${p[1]}`, vi: `${p[0]} – ${p[1]}` })
    }
    const [gap, form, ans, full, vi] = pick(rnd, PAIR_WORDS)
    const pair = pairOf(ans)
    return ch(level === 'medium' ? 'cz3-pair-form' : 'cz3-pair-noform', [...pair], ans,
      { cs: level === 'medium' ? `Doplň: ${gap} (${form})` : `Doplň: ${gap}`, vi: `Điền: ${gap} (${vi})${level === 'medium' ? ` – gợi ý: ${form}` : ''}` },
      { cs: `Řekni jiný tvar: ${form}`, vi: `Đổi sang dạng khác: ${form}` }, { cs: `${form} → ${full}`, vi: `${form} → ${full}` })
  },
}

const QWORD = [{ n: 1, q: 'kdo? co?' }, { n: 2, q: 'jaký? jaká? jaké?' }, { n: 5, q: 'co dělá?' }]
const druhyIntro: Lesson = {
  id: 'cz3-druhy', grade: 3, subject: 'czech', icon: '🏷️',
  title: { cs: 'Slovní druhy – úvod', vi: 'Từ loại – làm quen' },
  rvp: 'RVP ZV – Český jazyk (rozlišuje slovní druhy v základním tvaru), đầu ra cuối lớp 3',
  theory: [
    { cs: 'Podstatná jména – kdo? co? (pes, škola)', vi: 'Danh từ – ai? cái gì? (pes = con chó, škola = trường)' },
    { cs: 'Přídavná jména – jaký? jaká? jaké? (velký, modrá)', vi: 'Tính từ – như thế nào? (velký = to, modrá = xanh)' },
    { cs: 'Slovesa – co dělá? (běží, píše)', vi: 'Động từ – làm gì? (běží = chạy, píše = viết)' },
  ],
  examples: [{ cs: 'Velký (jaký?) pes (kdo?) běží (co dělá?).', vi: 'Con chó (ai?) to (như thế nào?) chạy (làm gì?).' }],
  terms: [{ cs: 'podstatné jméno', vi: 'danh từ' }, { cs: 'přídavné jméno', vi: 'tính từ' }, { cs: 'sloveso', vi: 'động từ' }],
  remember: { cs: 'Kdo? Co? → podstatné jméno\nJaký? → přídavné jméno\nCo dělá? → sloveso', vi: 'Ai? Cái gì? → danh từ\nNhư thế nào? → tính từ\nLàm gì? → động từ' },
  phrases: [{ cs: 'Na co se zeptáme?', vi: 'Mình hỏi bằng câu hỏi nào?' }, { cs: 'Co dělá?', vi: 'Làm gì?' }],
  mistakes: ['Nhầm „běh“ (sự chạy – danh từ) với „běží“ (chạy – động từ).'],
  parentTip: 'Chơi trò: mẹ nói một từ tiếng Séc (bấm 🔊), con đoán đó là danh từ, tính từ hay động từ.',
  gen(level, rnd) {
    const three = DRUHY.filter((d) => [1, 2, 5].includes(d.n))
    const d = pick(rnd, three)
    if (level === 'easy') {
      const q = QWORD.find((x) => x.n === d.n)!
      return ch('cz3-druhy-question', QWORD.map((x) => x.q), q.q, { cs: `Na jakou otázku odpovídá ${d.cs}?`, vi: `${d.vi} (${d.cs}) trả lời câu hỏi nào?` },
        { cs: 'Kdo? Co? / Jaký? / Co dělá?', vi: 'Ai? Cái gì? / Như thế nào? / Làm gì?' }, { cs: `${d.cs} – ${q.q}`, vi: `${d.vi} – ${q.q}` })
    }
    if (level === 'medium') {
      const w = pick(rnd, d.w)
      return ch('cz3-druhy-word', three.map((x) => x.cs), d.cs, { cs: `Jaký slovní druh je „${w}“?`, vi: `„${w}“ là từ loại gì?` },
        { cs: 'Zeptej se: Kdo? Co? Jaký? Co dělá?', vi: 'Hỏi: Ai? Cái gì? Như thế nào? Làm gì?' }, { cs: `„${w}“ – ${d.cs}`, vi: `„${w}“ – ${d.vi}` })
    }
    const words = three.map((x) => pick(rnd, x.w))
    return ch('cz3-druhy-find', shuffle(rnd, words), words[three.indexOf(d)], { cs: `Najdi ${d.n === 1 ? 'podstatné jméno' : d.n === 2 ? 'přídavné jméno' : 'sloveso'}.`, vi: `Tìm ${d.vi}.` },
      { cs: 'Zeptej se na každé slovo.', vi: 'Đặt câu hỏi cho từng từ.' }, { cs: `${words[three.indexOf(d)]} – ${d.cs}`, vi: `${words[three.indexOf(d)]} – ${d.vi}` })
  },
}

// ======================= LỚP 4 =======================
const PREF: [string, string, string][] = [['přiletět', 'při', 'bay đến'], ['vyskočit', 'vy', 'nhảy ra'], ['zapsat', 'za', 'ghi lại'], ['přeskočit', 'pře', 'nhảy qua'], ['doběhnout', 'do', 'chạy tới'], ['odletět', 'od', 'bay đi'], ['napsat', 'na', 'viết xong'], ['podepsat', 'pod', 'ký tên'], ['rozbít', 'roz', 'làm vỡ'], ['vyběhnout', 'vy', 'chạy ra']]
const FAM: [string[], string, string[], string][] = [
  [['les', 'lesní', 'lesník'], 'les', ['lesn', 'le'], 'lest'], [['ryba', 'rybník', 'rybář'], 'ryb', ['ry', 'rybn'], 'rychle'], [['voda', 'vodní', 'vodník'], 'vod', ['vo', 'vodn'], 'vosa'],
  [['škola', 'školní', 'školák'], 'škol', ['ško', 'školn'], 'šňůra'], [['hora', 'horský', 'horal'], 'hor', ['ho', 'hors'], 'horký'], [['kniha', 'knihovna', 'knihkupec'], 'knih', ['kni', 'knihov'], 'knedlík'],
  [['zahrada', 'zahradní', 'zahradník'], 'zahrad', ['zahr', 'za'], 'záhada'],
]
const stavba: Lesson = {
  id: 'cz4-stavba', grade: 4, subject: 'czech', icon: '🧱',
  title: { cs: 'Stavba slova', vi: 'Cấu tạo từ (gốc, tiền tố, hậu tố)' },
  rvp: 'RVP ZV – Český jazyk (rozlišuje ve slově kořen, část příponovou a předponovou), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Kořen je společná část slov příbuzných: les – lesní – lesník.', vi: 'Gốc từ (kořen) là phần chung của các từ cùng họ: les – lesní – lesník (gốc: les).' },
    { cs: 'Předpona je před kořenem: při-letět, vy-skočit.', vi: 'Tiền tố (předpona) đứng trước gốc: při-letět, vy-skočit.' },
    { cs: 'Přípona je za kořenem: les-ník, ryb-ář.', vi: 'Hậu tố (přípona) đứng sau gốc: les-ník, ryb-ář.' },
  ],
  examples: [{ cs: 'při-let-ět: předpona při, kořen let', vi: 'při-let-ět: tiền tố „při“, gốc „let“' }],
  terms: [{ cs: 'kořen', vi: 'gốc từ' }, { cs: 'předpona', vi: 'tiền tố' }, { cs: 'přípona', vi: 'hậu tố' }, { cs: 'slova příbuzná', vi: 'từ cùng họ' }],
  remember: { cs: 'předpona + kořen + přípona', vi: 'tiền tố + gốc + hậu tố' },
  phrases: [{ cs: 'Najdi kořen slova.', vi: 'Tìm gốc từ.' }, { cs: 'Jaká je předpona?', vi: 'Tiền tố là gì?' }],
  mistakes: ['Nhầm từ trông giống nhưng không cùng họ: „hora“ (núi) và „horký“ (nóng).'],
  parentTip: 'Tìm „gia đình từ“: mẹ nói một từ, con tìm thêm từ cùng họ.',
  gen(level, rnd) {
    if (level === 'easy') {
      const [w, p, vi] = pick(rnd, PREF)
      const pool = [...new Set(PREF.map((x) => x[1]))]
      return ch('cz4-prefix', shuffle(rnd, [p, ...others(rnd, pool, p, 2)]), p, { cs: `Jaká je předpona ve slově „${w}“?`, vi: `Tiền tố trong từ „${w}“ (${vi}) là gì?` },
        { cs: 'Předpona je na začátku, před kořenem.', vi: 'Tiền tố ở đầu từ, trước gốc.' }, { cs: `${p}-${w.slice(p.length)}`, vi: `${p}-${w.slice(p.length)}` })
    }
    const [fam, root, wrong, intruder] = pick(rnd, FAM)
    if (level === 'medium')
      return ch('cz4-root', shuffle(rnd, [root, ...wrong]), root, { cs: `Jaký je společný kořen slov: ${fam.join(', ')}?`, vi: `Gốc chung của các từ: ${fam.join(', ')} là gì?` },
        { cs: 'Co mají všechna slova stejné?', vi: 'Phần nào giống nhau ở tất cả các từ?' }, { cs: `kořen: ${root}`, vi: `gốc: ${root}` })
    return ch('cz4-related', shuffle(rnd, [...fam, intruder]), intruder, { cs: 'Které slovo NENÍ příbuzné s ostatními?', vi: 'Từ nào KHÔNG cùng họ với các từ còn lại?' },
      { cs: 'Má stejný kořen a podobný význam?', vi: 'Có cùng gốc và nghĩa gần nhau không?' }, { cs: `${intruder} – nemá kořen ${root}`, vi: `${intruder} – không cùng gốc „${root}“` })
  },
}

const VERBS: { f: string[] }[] = [
  { f: ['dělám', 'děláš', 'dělá', 'děláme', 'děláte', 'dělají'] },
  { f: ['čtu', 'čteš', 'čte', 'čteme', 'čtete', 'čtou'] },
  { f: ['píšu', 'píšeš', 'píše', 'píšeme', 'píšete', 'píšou'] },
  { f: ['jdu', 'jdeš', 'jde', 'jdeme', 'jdete', 'jdou'] },
]
const TENSES: [string, string][] = [['dělal', 'minulý'], ['dělám', 'přítomný'], ['budu dělat', 'budoucí'], ['šel', 'minulý'], ['jdu', 'přítomný'], ['půjdu', 'budoucí'], ['četla', 'minulý'], ['čtu', 'přítomný'], ['budu číst', 'budoucí'], ['psali', 'minulý'], ['píšeme', 'přítomný'], ['budeme psát', 'budoucí']]
const TENSE_VI: Record<string, string> = { minulý: 'quá khứ', přítomný: 'hiện tại', budoucí: 'tương lai' }
const OSOBA = ['1. osoba', '2. osoba', '3. osoba']
const slovesa: Lesson = {
  id: 'cz4-slovesa', grade: 4, subject: 'czech', icon: '🏃',
  title: { cs: 'Slovesa: osoba, číslo, čas', vi: 'Động từ: ngôi, số, thì' },
  rvp: 'RVP ZV – Český jazyk (určuje u sloves osobu, číslo a čas), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Osoba: 1. já/my, 2. ty/vy, 3. on, ona, ono/oni.', vi: 'Ngôi: 1 = tôi/chúng tôi, 2 = bạn/các bạn, 3 = anh ấy, cô ấy/họ.' },
    { cs: 'Číslo: jednotné (já píšu) a množné (my píšeme).', vi: 'Số: số ít (já píšu – tôi viết) và số nhiều (my píšeme – chúng tôi viết).' },
    { cs: 'Čas: minulý (psal), přítomný (píše), budoucí (bude psát).', vi: 'Thì: quá khứ (psal), hiện tại (píše), tương lai (bude psát).' },
  ],
  examples: [{ cs: 'píšeme → 1. osoba, číslo množné, čas přítomný', vi: 'píšeme → ngôi 1, số nhiều, thì hiện tại' }],
  terms: [{ cs: 'osoba', vi: 'ngôi' }, { cs: 'číslo jednotné / množné', vi: 'số ít / số nhiều' }, { cs: 'čas minulý / přítomný / budoucí', vi: 'thì quá khứ / hiện tại / tương lai' }],
  remember: { cs: 'já, ty, on – my, vy, oni', vi: 'ngôi 1, 2, 3 số ít – ngôi 1, 2, 3 số nhiều' },
  phrases: [{ cs: 'Kdo to dělá?', vi: 'Ai làm việc đó?' }, { cs: 'Kdy se to děje?', vi: 'Việc đó xảy ra khi nào?' }],
  mistakes: ['Nhầm ngôi 2 số nhiều (vy píšete) với lời nói lịch sự.'],
  parentTip: 'Đặt chủ ngữ trước động từ để đoán ngôi: „já píšu“, „ty píšeš“, „on píše“…',
  gen(level, rnd) {
    if (level === 'easy') {
      const [v, t] = pick(rnd, TENSES)
      return ch('cz4-tense', ['minulý', 'přítomný', 'budoucí'], t, { cs: `V jakém čase je sloveso „${v}“?`, vi: `Động từ „${v}“ ở thì nào?` },
        { cs: 'Stalo se to, děje se to, nebo se to stane?', vi: 'Đã xảy ra, đang xảy ra, hay sẽ xảy ra?' }, { cs: `${v} – čas ${t}`, vi: `${v} – thì ${TENSE_VI[t]}` })
    }
    const vb = pick(rnd, VERBS), i = int(rnd, 0, 5), f = vb.f[i]
    const os = OSOBA[i % 3], cis = i < 3 ? 'jednotné' : 'množné'
    if (level === 'medium')
      return ch('cz4-person', OSOBA, os, { cs: `Ve které osobě je sloveso „${f}“?`, vi: `Động từ „${f}“ ở ngôi thứ mấy?` },
        { cs: 'Doplň před sloveso já, ty, on, my, vy, oni.', vi: 'Thử đặt já, ty, on, my, vy, oni trước động từ.' }, { cs: `${['já', 'ty', 'on', 'my', 'vy', 'oni'][i]} ${f} → ${os}`, vi: `${['já', 'ty', 'on', 'my', 'vy', 'oni'][i]} ${f} → ngôi ${i % 3 + 1}` })
    const combos = OSOBA.flatMap((o) => [`${o}, j. č.`, `${o}, mn. č.`])
    const ans = `${os}, ${cis === 'jednotné' ? 'j. č.' : 'mn. č.'}`
    return ch('cz4-person-number', shuffle(rnd, [ans, ...others(rnd, combos, ans, 3)]), ans, { cs: `Urči osobu a číslo: „${f}“`, vi: `Xác định ngôi và số: „${f}“ (j. č. = số ít, mn. č. = số nhiều)` },
      { cs: 'Kdo? Jeden, nebo víc?', vi: 'Ai? Một người hay nhiều người?' }, { cs: `${['já', 'ty', 'on', 'my', 'vy', 'oni'][i]} ${f} → ${os}, číslo ${cis}`, vi: `→ ngôi ${i % 3 + 1}, ${cis === 'jednotné' ? 'số ít' : 'số nhiều'}` })
  },
}

const ROD: { r: string; vi: string; t: string; w: string[] }[] = [
  { r: 'mužský', vi: 'giống đực', t: 'ten', w: ['pes', 'hrad', 'muž', 'strom', 'kluk', 'stůl'] },
  { r: 'ženský', vi: 'giống cái', t: 'ta', w: ['žena', 'růže', 'škola', 'kočka', 'židle', 'kost'] },
  { r: 'střední', vi: 'giống trung', t: 'to', w: ['město', 'moře', 'kuře', 'auto', 'jablko', 'pole'] },
]
const NUMBER: [string, string][] = [['stromy', 'množné'], ['kočky', 'množné'], ['auta', 'množné'], ['jablka', 'množné'], ['psi', 'množné'], ['ženy', 'množné'], ['strom', 'jednotné'], ['kočka', 'jednotné'], ['auto', 'jednotné'], ['jablko', 'jednotné'], ['pes', 'jednotné'], ['žena', 'jednotné']]
const rod: Lesson = {
  id: 'cz4-rod', grade: 4, subject: 'czech', icon: '⚧️',
  title: { cs: 'Podstatná jména: rod a číslo', vi: 'Danh từ: giống và số' },
  rvp: 'RVP ZV – Český jazyk (určuje rod, číslo podstatných jmen), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Rod poznáme podle slov ten, ta, to: ten pes (mužský), ta kočka (ženský), to auto (střední).', vi: 'Nhận ra giống bằng ten / ta / to: ten pes (đực), ta kočka (cái), to auto (trung).' },
    { cs: 'Číslo jednotné = jedna věc, množné = více věcí: strom – stromy.', vi: 'Số ít = một vật, số nhiều = nhiều vật: strom – stromy.' },
  ],
  examples: [{ cs: 'ta škola → rod ženský, číslo jednotné', vi: 'ta škola → giống cái, số ít' }],
  terms: [{ cs: 'rod mužský, ženský, střední', vi: 'giống đực, cái, trung' }, { cs: 'číslo jednotné, množné', vi: 'số ít, số nhiều' }, { cs: 'ten, ta, to', vi: 'từ chỉ định theo giống' }],
  remember: { cs: 'ten → mužský\nta → ženský\nto → střední', vi: 'ten → giống đực\nta → giống cái\nto → giống trung' },
  phrases: [{ cs: 'Ten, ta, nebo to?', vi: 'Ten, ta hay to?' }, { cs: 'Jeden, nebo víc?', vi: 'Một hay nhiều?' }],
  mistakes: ['Giống ngữ pháp không theo giới tính thật: „to kuře“ (con gà con) là giống trung.'],
  parentTip: 'Tiếng Việt không có giống ngữ pháp nên bố mẹ cứ dùng mẹo ten/ta/to – bấm 🔊 để nghe.',
  gen(level, rnd) {
    const g = pick(rnd, ROD), w = pick(rnd, g.w)
    if (level === 'easy')
      return ch('cz4-rod', ROD.map((x) => x.r), g.r, { cs: `Jaký rod má podstatné jméno „${w}“?`, vi: `Danh từ „${w}“ thuộc giống gì?` },
        { cs: 'Řekni před slovo ten, ta, nebo to.', vi: 'Thử đặt ten, ta hoặc to trước từ.' }, { cs: `${g.t} ${w} → rod ${g.r}`, vi: `${g.t} ${w} → ${g.vi}` })
    if (level === 'medium') {
      const [n, c] = pick(rnd, NUMBER)
      return ch('cz4-cislo', ['jednotné', 'množné'], c, { cs: `Jaké číslo má slovo „${n}“?`, vi: `Từ „${n}“ ở số ít hay số nhiều?` },
        { cs: 'Jedna věc, nebo víc věcí?', vi: 'Một vật hay nhiều vật?' }, { cs: `${n} – číslo ${c}`, vi: `${n} – ${c === 'jednotné' ? 'số ít' : 'số nhiều'}` })
    }
    return ch('cz4-ten-ta-to', ['ten', 'ta', 'to'], g.t, { cs: `Doplň: ☐ ${w}`, vi: `Điền ten / ta / to: ☐ ${w}` }, { cs: 'Jaký rod má to slovo?', vi: 'Từ này thuộc giống gì?' }, { cs: `${g.t} ${w}`, vi: `${g.t} ${w} (${g.vi})` })
  },
}

// ======================= LỚP 5 =======================
const VZORY: { rod: string; vzory: string[] } [] = [
  { rod: 'mužský', vzory: ['pán', 'hrad', 'muž', 'stroj', 'předseda', 'soudce'] },
  { rod: 'ženský', vzory: ['žena', 'růže', 'píseň', 'kost'] },
  { rod: 'střední', vzory: ['město', 'moře', 'kuře', 'stavení'] },
]
const VZOR_WORDS: [string, string, string][] = [
  ['kluk', 'pán', 'mužský'], ['pes', 'pán', 'mužský'], ['strom', 'hrad', 'mužský'], ['stůl', 'hrad', 'mužský'], ['lékař', 'muž', 'mužský'], ['učitel', 'muž', 'mužský'],
  ['nůž', 'stroj', 'mužský'], ['pokoj', 'stroj', 'mužský'], ['hrdina', 'předseda', 'mužský'], ['vůdce', 'soudce', 'mužský'],
  ['škola', 'žena', 'ženský'], ['kočka', 'žena', 'ženský'], ['židle', 'růže', 'ženský'], ['ulice', 'růže', 'ženský'], ['dlaň', 'píseň', 'ženský'], ['báseň', 'píseň', 'ženský'], ['radost', 'kost', 'ženský'], ['věc', 'kost', 'ženský'],
  ['auto', 'město', 'střední'], ['jablko', 'město', 'střední'], ['pole', 'moře', 'střední'], ['hřiště', 'moře', 'střední'], ['kotě', 'kuře', 'střední'], ['náměstí', 'stavení', 'střední'], ['nádraží', 'stavení', 'střední'],
]
const vzory: Lesson = {
  id: 'cz5-vzory', grade: 5, subject: 'czech', icon: '🧬',
  title: { cs: 'Vzory podstatných jmen', vi: 'Mẫu biến cách của danh từ' },
  rvp: 'RVP ZV – Český jazyk (určuje vzor podstatných jmen), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Mužský rod: pán, hrad, muž, stroj, předseda, soudce.', vi: 'Giống đực: pán, hrad, muž, stroj, předseda, soudce.' },
    { cs: 'Ženský rod: žena, růže, píseň, kost.', vi: 'Giống cái: žena, růže, píseň, kost.' },
    { cs: 'Střední rod: město, moře, kuře, stavení.', vi: 'Giống trung: město, moře, kuře, stavení.' },
    { cs: 'Vzor určíme podle rodu a podle zakončení v 1. a 2. pádě.', vi: 'Xác định mẫu theo giống và đuôi từ ở cách 1 và cách 2. Đuôi của từ biến đổi giống từ mẫu.' },
  ],
  examples: [{ cs: 'kluk → mužský, životný, zakončení na tvrdou souhlásku → pán', vi: 'kluk (cậu bé) → giống đực, chỉ người → mẫu pán' }],
  terms: [{ cs: 'vzor', vi: 'từ mẫu' }, { cs: 'životný / neživotný', vi: 'chỉ người, con vật / chỉ đồ vật' }, { cs: 'skloňování', vi: 'biến cách' }],
  remember: { cs: 'pán hrad muž stroj předseda soudce · žena růže píseň kost · město moře kuře stavení', vi: '14 từ mẫu – học thuộc theo 3 nhóm giống.' },
  phrases: [{ cs: 'Podle jakého vzoru se to skloňuje?', vi: 'Từ này biến cách theo mẫu nào?' }, { cs: 'Je to životné, nebo neživotné?', vi: 'Chỉ người/con vật hay đồ vật?' }],
  mistakes: ['Nhầm pán (người, con vật) với hrad (đồ vật).', 'Nhầm růže và píseň: růže tận cùng -e, píseň tận cùng phụ âm.'],
  parentTip: 'Phần này khó với cả người lớn. Bố mẹ chỉ cần hỏi con 2 câu: „Giống gì?“ và „Người hay đồ vật?“',
  gen(level, rnd) {
    const [w, vz, r] = pick(rnd, VZOR_WORDS)
    if (level === 'easy')
      return ch('cz5-vzor-rod', VZORY.map((x) => x.rod), r, { cs: `Jaký rod má „${w}“?`, vi: `„${w}“ thuộc giống gì?` }, { cs: 'ten, ta, nebo to?', vi: 'Thử ten / ta / to.' }, { cs: `${w} → rod ${r}`, vi: `${w} → giống ${r === 'mužský' ? 'đực' : r === 'ženský' ? 'cái' : 'trung'}` })
    const own = VZORY.find((x) => x.rod === r)!.vzory
    const choices = level === 'medium' ? (own.length > 4 ? shuffle(rnd, [vz, ...others(rnd, own, vz, 3)]) : own) : shuffle(rnd, [vz, ...others(rnd, VZORY.flatMap((x) => x.vzory), vz, 3)])
    return ch(level === 'medium' ? 'cz5-vzor-same-rod' : 'cz5-vzor-all', choices, vz, { cs: `Podle jakého vzoru se skloňuje „${w}“?`, vi: `„${w}“ biến cách theo mẫu nào?` },
      { cs: 'Urči rod, životnost a zakončení.', vi: 'Xác định giống, người/vật, và đuôi từ.' }, { cs: `${w} → ${vz}`, vi: `${w} → mẫu ${vz}` })
  },
}

const SHODA: [string, string, string][] = [
  ['Chlapci si hrál_ na hřišti.', 'i', 'mužský životný'], ['Psi štěkal_ celou noc.', 'i', 'mužský životný'], ['Ptáci letěl_ na jih.', 'i', 'mužský životný'],
  ['Stromy rostl_ u cesty.', 'y', 'mužský neživotný'], ['Vlaky jezdil_ pomalu.', 'y', 'mužský neživotný'], ['Mraky plul_ po obloze.', 'y', 'mužský neživotný'],
  ['Dívky zpíval_ písničku.', 'y', 'ženský'], ['Kočky spal_ na slunci.', 'y', 'ženský'], ['Holky se smál_.', 'y', 'ženský'],
  ['Kuřata pípal_ na dvoře.', 'a', 'střední'], ['Auta stál_ na parkovišti.', 'a', 'střední'], ['Jablka padal_ ze stromu.', 'a', 'střední'],
]
export const CZ_SHODA = SHODA
const RULE: [string, string, string, string][] = [['mužský životný', 'i', 'chlapci, psi', 'mužského životného'], ['mužský neživotný', 'y', 'stromy, vlaky', 'mužského neživotného'], ['ženský', 'y', 'dívky, kočky', 'ženského'], ['střední', 'a', 'auta, kuřata', 'středního']]
const shoda: Lesson = {
  id: 'cz5-shoda', grade: 5, subject: 'czech', icon: '🤝',
  title: { cs: 'Shoda přísudku s podmětem', vi: 'Hòa hợp vị ngữ với chủ ngữ (i / y / a)' },
  rvp: 'RVP ZV – Český jazyk (zvládá základní příklady syntaktického pravopisu), đầu ra cuối lớp 5',
  theory: [
    { cs: 'V minulém čase se koncovka přísudku řídí podmětem v množném čísle.', vi: 'Ở thì quá khứ, đuôi động từ (vị ngữ) thay đổi theo chủ ngữ số nhiều.' },
    { cs: 'Mužský životný → -i: chlapci si hráli.', vi: 'Giống đực chỉ người/con vật → -i: chlapci si hráli (các cậu bé đã chơi).' },
    { cs: 'Mužský neživotný a ženský → -y: stromy rostly, dívky zpívaly.', vi: 'Giống đực chỉ đồ vật và giống cái → -y: stromy rostly, dívky zpívaly.' },
    { cs: 'Střední → -a: auta stála.', vi: 'Giống trung → -a: auta stála.' },
  ],
  examples: [{ cs: 'Psi (m. živ.) štěkali. Kočky (ž.) spaly. Auta (stř.) stála.', vi: 'Psi → -i, Kočky → -y, Auta → -a' }],
  terms: [{ cs: 'podmět', vi: 'chủ ngữ' }, { cs: 'přísudek', vi: 'vị ngữ' }, { cs: 'shoda', vi: 'sự hòa hợp' }, { cs: 'koncovka', vi: 'đuôi từ' }],
  remember: { cs: 'ten (živ.) → i\nten (neživ.), ta → y\nto → a', vi: 'đực chỉ người/vật sống → i\nđực chỉ đồ vật, cái → y\ntrung → a' },
  phrases: [{ cs: 'Kdo nebo co to dělalo?', vi: 'Ai/cái gì đã làm việc đó?' }, { cs: 'Jaký rod má podmět?', vi: 'Chủ ngữ thuộc giống gì?' }],
  mistakes: ['Không tìm chủ ngữ trước khi chọn đuôi.', 'Nhầm „stromy“ (đồ vật → y) với „chlapci“ (người → i).'],
  parentTip: 'Mẹo của trẻ Séc: hỏi „ti, ty, ta?“ – ti chlapci (i), ty stromy / ty dívky (y), ta auta (a).',
  gen(level, rnd) {
    if (level === 'easy') {
      const [r, end, ex, gen] = pick(rnd, RULE)
      return ch('cz5-shoda-rule', ['i', 'y', 'a'], end, { cs: `Podmět je rodu ${gen} (např. ${ex}). Jakou koncovku má přísudek v minulém čase?`, vi: `Chủ ngữ thuộc ${r} (ví dụ ${ex}). Động từ quá khứ có đuôi gì?` },
        { cs: 'ti → i, ty → y, ta → a', vi: 'ti → i, ty → y, ta → a' }, { cs: `${r} → -${end}`, vi: `${r} → -${end}` })
    }
    const [s, end, r] = pick(rnd, SHODA)
    return ch(level === 'medium' ? 'cz5-shoda-fill' : 'cz5-shoda-fill-hard', ['i', 'y', 'a'], end, { cs: `Doplň: ${s}`, vi: `Điền i / y / a: ${s}` },
      { cs: 'Najdi podmět a urči jeho rod.', vi: 'Tìm chủ ngữ và xác định giống.' }, { cs: `${s.replace('_', end)} (${r} → ${end})`, vi: `${s.replace('_', end)} (${r} → ${end})` })
  },
}

const SPEAKERS: [string, string, string][] = [['Máma', 'máma', 'a'], ['Táta', 'táta', ''], ['Babička', 'babička', 'a'], ['Učitelka', 'paní učitelka', 'a'], ['Petr', 'Petr', '']]
const SAYS = ['Pojď sem', 'Je čas jít spát', 'Dnes je hezky', 'Uklidíme si pokoj']
const ASKS = ['Kde jsi byl', 'Máš hlad', 'Kolik je hodin']
const lowerFirst = (s: string) => s[0].toLowerCase() + s.slice(1)
const rec: Lesson = {
  id: 'cz5-rec', grade: 5, subject: 'czech', icon: '💬',
  title: { cs: 'Přímá řeč', vi: 'Lời nói trực tiếp (dấu ngoặc kép)' },
  rvp: 'RVP ZV – Český jazyk (píše správně přímou řeč), đầu ra cuối lớp 5; tùy bộ sách',
  theory: [
    { cs: 'Přímou řeč píšeme do uvozovek: „ “. Začíná velkým písmenem.', vi: 'Lời nói trực tiếp viết trong ngoặc kép kiểu Séc: „ “ (dưới – trên). Bắt đầu bằng chữ hoa.' },
    { cs: 'Uvozovací věta před: Máma řekla: „Pojď sem.“ (dvojtečka)', vi: 'Câu dẫn đứng trước: Máma řekla: „Pojď sem.“ – có dấu hai chấm.' },
    { cs: 'Uvozovací věta za: „Pojď sem,“ řekla máma. (čárka uvnitř uvozovek, malé písmeno)', vi: 'Câu dẫn đứng sau: „Pojď sem,“ řekla máma. – dấu phẩy nằm TRONG ngoặc, câu dẫn viết thường.' },
  ],
  examples: [{ cs: '„Máš hlad?“ zeptal se táta.', vi: '„Máš hlad?“ zeptal se táta. (Bố hỏi: „Con đói không?“)' }],
  terms: [{ cs: 'přímá řeč', vi: 'lời nói trực tiếp' }, { cs: 'uvozovky', vi: 'dấu ngoặc kép' }, { cs: 'uvozovací věta', vi: 'câu dẫn' }, { cs: 'dvojtečka', vi: 'dấu hai chấm' }],
  remember: { cs: 'Před: … řekla: „…“\nZa: „…,“ řekla …', vi: 'Dẫn trước: dấu hai chấm.\nDẫn sau: dấu phẩy trong ngoặc.' },
  phrases: [{ cs: 'Kde jsou uvozovky?', vi: 'Dấu ngoặc kép ở đâu?' }, { cs: 'Kdo to řekl?', vi: 'Ai đã nói câu đó?' }],
  mistakes: ['Dùng ngoặc kép kiểu Anh "…" – tiếng Séc viết „…“ (mở ở dưới, đóng ở trên).', 'Đặt dấu phẩy ngoài ngoặc kép.'],
  parentTip: 'Đây là quy tắc chính tả, khác tiếng Việt. Bố mẹ chỉ cần nhớ hai mẫu trong ô vàng.',
  gen(level, rnd) {
    const [Who, who, a] = pick(rnd, SPEAKERS)
    const kind = level === 'easy' ? 0 : level === 'medium' ? 1 : pick(rnd, [0, 1, 2])
    if (kind === 0) {
      const S = pick(rnd, SAYS)
      const good = `${Who} řekl${a}: „${S}.“`
      return ch('cz5-rec-before', shuffle(rnd, [good, `${Who} řekl${a} „${S}.“`, `${Who} řekl${a}: „${lowerFirst(S)}.“`]), good,
        { cs: 'Která věta je napsaná správně?', vi: 'Câu nào viết đúng?' }, { cs: 'Před přímou řečí je dvojtečka, řeč začíná velkým písmenem.', vi: 'Trước lời nói có dấu hai chấm, lời nói bắt đầu bằng chữ hoa.' }, { cs: good, vi: good })
    }
    if (kind === 1) {
      const S = pick(rnd, SAYS)
      const good = `„${S},“ řekl${a} ${who}.`
      return ch('cz5-rec-after', shuffle(rnd, [good, `„${S}.“ řekl${a} ${who}.`, `„${S}“, řekl${a} ${who}.`]), good,
        { cs: 'Která věta je napsaná správně?', vi: 'Câu nào viết đúng?' }, { cs: 'Čárka patří dovnitř uvozovek.', vi: 'Dấu phẩy nằm bên trong ngoặc kép.' }, { cs: good, vi: good })
    }
    const Q = pick(rnd, ASKS)
    const good = `„${Q}?“ zeptal${a} se ${who}.`
    return ch('cz5-rec-question', shuffle(rnd, [good, `„${Q}?,“ zeptal${a} se ${who}.`, `„${Q}“? zeptal${a} se ${who}.`]), good,
      { cs: 'Která věta je napsaná správně?', vi: 'Câu nào viết đúng?' }, { cs: 'Otazník patří do uvozovek a čárku už nepíšeme.', vi: 'Dấu hỏi nằm trong ngoặc kép, không thêm dấu phẩy.' }, { cs: good, vi: good })
  },
}

export const czech2 = [read1, letters2, abc, vety, names, vyjm2, pairs, druhyIntro, stavba, slovesa, rod, vzory, shoda, rec]
