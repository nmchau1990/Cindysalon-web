// Đọc to bằng giọng tiếng Séc.
// 1) Đổi ký hiệu toán thành chữ Séc để máy đọc đúng (·, :, phân số, Kč, cm²…)
// 2) Chọn đúng giọng cs-CZ có trên máy; nếu máy không có → báo cho bố mẹ cách cài.

const NUM_F = ['nula', 'jedna', 'dvě', 'tři', 'čtyři'] // giống cái (dùng cho tử số)
// mẫu số: [1 phần, 2–4 phần, từ 5 phần]
const DEN: Record<number, [string, string, string]> = {
  2: ['polovina', 'poloviny', 'polovin'],
  3: ['třetina', 'třetiny', 'třetin'],
  4: ['čtvrtina', 'čtvrtiny', 'čtvrtin'],
  5: ['pětina', 'pětiny', 'pětin'],
  6: ['šestina', 'šestiny', 'šestin'],
  7: ['sedmina', 'sedminy', 'sedmin'],
  8: ['osmina', 'osminy', 'osmin'],
  9: ['devítina', 'devítiny', 'devítin'],
  10: ['desetina', 'desetiny', 'desetin'],
  12: ['dvanáctina', 'dvanáctiny', 'dvanáctin'],
}

export const fractionCs = (n: number, d: number) => {
  const w = DEN[d]
  if (!w) return `${n} lomeno ${d}`
  if (n === 1) return `jedna ${w[0]}`
  if (n >= 2 && n <= 4) return `${NUM_F[n]} ${w[1]}`
  return `${n} ${w[2]}`
}

// 1 metr, 2–4 metry, 5+ metrů
const unit = (n: number, f: [string, string, string]) => (n === 1 ? f[0] : n >= 2 && n <= 4 ? f[1] : f[2])

const UNIT_GEN: Record<string, string> = {
  mm: 'milimetrů', cm: 'centimetrů', dm: 'decimetrů', m: 'metrů', km: 'kilometrů', g: 'gramů', kg: 'kilogramů', t: 'tun',
  l: 'litrů', ml: 'mililitrů', h: 'hodin', min: 'minut', Kč: 'korun',
  'mm²': 'milimetrů čtverečních', 'cm²': 'centimetrů čtverečních', 'dm²': 'decimetrů čtverečních', 'm²': 'metrů čtverečních',
}

export const toSpoken = (text: string) =>
  text
    .replace(/\u00a0/g, ' ')
    .replace(/(\d+)\s*\/\s*(\d+)/g, (_, n, d) => fractionCs(+n, +d))
    .replace(/(\d+) dm²/g, (_, n) => `${n} ${unit(+n, ['decimetr čtvereční', 'decimetry čtvereční', 'decimetrů čtverečních'])}`)
    .replace(/(\d+) mm²/g, (_, n) => `${n} ${unit(+n, ['milimetr čtvereční', 'milimetry čtvereční', 'milimetrů čtverečních'])}`)
    .replace(/(\d+) cm²/g, (_, n) => `${n} ${unit(+n, ['centimetr čtvereční', 'centimetry čtvereční', 'centimetrů čtverečních'])}`)
    .replace(/(\d+) m²/g, (_, n) => `${n} ${unit(+n, ['metr čtvereční', 'metry čtvereční', 'metrů čtverečních'])}`)
    .replace(/(\d+) Kč/g, (_, n) => `${n} ${unit(+n, ['koruna', 'koruny', 'korun'])}`)
    .replace(/\? (mm²|cm²|dm²|m²|mm|cm|dm|km|kg|ml|min|Kč|m|g|l|h|t)(?![\wá-ž²])/g, (_, u) => `kolik ${UNIT_GEN[u]}`)
    .replace(/(\d+),(\d+)/g, '$1 celá $2')
    .replace(/(\d+) °C/g, (_, n) => `${n} ${unit(+n, ['stupeň', 'stupně', 'stupňů'])}`)
    .replace(/(\d+) mm\b/g, (_, n) => `${n} ${unit(+n, ['milimetr', 'milimetry', 'milimetrů'])}`)
    .replace(/(\d+) dm\b/g, (_, n) => `${n} ${unit(+n, ['decimetr', 'decimetry', 'decimetrů'])}`)
    .replace(/(\d+) kg\b/g, (_, n) => `${n} ${unit(+n, ['kilogram', 'kilogramy', 'kilogramů'])}`)
    .replace(/(\d+) g\b/g, (_, n) => `${n} ${unit(+n, ['gram', 'gramy', 'gramů'])}`)
    .replace(/(\d+) ml\b/g, (_, n) => `${n} ${unit(+n, ['mililitr', 'mililitry', 'mililitrů'])}`)
    .replace(/(\d+) l\b/g, (_, n) => `${n} ${unit(+n, ['litr', 'litry', 'litrů'])}`)
    .replace(/(\d+) t\b/g, (_, n) => `${n} ${unit(+n, ['tuna', 'tuny', 'tun'])}`)
    .replace(/(\d+) min\b/g, (_, n) => `${n} ${unit(+n, ['minuta', 'minuty', 'minut'])}`)
    .replace(/(\d+) h\b/g, (_, n) => `${n} ${unit(+n, ['hodina', 'hodiny', 'hodin'])}`)
    .replace(/(\d+) km\b/g, (_, n) => `${n} ${unit(+n, ['kilometr', 'kilometry', 'kilometrů'])}`)
    .replace(/(\d+) cm\b/g, (_, n) => `${n} ${unit(+n, ['centimetr', 'centimetry', 'centimetrů'])}`)
    .replace(/(\d+) m\b/g, (_, n) => `${n} ${unit(+n, ['metr', 'metry', 'metrů'])}`)
    .replace(/Kč/g, 'korun')
    .replace(/cm²/g, 'centimetrů čtverečních')
    .replace(/(\d)\s*:\s*(?=\d)/g, '$1 děleno ')
    .replace(/[·×]/g, ' krát ')
    .replace(/−/g, ' mínus ')
    .replace(/\+/g, ' plus ')
    .replace(/</g, ' je menší než ')
    .replace(/>/g, ' je větší než ')
    .replace(/=/g, ' je ')
    .replace(/☐/g, ' kolik ')
    .replace(/≐/g, ' je přibližně ')
    .replace(/_/g, '…')
    .replace(/→/g, ', ')
    .replace(/\bzb\./g, 'zbytek')
    .replace(/\bnapř\./g, 'například')
    .replace(/[()]/g, ', ')
    .replace(/\s+,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim()

// ---- phần chạy trên trình duyệt ----
let voices: SpeechSynthesisVoice[] = []
const loadVoices = () => {
  try { voices = speechSynthesis.getVoices() } catch { voices = [] }
}
try {
  loadVoices()
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices)
} catch { /* không hỗ trợ */ }

let preferredURI = ''
export const setPreferredVoice = (uri: string) => { preferredURI = uri }

// Android/Huawei có máy báo mã 3 chữ (ces, cze) hoặc chỉ ghi tên giọng
const isCzech = (v: SpeechSynthesisVoice) => /^(cs|ces|cze)\b/i.test(v.lang.replace('_', '-')) || /čeština|czech|zdenek|zdeněk|radek|zuzana|iveta/i.test(v.name)
// Android (kể cả Huawei/HarmonyOS): Chrome đọc bằng công cụ mặc định của máy, có khi không liệt kê giọng Séc
export const isAndroid = () => typeof navigator !== 'undefined' && /Android|HarmonyOS|HUAWEI|HONOR/i.test(navigator.userAgent)

// Chỉ trả về giọng tiếng Séc. Không bao giờ dùng giọng mặc định của máy (thường là tiếng Việt).
export const listCzechVoices = () => {
  if (!voices.length) loadVoices()
  return voices.filter(isCzech)
}

export const czechVoice = () => {
  const cs = listCzechVoices()
  return cs.find((v) => v.voiceURI === preferredURI) ?? cs.find((v) => /zuzana/i.test(v.name)) ?? cs.find((v) => v.localService) ?? cs[0] ?? null
}
// Giọng tiếng Anh: ưu tiên Anh – Anh (trường Séc dạy tiếng Anh kiểu Anh), rồi Anh – Mỹ
export const englishVoice = () => {
  if (!voices.length) loadVoices()
  const en = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('en'))
  return en.find((v) => /en-gb/i.test(v.lang.replace('_', '-')) && v.localService) ?? en.find((v) => /en-gb/i.test(v.lang.replace('_', '-'))) ?? en.find((v) => v.localService) ?? en[0] ?? null
}

// Giọng tiếng Đức: ưu tiên de-DE
export const germanVoice = () => {
  if (!voices.length) loadVoices()
  const de = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('de'))
  return de.find((v) => /de-de/i.test(v.lang.replace('_', '-')) && v.localService) ?? de.find((v) => /de-de/i.test(v.lang.replace('_', '-'))) ?? de[0] ?? null
}

export type SpeakResult = 'ok' | 'novoice' | 'unsupported' | 'inapp' | 'silent'

// Trình duyệt bên trong Messenger / Facebook / Instagram / Zalo thường không phát được giọng đọc
export const inAppBrowser = () => typeof navigator !== 'undefined' && /FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Zalo|Line\//i.test(navigator.userAgent)

export const speakCs = (text: string, lang: 'cs' | 'en' | 'de' = 'cs', onSilent?: () => void): SpeakResult => {
  if (typeof speechSynthesis === 'undefined') return inAppBrowser() ? 'inapp' : 'unsupported'
  const voice = lang === 'en' ? englishVoice() : lang === 'de' ? germanVoice() : czechVoice()
  // máy không liệt kê giọng nào (hay gặp trong trình duyệt của app khác) → vẫn thử đọc theo mã ngôn ngữ
  if (!voice && voices.length > 0 && !(lang === 'cs' && isAndroid())) return inAppBrowser() ? 'inapp' : 'novoice'
  const u = new SpeechSynthesisUtterance(lang !== 'cs' ? text.replace(/\u00a0/g, ' ') : toSpoken(text))
  if (voice) { u.voice = voice; u.lang = voice.lang } else u.lang = lang === 'en' ? 'en-GB' : lang === 'de' ? 'de-DE' : 'cs-CZ'
  u.rate = 0.85
  // không phát ra tiếng sau 2,5 giây → báo cho người dùng cách xử lý
  let started = false
  u.onstart = () => { started = true }
  u.onend = () => { started = true }
  if (onSilent) setTimeout(() => { if (!started) onSilent() }, 2500)
  // Safari trên iPhone hay bỏ câu nếu gọi speak ngay sau cancel → chờ một nhịp
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel()
    setTimeout(() => speechSynthesis.speak(u), 80)
  } else speechSynthesis.speak(u)
  return 'ok'
}
