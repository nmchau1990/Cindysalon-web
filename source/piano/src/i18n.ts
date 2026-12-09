// 2 ngôn ngữ: Việt và Séc (app cho các bé học ở Séc + bố mẹ người Việt). Văn bản dùng kiểu T = {vi, cs}.
import { useSyncExternalStore } from 'react'

export type Lang = 'vi' | 'cs'
export type T = Record<Lang, string>
export const LANGS: { id: Lang; label: string; flag: string }[] = [
  { id: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { id: 'cs', label: 'Čeština', flag: '🇨🇿' },
]

const KEY = 'pno-lang'
function initial(): Lang {
  try {
    const s = localStorage.getItem(KEY) as Lang | null
    if (s === 'vi' || s === 'cs') return s
    if ((navigator.language || '').startsWith('cs')) return 'cs'
  } catch { /* trình duyệt chặn bộ nhớ */ }
  return 'vi'
}
let lang: Lang = typeof window === 'undefined' ? 'vi' : initial()
const subs = new Set<() => void>()
export const getLang = () => lang
export function setLang(l: Lang) {
  lang = l
  try { localStorage.setItem(KEY, l) } catch { /* bỏ qua */ }
  if (typeof document !== 'undefined') document.documentElement.lang = l
  subs.forEach(f => f())
}
// Song ngữ: hiện ngôn ngữ chính (của bé) + dòng dưới là ngôn ngữ kia (để bố mẹ giảng lại).
let bi = false
export const isBilingual = () => bi
export function setBilingual(b: boolean) { if (b !== bi) { bi = b; subs.forEach(f => f()) } }
const snap = () => lang + (bi ? '+' : '')
export function useLang(): Lang {
  useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, snap, snap)
  return lang
}
const fill = (s: string, args: (string | number)[]) => { args.forEach((a, i) => { s = s.split(`{${i}}`).join(String(a)) }); return s }

/** Lấy chữ theo ngôn ngữ hiện tại; {0} {1} được thay bằng tham số.
 *  Song ngữ: chữ ngắn → "Séc / Việt", chữ dài → 2 dòng (dòng 2 = ngôn ngữ kia). */
export function tr(t: T, ...args: (string | number)[]): string {
  const a = fill(t[lang] || t.vi, args)
  if (!bi) return a
  const other: Lang = lang === 'cs' ? 'vi' : 'cs'
  const b = fill(t[other] || '', args)
  if (!b || b === a) return a
  return a.length + b.length <= 34 ? `${a} / ${b}` : `${a}\n${b}`
}
/** chỉ ngôn ngữ chính (chỗ chật: thanh điều hướng) */
export function tr1(t: T, ...args: (string | number)[]): string { return fill(t[lang] || t.vi, args) }
// t(vi, en, de, cs): dạng cũ, chỉ giữ vi + cs. V(vi, cs): dạng mới.
const t = (vi: string, _en: string, _de: string, cs: string): T => ({ vi, cs })
export const V = (vi: string, cs: string): T => ({ vi, cs })
export { t as T4 }

// ---------- Chữ giao diện ----------
export const UI = {
  appTagline: t('Học piano như có thầy riêng 24/7', 'Learn piano like you have a private teacher 24/7', 'Klavier lernen wie mit Privatlehrer – rund um die Uhr', 'Učte se na klavír jako se soukromým učitelem 24/7'),
  heroText: t('Đặt điện thoại cạnh đàn của bạn. App nghe bạn chơi, chỉ ra nốt đúng, nốt sai và dẫn bạn từng bước – từ nốt đầu tiên.',
    'Put your phone next to your piano. The app listens as you play, shows right and wrong notes and guides you step by step – from your very first note.',
    'Stell dein Handy neben dein Klavier. Die App hört zu, zeigt richtige und falsche Töne und führt dich Schritt für Schritt – vom ersten Ton an.',
    'Položte telefon vedle klavíru. Aplikace poslouchá, jak hrajete, ukazuje správné a špatné tóny a vede vás krok za krokem – od prvního tónu.'),
  startFree: t('Bắt đầu miễn phí', 'Start for free', 'Kostenlos starten', 'Začít zdarma'),
  tryNoAccount: t('Dùng thử không cần tài khoản', 'Try without an account', 'Ohne Konto ausprobieren', 'Vyzkoušet bez účtu'),
  login: t('Đăng nhập', 'Log in', 'Anmelden', 'Přihlásit se'),
  signup: t('Tạo tài khoản', 'Create account', 'Konto erstellen', 'Vytvořit účet'),
  logout: t('Đăng xuất', 'Log out', 'Abmelden', 'Odhlásit se'),
  email: t('Email', 'Email', 'E-Mail', 'E-mail'),
  password: t('Mật khẩu (ít nhất 8 ký tự)', 'Password (at least 8 characters)', 'Passwort (mind. 8 Zeichen)', 'Heslo (alespoň 8 znaků)'),
  name: t('Tên của bạn', 'Your name', 'Dein Name', 'Vaše jméno'),
  haveAccount: t('Đã có tài khoản? Đăng nhập', 'Already have an account? Log in', 'Schon ein Konto? Anmelden', 'Máte účet? Přihlaste se'),
  noAccount: t('Chưa có tài khoản? Tạo mới', 'No account yet? Sign up', 'Noch kein Konto? Registrieren', 'Nemáte účet? Zaregistrujte se'),
  forgot: t('Quên mật khẩu?', 'Forgot password?', 'Passwort vergessen?', 'Zapomenuté heslo?'),
  resetSent: t('Đã gửi email đặt lại mật khẩu. Kiểm tra hộp thư (cả Spam).', 'Password reset email sent. Check your inbox (and spam).', 'E-Mail zum Zurücksetzen gesendet. Prüfe deinen Posteingang (auch Spam).', 'E-mail pro obnovení hesla odeslán. Zkontrolujte schránku (i spam).'),
  google: t('Đăng nhập bằng Google – sắp có', 'Sign in with Google – coming soon', 'Mit Google anmelden – bald verfügbar', 'Přihlášení přes Google – již brzy'),
  guestNote: t('Đang dùng thử: tiến độ chỉ lưu trên máy này. Tạo tài khoản để lưu và dùng trên mọi máy.', 'Guest mode: progress is saved on this device only. Create an account to sync across devices.', 'Gastmodus: Fortschritt nur auf diesem Gerät. Erstelle ein Konto, um ihn überall zu nutzen.', 'Režim hosta: postup jen na tomto zařízení. Vytvořte si účet pro synchronizaci.'),
  // điều hướng
  navHome: t('Trang chủ', 'Home', 'Start', 'Domů'),
  navLearn: t('Khóa học', 'Courses', 'Kurse', 'Kurzy'),
  navSongs: t('Bài hát', 'Songs', 'Lieder', 'Písně'),
  navPiano: t('Đàn tự do', 'Free play', 'Freies Spiel', 'Volná hra'),
  navProgress: t('Tiến độ', 'Progress', 'Fortschritt', 'Pokrok'),
  navSettings: t('Cài đặt', 'Settings', 'Einstellungen', 'Nastavení'),
  // dashboard
  hello: t('Xin chào, {0}!', 'Hi, {0}!', 'Hallo, {0}!', 'Ahoj, {0}!'),
  continueLearning: t('Học tiếp', 'Continue learning', 'Weiterlernen', 'Pokračovat'),
  dailyPractice: t('Luyện tập hôm nay', 'Daily practice', 'Tägliches Üben', 'Dnešní cvičení'),
  minutesOf: t('{0} / {1} phút', '{0} / {1} min', '{0} / {1} Min.', '{0} / {1} min'),
  streak: t('Chuỗi ngày', 'Streak', 'Serie', 'Série'),
  days: t('{0} ngày', '{0} days', '{0} Tage', '{0} dní'),
  xp: t('XP', 'XP', 'XP', 'XP'),
  level: t('Cấp {0}', 'Level {0}', 'Level {0}', 'Úroveň {0}'),
  myCourses: t('Khóa học của tôi', 'My courses', 'Meine Kurse', 'Moje kurzy'),
  aiTeacher: t('Thầy AI', 'AI teacher', 'KI-Lehrer', 'AI učitel'),
  aiTeacherSoon: t('Sắp có (giai đoạn 2): thầy AI xem lỗi bạn hay mắc, giải thích và lập kế hoạch luyện tập riêng. Lỗi của bạn đang được ghi lại để thầy AI dùng.',
    'Coming soon (phase 2): an AI teacher that reviews your recurring mistakes, explains them and builds a personal practice plan. Your mistakes are already being recorded for it.',
    'Bald verfügbar (Phase 2): ein KI-Lehrer, der deine häufigen Fehler analysiert, erklärt und einen persönlichen Übungsplan erstellt. Deine Fehler werden dafür bereits gespeichert.',
    'Již brzy (fáze 2): AI učitel, který rozebere vaše časté chyby, vysvětlí je a sestaví osobní plán cvičení. Chyby se už ukládají.'),
  comingSoon: t('Sắp có', 'Coming soon', 'Bald verfügbar', 'Již brzy'),
  start: t('Bắt đầu', 'Start', 'Start', 'Začít'),
  again: t('Chơi lại', 'Play again', 'Nochmal', 'Znovu'),
  next: t('Tiếp', 'Next', 'Weiter', 'Dále'),
  back: t('Quay lại', 'Back', 'Zurück', 'Zpět'),
  done: t('Xong', 'Done', 'Fertig', 'Hotovo'),
  listen: t('Nghe mẫu', 'Listen', 'Anhören', 'Poslechnout'),
  skip: t('Bỏ qua', 'Skip', 'Überspringen', 'Přeskočit'),
  lessonN: t('Bài {0}', 'Lesson {0}', 'Lektion {0}', 'Lekce {0}'),
  completed: t('Đã xong', 'Completed', 'Abgeschlossen', 'Dokončeno'),
  locked: t('Hoàn thành bài trước để mở', 'Finish the previous lesson to unlock', 'Schließe die vorige Lektion ab', 'Dokončete předchozí lekci'),
  // luyện
  modeWait: t('Chờ nốt đúng', 'Wait mode', 'Wartemodus', 'Čekací režim'),
  modeWaitHint: t('App chờ bạn đánh đúng từng nốt', 'The app waits for each correct note', 'Die App wartet auf jeden richtigen Ton', 'Aplikace počká na každý správný tón'),
  modeTempo: t('Theo nhịp', 'In tempo', 'Im Takt', 'V tempu'),
  modeTempoHint: t('Đánh đúng lúc vạch chạy tới nốt', 'Play each note as the cursor reaches it', 'Spiele jeden Ton, wenn der Cursor ihn erreicht', 'Hrajte tón, když k němu dojede kurzor'),
  speed: t('Tốc độ', 'Speed', 'Tempo', 'Rychlost'),
  slow: t('Chậm', 'Slow', 'Langsam', 'Pomalu'),
  normal: t('Bình thường', 'Normal', 'Normal', 'Normálně'),
  playThis: t('Đánh nốt:', 'Play:', 'Spiele:', 'Zahrajte:'),
  correct: t('Đúng rồi!', 'Correct!', 'Richtig!', 'Správně!'),
  wrongNote: t('Bạn đánh {0}, cần {1}', 'You played {0}, need {1}', 'Du hast {0} gespielt, gesucht: {1}', 'Zahráli jste {0}, má být {1}'),
  countIn: t('Chuẩn bị… {0}', 'Get ready… {0}', 'Achtung… {0}', 'Připravit… {0}'),
  result: t('Kết quả', 'Result', 'Ergebnis', 'Výsledek'),
  accuracy: t('Độ chính xác', 'Accuracy', 'Genauigkeit', 'Přesnost'),
  timing: t('Đúng nhịp', 'On time', 'Im Takt', 'V rytmu'),
  perfect: t('Hoàn hảo', 'Perfect', 'Perfekt', 'Perfektní'),
  good: t('Tốt', 'Good', 'Gut', 'Dobře'),
  missed: t('Bỏ lỡ', 'Missed', 'Verpasst', 'Vynecháno'),
  wrong: t('Nốt sai', 'Wrong notes', 'Falsche Töne', 'Špatné tóny'),
  early: t('sớm', 'early', 'zu früh', 'brzy'),
  late: t('muộn', 'late', 'zu spät', 'pozdě'),
  tryAgainFor: t('Cần ≥ 50% để qua bước này. Thử lại nhé!', 'You need ≥ 50% to pass this step. Try again!', 'Du brauchst ≥ 50 %, um weiterzukommen. Versuch es nochmal!', 'Pro postup potřebujete ≥ 50 %. Zkuste to znovu!'),
  lessonDone: t('Hoàn thành bài học!', 'Lesson complete!', 'Lektion geschafft!', 'Lekce dokončena!'),
  xpEarned: t('+{0} XP', '+{0} XP', '+{0} XP', '+{0} XP'),
  mostMissed: t('Nốt hay sai nhất: {0}', 'Most missed notes: {0}', 'Häufigste Fehler: {0}', 'Nejčastější chyby: {0}'),
  // input
  input: t('Cách nhập nốt', 'Input', 'Eingabe', 'Vstup'),
  mic: t('Micro (đàn thật)', 'Microphone (real piano)', 'Mikrofon (echtes Klavier)', 'Mikrofon (skutečný klavír)'),
  micOn: t('Micro đang nghe', 'Mic listening', 'Mikro hört zu', 'Mikrofon poslouchá'),
  micOff: t('Bật micro', 'Turn on mic', 'Mikro einschalten', 'Zapnout mikrofon'),
  micDenied: t('Trình duyệt chặn micro. Vào cài đặt trình duyệt → cho phép Micro cho trang này, rồi tải lại.', 'Microphone blocked. Allow microphone for this site in your browser settings, then reload.', 'Mikrofon blockiert. Erlaube das Mikrofon für diese Seite in den Browsereinstellungen und lade neu.', 'Mikrofon je blokován. Povolte jej pro tento web v nastavení prohlížeče a obnovte stránku.'),
  micUnsupported: t('Trình duyệt này không hỗ trợ micro. Hãy mở bằng Chrome hoặc Safari.', 'This browser does not support the microphone. Open in Chrome or Safari.', 'Dieser Browser unterstützt kein Mikrofon. Öffne die Seite in Chrome oder Safari.', 'Tento prohlížeč nepodporuje mikrofon. Otevřete v Chrome nebo Safari.'),
  micTip: t('Mẹo: đặt máy gần đàn, phòng yên tĩnh, đánh từng nốt rõ ràng. Micro nhận tốt nhất 1 nốt mỗi lúc.', 'Tip: place the device near the piano in a quiet room and play notes clearly. The mic works best with one note at a time.', 'Tipp: Gerät nah ans Klavier, ruhiger Raum, Töne deutlich spielen. Das Mikro erkennt am besten einen Ton gleichzeitig.', 'Tip: zařízení blízko klavíru, tichá místnost, hrajte zřetelně. Mikrofon nejlépe pozná jeden tón najednou.'),
  midiKb: t('Đàn MIDI (cắm dây USB/Bluetooth)', 'MIDI keyboard (USB/Bluetooth)', 'MIDI-Keyboard (USB/Bluetooth)', 'MIDI klávesy (USB/Bluetooth)'),
  midiConnected: t('Đã nối: {0}', 'Connected: {0}', 'Verbunden: {0}', 'Připojeno: {0}'),
  midiNone: t('Chưa thấy đàn MIDI. Cắm đàn rồi bấm lại.', 'No MIDI device found. Connect it and try again.', 'Kein MIDI-Gerät gefunden. Anschließen und erneut versuchen.', 'MIDI zařízení nenalezeno. Připojte jej a zkuste znovu.'),
  midiUnsupported: t('Trình duyệt này không có Web MIDI (iPhone/iPad và Safari chưa hỗ trợ). Dùng Chrome/Edge trên máy tính hoặc Android, hoặc dùng micro.', 'This browser has no Web MIDI (iPhone/iPad and Safari do not support it). Use Chrome/Edge on desktop or Android, or use the mic.', 'Dieser Browser hat kein Web MIDI (iPhone/iPad und Safari nicht unterstützt). Nutze Chrome/Edge am Computer oder Android – oder das Mikro.', 'Tento prohlížeč nemá Web MIDI (iPhone/iPad a Safari jej nepodporují). Použijte Chrome/Edge na počítači či Androidu, nebo mikrofon.'),
  connectMidi: t('Kết nối MIDI', 'Connect MIDI', 'MIDI verbinden', 'Připojit MIDI'),
  screenKeys: t('Bấm phím trên màn hình hoặc bàn phím máy tính (A S D F G H J K)', 'Tap the on-screen keys or use your computer keyboard (A S D F G H J K)', 'Tippe auf die Bildschirmtasten oder nutze die Tastatur (A S D F G H J K)', 'Ťukejte na klávesy na obrazovce nebo použijte klávesnici (A S D F G H J K)'),
  sensitivity: t('Độ nhạy micro', 'Mic sensitivity', 'Mikro-Empfindlichkeit', 'Citlivost mikrofonu'),
  latency: t('Bù trễ micro (ms)', 'Mic latency compensation (ms)', 'Mikro-Latenzausgleich (ms)', 'Kompenzace zpoždění (ms)'),
  heard: t('Nghe được', 'Heard', 'Gehört', 'Slyšeno'),
  // cài đặt
  language: t('Ngôn ngữ', 'Language', 'Sprache', 'Jazyk'),
  noteNames: t('Tên nốt', 'Note names', 'Notennamen', 'Názvy tónů'),
  showNames: t('Hiện tên nốt trên phím', 'Show note names on keys', 'Notennamen auf Tasten', 'Zobrazit názvy na klávesách'),
  dailyGoal: t('Mục tiêu mỗi ngày', 'Daily goal', 'Tagesziel', 'Denní cíl'),
  minutes: t('{0} phút', '{0} min', '{0} Min.', '{0} min'),
  account: t('Tài khoản', 'Account', 'Konto', 'Účet'),
  guest: t('Khách (chỉ lưu trên máy)', 'Guest (this device only)', 'Gast (nur dieses Gerät)', 'Host (jen toto zařízení)'),
  synced: t('Đã đồng bộ', 'Synced', 'Synchronisiert', 'Synchronizováno'),
  // tiến độ
  stars: t('Sao', 'Stars', 'Sterne', 'Hvězdy'),
  lessonsDone: t('Bài đã xong', 'Lessons done', 'Lektionen fertig', 'Hotové lekce'),
  practiceTime: t('Thời gian luyện', 'Practice time', 'Übungszeit', 'Doba cvičení'),
  last7: t('7 ngày qua (phút)', 'Last 7 days (minutes)', 'Letzte 7 Tage (Minuten)', 'Posledních 7 dní (minuty)'),
  badges: t('Huy hiệu', 'Badges', 'Abzeichen', 'Odznaky'),
  // bài hát
  songsIntro: t('Giai điệu cổ điển & dân gian (phạm vi công cộng), soạn lại cho người mới.', 'Classical & folk melodies (public domain), arranged for beginners.', 'Klassische & Volksmelodien (gemeinfrei), für Anfänger bearbeitet.', 'Klasické a lidové melodie (volné dílo), upravené pro začátečníky.'),
  songsMore: t('Thêm bài: nhạc Việt, Đức, Séc, nhạc phim, thiếu nhi', 'More: Vietnamese, German, Czech, film & children’s songs', 'Mehr: vietnamesische, deutsche, tschechische Lieder, Film- und Kinderlieder', 'Další: vietnamské, německé, české, filmové a dětské písně'),
  difficulty: t('Độ khó', 'Difficulty', 'Schwierigkeit', 'Obtížnost'),
  estTime: t('~{0} phút để học', '~{0} min to learn', '~{0} Min. zum Lernen', '~{0} min na naučení'),
  rightHand: t('Tay phải', 'Right hand', 'Rechte Hand', 'Pravá ruka'),
  leftHand: t('Tay trái', 'Left hand', 'Linke Hand', 'Levá ruka'),
  freeIntro: t('Đánh tự do. Nốt bạn chơi (bằng micro, MIDI hay màn hình) hiện ở đây.', 'Play freely. Notes you play (mic, MIDI or screen) appear here.', 'Spiel frei. Gespielte Töne (Mikro, MIDI oder Bildschirm) erscheinen hier.', 'Hrajte volně. Zahrané tóny (mikrofon, MIDI, obrazovka) se zobrazí zde.'),
  octaveShift: t('Quãng tám bàn phím máy tính', 'Computer-keyboard octave', 'Oktave der Computertastatur', 'Oktáva klávesnice'),
  rotate: t('Xoay ngang điện thoại để thấy nhiều phím hơn', 'Rotate your phone to see more keys', 'Drehe dein Handy für mehr Tasten', 'Otočte telefon pro více kláves'),
  plansTitle: t('Gói dịch vụ', 'Plans', 'Tarife', 'Tarify'),
  planFree: t('Miễn phí: khóa cơ bản, 4 bài hát, theo dõi tiến độ', 'Free: beginner course, 4 songs, progress tracking', 'Kostenlos: Anfängerkurs, 4 Lieder, Fortschritt', 'Zdarma: kurz pro začátečníky, 4 písně, sledování pokroku'),
  planPremium: t('Premium & Gia đình: thầy AI, toàn bộ thư viện, nhiều hồ sơ – sắp có', 'Premium & Family: AI teacher, full library, multiple profiles – coming soon', 'Premium & Familie: KI-Lehrer, volle Bibliothek, mehrere Profile – bald', 'Premium a Rodina: AI učitel, celá knihovna, více profilů – již brzy'),
}
