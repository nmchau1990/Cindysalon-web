// Thư viện bài hát – chỉ giai điệu thuộc phạm vi công cộng (dân ca, cổ điển, Giáng sinh trước 1929).
// Mỗi bài: độ khó, thời gian học ước tính, nhạc đệm hợp âm, chia đoạn để luyện từng phần.
import { V, type T } from '../i18n'
import { MELODIES, play, seq } from './beginner'
import { FUR_ELISE, LULLABY, MINUET, TURKISH, track } from './courses'
import type { ChordTrack, NoteItem, Song, SongCategory } from './types'

const { HOT_CROSS_BUNS, MARY, ODE, TWINKLE, FRERE, LH_FRERE } = MELODIES

const AU_CLAIR = seq('C4 C4 C4 D4 E4:2 D4:2 C4 E4 D4 D4 C4:4')
const LONDON = seq('G4:1.5 A4:0.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:0.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4:1 C4:3')
const MACDONALD = seq('G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 D4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:4')
const BIRTHDAY = seq('G4:0.75 G4:0.25 A4 G4 C5 B4:2 G4:0.75 G4:0.25 A4 G4 D5 C5:2 G4:0.75 G4:0.25 G5 E5 C5 B4 A4 F5:0.75 F5:0.25 E5 C5 D5 C5:3')
const JINGLE = seq('E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:0.5 E4:4 F4 F4 F4 F4 F4 E4 E4 E4:0.5 E4:0.5 E4 D4 D4 E4 D4:2 G4:2 E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:0.5 E4:4 F4 F4 F4 F4 F4 E4 E4 E4:0.5 E4:0.5 G4 G4 F4 D4 C4:4')
const ENTCHEN = seq('C4 D4 E4 F4 G4:2 G4:2 A4 A4 A4 A4 G4:4 A4 A4 A4 A4 G4:4 F4 F4 F4 F4 E4:2 E4:2 D4 D4 D4 D4 C4:4')
const HAENSCHEN = seq('G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4')
const YANKEE = seq('C4 C4 D4 E4 C4 E4 D4 G3 C4 C4 D4 E4 C4:2 B3:2 C4 C4 D4 E4 F4 E4 D4 C4 B3 G3 A3 B3 C4:2 C4:2')
const WE_WISH = seq('G4 C5 C5:0.5 D5:0.5 C5:0.5 B4:0.5 A4 A4 A4 D5 D5:0.5 E5:0.5 D5:0.5 C5:0.5 B4 G4 G4 E5 E5:0.5 F5:0.5 E5:0.5 D5:0.5 C5 A4 G4:0.5 G4:0.5 A4 D5 B4 C5:3')
const DECK = seq('G4:1.5 F4:0.5 E4 D4 C4 D4 E4 C4 D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4 B3 C4:2 G4:1.5 F4:0.5 E4 D4 C4 D4 E4 C4 D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4 B3 C4:2')
const NACHTMUSIK = seq('G4 D4 G4 D4 G4:0.5 D4:0.5 G4:0.5 B4:0.5 D5:2 C5 A4 C5 A4 C5:0.5 A4:0.5 F#4:0.5 A4:0.5 D4:2')
const LARGO = seq('E4:1.5 G4:0.5 G4:2 E4:1.5 D4:0.5 C4:2 D4 E4 G4 E4 D4:4 E4:1.5 G4:0.5 G4:2 E4:1.5 D4:0.5 C4:2 D4 E4 D4 C4 C4:4')
const SURPRISE = seq('C4 C4 E4 E4 G4 G4 E4:2 F4 F4 D4 D4 B3 B3 G3:2')
const WENCESLAS = seq('G4 G4 G4 A4 G4 G4 D4:2 E4 D4 E4 F#4 G4:2 G4:2 G4 G4 G4 A4 G4 G4 D4:2 E4 D4 E4 F#4 G4:2 G4:2 D5 C5 B4 A4 B4 A4 G4:2 E4 D4 E4 F#4 G4:2 G4:2 D4 D4 E4 F#4 G4 G4 A4:2 D5 C5 B4 A4 G4:2 C5:2 G4:4')
const SILENT = seq('G4:1.5 A4:0.5 G4 E4:3 G4:1.5 A4:0.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:0.5 A4 G4:1.5 A4:0.5 G4 E4:3 A4:2 A4 C5:1.5 B4:0.5 A4 G4:1.5 A4:0.5 G4 E4:3 D5:2 D5 F5:1.5 D5:0.5 B4 C5:3 E5:3 C5:1.5 G4:0.5 E4 G4:1.5 F4:0.5 D4 C4:6')

interface Def { tags?: SongCategory[]; id: string; title: T; composer: T; d: Song['difficulty']; min: number; cat: SongCategory; notes: NoteItem[]; bpm: number; meter?: 2 | 3 | 4; backing?: ChordTrack; sections?: number[]; left?: NoteItem[] }
const mk = (x: Def): Song => ({
  id: x.id, title: x.title, composer: x.composer, difficulty: x.d, minutes: x.min, category: x.cat, tags: x.tags,
  right: play(x.title, x.notes, { bpm: x.bpm, showStaff: true, meter: x.meter, backing: x.backing, sections: x.sections }),
  left: x.left ? play(x.title, x.left, { bpm: x.bpm, showStaff: true, clef: 'bass', meter: x.meter, sections: x.sections }) : undefined,
})
const FOLK = (vi: string, cs: string) => V(vi, cs)

export const SONGS: Song[] = [
  mk({ id: 'hot-cross-buns', title: V('Hot Cross Buns', 'Hot Cross Buns'), composer: FOLK('Dân ca Anh', 'Anglická lidová'), d: 1, min: 5, cat: 'beginner', notes: HOT_CROSS_BUNS, bpm: 80, backing: track('C:4 C:4 C:2 G:2 C:4') }),
  mk({ id: 'au-clair', title: V('Dưới ánh trăng (Au clair de la lune)', 'Au clair de la lune'), composer: FOLK('Dân ca Pháp', 'Francouzská lidová'), d: 1, min: 5, cat: 'beginner', notes: AU_CLAIR, bpm: 80, backing: track('C:4 C:2 G:2 C:2 G:2 C:4') }),
  mk({ id: 'mary', title: V('Mary Had a Little Lamb', 'Mary Had a Little Lamb'), composer: FOLK('Dân ca Mỹ', 'Americká lidová'), d: 1, min: 10, cat: 'children', notes: MARY, bpm: 90, backing: track('C:4 C:4 G:4 C:4 C:4 C:4 G:4 C:4'), sections: [13] }),
  mk({ id: 'frere-jacques', tags: ['czech'], title: V('Kìa con bướm vàng (Frère Jacques)', 'Bratře Kubo'), composer: FOLK('Dân ca Pháp', 'Francouzská lidová'), d: 1, min: 10, cat: 'children', notes: FRERE, bpm: 90, backing: track('C:4 C:4 C:4 C:4'), left: LH_FRERE, sections: [8] }),
  mk({ id: 'twinkle', title: V('Ngôi sao nhỏ (Twinkle Twinkle)', 'Blikej, hvězdičko (Twinkle Twinkle)'), composer: FOLK('Dân ca Pháp thế kỷ 18', 'Francouzská lidová, 18. stol.'), d: 2, min: 15, cat: 'children', notes: TWINKLE, bpm: 90, backing: track('C:4 F:2 C:2 F:2 C:2 G:2 C:2 C:2 F:2 C:2 G:2 C:2 F:2 C:2 G:2 C:4 F:2 C:2 F:2 C:2 G:2 C:2'), sections: [14, 28] }),
  mk({ id: 'macdonald', title: V('Ông MacDonald có trang trại', 'Old MacDonald (Farmář)'), composer: FOLK('Dân ca Mỹ', 'Americká lidová'), d: 2, min: 10, cat: 'children', notes: MACDONALD, bpm: 100, backing: track('G:4 C:2 G:2 G:2 D:2 G:4 G:4 C:2 G:2 G:2 D:2 G:4'), sections: [13] }),
  mk({ id: 'london', title: V('Cầu London', 'London Bridge'), composer: FOLK('Dân ca Anh', 'Anglická lidová'), d: 2, min: 10, cat: 'children', notes: LONDON, bpm: 90, backing: track('C:4 C:4 G:4 C:4 C:4 C:4 G:4 C:4'), sections: [13] }),
  mk({ id: 'birthday', title: V('Chúc mừng sinh nhật', 'Happy Birthday'), composer: FOLK('Mildred & Patty Hill (1893)', 'Mildred a Patty Hill (1893)'), d: 2, min: 10, cat: 'children', notes: BIRTHDAY, bpm: 90, meter: 3, backing: track('-:1 C:3 G:3 G:3 C:3 C:3 F:3 G:3 C:3'), sections: [12] }),
  mk({ id: 'jingle', title: V('Jingle Bells', 'Rolničky (Jingle Bells)'), composer: FOLK('J. Pierpont (1857)', 'J. Pierpont (1857)'), d: 2, min: 15, cat: 'christmas', notes: JINGLE, bpm: 110, backing: track('C:4 C:4 C:4 C:4 F:4 C:4 G:4 G:4 C:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4'), sections: [11, 26, 37] }),
  mk({ id: 'silent-night', tags: ['czech'], title: V('Đêm thánh vô cùng (Silent Night)', 'Tichá noc'), composer: FOLK('F. X. Gruber (1818)', 'F. X. Gruber (1818)'), d: 3, min: 20, cat: 'christmas', notes: SILENT, bpm: 100, meter: 3, backing: track('C:3 C:3 C:3 C:3 G:3 G:3 C:3 C:3 F:3 F:3 C:3 C:3 F:3 F:3 C:3 C:3 G:3 G:3 C:3 C:3 C:3 G:3 C:3 C:3'), sections: [8, 20, 34] }),
  mk({ id: 'ode-to-joy', title: V('Ode to Joy (Khúc hoan ca)', 'Óda na radost'), composer: V('L. v. Beethoven (1824)', 'L. v. Beethoven (1824)'), d: 2, min: 15, cat: 'classical', notes: ODE, bpm: 90, backing: track('C:4 G:4 C:4 G:4 C:4 G:4 C:4 G:2 C:2'), sections: [15] }),
  mk({ id: 'lullaby', title: V('Ru con (Brahms)', 'Ukolébavka (Brahms)'), composer: V('J. Brahms (1868)', 'J. Brahms (1868)'), d: 2, min: 15, cat: 'classical', notes: LULLABY, bpm: 80, meter: 3, backing: track('-:1 C:3 C:3 G:3 G:3 G:3 G:3 C:3 C:3'), sections: [12] }),
  mk({ id: 'minuet', title: V('Minuet Sol trưởng', 'Menuet G dur'), composer: V('C. Petzold (khoảng 1725)', 'C. Petzold (asi 1725)'), d: 3, min: 20, cat: 'classical', notes: MINUET, bpm: 80, meter: 3, backing: track('G:3 G:3 C:3 G:3 C:3 G:3 D:3 D:3'), sections: [8, 16, 26] }),
  mk({ id: 'fur-elise', title: V('Für Elise (giản lược)', 'Pro Elišku (zjednodušeně)'), composer: V('L. v. Beethoven (1810)', 'L. v. Beethoven (1810)'), d: 3, min: 20, cat: 'classical', notes: FUR_ELISE, bpm: 70, sections: [9, 17, 27] }),
  mk({ id: 'turkish', title: V('Hành khúc Thổ Nhĩ Kỳ (mở đầu)', 'Turecký pochod (začátek)'), composer: V('W. A. Mozart (1783)', 'W. A. Mozart (1783)'), d: 4, min: 25, cat: 'classical', notes: TURKISH, bpm: 60, sections: [5, 10] }),
  mk({ id: 'entchen', title: V('Đàn vịt con (Alle meine Entchen)', 'Kačenky (Alle meine Entchen)'), composer: FOLK('Dân ca Đức', 'Německá lidová'), d: 1, min: 10, cat: 'beginner', notes: ENTCHEN, bpm: 90, backing: track('C:4 C:4 F:4 C:4 F:4 C:4 F:4 C:4 G:4 C:4'), sections: [14] }),
  mk({ id: 'lightly-row', title: V('Bé Hans (Lightly Row)', 'Malý Jeníček (Hänschen klein)'), composer: FOLK('Dân ca Đức', 'Německá lidová'), d: 2, min: 15, cat: 'children', notes: HAENSCHEN, bpm: 100, backing: track('C:4 G:4 C:4 C:4 C:4 G:4 C:2 G:2 C:4 G:4 G:4 C:4 C:4 C:4 G:4 C:2 G:2 C:4'), sections: [13, 24, 38] }),
  mk({ id: 'yankee', title: V('Yankee Doodle', 'Yankee Doodle'), composer: FOLK('Dân ca Mỹ', 'Americká lidová'), d: 2, min: 10, cat: 'children', notes: YANKEE, bpm: 110, backing: track('C:4 C:2 G:2 C:4 C:2 G:2 C:4 F:2 C:2 G:4 C:4'), sections: [14] }),
  mk({ id: 'we-wish', title: V('We Wish You a Merry Christmas', 'Přejeme vám veselé Vánoce'), composer: FOLK('Dân ca Anh', 'Anglická lidová'), d: 3, min: 15, cat: 'christmas', notes: WE_WISH, bpm: 110, meter: 3, backing: track('-:1 C:3 F:3 D:3 G:3 E:3 Am:3 F:2 G:1 C:3'), sections: [13] }),
  mk({ id: 'deck', title: V('Deck the Halls', 'Deck the Halls (Vánoční)'), composer: FOLK('Dân ca xứ Wales', 'Velšská lidová'), d: 2, min: 10, cat: 'christmas', notes: DECK, bpm: 100, backing: track('C:4 C:2 G:2 F:2 C:2 G:2 C:2 C:4 C:2 G:2 F:2 C:2 G:2 C:2'), sections: [17] }),
  mk({ id: 'wenceslas', title: V('Vua Wenceslas nhân hậu', 'Dobrý král Václav'), composer: FOLK('Giai điệu thế kỷ 16 (Piae Cantiones)', 'Melodie ze 16. století (Piae Cantiones)'), d: 2, min: 15, cat: 'christmas', tags: ['czech'], notes: WENCESLAS, bpm: 100, backing: track('G:4 G:2 D:2 C:2 D:2 G:4 G:4 G:2 D:2 C:2 D:2 G:4 G:4 D:2 G:2 C:2 D:2 G:4 D:4 G:4 D:4 G:2 C:2 G:4'), sections: [14, 28, 42] }),
  mk({ id: 'largo', title: V('Largo – Giao hưởng Thế giới mới', 'Largo – Z Nového světa'), composer: V('A. Dvořák (1893)', 'A. Dvořák (1893)'), d: 2, min: 15, cat: 'classical', tags: ['czech'], notes: LARGO, bpm: 60, backing: track('C:4 C:4 G:4 G:4 C:4 C:4 G:4 C:4'), sections: [12] }),
  mk({ id: 'nachtmusik', title: V('Eine kleine Nachtmusik (mở đầu)', 'Malá noční hudba (začátek)'), composer: V('W. A. Mozart (1787)', 'W. A. Mozart (1787)'), d: 3, min: 15, cat: 'classical', notes: NACHTMUSIK, bpm: 90, backing: track('G:4 G:4 D:4 D:4'), sections: [9] }),
  mk({ id: 'surprise', title: V('Giao hưởng "Bất ngờ" (chủ đề)', 'Symfonie s úderem kotle (téma)'), composer: V('J. Haydn (1791)', 'J. Haydn (1791)'), d: 1, min: 10, cat: 'classical', notes: SURPRISE, bpm: 90, backing: track('C:4 C:4 G:4 G:4'), sections: [7] }),
]

export const SONG_CATS: { id: SongCategory; icon: string; title: T }[] = [
  { id: 'beginner', icon: '🌱', title: V('Cho người mới', 'Pro začátečníky') },
  { id: 'children', icon: '🧸', title: V('Thiếu nhi', 'Dětské písně') },
  { id: 'christmas', icon: '🎄', title: V('Giáng sinh', 'Vánoce') },
  { id: 'classical', icon: '🎻', title: V('Cổ điển', 'Klasika') },
  { id: 'czech', icon: '🇨🇿', title: V('Gắn với Séc', 'České') },
]
