// Thành phần dành cho bé: màu nốt, linh vật mèo Klavi, pháo giấy, sticker.
import { useMemo } from 'react'
import { pc } from '../audio/notes'
import { tr, V, type T } from '../i18n'

/** Hiện chữ song ngữ: dòng 1 (ngôn ngữ của bé) đậm, dòng 2 (ngôn ngữ kia) nhỏ, nghiêng, màu tím nhạt */
export function BiText({ text, className = '' }: { text: string; className?: string }) {
  const [a, ...rest] = text.split('\n')
  return <span className={className}>{a}{rest.length > 0 && <span className="mt-1 block text-[0.88em] font-semibold italic text-[#7c6bd6]">{rest.join(' ')}</span>}</span>
}

/** Màu theo tên nốt (giống bộ ống/chuông màu ở lớp nhạc): Đô đỏ, Rê cam, Mi vàng, Fa xanh lá, Sol xanh ngọc, La xanh dương, Si tím */
const PC_COLORS = ['#ef4444', '#ef4444', '#f97316', '#f97316', '#eab308', '#22c55e', '#22c55e', '#06b6d4', '#06b6d4', '#3b82f6', '#3b82f6', '#a855f7']
export const noteColor = (midi: number) => PC_COLORS[pc(midi)]

// ---------- linh vật ----------
type Mood = 'hello' | 'great' | 'good' | 'try' | 'done'
const LINES: Record<Mood, T[]> = {
  hello: [V('Hôm nay mình chơi đàn nhé!', 'Dnes si zahrajeme!'), V('Sẵn sàng chưa? Đàn đang chờ bạn!', 'Připraven? Klavír na tebe čeká!'), V('Mỗi ngày một chút là giỏi liền!', 'Každý den kousek – a budeš mistr!')],
  great: [V('Tuyệt vời! Bạn là ngôi sao! 🌟', 'Úžasné! Jsi hvězda! 🌟'), V('Hoàn hảo! Ngón tay thần kỳ!', 'Perfektní! Kouzelné prstíky!'), V('Wow! Mèo Klavi phục bạn luôn!', 'Páni! Kočka Klavi tě obdivuje!')],
  good: [V('Giỏi lắm! Thêm chút nữa là 3 sao!', 'Moc dobře! Ještě kousek ke 3 hvězdám!'), V('Hay quá! Chơi lại cho đẹp hơn nhé?', 'Pěkné! Zahraješ to ještě líp?')],
  try: [V('Không sao, ai cũng sai lúc đầu. Thử lại nào!', 'Nevadí, chyby dělá každý. Zkus to znovu!'), V('Chơi chậm hơn một chút nhé, bạn làm được!', 'Zkus to pomaleji – zvládneš to!')],
  done: [V('Xong bài rồi! Nhận sticker nào! 🎁', 'Lekce hotová! Tady je samolepka! 🎁')],
}
export function Mascot({ mood = 'hello', text, size = 56 }: { mood?: Mood; text?: string; size?: number }) {
  const line = useMemo(() => { const l = LINES[mood]; return l[Math.floor(Math.random() * l.length)] }, [mood])
  return (
    <div className="flex items-end gap-2">
      <div className="grid shrink-0 place-items-center rounded-full bg-[#ffe7b3] shadow-inner" style={{ width: size, height: size, fontSize: size * 0.6 }} aria-hidden>🐱</div>
      <div className="relative rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm font-bold text-[#3c3857] shadow-sm ring-1 ring-black/5"><BiText text={text ?? tr(line)} /></div>
    </div>
  )
}

// ---------- pháo giấy ----------
export function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 60 }, (_, i) => ({ left: Math.random() * 100, delay: Math.random() * 0.6, dur: 1.6 + Math.random() * 1.2, color: PC_COLORS[i % 12], rot: Math.random() * 360, size: 6 + Math.random() * 6 })), [])
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => <span key={i} className="absolute top-[-20px] block rounded-sm" style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.5, background: p.color, transform: `rotate(${p.rot}deg)`, animation: `fall ${p.dur}s ${p.delay}s ease-in forwards` }} />)}
    </div>
  )
}

// ---------- sticker: mỗi bài học xong được 1 sticker ----------
export const STICKERS = ['🐶', '🐱', '🐰', '🦊', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐧', '🐦', '🦉', '🐢', '🐬', '🐳', '🦄', '🐝', '🦋', '🐞', '🦕', '🦖', '🐙', '🦀', '🐠', '🦜', '🦩', '🐲', '🌈', '🚀', '🎈', '🍦', '🍩', '🎂']
