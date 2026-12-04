// Câu hỏi sinh từ bảng dữ liệu (tháng, con vật, thủ đô, kraje, hành tinh).
// Dữ liệu viết một lần, mỗi dòng sinh nhiều câu ở nhiều chiều → bài có trên 100 câu khác nhau, khó sai.
import type { Item } from './bank'

type X = [Item[], Item[], Item[]]
// chọn n đáp án sai khác đáp án đúng, cố định theo vị trí (không ngẫu nhiên → test ổn định)
const wrong = (all: string[], right: string, n = 2, seed = 0): string[] => {
  const pool = [...new Set(all.filter((x) => x !== right))]
  const start = (seed * 7 + 3) % Math.max(1, pool.length)
  return Array.from({ length: Math.min(n, pool.length) }, (_, k) => pool[(start + k * 3) % pool.length]).filter((c, k, a) => a.indexOf(c) === k).concat(pool).filter((c, k, a) => a.indexOf(c) === k).slice(0, Math.min(n, pool.length))
}

// ---------------- Tháng ----------------
const M = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec']
const M_PO = ['lednu', 'únoru', 'březnu', 'dubnu', 'květnu', 'červnu', 'červenci', 'srpnu', 'září', 'říjnu', 'listopadu', 'prosinci'] // po + 6. pád
const M_PRED = ['lednem', 'únorem', 'březnem', 'dubnem', 'květnem', 'červnem', 'červencem', 'srpnem', 'zářím', 'říjnem', 'listopadem', 'prosincem'] // před + 7. pád
const M_DAYS = ['31', '28 nebo 29', '31', '30', '31', '30', '31', '31', '30', '31', '30', '31']
const SEASON: Record<number, string> = { 0: 'v zimě', 1: 'v zimě', 3: 'na jaře', 4: 'na jaře', 6: 'v létě', 7: 'v létě', 9: 'na podzim', 10: 'na podzim' }
const mesice = (k: number) => (k < 5 ? 'měsíce' : 'měsíců')
const mesici = (k: number) => (k === 1 ? 'měsícem' : 'měsíci')
const tv = (i: number) => `tháng ${i + 1}`

export const monthsGen = (): X => {
  const easy: Item[] = [], medium: Item[] = [], hard: Item[] = []
  M.forEach((m, i) => {
    easy.push([`Kolikátý měsíc v roce je ${m}?`, `${m} là tháng thứ mấy?`, `${i + 1}.`, wrong(M.map((_, k) => `${k + 1}.`), `${i + 1}.`, 2, i), `${m} = ${tv(i)}.`])
    easy.push([`Jak se jmenuje ${i + 1}. měsíc v roce?`, `Tháng ${i + 1} tên tiếng Séc là gì?`, m, wrong(M, m, 2, i + 1), `${tv(i)} = ${m}.`])
    const n = M[(i + 1) % 12]
    medium.push([`Který měsíc je hned po ${M_PO[i]}?`, `Tháng nào đứng ngay sau ${m} (${tv(i)})?`, n, wrong(M, n, 2, i + 2), `Sau ${tv(i)} là ${n}.`])
    const p = M[(i + 11) % 12]
    medium.push([`Který měsíc je hned před ${M_PRED[i]}?`, `Tháng nào đứng ngay trước ${m} (${tv(i)})?`, p, wrong(M, p, 2, i + 3), `Trước ${tv(i)} là ${p}.`])
    medium.push([`Kolik dní má ${m}?`, `${m} (${tv(i)}) có bao nhiêu ngày?`, M_DAYS[i], wrong(['31', '30', '28 nebo 29'], M_DAYS[i], 2, i), `${m} có ${M_DAYS[i]} ngày.`])
    if (SEASON[i]) easy.push([`Kdy je ${m}?`, `${m} (${tv(i)}) thuộc mùa nào?`, SEASON[i], wrong(['v zimě', 'na jaře', 'v létě', 'na podzim'], SEASON[i], 2, i), `${tv(i)} ở Séc là ${SEASON[i]}.`])
    for (const k of [2, 3, 4, 5, 6]) {
      const r = M[(i + k) % 12]
      hard.push([`Teď je ${m}. Jaký měsíc bude za ${k} ${mesice(k)}?`, `Bây giờ là ${m} (${tv(i)}). ${k} tháng nữa là tháng nào?`, r, wrong(M, r, 2, i + k), `${tv(i)} + ${k} = ${tv((i + k) % 12)} = ${r}.`])
    }
    for (const k of [1, 2, 3]) {
      const r = M[(i - k + 12) % 12]
      hard.push([`Teď je ${m}. Jaký měsíc byl před ${k} ${mesici(k)}?`, `Bây giờ là ${m} (${tv(i)}). ${k} tháng trước là tháng nào?`, r, wrong(M, r, 2, i + k + 1), `${tv(i)} − ${k} = ${tv((i - k + 12) % 12)} = ${r}.`])
    }
  })
  return [easy, medium, hard]
}

// ---------------- Con vật ----------------
// [zvíře, 2. pád, mládě, vi]
const YOUNG: [string, string, string, string][] = [
  ['kráva', 'krávy', 'tele', 'bò'], ['pes', 'psa', 'štěně', 'chó'], ['kočka', 'kočky', 'kotě', 'mèo'], ['kůň', 'koně', 'hříbě', 'ngựa'],
  ['koza', 'kozy', 'kůzle', 'dê'], ['ovce', 'ovce', 'jehně', 'cừu'], ['prase', 'prasete', 'sele', 'lợn'], ['slepice', 'slepice', 'kuře', 'gà mái'],
  ['kachna', 'kachny', 'kachně', 'vịt'], ['husa', 'husy', 'house', 'ngỗng'], ['králík', 'králíka', 'králíče', 'thỏ'], ['jelen', 'jelena', 'kolouch', 'hươu'],
  ['srna', 'srny', 'srnče', 'hoẵng'], ['medvěd', 'medvěda', 'medvídě', 'gấu'], ['lev', 'lva', 'lvíče', 'sư tử'], ['slon', 'slona', 'slůně', 'voi'],
]
// [zvíře, co dělá, vi]
const SOUND: [string, string, string][] = [
  ['kráva', 'bučí', 'bò'], ['pes', 'štěká', 'chó'], ['kočka', 'mňouká', 'mèo'], ['kůň', 'řehtá', 'ngựa'], ['koza', 'mečí', 'dê'], ['ovce', 'bečí', 'cừu'],
  ['prase', 'chrochtá', 'lợn'], ['slepice', 'kdáká', 'gà mái'], ['kohout', 'kokrhá', 'gà trống'], ['kachna', 'kváká', 'vịt'], ['husa', 'kejhá', 'ngỗng'], ['vlk', 'vyje', 'sói'],
]
const DOMESTIC = ['pes', 'kočka', 'kráva', 'kůň', 'koza', 'ovce', 'prase', 'slepice', 'kachna', 'husa', 'králík', 'morče']
const WILD = ['liška', 'jelen', 'srna', 'zajíc', 'veverka', 'ježek', 'divoké prase', 'medvěd', 'vlk', 'jezevec', 'sova', 'krtek']
// [samec/samice, zvíře 2. pád, odpověď, vi]
const MALE: [string, string, string, string][] = [
  ['Samec slepice je…', 'gà', 'kohout', 'Gà trống là kohout.'], ['Samec kachny je…', 'vịt', 'kačer', 'Vịt đực là kačer.'], ['Samec husy je…', 'ngỗng', 'houser', 'Ngỗng đực là houser.'],
  ['Samec kozy je…', 'dê', 'kozel', 'Dê đực là kozel.'], ['Samec ovce je…', 'cừu', 'beran', 'Cừu đực là beran.'], ['Samec krávy je…', 'bò', 'býk', 'Bò đực là býk.'],
  ['Samec kočky je…', 'mèo', 'kocour', 'Mèo đực là kocour.'], ['Samice psa je…', 'chó', 'fena', 'Chó cái là fena.'], ['Samec koně je…', 'ngựa', 'hřebec', 'Ngựa đực là hřebec.'],
  ['Samice koně je…', 'ngựa', 'klisna', 'Ngựa cái là klisna.'], ['Samice jelena je…', 'hươu', 'laň', 'Hươu cái là laň.'],
]

export const animalsGen = (): X => {
  const easy: Item[] = [], medium: Item[] = [], hard: Item[] = []
  const youngs = YOUNG.map((y) => y[2]), animals = YOUNG.map((y) => y[0])
  YOUNG.forEach(([a, gen, y, vi], i) => {
    ;(i < 8 ? easy : medium).push([`Jak se jmenuje mládě ${gen}?`, `Con non của ${vi} gọi là gì?`, y, wrong(youngs, y, 2, i), `Con ${vi} con là ${y}.`])
    ;(i < 8 ? medium : hard).push([`Čí mládě je ${y}?`, `${y} là con non của con gì?`, a, wrong(animals, a, 2, i + 1), `${y} là con của ${vi} (${a}).`])
  })
  const sounds = SOUND.map((x) => x[1]), sAnimals = SOUND.map((x) => x[0])
  SOUND.forEach(([a, s, vi], i) => {
    easy.push([`Co dělá ${a}?`, `Con ${vi} kêu thế nào?`, s, wrong(sounds, s, 2, i), `${a} ${s}.`])
    medium.push([`Které zvíře ${s}?`, `Con nào „${s}“?`, a, wrong(sAnimals, a, 2, i + 2), `${a} (${vi}) ${s}.`])
  })
  DOMESTIC.forEach((a) => easy.push([`Je ${a} domácí, nebo volně žijící zvíře?`, `${a} là vật nuôi hay thú hoang?`, 'domácí zvíře', ['volně žijící zvíře'], `${a} là vật nuôi trong nhà.`]))
  WILD.forEach((a) => medium.push([`Je ${a} domácí, nebo volně žijící zvíře?`, `${a} là vật nuôi hay thú hoang?`, 'volně žijící zvíře', ['domácí zvíře'], `${a} sống tự do ngoài thiên nhiên.`]))
  const males = MALE.map((m) => m[2])
  MALE.forEach(([q, vi, a, ev], i) => hard.push([q, `Con đực/cái của ${vi} gọi là gì?`, a, wrong(males, a, 2, i), ev]))
  return [easy, medium, hard]
}

// ---------------- Châu Âu ----------------
// [stát, 2. pád, hlavní město, vi]
const EU: [string, string, string, string][] = [
  ['Francie', 'Francie', 'Paříž', 'Pháp'], ['Itálie', 'Itálie', 'Řím', 'Ý'], ['Španělsko', 'Španělska', 'Madrid', 'Tây Ban Nha'], ['Portugalsko', 'Portugalska', 'Lisabon', 'Bồ Đào Nha'],
  ['Velká Británie', 'Velké Británie', 'Londýn', 'Anh'], ['Irsko', 'Irska', 'Dublin', 'Ireland'], ['Německo', 'Německa', 'Berlín', 'Đức'], ['Rakousko', 'Rakouska', 'Vídeň', 'Áo'],
  ['Švýcarsko', 'Švýcarska', 'Bern', 'Thụy Sĩ'], ['Polsko', 'Polska', 'Varšava', 'Ba Lan'], ['Slovensko', 'Slovenska', 'Bratislava', 'Slovakia'], ['Maďarsko', 'Maďarska', 'Budapešť', 'Hungary'],
  ['Slovinsko', 'Slovinska', 'Lublaň', 'Slovenia'], ['Chorvatsko', 'Chorvatska', 'Záhřeb', 'Croatia'], ['Srbsko', 'Srbska', 'Bělehrad', 'Serbia'], ['Rumunsko', 'Rumunska', 'Bukurešť', 'Romania'],
  ['Bulharsko', 'Bulharska', 'Sofie', 'Bulgaria'], ['Řecko', 'Řecka', 'Atény', 'Hy Lạp'], ['Nizozemsko', 'Nizozemska', 'Amsterdam', 'Hà Lan'], ['Belgie', 'Belgie', 'Brusel', 'Bỉ'],
  ['Dánsko', 'Dánska', 'Kodaň', 'Đan Mạch'], ['Norsko', 'Norska', 'Oslo', 'Na Uy'], ['Švédsko', 'Švédska', 'Stockholm', 'Thụy Điển'], ['Finsko', 'Finska', 'Helsinky', 'Phần Lan'],
  ['Island', 'Islandu', 'Reykjavík', 'Iceland'], ['Ukrajina', 'Ukrajiny', 'Kyjev', 'Ukraine'], ['Litva', 'Litvy', 'Vilnius', 'Litva'], ['Lotyšsko', 'Lotyšska', 'Riga', 'Latvia'],
  ['Estonsko', 'Estonska', 'Tallinn', 'Estonia'], ['Česko', 'Česka', 'Praha', 'Séc'],
]
const EURO = ['Německo', 'Rakousko', 'Francie', 'Itálie', 'Španělsko', 'Portugalsko', 'Irsko', 'Nizozemsko', 'Belgie', 'Řecko', 'Finsko', 'Slovensko', 'Slovinsko', 'Chorvatsko', 'Litva', 'Lotyšsko', 'Estonsko']
const OTHER_CUR: [string, string][] = [['Polsko', 'zlotý'], ['Maďarsko', 'forint'], ['Velká Británie', 'libra'], ['Švýcarsko', 'švýcarský frank'], ['Dánsko', 'dánská koruna'], ['Švédsko', 'švédská koruna'], ['Norsko', 'norská koruna'], ['Česko', 'česká koruna']]
const CURS = ['euro', 'zlotý', 'forint', 'libra', 'švýcarský frank', 'česká koruna']
const RIVER: [string, string][] = [['Seina', 'Paříž'], ['Temže', 'Londýn'], ['Tibera', 'Řím'], ['Visla', 'Varšava'], ['Vltava', 'Praha'], ['Spréva', 'Berlín'], ['Dunaj', 'Vídeň']]

export const europeGen = (): X => {
  const easy: Item[] = [], medium: Item[] = [], hard: Item[] = []
  const caps = EU.map((e) => e[2]), states = EU.map((e) => e[0])
  const near = new Set(['Německo', 'Rakousko', 'Polsko', 'Slovensko', 'Česko', 'Francie', 'Itálie', 'Španělsko', 'Velká Británie', 'Maďarsko'])
  EU.forEach(([s, gen, c, vi], i) => {
    ;(near.has(s) ? easy : medium).push([`Jaké je hlavní město ${gen}?`, `Thủ đô của ${vi} là?`, c, wrong(caps, c, 2, i), `Thủ đô ${vi} là ${c}.`])
    ;(near.has(s) ? medium : hard).push([`${c} je hlavní město kterého státu?`, `${c} là thủ đô của nước nào?`, s, wrong(states, s, 2, i + 1), `${c} là thủ đô của ${vi} (${s}).`])
  })
  const gen = Object.fromEntries(EU.map((e) => [e[0], e[1]]))
  const vi = Object.fromEntries(EU.map((e) => [e[0], e[3]]))
  EURO.forEach((s, i) => medium.push([`Jaká je měna ${gen[s]}?`, `${vi[s]} dùng đồng tiền gì?`, 'euro', wrong(CURS, 'euro', 2, i), `${vi[s]} dùng euro.`]))
  OTHER_CUR.forEach(([s, c], i) => hard.push([`Jaká je měna ${gen[s]}?`, `${vi[s]} dùng đồng tiền gì?`, c, wrong(['euro', ...OTHER_CUR.map((o) => o[1])], c, 2, i), `${vi[s]} dùng ${c}.`]))
  const cities = RIVER.map((r) => r[1])
  RIVER.forEach(([r, c], i) => hard.push([`Kterým hlavním městem protéká řeka ${r}?`, `Sông ${r} chảy qua thủ đô nào?`, c, wrong(cities, c, 2, i), `${r} chảy qua ${c}.`]))
  return [easy, medium, hard]
}

// ---------------- Kraje Séc ----------------
const KRAJ: [string, string][] = [
  ['Jihočeský kraj', 'České Budějovice'], ['Plzeňský kraj', 'Plzeň'], ['Karlovarský kraj', 'Karlovy Vary'], ['Ústecký kraj', 'Ústí nad Labem'],
  ['Liberecký kraj', 'Liberec'], ['Královéhradecký kraj', 'Hradec Králové'], ['Pardubický kraj', 'Pardubice'], ['Kraj Vysočina', 'Jihlava'],
  ['Jihomoravský kraj', 'Brno'], ['Olomoucký kraj', 'Olomouc'], ['Zlínský kraj', 'Zlín'], ['Moravskoslezský kraj', 'Ostrava'],
]
const TOWN: [string, string][] = [
  ['Český Krumlov', 'Jihočeský kraj'], ['Tábor', 'Jihočeský kraj'], ['Vyšší Brod', 'Jihočeský kraj'], ['Kutná Hora', 'Středočeský kraj'], ['Kladno', 'Středočeský kraj'],
  ['Cheb', 'Karlovarský kraj'], ['Most', 'Ústecký kraj'], ['Teplice', 'Ústecký kraj'], ['Jablonec nad Nisou', 'Liberecký kraj'], ['Trutnov', 'Královéhradecký kraj'],
  ['Chrudim', 'Pardubický kraj'], ['Třebíč', 'Kraj Vysočina'], ['Znojmo', 'Jihomoravský kraj'], ['Přerov', 'Olomoucký kraj'], ['Kroměříž', 'Zlínský kraj'],
  ['Opava', 'Moravskoslezský kraj'], ['Klatovy', 'Plzeňský kraj'],
]
const CITY_RIVER: [string, string][] = [
  ['Praha', 'Vltava'], ['České Budějovice', 'Vltava'], ['Ústí nad Labem', 'Labe'], ['Hradec Králové', 'Labe'], ['Pardubice', 'Labe'],
  ['Brno', 'Svratka'], ['Olomouc', 'Morava'], ['Ostrava', 'Odra'], ['Karlovy Vary', 'Ohře'], ['Jihlava', 'Jihlava'],
]
const PEAK: [string, string][] = [['Krkonoše', 'Sněžka'], ['Šumava', 'Plechý'], ['Hrubý Jeseník', 'Praděd'], ['Moravskoslezské Beskydy', 'Lysá hora'], ['Krušné hory', 'Klínovec'], ['Orlické hory', 'Velká Deštná'], ['Jizerské hory', 'Smrk']]

export const krajeGen = (): X => {
  const easy: Item[] = [], medium: Item[] = [], hard: Item[] = []
  const kraje = [...KRAJ.map((k) => k[0]), 'Středočeský kraj'], mesta = KRAJ.map((k) => k[1])
  KRAJ.forEach(([k, m], i) => {
    easy.push([`Které město je sídlem kraje: ${k}?`, `Thủ phủ của ${k} là thành phố nào?`, m, wrong(mesta, m, 2, i), `Thủ phủ ${k} là ${m}.`])
    medium.push([`${m} je krajské město. Kterého kraje?`, `${m} là thủ phủ của vùng nào?`, k, wrong(kraje, k, 2, i + 1), `${m} – ${k}.`])
  })
  TOWN.forEach(([t, k], i) => hard.push([`Ve kterém kraji leží ${t}?`, `${t} thuộc vùng (kraj) nào?`, k, wrong(kraje, k, 2, i), `${t} thuộc ${k}.`]))
  const rivers = [...new Set(CITY_RIVER.map((c) => c[1]))]
  CITY_RIVER.forEach(([c, r], i) => medium.push([`Která řeka protéká městem ${c}?`, `Sông nào chảy qua ${c}?`, r, wrong(rivers, r, 2, i), `${c} nằm bên sông ${r}.`]))
  const peaks = PEAK.map((p) => p[1]), ranges = PEAK.map((p) => p[0])
  PEAK.forEach(([g, p], i) => {
    medium.push([`Nejvyšší hora české části pohoří ${g} je…`, `Đỉnh cao nhất phần lãnh thổ Séc của dãy ${g} là…`, p, wrong(peaks, p, 2, i), `${g}: ${p}.`])
    hard.push([`Ve kterém pohoří je hora ${p}?`, `Núi ${p} thuộc dãy núi nào?`, g, wrong(ranges, g, 2, i + 1), `${p} ở dãy ${g}.`])
  })
  return [easy, medium, hard]
}

// ---------------- Hành tinh ----------------
const PL = ['Merkur', 'Venuše', 'Země', 'Mars', 'Jupiter', 'Saturn', 'Uran', 'Neptun']
const PL_VI = ['Sao Thủy', 'Sao Kim', 'Trái Đất', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ', 'Sao Thiên Vương', 'Sao Hải Vương']
const PL_PO = ['Merkuru', 'Venuši', 'Zemi', 'Marsu', 'Jupiteru', 'Saturnu', 'Uranu', 'Neptunu'] // za + 7. pád? → dùng „po“ + 6. pád
export const planetsGen = (): X => {
  const easy: Item[] = [], medium: Item[] = [], hard: Item[] = []
  PL.forEach((p, i) => {
    easy.push([`Kolikátá planeta od Slunce je ${p}?`, `${PL_VI[i]} (${p}) là hành tinh thứ mấy tính từ Mặt Trời?`, `${i + 1}.`, wrong(PL.map((_, k) => `${k + 1}.`), `${i + 1}.`, 2, i), `${p} là hành tinh thứ ${i + 1}.`])
    medium.push([`Která planeta je ${i + 1}. od Slunce?`, `Hành tinh thứ ${i + 1} tính từ Mặt Trời là?`, p, wrong(PL, p, 2, i), `Thứ tự: ${PL.join(', ')}.`])
    if (i < 7) hard.push([`Která planeta následuje po ${PL_PO[i]} (dál od Slunce)?`, `Hành tinh nào nằm ngay sau ${PL_VI[i]} (xa Mặt Trời hơn)?`, PL[i + 1], wrong(PL, PL[i + 1], 2, i + 1), `Sau ${p} là ${PL[i + 1]}.`])
    const type = i < 4 ? 'kamenná planeta' : 'obří plynná planeta'
    medium.push([`Jaká planeta je ${p}?`, `${PL_VI[i]} là loại hành tinh nào?`, type, [i < 4 ? 'obří plynná planeta' : 'kamenná planeta'], i < 4 ? '4 hành tinh gần Mặt Trời là hành tinh đá.' : '4 hành tinh xa là hành tinh khí khổng lồ.'])
  })
  hard.push(['Kolik měsíců má Mars?', 'Sao Hỏa có mấy mặt trăng?', '2', ['0', '1'], 'Phobos và Deimos.'])
  hard.push(['Která planeta je nejmenší?', 'Hành tinh nhỏ nhất?', 'Merkur', ['Mars', 'Venuše'], 'Sao Thủy nhỏ nhất.'])
  hard.push(['Jak se jmenuje naše galaxie?', 'Thiên hà của chúng ta tên là gì?', 'Mléčná dráha', ['Andromeda', 'Velký vůz'], 'Dải Ngân Hà (Mléčná dráha).'])
  hard.push(['Jak dlouho letí světlo ze Slunce na Zemi?', 'Ánh sáng Mặt Trời đến Trái Đất mất bao lâu?', 'asi 8 minut', ['asi 8 sekund', 'asi 8 dní'], 'Khoảng 8 phút 20 giây.'])
  hard.push(['Kdo jako první stanul na Měsíci?', 'Ai đặt chân lên Mặt Trăng đầu tiên?', 'Neil Armstrong', ['Jurij Gagarin', 'Vladimír Remek'], 'Neil Armstrong, 1969.'])
  hard.push(['Kdo byl první Čech (Čechoslovák) ve vesmíru?', 'Người Séc (Tiệp Khắc) đầu tiên bay vào vũ trụ?', 'Vladimír Remek', ['Jurij Gagarin', 'Neil Armstrong'], 'Vladimír Remek, 1978.'])
  easy.push(['Kdy vidíme na obloze nejvíc hvězd?', 'Khi nào thấy nhiều sao nhất?', 'v jasné noci', ['v poledne', 'za mlhy'], 'Đêm quang đãng.'])
  easy.push(['Co je Polárka?', 'Sao Bắc Cực (Polárka) là gì?', 'hvězda, která ukazuje sever', ['planeta', 'měsíc Země'], 'Ngôi sao chỉ hướng bắc.'])
  return [easy, medium, hard]
}
