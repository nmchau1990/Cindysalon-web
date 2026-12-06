// Phần „Ngữ pháp & cách dùng“ dễ đọc: câu ví dụ → nghĩa tiếng Việt → 💡 quy tắc.
// Đầu thẻ có ô „Từ khó trong bài“ giải thích thuật ngữ ngữ pháp (cách 4, giống đực…) bằng lời thường.
import { useState } from 'react'
import type { Bi } from '../types'
import { THEORY_TR } from '../content/adult/theoryTr'
import { SpeakBtn } from './ui'

type Lang = 'cs' | 'en' | 'de'
type G = [RegExp, string, string] // [cách nhận ra trong bài, thuật ngữ, giải thích dễ hiểu]

const COMMON: G[] = [
  [/danh từ/i, 'Danh từ', 'tên người, vật, việc: bàn, nhà, cà phê.'],
  [/động từ/i, 'Động từ', 'từ chỉ hành động: ăn, đi, làm, có.'],
  [/tính từ/i, 'Tính từ', 'từ chỉ đặc điểm: to, đẹp, mới, đắt.'],
  [/đại từ/i, 'Đại từ', 'từ thay cho tên: tôi, bạn, anh ấy, nó.'],
  [/giới từ/i, 'Giới từ', 'từ nhỏ đứng trước danh từ: trong, trên, với, cho, từ.'],
  [/trạng từ/i, 'Trạng từ', 'từ nói thêm cách làm, lúc nào, bao nhiêu: nhanh, hôm nay, rất.'],
  [/chủ ngữ/i, 'Chủ ngữ', 'người/vật làm hành động: TÔI ăn cơm.'],
  [/tân ngữ/i, 'Tân ngữ', 'người/vật bị hành động tác động: tôi ăn CƠM, tôi thấy ANH ẤY.'],
  [/số nhiều/i, 'Số nhiều', 'từ hai cái trở lên: một quả táo → hai QUẢ TÁO (đuôi từ thường đổi).'],
  [/\bchia\b/i, 'Chia động từ', 'đổi đuôi động từ theo người nói: tôi làm / bạn làm / họ làm có đuôi khác nhau.'],
  [/giống (đực|cái|trung)/i, 'Giống đực / cái / trung', 'mỗi danh từ có „giống“ riêng, không theo nghĩa thật. Phải học kèm từ, vì nó quyết định đuôi của các từ đi kèm (tính từ, này/kia…).'],
  [/bị động/i, 'Câu bị động', 'nói việc ĐƯỢC làm, không nói ai làm: cửa hàng được mở, thư đã được gửi.'],
  [/điều kiện/i, 'Câu điều kiện', 'câu „nếu … thì …“, hoặc nói lịch sự „tôi muốn…, ông có thể…“.'],
  [/mệnh lệnh/i, 'Câu mệnh lệnh', 'bảo người khác làm gì: ngồi đi, ký vào đây, đừng quên.'],
  [/phân từ/i, 'Phân từ', 'dạng động từ dùng như tính từ: (người) đang làm, (thư) đã viết xong.'],
  [/tiền tố/i, 'Tiền tố', 'mẩu ghép vào đầu từ làm đổi nghĩa: đi → đi ĐẾN, đi RA, đi QUA.'],
  [/nguyên âm/i, 'Nguyên âm', 'a, e, i, o, u, y …'],
  [/phụ âm/i, 'Phụ âm', 'các chữ không phải nguyên âm: b, c, d, k, t …'],
  [/âm tiết|trọng âm/i, 'Âm tiết, trọng âm', 'âm tiết = một tiếng (PRA-ha có 2 tiếng); trọng âm = tiếng đọc mạnh hơn.'],
  [/mệnh đề|liên từ/i, 'Mệnh đề, liên từ', 'mệnh đề = một vế câu; liên từ = từ nối hai vế: vì, nhưng, rằng, nếu.'],
  [/gián tiếp/i, 'Lời nói gián tiếp', 'kể lại lời người khác: Anh ấy nói RẰNG mai anh ấy đến.'],
]

const CS: G[] = [
  [/cách 1\b|1\. pád/i, 'Cách 1', 'dạng gốc trong từ điển, dùng cho người/vật làm hành động. Hỏi: kdo? co? (ai? cái gì?)'],
  [/cách 2\b|2\. pád/i, 'Cách 2', 'đi sau „không có, từ, đến, gần, cạnh…“ và chỉ số lượng: bez CUKRU, do PRAHY, pět ROHLÍKŮ.'],
  [/cách 3\b|3\. pád/i, 'Cách 3', 'người NHẬN cái gì: đưa CHO MẸ = dám MÁMĚ. Hỏi: komu? (cho ai?)'],
  [/cách 4\b|4\. pád/i, 'Cách 4', 'người/vật BỊ tác động (tân ngữ): tôi thấy CÀ PHÊ = vidím KÁVU. Hỏi: koho? co?'],
  [/cách 5\b|5\. pád/i, 'Cách 5', 'khi GỌI ai đó: Petr → PETŘE!, Jana → JANO!'],
  [/cách 6\b|6\. pád/i, 'Cách 6', 'đi sau „ở, trong, trên (v, na), về (o)“: v PRAZE, o PRÁCI.'],
  [/cách 7\b|7\. pád/i, 'Cách 7', 'đi CÙNG ai, BẰNG gì: s MANŽELEM (với chồng), AUTEM (bằng ô tô).'],
  [/cách \d|pád/i, 'Cách (pád)', 'tiếng Séc đổi đuôi danh từ theo vai trò trong câu. Có 7 cách. Ví dụ „žena“ (vợ): ŽENA je doma · vidím ŽENU · jdu se ŽENOU.'],
  [/hoàn thành|dokonav/i, 'Thể hoàn thành / chưa hoàn thành', 'động từ Séc đi theo cặp: một dạng nói việc ĐANG làm, lặp lại (psát = viết); một dạng nói việc làm XONG một lần (napsat = viết xong).'],
  [/vật sống|životn/i, 'Vật sống', 'danh từ giống đực chỉ người, con vật (bratr, pes) đổi đuôi khác danh từ chỉ đồ vật (telefon).'],
  [/biến cách/i, 'Biến cách', 'đổi đuôi từ theo cách (xem „Cách“).'],
]

const DE: G[] = [
  [/nominativ|cách 1\b/i, 'Nominativ (cách 1)', 'người/vật làm hành động: DER MANN arbeitet.'],
  [/akkusativ|cách 4\b/i, 'Akkusativ (cách 4)', 'người/vật bị tác động: Ich sehe DEN MANN. Chỉ giống đực đổi: der → den, ein → einen.'],
  [/dativ|cách 3\b/i, 'Dativ (cách 3)', 'người nhận, hoặc sau mit, bei, von, zu…: Ich gebe DEM KUNDEN… · mit DEM Bus.'],
  [/genitiv|cách 2\b/i, 'Genitiv (cách 2)', 'chỉ „của“: das Auto DES MANNES. Hay gặp trong văn viết.'],
  [/perfekt|präteritum|quá khứ/i, 'Quá khứ', 'Perfekt (haben/sein + ge…t) dùng khi nói; Präteritum (machte, ging) dùng khi viết, kể chuyện.'],
  [/konjunktiv/i, 'Konjunktiv', 'dạng „giả định“: nói lịch sự (Könnten Sie…?), điều ước, hoặc kể lại lời người khác.'],
  [/mạo từ|artikel/i, 'Mạo từ', 'der / die / das (cái đó) và ein / eine (một cái) đứng trước danh từ, cho biết giống.'],
  [/tách|trennbar/i, 'Động từ tách', 'tiền tố bị tách ra cuối câu: aufstehen → Ich stehe um 6 Uhr AUF.'],
]

const EN: G[] = [
  [/hiện tại hoàn thành|present perfect/i, 'Hiện tại hoàn thành', 'have/has + V3: việc đã xảy ra nhưng còn liên quan đến bây giờ (I’ve lived here for 10 years).'],
  [/quá khứ|past/i, 'Quá khứ đơn', 'việc đã xong trong quá khứ, có thời điểm rõ: yesterday, last week, in 2020.'],
  [/mạo từ|article/i, 'Mạo từ', 'a / an (một cái bất kỳ) và the (cái đã biết).'],
  [/phrasal|cụm động từ/i, 'Cụm động từ', 'động từ + giới từ có nghĩa mới: look after = chăm sóc, run out of = hết.'],
  [/modal|động từ khuyết thiếu/i, 'Động từ khuyết thiếu', 'can, must, should, might… đứng trước động từ để nói khả năng, bổn phận, lời khuyên.'],
]

export const theoryTr = (t: Bi & { tr?: string }) => t.tr ?? THEORY_TR[t.cs] ?? ''

export function glossaryFor(items: Bi[], lang: Lang) {
  const text = items.map((t) => `${t.cs} ${t.vi}`).join(' ')
  const list = [...(lang === 'cs' ? CS : lang === 'de' ? DE : EN), ...COMMON]
  const out: [string, string][] = []
  for (const [re, name, ex] of list) if (re.test(text) && !out.some(([n]) => n === name)) out.push([name, ex])
  // nếu đã có „Cách 4“… thì bỏ mục chung „Cách (pád)“ cho gọn
  return out.filter(([n]) => !(n === 'Cách (pád)' && out.some(([m]) => /^Cách \d/.test(m))))
}

export function TheoryList({ items, lang }: { items: Bi[]; lang: Lang }) {
  const glos = glossaryFor(items, lang)
  const [open, setOpen] = useState(false)
  return (
    <div className="grid gap-4">
      {glos.length > 0 && (
        <div className="rounded-2xl bg-amber-50 p-3">
          <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-left font-black text-amber-900">
            <span>📖 Từ khó trong bài ({glos.length})</span><span>{open ? '▲' : '▼'}</span>
          </button>
          {open && (
            <div className="mt-2 grid gap-2 text-[16px]">
              {glos.map(([n, e]) => <div key={n}><b>{n}</b> = {e}</div>)}
            </div>
          )}
        </div>
      )}
      {items.map((b, k) => {
        const tr = theoryTr(b)
        return (
          <div key={k} className="rounded-2xl border-2 border-ink/10 p-3">
            <div className="flex items-start gap-3">
              <div className="flex-1 text-lg font-black leading-snug" lang={lang}>{b.cs}</div>
              <SpeakBtn text={b.cs} className="size-10! shrink-0 text-lg" />
            </div>
            {tr && <div className="mt-1 text-[17px] font-semibold text-sky-800">= {tr}</div>}
            <div className="mt-2 rounded-xl bg-ink/5 px-3 py-2 text-[17px] leading-relaxed text-ink/85">💡 {b.vi}</div>
          </div>
        )
      })}
    </div>
  )
}
