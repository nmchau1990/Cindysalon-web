// Kiểu dữ liệu dùng chung. Mọi nội dung đều song ngữ: cs = tiếng Séc, vi = tiếng Việt.
export type Bi = { cs: string; vi: string }

export type Grade = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 // 0 = người lớn học tiếng Séc
export const GRADES: Grade[] = [1, 2, 3, 4, 5, 6, 7, 8, 9]
export type Subject = 'math' | 'czech' | 'prvouka' | 'priroda' | 'vlast' | 'english' | 'nemcina' | 'dejepis' | 'zemepis' | 'prirodopis' | 'fyzika' | 'chemie' | 'obcanka' | 'adult'
export type Lang = 'cs' | 'en' | 'de'
export type Level = 'easy' | 'medium' | 'hard'

export type Visual =
  | { type: 'objects'; emoji: string; groups: number[] } // nhóm đồ vật để đếm
  | { type: 'coins'; values: number[] } // đồng xu/tiền giấy Kč
  | { type: 'column'; a: number; b: number; op: '+' | '−' | '·' } // đặt tính dọc
  | { type: 'clock'; h: number; m: number } // đồng hồ kim
  | { type: 'emoji'; char: string } // một hình minh hoạ lớn
  | { type: 'shape'; shape: 'kruh' | 'čtverec' | 'trojúhelník' | 'obdélník' } // hình học
  | { type: 'ruler'; from: number; to: number } // thước kẻ + đoạn thẳng (cm)
  | { type: 'grid'; a: number; b: number } // hình trên lưới ô vuông
  | { type: 'fraction'; num: number; den: number } // thanh phân số
  | { type: 'rect'; a: number; b: number; unit: string } // hình chữ nhật / vuông
  | { type: 'text'; title: string; cs: string; vi: string } // đoạn văn đọc hiểu (ôn thi)

export type Field = { label?: Bi; answer: string; suffix?: string; alt?: string[]; equiv?: boolean } // alt: cách ghi khác cũng đúng; equiv: phân số bằng nhau đều đúng (2/4 = 1/2)

export type Exercise = {
  kind: 'input' | 'choice' | 'match'
  prompt: Bi
  visual?: Visual
  fields?: Field[] // kind = input (1 hoặc nhiều ô)
  choices?: string[] // kind = choice
  answer?: string // kind = choice
  pairs?: [string, string][] // kind = match (nối phép tính với kết quả)
  hint: Bi
  explain: Bi
  skill: string // mã kỹ năng, dùng để thống kê lỗi hay gặp
  transcript?: Bi // nội dung bài nghe + dịch (hiện sau khi nộp bài)
  answerVi?: string // nghĩa tiếng Việt của đáp án đúng
  speak?: { text: string; lang: Lang } // nút 🔊 đọc câu khác (vd. từ tiếng Anh bằng giọng Anh)
}

export type Lesson = {
  id: string
  grade: Grade
  subject?: Subject // mặc định: toán
  icon: string
  title: Bi
  rvp: string // đầu ra RVP ZV liên quan (ghi chú tham chiếu)
  theory: Bi[]
  examples: Bi[]
  terms: Bi[] // thuật ngữ Séc – Việt cho phụ huynh
  parentTip: string // hướng dẫn phụ huynh (tiếng Việt)
  gen: (level: Level, rnd: () => number) => Exercise
  // phần SGK rút gọn (bài nào không có mục riêng trong textbook.ts)
  remember?: Bi
  phrases?: Bi[]
  mistakes?: string[]
  vocab?: { en: string; cs: string; vi: string; e?: string }[] // bảng từ ngoại ngữ (en = từ nước ngoài)
  vocabLang?: 'en' | 'de' // mặc định tiếng Anh
}

export type Topic = { title: Bi; lessonId?: string; note?: string }
