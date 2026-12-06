// Khóa "Piano từ số 0" – nội dung tự soạn. Giai điệu dùng đều là nhạc dân gian / cổ điển thuộc phạm vi công cộng.
import { T4 as t } from '../i18n'
import { parseNote } from '../audio/notes'
import type { Course, NoteItem, PlayStep, Song } from './types'

/** 'E4:1 D4:1 C4:2' → danh sách nốt. Có thể ghi ngón: 'C4:1/1' (nốt:phách/ngón) */
export function seq(s: string, hand: 'R' | 'L' = 'R'): NoteItem[] {
  return s.trim().split(/\s+/).map(tok => {
    const [note, rest = '1'] = tok.split(':')
    const [beats, finger] = rest.split('/')
    return { midi: parseNote(note), beats: Number(beats), hand, finger: finger ? Number(finger) : undefined }
  })
}
const C = (oct: number) => parseNote('C' + oct)
const ALL_C = [24, 36, 48, 60, 72, 84, 96, 108]

// ---------- Giai điệu (phạm vi công cộng) ----------
const HOT_CROSS_BUNS = seq('E4:1 D4:1 C4:2 E4:1 D4:1 C4:2 C4:0.5 C4:0.5 C4:0.5 C4:0.5 D4:0.5 D4:0.5 D4:0.5 D4:0.5 E4:1 D4:1 C4:2')
const MARY = seq('E4:1 D4:1 C4:1 D4:1 E4:1 E4:1 E4:2 D4:1 D4:1 D4:2 E4:1 G4:1 G4:2 E4:1 D4:1 C4:1 D4:1 E4:1 E4:1 E4:1 E4:1 D4:1 D4:1 E4:1 D4:1 C4:4')
const ODE = seq('E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:0.5 D4:2 E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:0.5 C4:2')
const TWINKLE = seq('C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2 G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 G4:1 G4:1 F4:1 F4:1 E4:1 E4:1 D4:2 C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2')
const FRERE = seq('C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 E4:1 F4:1 G4:2 E4:1 F4:1 G4:2')
const LH_FRERE = seq('C3:1 D3:1 E3:1 C3:1 C3:1 D3:1 E3:1 C3:1 E3:1 F3:1 G3:2 E3:1 F3:1 G3:2', 'L')

const play = (title: ReturnType<typeof t>, notes: NoteItem[], extra: Partial<PlayStep> = {}): PlayStep => ({ kind: 'play', title, notes, ...extra })

export const BEGINNER: Course = {
  id: 'beginner',
  title: t('Piano từ số 0', 'Piano from zero', 'Klavier ab null', 'Klavír od nuly'),
  summary: t('11 bài: tìm phím, 5 ngón tay, đọc nốt, nhịp, tay trái, bài hát đầu tiên.', '11 lessons: finding keys, five fingers, reading notes, rhythm, left hand, first songs.', '11 Lektionen: Tasten finden, fünf Finger, Noten lesen, Rhythmus, linke Hand, erste Lieder.', '11 lekcí: hledání kláves, pět prstů, čtení not, rytmus, levá ruka, první písně.'),
  lessons: [
    {
      id: 'b01-keys', icon: '🎹',
      title: t('Làm quen bàn phím', 'Meet the keyboard', 'Die Tastatur kennenlernen', 'Seznamte se s klaviaturou'),
      summary: t('Phím trắng, phím đen và nốt Đô (C)', 'White keys, black keys and the note C', 'Weiße und schwarze Tasten und der Ton C', 'Bílé a černé klávesy a tón C'),
      steps: [
        { kind: 'info', title: t('Phím đen đi theo nhóm', 'Black keys come in groups', 'Schwarze Tasten in Gruppen', 'Černé klávesy ve skupinách'),
          body: t('Nhìn phím đen: chúng xếp thành nhóm 2 phím và nhóm 3 phím, lặp lại suốt bàn phím. Đây là "bản đồ" giúp bạn tìm mọi nốt.', 'Look at the black keys: they come in groups of 2 and 3, repeating along the keyboard. This pattern is your map for finding every note.', 'Die schwarzen Tasten bilden Gruppen aus 2 und 3, die sich wiederholen. Dieses Muster ist deine Landkarte.', 'Černé klávesy tvoří skupiny po 2 a po 3, které se opakují. Tento vzor je vaše mapa.'),
          highlight: [61, 63, 66, 68, 70] },
        { kind: 'info', title: t('Nốt Đô (C)', 'The note C', 'Der Ton C', 'Tón C'),
          body: t('Đô (C) là phím trắng nằm ngay BÊN TRÁI nhóm 2 phím đen. Đàn có nhiều nốt Đô – tất cả đều được tô sáng. Nốt Đô ở giữa đàn gọi là "Đô giữa" (C4).', 'C is the white key just LEFT of each group of 2 black keys. There are many Cs – all are highlighted. The one near the middle is "Middle C" (C4).', 'C ist die weiße Taste direkt LINKS von jeder 2er-Gruppe. Es gibt viele Cs – alle sind markiert. Das in der Mitte heißt „eingestrichenes C“ (C4).', 'C je bílá klávesa hned VLEVO od každé dvojice černých. C je na klavíru víckrát – všechna jsou zvýrazněna. To uprostřed je „jednočárkované c“ (C4).'),
          highlight: ALL_C, demo: seq('C3:1 C4:1 C5:1') },
        play(t('Tìm 3 nốt Đô bất kỳ', 'Find any C, three times', 'Finde dreimal ein beliebiges C', 'Najděte třikrát libovolné C'),
          seq('C4:1 C4:1 C4:1'), { anyOctave: true, hint: t('Phím trắng bên trái nhóm 2 phím đen', 'White key left of the 2 black keys', 'Weiße Taste links von 2 schwarzen', 'Bílá klávesa vlevo od 2 černých') }),
        play(t('Đánh Đô giữa (C4)', 'Play Middle C (C4)', 'Spiele das mittlere C (C4)', 'Zahrajte střední C (C4)'), seq('C4:1/1 C4:1/1')),
      ],
    },
    {
      id: 'b02-cde', icon: '✋',
      title: t('Đô – Rê – Mi tay phải', 'C – D – E, right hand', 'C – D – E, rechte Hand', 'C – D – E pravou rukou'),
      summary: t('Số ngón tay và 3 nốt đầu tiên', 'Finger numbers and your first three notes', 'Fingernummern und die ersten drei Töne', 'Čísla prstů a první tři tóny'),
      steps: [
        { kind: 'info', title: t('Số ngón tay', 'Finger numbers', 'Fingernummern', 'Čísla prstů'),
          body: t('Ngón cái = 1, trỏ = 2, giữa = 3, áp út = 4, út = 5 (cả hai tay). Cong ngón tay như đang cầm quả cam nhỏ, cổ tay thả lỏng.', 'Thumb = 1, index = 2, middle = 3, ring = 4, pinky = 5 (both hands). Curve your fingers as if holding a small orange; keep your wrist relaxed.', 'Daumen = 1, Zeigefinger = 2, Mittelfinger = 3, Ringfinger = 4, kleiner Finger = 5 (beide Hände). Finger rund, als hieltest du eine kleine Orange; Handgelenk locker.', 'Palec = 1, ukazováček = 2, prostředníček = 3, prsteníček = 4, malíček = 5 (obě ruce). Prsty zaoblené jako při držení malého pomeranče, zápěstí uvolněné.') },
        { kind: 'info', title: t('Rê (D) và Mi (E)', 'D and E', 'D und E', 'D a E'),
          body: t('Ngón 1 đặt lên Đô giữa. Ngón 2 tự nhiên rơi vào Rê (D), ngón 3 vào Mi (E). Rê nằm giữa 2 phím đen.', 'Put finger 1 on Middle C. Finger 2 naturally lands on D, finger 3 on E. D sits between the two black keys.', 'Finger 1 auf das mittlere C. Finger 2 liegt auf D, Finger 3 auf E. D liegt zwischen den zwei schwarzen Tasten.', 'Prst 1 na střední C. Prst 2 padne na D, prst 3 na E. D leží mezi dvěma černými klávesami.'),
          highlight: [60, 62, 64], demo: seq('C4:1 D4:1 E4:1') },
        play(t('Đi lên: Đô Rê Mi', 'Up: C D E', 'Aufwärts: C D E', 'Nahoru: C D E'), seq('C4:1/1 D4:1/2 E4:1/3')),
        play(t('Đi xuống: Mi Rê Đô', 'Down: E D C', 'Abwärts: E D C', 'Dolů: E D C'), seq('E4:1/3 D4:1/2 C4:1/1')),
        play(t('Lên rồi xuống', 'Up and down', 'Auf und ab', 'Nahoru a dolů'), seq('C4:1/1 D4:1/2 E4:1/3 D4:1/2 C4:2/1'), { bpm: 70 }),
      ],
    },
    {
      id: 'b03-five', icon: '🖐️',
      title: t('Năm ngón: Đô đến Sol', 'Five fingers: C to G', 'Fünf Finger: C bis G', 'Pět prstů: C až G'),
      summary: t('Thế tay Đô – mỗi ngón một phím', 'C position – one finger per key', 'C-Lage – ein Finger pro Taste', 'Poloha C – jeden prst na klávesu'),
      steps: [
        { kind: 'info', title: t('Fa (F) và Sol (G)', 'F and G', 'F und G', 'F a G'),
          body: t('Fa nằm ngay bên trái nhóm 3 phím đen. Đặt 5 ngón lên Đô–Rê–Mi–Fa–Sol: đây là "thế tay Đô", thế tay quan trọng nhất của người mới.', 'F is just left of the group of 3 black keys. Rest your five fingers on C–D–E–F–G: this is the "C position", the most important hand position for beginners.', 'F liegt links von der 3er-Gruppe. Lege fünf Finger auf C–D–E–F–G: die „C-Lage“, die wichtigste Handposition für Anfänger.', 'F je hned vlevo od trojice černých kláves. Položte pět prstů na C–D–E–F–G: „poloha C“, nejdůležitější poloha pro začátečníky.'),
          highlight: [60, 62, 64, 65, 67], demo: seq('C4:1 D4:1 E4:1 F4:1 G4:1') },
        play(t('Đô → Sol', 'C → G', 'C → G', 'C → G'), seq('C4:1/1 D4:1/2 E4:1/3 F4:1/4 G4:1/5')),
        play(t('Sol → Đô', 'G → C', 'G → C', 'G → C'), seq('G4:1/5 F4:1/4 E4:1/3 D4:1/2 C4:1/1')),
        play(t('Nhảy cách: Đô Mi Sol', 'Skips: C E G', 'Sprünge: C E G', 'Skoky: C E G'), seq('C4:1/1 E4:1/3 G4:1/5 E4:1/3 C4:2/1'), { bpm: 70 }),
      ],
    },
    {
      id: 'b04-first-song', icon: '🥐',
      title: t('Bài hát đầu tiên', 'Your first song', 'Dein erstes Lied', 'Vaše první píseň'),
      summary: t('"Hot Cross Buns" – dân ca Anh', '"Hot Cross Buns" – English folk tune', '„Hot Cross Buns“ – englisches Volkslied', '„Hot Cross Buns“ – anglická lidová'),
      steps: [
        { kind: 'info', title: t('Chỉ 3 nốt!', 'Only 3 notes!', 'Nur 3 Töne!', 'Jen 3 tóny!'),
          body: t('Bài dân ca này chỉ dùng Mi–Rê–Đô. Nghe mẫu trước, rồi chơi chậm. Đoạn giữa có 4 nốt nhanh (nửa phách).', 'This folk song uses only E–D–C. Listen first, then play slowly. The middle has four quick notes (half beats).', 'Dieses Volkslied braucht nur E–D–C. Erst anhören, dann langsam spielen. In der Mitte kommen vier schnelle Töne (halbe Schläge).', 'Tato lidová píseň používá jen E–D–C. Nejprve poslouchejte, pak hrajte pomalu. Uprostřed jsou čtyři rychlé tóny (půl dob).'),
          highlight: [60, 62, 64], demo: HOT_CROSS_BUNS },
        play(t('Hot Cross Buns', 'Hot Cross Buns', 'Hot Cross Buns', 'Hot Cross Buns'), HOT_CROSS_BUNS, { bpm: 80 }),
      ],
    },
    {
      id: 'b05-staff', icon: '🎼',
      title: t('Đọc nốt trên khuông', 'Reading notes on the staff', 'Noten lesen', 'Čtení not v osnově'),
      summary: t('Khóa Sol, dòng kẻ và khe', 'Treble clef, lines and spaces', 'Violinschlüssel, Linien und Zwischenräume', 'Houslový klíč, linky a mezery'),
      steps: [
        { kind: 'info', title: t('Khuông nhạc', 'The staff', 'Das Notensystem', 'Notová osnova'),
          body: t('Khuông có 5 dòng kẻ. Nốt càng cao trên khuông thì âm càng cao. Khóa Sol (𝄞) dùng cho tay phải. Đô giữa nằm trên 1 dòng kẻ phụ ngắn bên dưới khuông.', 'The staff has 5 lines. The higher a note sits, the higher it sounds. The treble clef (𝄞) is for the right hand. Middle C sits on a short extra line below the staff.', 'Das System hat 5 Linien. Je höher die Note, desto höher der Ton. Der Violinschlüssel (𝄞) ist für die rechte Hand. Das mittlere C liegt auf einer Hilfslinie unter dem System.', 'Osnova má 5 linek. Čím výš nota leží, tím výš zní. Houslový klíč (𝄞) je pro pravou ruku. Střední C leží na pomocné lince pod osnovou.'),
          staff: seq('C4:1 D4:1 E4:1 F4:1 G4:1'), clef: 'treble', demo: seq('C4:1 D4:1 E4:1 F4:1 G4:1') },
        { kind: 'info', title: t('Dòng và khe', 'Lines and spaces', 'Linien und Zwischenräume', 'Linky a mezery'),
          body: t('Mi (E) nằm TRÊN dòng thứ nhất. Fa (F) nằm trong KHE đầu tiên. Sol (G) nằm trên dòng thứ hai. Cứ dòng – khe – dòng – khe, mỗi bậc là một phím trắng.', 'E sits ON the first line. F sits in the first SPACE. G is on the second line. Line – space – line – space: each step is the next white key.', 'E liegt AUF der ersten Linie, F im ersten ZWISCHENRAUM, G auf der zweiten Linie. Linie – Zwischenraum – Linie: jeder Schritt ist die nächste weiße Taste.', 'E leží NA první lince, F v první MEZEŘE, G na druhé lince. Linka – mezera – linka: každý krok je další bílá klávesa.'),
          staff: seq('E4:1 F4:1 G4:1'), clef: 'treble' },
        play(t('Đọc và đánh (không có gợi ý phím)', 'Read and play (no key hints)', 'Lesen und spielen (ohne Tastenhilfe)', 'Čtěte a hrajte (bez nápovědy)'), seq('C4:1 E4:1 D4:1 F4:1 E4:1 G4:1'), { hideKeys: true, showStaff: true }),
        play(t('Đọc nhanh hơn', 'Read a bit faster', 'Etwas schneller lesen', 'Čtěte rychleji'), seq('G4:1 E4:1 C4:1 D4:1 F4:1 E4:1 D4:1 C4:2'), { hideKeys: true, showStaff: true }),
      ],
    },
    {
      id: 'b06-rhythm', icon: '🥁',
      title: t('Nhịp và phách', 'Rhythm and beats', 'Rhythmus und Schläge', 'Rytmus a doby'),
      summary: t('Nốt đen, nốt trắng, nốt tròn', 'Quarter, half and whole notes', 'Viertel-, Halbe und Ganze Noten', 'Čtvrťová, půlová a celá nota'),
      steps: [
        { kind: 'info', title: t('Độ dài nốt', 'Note lengths', 'Notenwerte', 'Délky not'),
          body: t('Nốt đen (♩, tô đen, có đuôi) = 1 phách. Nốt trắng (rỗng, có đuôi) = 2 phách. Nốt tròn (rỗng, không đuôi) = 4 phách. Đếm to "1 – 2 – 3 – 4" khi chơi.', 'Quarter note (filled, with stem) = 1 beat. Half note (hollow, with stem) = 2 beats. Whole note (hollow, no stem) = 4 beats. Count "1 – 2 – 3 – 4" out loud.', 'Viertelnote (gefüllt, mit Hals) = 1 Schlag. Halbe Note (hohl, mit Hals) = 2 Schläge. Ganze Note (hohl, ohne Hals) = 4 Schläge. Zähle laut „1 – 2 – 3 – 4“.', 'Čtvrťová nota (plná, s nožičkou) = 1 doba. Půlová (prázdná, s nožičkou) = 2 doby. Celá (prázdná, bez nožičky) = 4 doby. Počítejte nahlas „1 – 2 – 3 – 4“.'),
          staff: seq('C4:1 C4:2 C4:4'), clef: 'treble', demo: seq('C4:1 C4:1 C4:1 C4:1 E4:2 E4:2 G4:4') },
        { kind: 'info', title: t('Chế độ Theo nhịp', 'Tempo mode', 'Taktmodus', 'Režim v tempu'),
          body: t('App đếm 4 phách chuẩn bị, rồi vạch chạy qua các nốt. Đánh đúng lúc vạch chạm nốt. Sớm/muộn một chút vẫn được điểm "Tốt".', 'The app counts in 4 beats, then a cursor moves across the notes. Play each note as the cursor reaches it. Slightly early or late still scores "Good".', 'Die App zählt 4 Schläge vor, dann läuft ein Cursor über die Noten. Spiele, wenn er die Note erreicht. Leicht zu früh/spät zählt noch als „Gut“.', 'Aplikace odpočítá 4 doby, pak kurzor jede po notách. Zahrajte tón, když k němu dojede. Mírně brzy/pozdě je stále „Dobře“.') },
        play(t('Nốt đen', 'Quarter notes', 'Viertelnoten', 'Čtvrťové noty'), seq('C4:1 C4:1 C4:1 C4:1 E4:1 E4:1 E4:1 E4:1'), { bpm: 70, tempoOnly: true }),
        play(t('Đen – trắng – tròn', 'Quarter – half – whole', 'Viertel – Halbe – Ganze', 'Čtvrťová – půlová – celá'), seq('C4:1 D4:1 E4:2 E4:1 D4:1 C4:2 G4:4'), { bpm: 70, tempoOnly: true }),
      ],
    },
    {
      id: 'b07-mary', icon: '🐑',
      title: t('Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb'),
      summary: t('Dân ca Mỹ – giai điệu thế tay Đô', 'American folk song in C position', 'Amerikanisches Volkslied in C-Lage', 'Americká lidová v poloze C'),
      steps: [
        { kind: 'info', title: t('Ngón 1–2–3–5', 'Fingers 1–2–3–5', 'Finger 1–2–3–5', 'Prsty 1–2–3–5'),
          body: t('Giữ thế tay Đô. Nốt Sol cao nhất dùng ngón 5. Nghe mẫu rồi tập chế độ Chờ nốt đúng trước, sau đó thử Theo nhịp.', 'Keep the C position. The high G uses finger 5. Listen, practise in Wait mode first, then try In tempo.', 'Bleib in der C-Lage. Das hohe G spielt Finger 5. Erst anhören, im Wartemodus üben, dann im Takt.', 'Držte polohu C. Vysoké G hraje prst 5. Poslechněte si, cvičte v čekacím režimu, pak v tempu.'),
          demo: MARY, highlight: [60, 62, 64, 67] },
        play(t('Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb'), MARY, { bpm: 90 }),
      ],
    },
    {
      id: 'b08-left', icon: '🤚',
      title: t('Tay trái', 'Left hand', 'Linke Hand', 'Levá ruka'),
      summary: t('Thế tay Đô thấp, khóa Fa', 'Low C position and the bass clef', 'Tiefe C-Lage und Bassschlüssel', 'Nízká poloha C a basový klíč'),
      steps: [
        { kind: 'info', title: t('Tay trái đánh nốt thấp', 'The left hand plays low notes', 'Die linke Hand spielt tiefe Töne', 'Levá ruka hraje nízké tóny'),
          body: t('Đặt ngón ÚT (5) tay trái lên Đô thấp (C3), ngón cái (1) lên Sol (G3). Nốt tay trái viết trên khóa Fa (𝄢).', 'Place left-hand finger 5 (pinky) on low C (C3) and thumb (1) on G3. Left-hand notes are written in the bass clef (𝄢).', 'Linker kleiner Finger (5) auf das tiefe C (C3), Daumen (1) auf G3. Noten der linken Hand stehen im Bassschlüssel (𝄢).', 'Malíček levé ruky (5) na nízké C (C3), palec (1) na G3. Noty pro levou ruku se píší v basovém klíči (𝄢).'),
          highlight: [48, 50, 52, 53, 55], staff: seq('C3:1 D3:1 E3:1 F3:1 G3:1', 'L'), clef: 'bass', demo: seq('C3:1 D3:1 E3:1 F3:1 G3:1', 'L') },
        play(t('Sol → Đô (ngón 1 → 5)', 'G → C (finger 1 → 5)', 'G → C (Finger 1 → 5)', 'G → C (prst 1 → 5)'), seq('G3:1/1 F3:1/2 E3:1/3 D3:1/4 C3:1/5', 'L'), { showStaff: true, clef: 'bass' }),
        play(t('Đô → Sol', 'C → G', 'C → G', 'C → G'), seq('C3:1/5 D3:1/4 E3:1/3 F3:1/2 G3:1/1', 'L'), { showStaff: true, clef: 'bass' }),
        play(t('Frère Jacques – tay trái', 'Frère Jacques – left hand', 'Bruder Jakob – linke Hand', 'Bratře Kubo – levá ruka'), LH_FRERE, { showStaff: true, clef: 'bass', bpm: 80 }),
      ],
    },
    {
      id: 'b09-ode', icon: '🎻',
      title: t('Ode to Joy – Beethoven', 'Ode to Joy – Beethoven', 'Ode an die Freude – Beethoven', 'Óda na radost – Beethoven'),
      summary: t('Bản cổ điển đầu tiên', 'Your first classical piece', 'Dein erstes klassisches Stück', 'Vaše první klasická skladba'),
      steps: [
        { kind: 'info', title: t('Giai điệu từ Giao hưởng số 9', 'Melody from Symphony No. 9', 'Melodie aus der 9. Sinfonie', 'Melodie z 9. symfonie'),
          body: t('Beethoven viết năm 1824. Chú ý nốt chấm dôi ở cuối mỗi câu: Mi dài 1,5 phách, Rê ngắn nửa phách.', 'Beethoven wrote it in 1824. Watch the dotted rhythm at the end of each phrase: E is 1.5 beats, D is half a beat.', 'Beethoven schrieb sie 1824. Achte auf den punktierten Rhythmus am Phrasenende: E 1,5 Schläge, D ein halber.', 'Beethoven ji napsal roku 1824. Pozor na tečkovaný rytmus na konci frází: E 1,5 doby, D půl doby.'),
          demo: ODE },
        play(t('Ode to Joy', 'Ode to Joy', 'Ode an die Freude', 'Óda na radost'), ODE, { bpm: 90, showStaff: true }),
      ],
    },
    {
      id: 'b10-hands', icon: '🙌',
      title: t('Hai tay luân phiên', 'Hands taking turns', 'Hände im Wechsel', 'Ruce se střídají'),
      summary: t('Frère Jacques: tay trái rồi tay phải', 'Frère Jacques: left hand, then right', 'Bruder Jakob: erst links, dann rechts', 'Bratře Kubo: levá, pak pravá'),
      steps: [
        { kind: 'info', title: t('Chia giai điệu cho 2 tay', 'Share the melody between hands', 'Melodie auf zwei Hände verteilen', 'Rozdělte melodii mezi ruce'),
          body: t('Hai tay đều ở thế Đô: tay trái C3–G3, tay phải C4–G4. Câu 1 tay trái, câu 2 tay phải. (Micro nghe tốt nhất từng nốt một; chơi hai tay cùng lúc sẽ có ở giai đoạn sau với đàn MIDI.)', 'Both hands in C position: left C3–G3, right C4–G4. Phrase 1 left hand, phrase 2 right hand. (The mic hears one note at a time best; playing both hands together comes later with MIDI.)', 'Beide Hände in C-Lage: links C3–G3, rechts C4–G4. Phrase 1 links, Phrase 2 rechts. (Das Mikro erkennt einzelne Töne am besten; beidhändig gleichzeitig folgt später mit MIDI.)', 'Obě ruce v poloze C: levá C3–G3, pravá C4–G4. Fráze 1 levá, fráze 2 pravá. (Mikrofon nejlépe slyší jednotlivé tóny; hra oběma rukama najednou přijde později s MIDI.)'),
          highlight: [48, 50, 52, 53, 55, 60, 62, 64, 65, 67] },
        play(t('Trái rồi phải', 'Left, then right', 'Links, dann rechts', 'Levá, pak pravá'), [...seq('C3:1 D3:1 E3:1 C3:1', 'L'), ...seq('C4:1 D4:1 E4:1 C4:1'), ...seq('E3:1 F3:1 G3:2', 'L'), ...seq('E4:1 F4:1 G4:2')], { bpm: 80 }),
        play(t('Frère Jacques – tay phải', 'Frère Jacques – right hand', 'Bruder Jakob – rechte Hand', 'Bratře Kubo – pravá ruka'), FRERE, { bpm: 90, showStaff: true }),
      ],
    },
    {
      id: 'b11-twinkle', icon: '⭐',
      title: t('Twinkle Twinkle Little Star', 'Twinkle Twinkle Little Star', 'Morgen kommt der Weihnachtsmann', 'Twinkle Twinkle Little Star'),
      summary: t('Mở rộng ngón 5 tới La (A)', 'Stretch finger 5 to A', 'Finger 5 bis zum A strecken', 'Prst 5 natáhněte na A'),
      steps: [
        { kind: 'info', title: t('Nốt mới: La (A)', 'New note: A', 'Neuer Ton: A', 'Nový tón: A'),
          body: t('La nằm giữa phím đen thứ 2 và 3 của nhóm 3. Khi cần La, duỗi ngón 5 sang phải một phím rồi quay lại thế Đô. Giai điệu này là dân ca Pháp thế kỷ 18 ("Ah! vous dirai-je, maman").', 'A sits between the 2nd and 3rd black keys of the group of three. Stretch finger 5 one key right for A, then return to C position. The tune is an 18th-century French folk song ("Ah! vous dirai-je, maman").', 'A liegt zwischen der 2. und 3. schwarzen Taste der 3er-Gruppe. Strecke Finger 5 für das A und kehre zurück. Die Melodie ist ein französisches Volkslied aus dem 18. Jh.', 'A leží mezi 2. a 3. černou klávesou trojice. Pro A natáhněte prst 5 a vraťte se. Melodie je francouzská lidová píseň z 18. století.'),
          highlight: [69], demo: TWINKLE.slice(0, 14) },
        play(t('Twinkle Twinkle', 'Twinkle Twinkle', 'Twinkle Twinkle', 'Twinkle Twinkle'), TWINKLE, { bpm: 90, showStaff: true }),
      ],
    },
  ],
}

// ---------- Thư viện bài hát (bản miễn phí) ----------
const song = (id: string, title: ReturnType<typeof t>, composer: ReturnType<typeof t>, difficulty: Song['difficulty'], minutes: number, category: Song['category'], notes: NoteItem[], bpm: number, left?: NoteItem[]): Song => ({
  id, title, composer, difficulty, minutes, category,
  right: play(title, notes, { bpm, showStaff: true }),
  left: left ? play(title, left, { bpm, showStaff: true, clef: 'bass' }) : undefined,
})
const PD = (vi: string, en: string, de: string, cs: string) => t(vi, en, de, cs)
export const SONGS: Song[] = [
  song('hot-cross-buns', t('Hot Cross Buns', 'Hot Cross Buns', 'Hot Cross Buns', 'Hot Cross Buns'), PD('Dân ca Anh', 'English folk', 'Englisches Volkslied', 'Anglická lidová'), 1, 5, 'beginner', HOT_CROSS_BUNS, 80),
  song('mary', t('Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb', 'Mary Had a Little Lamb'), PD('Dân ca Mỹ', 'American folk', 'Amerikanisches Volkslied', 'Americká lidová'), 1, 10, 'children', MARY, 90),
  song('frere-jacques', t('Frère Jacques', 'Frère Jacques', 'Bruder Jakob', 'Bratře Kubo'), PD('Dân ca Pháp', 'French folk', 'Französisches Volkslied', 'Francouzská lidová'), 1, 10, 'children', FRERE, 90, LH_FRERE),
  song('ode-to-joy', t('Ode to Joy', 'Ode to Joy', 'Ode an die Freude', 'Óda na radost'), PD('L. v. Beethoven (1824)', 'L. v. Beethoven (1824)', 'L. v. Beethoven (1824)', 'L. v. Beethoven (1824)'), 2, 15, 'classical', ODE, 90),
  song('twinkle', t('Twinkle Twinkle Little Star', 'Twinkle Twinkle Little Star', 'Morgen kommt der Weihnachtsmann', 'Twinkle Twinkle Little Star'), PD('Dân ca Pháp thế kỷ 18', '18th-century French folk', 'Französisches Volkslied, 18. Jh.', 'Francouzská lidová, 18. stol.'), 2, 15, 'children', TWINKLE, 90),
]

export const COURSES: Course[] = [BEGINNER]
export const ALL_LESSONS = BEGINNER.lessons
export { C }
