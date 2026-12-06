// Các khóa sau khóa cơ bản: Hợp âm & hai tay · Gam & kỹ thuật · Nhạc lý · Cổ điển cho bé.
// Nội dung tự soạn; mọi giai điệu thuộc phạm vi công cộng.
import { V } from '../i18n'
import { parseNote } from '../audio/notes'
import { BEGINNER, play, seq } from './beginner'
import type { ChordTrack, Course, NoteItem, QuizQuestion } from './types'

/** hợp âm: ch('C4 E4 G4', 2, 'C') */
export function ch(notes: string, beats = 2, label?: string, hand: 'R' | 'L' = 'R'): NoteItem {
  const ms = notes.split(' ').map(parseNote)
  return { midi: ms[0], beats, chord: ms, label, hand }
}
/** 'C:4 F:4 G:4' → nhạc đệm */
export const track = (s: string): ChordTrack => s.trim().split(/\s+/).map(x => { const [name, b] = x.split(':'); return { name, beats: Number(b) } })

const C_ = ch('C4 E4 G4', 2, 'C'), F_ = ch('C4 F4 A4', 2, 'F'), G_ = ch('B3 D4 G4', 2, 'G'), Am_ = ch('C4 E4 A4', 2, 'Am')

// ---------------- 2. Hợp âm & hai tay ----------------
const CHORDS: Course = {
  id: 'chords', icon: '🎶', color: '#e0457b',
  title: V('Hợp âm & hai tay', 'Akordy a obě ruce'),
  summary: V('Đô – Fa – Sol – La thứ, đệm tay trái, bài hát có hợp âm.', 'C – F – G – Am, doprovod levou rukou, písně s akordy.'),
  lessons: [
    {
      id: 'c01-cmajor', icon: '🍀',
      title: V('Hợp âm Đô trưởng', 'Akord C dur'),
      summary: V('3 nốt cùng vang: Đô – Mi – Sol', 'Tři tóny najednou: C – E – G'),
      steps: [
        { kind: 'info', title: V('Hợp âm là gì?', 'Co je akord?'),
          body: V('Hợp âm là 3 nốt (hoặc hơn) đánh CÙNG LÚC. Hợp âm Đô trưởng (C) gồm Đô – Mi – Sol: ngón 1, 3, 5 tay phải. Cách một phím trắng lại bấm một phím.', 'Akord jsou 3 (nebo více) tóny zahrané NAJEDNOU. Akord C dur má tóny C – E – G: prsty 1, 3 a 5 pravé ruky. Vždy jednu bílou klávesu vynecháš.'),
          highlight: [60, 64, 67], staff: [C_], demo: [{ midi: 60, beats: 1 }, { midi: 64, beats: 1 }, { midi: 67, beats: 1 }] },
        play(V('Rải hợp âm: Đô Mi Sol', 'Rozložený akord: C E G'), seq('C4:1/1 E4:1/3 G4:1/5 E4:1/3 C4:2/1')),
        play(V('Bấm cả 3 nốt cùng lúc', 'Stiskni všechny 3 tóny najednou'), [C_, C_, C_, C_], { hint: V('Thả cả 3 ngón xuống cùng lúc, như "con nhện đáp đất".', 'Polož všechny 3 prsty najednou – jako pavouček, který přistává.') }),
      ],
    },
    {
      id: 'c02-fg', icon: '🌉',
      title: V('Hợp âm Fa và Sol', 'Akordy F a G'),
      summary: V('Đổi hợp âm mà tay gần như không di chuyển', 'Střídání akordů téměř bez pohybu ruky'),
      steps: [
        { kind: 'info', title: V('Mẹo của dân chơi đàn', 'Trik klavíristů'),
          body: V('Giữ ngón 1 trên Đô. Hợp âm Fa: Đô – Fa – La (ngón 1 2 4... dùng 1-3-5 cũng được). Hợp âm Sol: Si – Rê – Sol. Ba hợp âm Đô – Fa – Sol đệm được rất nhiều bài hát!', 'Palec zůstane na C. Akord F: C – F – A. Akord G: H – D – G. Těmito třemi akordy C – F – G doprovodíš spoustu písniček!'),
          highlight: [60, 65, 69], staff: [C_, F_, G_, C_], demo: [C_, F_, G_, C_] },
        play(V('Đô → Fa → Đô', 'C → F → C'), [C_, F_, C_, F_, ch('C4 E4 G4', 4, 'C')]),
        play(V('Đô → Sol → Đô', 'C → G → C'), [C_, G_, C_, G_, ch('C4 E4 G4', 4, 'C')]),
        play(V('Đô – Fa – Sol – Đô', 'C – F – G – C'), [C_, F_, G_, ch('C4 E4 G4', 4, 'C')], { bpm: 60, showStaff: true }),
      ],
    },
    {
      id: 'c03-am', icon: '🌧️',
      title: V('La thứ: hợp âm "buồn"', 'A moll: „smutný“ akord'),
      summary: V('Trưởng nghe vui, thứ nghe buồn', 'Dur zní vesele, moll smutně'),
      steps: [
        { kind: 'info', title: V('Trưởng và thứ', 'Dur a moll'),
          body: V('Nghe thử: Đô trưởng (C) sáng và vui. La thứ (Am: Đô – Mi – La) trầm và buồn hơn. Chỉ cần đổi ngón 5 từ Sol sang La!', 'Poslechni si: C dur zní jasně a vesele. A moll (Am: C – E – A) zní měkčeji a smutněji. Stačí posunout pátý prst z G na A!'),
          highlight: [60, 64, 69], demo: [C_, Am_, C_, Am_] },
        play(V('Đô → La thứ', 'C → Am'), [C_, Am_, C_, Am_]),
        play(V('Vòng hợp âm nổi tiếng: C – Am – F – G', 'Slavný sled akordů: C – Am – F – G'), [C_, Am_, F_, G_, C_, Am_, F_, G_, ch('C4 E4 G4', 4, 'C')], { bpm: 60, showStaff: true, hint: V('Vòng hợp âm này có trong hàng nghìn bài hát pop!', 'Tento sled akordů zní v tisících popových písní!') }),
      ],
    },
    {
      id: 'c04-bass', icon: '🐘',
      title: V('Tay trái đệm nốt trầm', 'Levá ruka hraje basy'),
      summary: V('Tay trái nốt trầm – tay phải giai điệu', 'Levá ruka bas – pravá melodie'),
      steps: [
        { kind: 'info', title: V('Con voi và con chim', 'Slon a ptáček'),
          body: V('Tay trái là "con voi" đánh nốt trầm chậm rãi, tay phải là "con chim" hát giai điệu. Tay trái: Đô thấp (C3) ngón 5, Sol thấp (G3) ngón 1.', 'Levá ruka je „slon“ – hraje pomalé hluboké tóny. Pravá ruka je „ptáček“ – zpívá melodii. Levá: nízké C (C3) prst 5, nízké G (G3) prst 1.'),
          highlight: [48, 55, 60, 64, 67] },
        play(V('Voi rồi chim', 'Slon a pak ptáček'), [...seq('C3:2/5', 'L'), ...seq('E4:1 D4:1 C4:2'), ...seq('G3:2/1', 'L'), ...seq('D4:1 E4:1 C4:2')], { bpm: 70 }),
        play(V('Nốt trầm cùng hợp âm', 'Bas spolu s akordem'), [ch('C3 C4 E4 G4', 2, 'C'), ch('F3 C4 F4 A4', 2, 'F'), ch('G3 B3 D4 G4', 2, 'G'), ch('C3 C4 E4 G4', 4, 'C')], { hint: V('Hai tay cùng xuống một lúc. Với micro, đánh rõ và giữ phím.', 'Obě ruce najednou. S mikrofonem hraj zřetelně a drž klávesy.') }),
      ],
    },
    {
      id: 'c05-jingle', icon: '🔔',
      title: V('Jingle Bells có hợp âm', 'Rolničky s akordy'),
      summary: V('Giai điệu + đệm hợp âm', 'Melodie + akordový doprovod'),
      steps: [
        { kind: 'info', title: V('Chơi như ban nhạc', 'Hraj jako kapela'),
          body: V('Đầu tiên chơi giai điệu tay phải với nhạc đệm của app. Sau đó tự đệm hợp âm Đô – Fa – Sol.', 'Nejdřív zahraj melodii pravou rukou s doprovodem aplikace. Pak doprovoď sám akordy C – F – G.') },
        play(V('Giai điệu + nhạc đệm', 'Melodie + doprovod'), seq('E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4'), { bpm: 100, backing: track('C:4 C:4 C:4 C:4') }),
        play(V('Tự đệm hợp âm', 'Doprovod akordy'), [ch('C4 E4 G4', 4, 'C'), ch('C4 E4 G4', 4, 'C'), ch('C4 F4 A4', 4, 'F'), ch('C4 E4 G4', 4, 'C'), ch('B3 D4 G4', 4, 'G'), ch('C4 E4 G4', 4, 'C')], { bpm: 100, showStaff: true }),
      ],
    },
  ],
}

// ---------------- 3. Gam & kỹ thuật ----------------
const SCALES: Course = {
  id: 'scales', icon: '🪜', color: '#0f9e8f',
  title: V('Gam & kỹ thuật ngón', 'Stupnice a technika'),
  summary: V('Luồn ngón cái, gam Đô – Sol – Fa, bài tập 5 ngón.', 'Podklad palce, stupnice C, G, F, cvičení pěti prstů.'),
  lessons: [
    {
      id: 's01-five', icon: '🏃',
      title: V('Năm ngón nhanh dần', 'Pět prstů stále rychleji'),
      summary: V('Bài khởi động mỗi ngày', 'Rozcvička na každý den'),
      steps: [
        { kind: 'info', title: V('Khởi động ngón tay', 'Rozcvička prstů'),
          body: V('Như vận động viên khởi động trước khi chạy, dân piano khởi động ngón trước khi chơi. Ngón cong, cổ tay mềm, mỗi nốt đều tiếng nhau.', 'Jako sportovec před během se klavírista rozcvičí. Prsty kulaté, zápěstí volné, všechny tóny stejně silné.') },
        play(V('Chậm', 'Pomalu'), seq('C4:1/1 D4:1/2 E4:1/3 F4:1/4 G4:1/5 F4:1/4 E4:1/3 D4:1/2 C4:2/1'), { bpm: 70, tempoOnly: true }),
        play(V('Nhanh hơn', 'Rychleji'), seq('C4:0.5/1 D4:0.5/2 E4:0.5/3 F4:0.5/4 G4:0.5/5 F4:0.5/4 E4:0.5/3 D4:0.5/2 C4:0.5/1 D4:0.5/2 E4:0.5/3 F4:0.5/4 G4:0.5/5 F4:0.5/4 E4:0.5/3 D4:0.5/2 C4:2/1'), { bpm: 70, tempoOnly: true }),
        play(V('Tay trái', 'Levá ruka'), seq('C3:1/5 D3:1/4 E3:1/3 F3:1/2 G3:1/1 F3:1/2 E3:1/3 D3:1/4 C3:2/5', 'L'), { bpm: 70, tempoOnly: true }),
      ],
    },
    {
      id: 's02-cscale', icon: '🪜',
      title: V('Gam Đô trưởng – luồn ngón cái', 'Stupnice C dur – podklad palce'),
      summary: V('8 nốt với 5 ngón tay', '8 tónů pěti prsty'),
      steps: [
        { kind: 'info', title: V('Ngón cái chui qua', 'Palec podleze'),
          body: V('Gam Đô: Đô Rê Mi Fa Sol La Si Đô. Chỉ có 5 ngón nên: 1-2-3, rồi NGÓN CÁI CHUI DƯỚI ngón 3 để bấm Fa, tiếp 1-2-3-4-5. Đi xuống: ngón 3 vắt qua ngón cái.', 'Stupnice C: C D E F G A H C. Máme jen 5 prstů: 1-2-3, pak PALEC PODLEZE pod třetím prstem na F a dál 1-2-3-4-5. Dolů přešlápne prst 3 přes palec.'),
          highlight: [60, 62, 64, 65, 67, 69, 71, 72], demo: seq('C4 D4 E4 F4 G4 A4 B4 C5:2') },
        play(V('Đi lên', 'Nahoru'), seq('C4:1/1 D4:1/2 E4:1/3 F4:1/1 G4:1/2 A4:1/3 B4:1/4 C5:2/5')),
        play(V('Đi xuống', 'Dolů'), seq('C5:1/5 B4:1/4 A4:1/3 G4:1/2 F4:1/1 E4:1/3 D4:1/2 C4:2/1')),
        play(V('Lên xuống theo nhịp', 'Nahoru a dolů v tempu'), seq('C4:1/1 D4:1/2 E4:1/3 F4:1/1 G4:1/2 A4:1/3 B4:1/4 C5:1/5 B4:1/4 A4:1/3 G4:1/2 F4:1/1 E4:1/3 D4:1/2 C4:2/1'), { bpm: 72, showStaff: true }),
      ],
    },
    {
      id: 's03-gscale', icon: '⚫',
      title: V('Gam Sol trưởng – phím đen đầu tiên', 'Stupnice G dur – první černá klávesa'),
      summary: V('Fa thăng (F♯)', 'Fis (F♯)'),
      steps: [
        { kind: 'info', title: V('Dấu thăng ♯', 'Křížek ♯'),
          body: V('Dấu thăng ♯ = đánh phím ngay BÊN PHẢI (thường là phím đen). Gam Sol có Fa thăng: phím đen giữa Fa và Sol.', 'Křížek ♯ = zahraj klávesu hned VPRAVO (většinou černou). Stupnice G má fis: černou klávesu mezi F a G.'),
          highlight: [67, 69, 71, 72, 74, 76, 78, 79], demo: seq('G4 A4 B4 C5 D5 E5 F#5 G5:2') },
        play(V('Gam Sol đi lên', 'Stupnice G nahoru'), seq('G4:1/1 A4:1/2 B4:1/3 C5:1/1 D5:1/2 E5:1/3 F#5:1/4 G5:2/5')),
        play(V('Gam Sol lên xuống', 'Stupnice G nahoru a dolů'), seq('G4:1/1 A4:1/2 B4:1/3 C5:1/1 D5:1/2 E5:1/3 F#5:1/4 G5:1/5 F#5:1/4 E5:1/3 D5:1/2 C5:1/1 B4:1/3 A4:1/2 G4:2/1'), { bpm: 72, showStaff: true }),
      ],
    },
    {
      id: 's04-fscale', icon: '🟤',
      title: V('Gam Fa trưởng – dấu giáng', 'Stupnice F dur – béčko'),
      summary: V('Si giáng (B♭)', 'B (H snížené)'),
      steps: [
        { kind: 'info', title: V('Dấu giáng ♭', 'Béčko ♭'),
          body: V('Dấu giáng ♭ = đánh phím ngay BÊN TRÁI. Gam Fa có Si giáng: phím đen giữa La và Si. (Ở Séc nốt này tên là "B", còn Si trắng là "H".) Ngón cái chui dưới khi tới Si giáng là ngón 4!', 'Béčko ♭ = zahraj klávesu hned VLEVO. Stupnice F má tón B: černou klávesu mezi A a H. Pozor: na B hraje prst 4, palec podleze na C.'),
          highlight: [65, 67, 69, 70, 72, 74, 76, 77], demo: seq('F4 G4 A4 Bb4 C5 D5 E5 F5:2') },
        play(V('Gam Fa đi lên', 'Stupnice F nahoru'), seq('F4:1/1 G4:1/2 A4:1/3 Bb4:1/4 C5:1/1 D5:1/2 E5:1/3 F5:2/4')),
        play(V('Gam Fa lên xuống', 'Stupnice F nahoru a dolů'), seq('F4:1/1 G4:1/2 A4:1/3 Bb4:1/4 C5:1/1 D5:1/2 E5:1/3 F5:1/4 E5:1/3 D5:1/2 C5:1/1 Bb4:1/4 A4:1/3 G4:1/2 F4:2/1'), { bpm: 72, showStaff: true }),
      ],
    },
  ],
}

// ---------------- 4. Nhạc lý (câu đố) ----------------
const TREBLE_NOTES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'].map(parseNote)
const BASS_NOTES = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'G2', 'A2', 'B2', 'C4'].map(parseNote)
const WHITE_PCS = [0, 2, 4, 5, 7, 9, 11]
function nameQuiz(notes: number[], clef: 'treble' | 'bass'): QuizQuestion[] {
  return notes.map(m => {
    const pc = m % 12
    const others = WHITE_PCS.filter(p => p !== pc)
    // 3 phương án sai cố định theo nốt (lân cận trước)
    const near = others.sort((a, b) => Math.abs(a - pc) - Math.abs(b - pc)).slice(0, 3)
    const opts = [pc, ...near].sort((a, b) => a - b)
    return { prompt: V('Nốt này tên là gì?', 'Jak se jmenuje tato nota?'), staff: [{ midi: m, beats: 4 }], clef, options: opts.map(p => 60 + p), answer: opts.indexOf(pc) }
  })
}
const IV = (vi: string, cs: string) => V(vi, cs)
const INTERVALS = [IV('Quãng 2 (liền bậc)', 'Sekunda'), IV('Quãng 3', 'Tercie'), IV('Quãng 5', 'Kvinta'), IV('Quãng 8 (quãng tám)', 'Oktáva')]
const ivQ = (a: string, b: string, ans: number): QuizQuestion => ({ prompt: V('Nghe 2 nốt. Đây là quãng mấy?', 'Poslechni dva tóny. Jaký je to interval?'), listen: [parseNote(a), parseNote(b)], staff: seq(`${a}:2 ${b}:2`), options: INTERVALS, answer: ans })

const THEORY: Course = {
  id: 'theory', icon: '🧠', color: '#d97706',
  title: V('Nhạc lý vui', 'Hravá hudební nauka'),
  summary: V('Đọc nốt nhanh, khóa Fa, thăng – giáng, nhịp 3/4, quãng, sắc thái.', 'Rychlé čtení not, basový klíč, křížky a béčka, 3/4 takt, intervaly, dynamika.'),
  lessons: [
    {
      id: 't01-treble', icon: '🎯',
      title: V('Đọc nốt khóa Sol', 'Čtení not v houslovém klíči'),
      summary: V('Trò chơi đoán tên nốt', 'Hra: poznej notu'),
      steps: [
        { kind: 'info', title: V('Mẹo nhớ', 'Jak si to zapamatovat'),
          body: V('5 dòng kẻ khóa Sol từ dưới lên: Mi – Sol – Si – Rê – Fa. 4 khe: Fa – La – Đô – Mi. Nốt Sol nằm ở dòng 2 – chỗ khóa Sol "cuộn" quanh.', 'Linky houslového klíče zdola: E – G – H – D – F. Mezery: F – A – C – E. Tón G leží na 2. lince – tam, kde se houslový klíč „zatočí“.'),
          staff: seq('E4:2 G4:2 B4:2 D5:2 F5:2'), clef: 'treble' },
        { kind: 'quiz', title: V('Đoán tên nốt', 'Poznej notu'), questions: nameQuiz(TREBLE_NOTES, 'treble'), pick: 10 },
        play(V('Đọc và đánh', 'Přečti a zahraj'), seq('G4 E4 F4 D4 C5 A4 B4 G4:2'), { hideKeys: true, showStaff: true }),
      ],
    },
    {
      id: 't02-bass', icon: '🐻',
      title: V('Khóa Fa (tay trái)', 'Basový klíč (levá ruka)'),
      summary: V('Đọc nốt trầm', 'Čtení hlubokých tónů'),
      steps: [
        { kind: 'info', title: V('Khóa Fa 𝄢', 'Basový klíč 𝄢'),
          body: V('Khóa Fa có 2 chấm ôm lấy dòng 4 – đó là nốt Fa. Dòng kẻ từ dưới lên: Sol – Si – Rê – Fa – La. Khe: La – Đô – Mi – Sol.', 'Basový klíč má dvě tečky kolem 4. linky – tam je tón F. Linky zdola: G – H – D – F – A. Mezery: A – C – E – G.'),
          staff: seq('G2:2 B2:2 D3:2 F3:2 A3:2', 'L'), clef: 'bass' },
        { kind: 'quiz', title: V('Đoán nốt khóa Fa', 'Poznej notu v basovém klíči'), questions: nameQuiz(BASS_NOTES, 'bass'), pick: 8 },
        play(V('Đọc và đánh tay trái', 'Přečti a zahraj levou'), seq('C3 E3 G3 F3 D3 B2 C3:2', 'L'), { hideKeys: true, showStaff: true, clef: 'bass' }),
      ],
    },
    {
      id: 't03-sharps', icon: '♯',
      title: V('Thăng và giáng', 'Křížky a béčka'),
      summary: V('Tên các phím đen', 'Jména černých kláves'),
      steps: [
        { kind: 'info', title: V('Một phím đen – hai cái tên', 'Jedna černá klávesa – dvě jména'),
          body: V('Phím đen giữa Đô và Rê: gọi là Đô thăng (C♯) hoặc Rê giáng (D♭). Thăng ♯ = cao lên nửa cung (sang phải), giáng ♭ = thấp xuống nửa cung (sang trái). Tiếng Séc: C♯ = cis, D♭ = des.', 'Černá klávesa mezi C a D se jmenuje cis (C♯) nebo des (D♭). Křížek ♯ zvýší o půl tónu (doprava), béčko ♭ sníží o půl tónu (doleva).'),
          highlight: [61, 63, 66, 68, 70] },
        { kind: 'quiz', title: V('Phím nào?', 'Která klávesa?'), questions: [
          { prompt: V('Phím đen được tô sáng là?', 'Jak se jmenuje zvýrazněná klávesa?'), keys: [61], options: ['C♯ / D♭', 'D♯ / E♭', 'F♯ / G♭', 'A♯ / B♭'], answer: 0 },
          { prompt: V('Phím đen được tô sáng là?', 'Jak se jmenuje zvýrazněná klávesa?'), keys: [66], options: ['C♯ / D♭', 'D♯ / E♭', 'F♯ / G♭', 'G♯ / A♭'], answer: 2 },
          { prompt: V('Phím đen được tô sáng là?', 'Jak se jmenuje zvýrazněná klávesa?'), keys: [70], options: ['F♯ / G♭', 'G♯ / A♭', 'A♯ / B♭', 'D♯ / E♭'], answer: 2 },
          { prompt: V('Dấu ♯ làm nốt…', 'Křížek ♯ tón…'), options: [V('cao lên nửa cung', 'zvýší o půl tónu'), V('thấp xuống nửa cung', 'sníží o půl tónu'), V('dài gấp đôi', 'prodlouží'), V('to hơn', 'zesílí')], answer: 0 },
          { prompt: V('Giữa Mi và Fa có phím đen không?', 'Je mezi E a F černá klávesa?'), keys: [64, 65], options: [V('Không', 'Ne'), V('Có', 'Ano')], answer: 0, explain: V('Mi–Fa và Si–Đô là hai cặp không có phím đen ở giữa.', 'E–F a H–C jsou dvojice bez černé klávesy.') },
        ] },
        play(V('Đánh các phím đen', 'Zahraj černé klávesy'), seq('C#4 D#4 F#4 G#4 A#4 F#4 C#4:2'), { hint: V('Nhóm 2 phím đen rồi nhóm 3 phím đen', 'Skupinka dvou, pak tří černých kláves') }),
      ],
    },
    {
      id: 't04-waltz', icon: '💃',
      title: V('Nhịp 3/4 – điệu valse', 'Takt 3/4 – valčík'),
      summary: V('Đếm 1-2-3, 1-2-3', 'Počítáme 1-2-3, 1-2-3'),
      steps: [
        { kind: 'info', title: V('Số chỉ nhịp', 'Taktové označení'),
          body: V('4/4: mỗi ô nhịp 4 phách (đếm 1-2-3-4). 3/4: mỗi ô 3 phách (1-2-3) – như điệu nhảy valse. Phách 1 luôn mạnh nhất.', '4/4: každý takt má 4 doby (1-2-3-4). 3/4: každý takt má 3 doby (1-2-3) – jako valčík. První doba je vždy nejsilnější.') },
        { kind: 'quiz', title: V('Đếm phách', 'Počítej doby'), questions: [
          { prompt: V('Nhịp 3/4: một ô nhịp có mấy phách?', 'Takt 3/4: kolik dob má takt?'), options: ['2', '3', '4', '6'], answer: 1 },
          { prompt: V('Nốt trắng dài mấy phách?', 'Kolik dob trvá půlová nota?'), staff: seq('G4:2'), options: ['1', '2', '3', '4'], answer: 1 },
          { prompt: V('Nốt trắng có chấm dài mấy phách?', 'Kolik dob trvá půlová nota s tečkou?'), staff: seq('G4:3'), options: ['2', '3', '4', '1½'], answer: 1 },
          { prompt: V('Nốt tròn dài mấy phách?', 'Kolik dob trvá celá nota?'), staff: seq('G4:4'), options: ['1', '2', '3', '4'], answer: 3 },
        ] },
        play(V('Valse Đô – Mi – Sol', 'Valčík C – E – G'), seq('C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 D4:1 F4:1 G4:1 C4:3'), { bpm: 90, tempoOnly: true, meter: 3, showStaff: true }),
      ],
    },
    {
      id: 't05-ear', icon: '👂',
      title: V('Luyện tai: quãng', 'Trénink sluchu: intervaly'),
      summary: V('Nghe khoảng cách giữa 2 nốt', 'Poslouchej vzdálenost dvou tónů'),
      steps: [
        { kind: 'info', title: V('Quãng là gì?', 'Co je interval?'),
          body: V('Quãng = khoảng cách giữa 2 nốt. Quãng 2: Đô–Rê (sát nhau). Quãng 3: Đô–Mi. Quãng 5: Đô–Sol (nghe "rỗng", như kèn). Quãng 8: Đô–Đô (cùng tên!).', 'Interval = vzdálenost dvou tónů. Sekunda: C–D (vedle sebe). Tercie: C–E. Kvinta: C–G (zní „prázdně“ jako fanfára). Oktáva: C–C (stejné jméno!).'),
          demo: seq('C4:1 D4:1 C4:1 E4:1 C4:1 G4:1 C4:1 C5:1'), staff: seq('C4:1 D4:1 C4:1 E4:1 C4:1 G4:1 C4:1 C5:1') },
        { kind: 'quiz', title: V('Nghe và chọn', 'Poslouchej a vyber'), questions: [
          ivQ('C4', 'G4', 2), ivQ('C4', 'D4', 0), ivQ('C4', 'C5', 3), ivQ('C4', 'E4', 1), ivQ('F4', 'A4', 1), ivQ('G4', 'D5', 2), ivQ('E4', 'F4', 0), ivQ('G4', 'G5', 3), ivQ('D4', 'A4', 2), ivQ('A4', 'B4', 0),
        ], pick: 8 },
      ],
    },
    {
      id: 't06-dynamics', icon: '🔊',
      title: V('To – nhỏ (sắc thái)', 'Silně – slabě (dynamika)'),
      summary: V('p, mf, f, crescendo', 'p, mf, f, crescendo'),
      steps: [
        { kind: 'info', title: V('Âm nhạc biết thì thầm và hét to', 'Hudba umí šeptat i křičet'),
          body: V('p (piano) = nhỏ. mf (mezzo forte) = vừa. f (forte) = to. Dấu < (crescendo) = to dần, > (diminuendo) = nhỏ dần. Đàn piano tên đầy đủ là "pianoforte" – đàn chơi được cả nhỏ lẫn to!', 'p (piano) = slabě. mf (mezzoforte) = středně silně. f (forte) = silně. < crescendo = sílit, > decrescendo = slábnout. Klavír se celým jménem jmenuje „pianoforte“ – umí hrát slabě i silně!') },
        { kind: 'quiz', title: V('Ký hiệu nào?', 'Která značka?'), questions: [
          { prompt: V('"f" nghĩa là…', '„f“ znamená…'), options: [V('to', 'silně'), V('nhỏ', 'slabě'), V('nhanh', 'rychle'), V('chậm', 'pomalu')], answer: 0 },
          { prompt: V('"p" nghĩa là…', '„p“ znamená…'), options: [V('to', 'silně'), V('nhỏ', 'slabě'), V('dừng', 'pauza'), V('cao', 'vysoko')], answer: 1 },
          { prompt: V('Dấu < (crescendo) nghĩa là…', 'Značka < (crescendo) znamená…'), options: [V('to dần', 'postupně sílit'), V('nhỏ dần', 'postupně slábnout'), V('nhanh dần', 'zrychlovat'), V('lặp lại', 'opakovat')], answer: 0 },
          { prompt: V('Từ nào nhỏ nhất?', 'Co je nejslabší?'), options: ['f', 'mf', 'p', 'ff'], answer: 2 },
        ] },
        play(V('Chơi nhỏ rồi to (tự cảm nhận)', 'Hraj slabě, pak silně'), seq('C4 D4 E4 F4 G4:2 G4 F4 E4 D4 C4:2'), { hint: V('Nửa đầu chơi nhẹ như mèo đi, nửa sau mạnh như voi bước. (App chấm nốt đúng; độ to do bạn tự cảm nhận.)', 'První půlku hraj tiše jako kočička, druhou silně jako slon. (Aplikace hodnotí tóny; sílu posuzuj sám.)') }),
      ],
    },
  ],
}

// ---------------- 5. Cổ điển cho bé ----------------
export const FUR_ELISE = seq('E5:0.5 D#5:0.5 E5:0.5 D#5:0.5 E5:0.5 B4:0.5 D5:0.5 C5:0.5 A4:1.5 C4:0.5 E4:0.5 A4:0.5 B4:1.5 E4:0.5 G#4:0.5 B4:0.5 C5:1.5 E4:0.5 E5:0.5 D#5:0.5 E5:0.5 D#5:0.5 E5:0.5 B4:0.5 D5:0.5 C5:0.5 A4:1.5 C4:0.5 E4:0.5 A4:0.5 B4:1.5 E4:0.5 C5:0.5 B4:0.5 A4:3')
export const MINUET = seq('D5:1 G4:0.5 A4:0.5 B4:0.5 C5:0.5 D5:1 G4:1 G4:1 E5:1 C5:0.5 D5:0.5 E5:0.5 F#5:0.5 G5:1 G4:1 G4:1 C5:1 D5:0.5 C5:0.5 B4:0.5 A4:0.5 B4:1 C5:0.5 B4:0.5 A4:0.5 G4:0.5 F#4:1 G4:0.5 A4:0.5 B4:0.5 G4:0.5 A4:3')
export const LULLABY = seq('E4:0.5 E4:0.5 G4:2 E4:0.5 E4:0.5 G4:2 E4:0.5 G4:0.5 C5:1 B4:1.5 A4:0.5 A4:1 G4:1 D4:0.5 E4:0.5 F4:1 D4:1 D4:0.5 E4:0.5 F4:2 D4:0.5 F4:0.5 B4:0.5 A4:0.5 G4:1 B4:1 C5:3')
export const TURKISH = seq('B4:0.25 A4:0.25 G#4:0.25 A4:0.25 C5:1 D5:0.25 C5:0.25 B4:0.25 C5:0.25 E5:1 F5:0.25 E5:0.25 D#5:0.25 E5:0.25 B5:0.25 A5:0.25 G#5:0.25 A5:0.25 B5:0.25 A5:0.25 G#5:0.25 A5:0.25 C6:2')

const CLASSICAL: Course = {
  id: 'classical', icon: '🎻', color: '#7a52d9',
  title: V('Cổ điển cho bé', 'Klasika pro děti'),
  summary: V('Beethoven, Brahms, Petzold, Mozart – bản giản lược.', 'Beethoven, Brahms, Petzold, Mozart – zjednodušeně.'),
  lessons: [
    {
      id: 'k01-lullaby', icon: '🌙',
      title: V('Ru con – Brahms', 'Ukolébavka – Brahms'),
      summary: V('Nhịp 3/4 êm đềm', 'Klidný takt 3/4'),
      steps: [
        { kind: 'info', title: V('Johannes Brahms (1868)', 'Johannes Brahms (1868)'),
          body: V('Bài hát ru nổi tiếng nhất thế giới. Chơi thật nhẹ nhàng, như đang ru em bé ngủ.', 'Nejslavnější ukolébavka na světě. Hraj jemně, jako bys uspával miminko.'), demo: LULLABY },
        play(V('Ru con', 'Ukolébavka'), LULLABY, { bpm: 80, meter: 3, showStaff: true, backing: track('-:1 C:3 C:3 G:3 G:3 G:3 G:3 C:3 C:3'), sections: [12] }),
      ],
    },
    {
      id: 'k02-minuet', icon: '👑',
      title: V('Minuet Sol trưởng', 'Menuet G dur'),
      summary: V('Điệu nhảy cung đình (Petzold, thế kỷ 18)', 'Dvorský tanec (Petzold, 18. století)'),
      steps: [
        { kind: 'info', title: V('Từ cuốn sổ của gia đình Bach', 'Ze sešitu rodiny Bachových'),
          body: V('Bản minuet này nằm trong cuốn sổ nhạc của vợ Bach, do Christian Petzold sáng tác. Chú ý Fa thăng (F♯) và các nốt móc đơn chạy đều.', 'Tento menuet je ze sešitu Anny Magdaleny Bachové, složil ho Christian Petzold. Pozor na fis (F♯) a rovnoměrné osminy.'), demo: MINUET },
        play(V('Minuet', 'Menuet'), MINUET, { bpm: 80, meter: 3, showStaff: true, sections: [8, 16, 26] }),
      ],
    },
    {
      id: 'k03-elise', icon: '💌',
      title: V('Für Elise – Beethoven', 'Pro Elišku – Beethoven'),
      summary: V('Đoạn mở đầu nổi tiếng', 'Slavný začátek'),
      steps: [
        { kind: 'info', title: V('Ludwig van Beethoven (1810)', 'Ludwig van Beethoven (1810)'),
          body: V('Bắt đầu bằng Mi – Rê thăng đổi qua đổi lại như tiếng gọi. Hai tay luân phiên: tay trái đánh Đô–Mi–La thấp, tay phải trả lời. Đây là bản giản lược.', 'Začíná střídáním E – Dis jako volání. Ruce se střídají. Toto je zjednodušená verze.'), demo: FUR_ELISE },
        play(V('Für Elise', 'Pro Elišku'), FUR_ELISE, { bpm: 70, showStaff: true, sections: [9, 17] }),
      ],
    },
    {
      id: 'k04-turkish', icon: '🥁',
      title: V('Hành khúc Thổ Nhĩ Kỳ – Mozart', 'Turecký pochod – Mozart'),
      summary: V('Thử thách ngón nhanh', 'Výzva pro rychlé prsty'),
      steps: [
        { kind: 'info', title: V('W. A. Mozart (1783)', 'W. A. Mozart (1783)'),
          body: V('Nhóm 4 nốt nhanh quanh một nốt (Si–La–Sol♯–La) rồi nhảy lên. Tập chế độ Chờ nốt đúng trước, rồi Theo nhịp ở tốc độ Chậm.', 'Rychlá skupinka čtyř tónů kolem jednoho tónu (H–A–Gis–A) a skok nahoru. Nejdřív v čekacím režimu, pak v tempu pomalu.'), demo: TURKISH },
        play(V('Turkish March', 'Turecký pochod'), TURKISH, { bpm: 60, showStaff: true, sections: [5, 10] }),
      ],
    },
  ],
}

export const COURSES: Course[] = [BEGINNER, CHORDS, SCALES, THEORY, CLASSICAL]
export const ALL_LESSONS = COURSES.flatMap(c => c.lessons)
export const lessonById = (id: string) => {
  for (const c of COURSES) { const i = c.lessons.findIndex(l => l.id === id); if (i >= 0) return { course: c, lesson: c.lessons[i], index: i } }
  return null
}
