import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { inAppBrowser, speakCs } from '../engine/speech'
import type { Bi, Visual } from '../types'
import { useStore } from '../store/progress'
import { setLang, tx, uiLang } from '../i18n'

// Đọc to bằng giọng tiếng Séc. Nếu máy thiếu giọng Séc → hiện hướng dẫn cài.
export const say = (text: string, quiet = false, lang: 'cs' | 'en' | 'de' = 'cs') => {
  const r = speakCs(text, lang, quiet ? undefined : () => dispatchEvent(new CustomEvent('cmk-voice', { detail: inAppBrowser() ? 'inapp' : 'silent' })))
  if (r !== 'ok' && !quiet) dispatchEvent(new CustomEvent('cmk-voice', { detail: r }))
  return r
}

// giọng mặc định của nút 🔊 trong một khu (khu người lớn học tiếng Anh/Đức đặt 'en'/'de')
export const SpeakLang = createContext<'cs' | 'en' | 'de'>('cs')
export function SpeakBtn({ text, className = '', lang: l }: { text: string; className?: string; lang?: 'cs' | 'en' | 'de' }) {
  const ctx = useContext(SpeakLang)
  const lang = l ?? ctx
  return (
    <button onClick={() => say(text, false, lang)} className={`grid size-11 shrink-0 place-items-center rounded-full bg-[var(--cl)] text-xl ${className}`} aria-label="Přečíst nahlas">🔊</button>
  )
}

export function VoiceNotice() {
  const [r, setR] = useState<string | null>(null)
  useEffect(() => {
    const h = (e: Event) => setR((e as CustomEvent).detail)
    addEventListener('cmk-voice', h)
    return () => removeEventListener('cmk-voice', h)
  }, [])
  if (!r) return null
  return (
    <div className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-50 mx-auto max-w-lg rounded-3xl bg-ink p-5 text-white shadow-2xl pop" role="dialog">
      <div className="text-lg font-black">{r === 'inapp' ? '🔇 Đang mở trong Messenger / Facebook' : r === 'silent' ? '🔇 Không nghe thấy tiếng?' : tx("🔇 Máy chưa có giọng đọc tiếng Séc")}</div>
      {r === 'inapp' ? (
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Trình duyệt bên trong Messenger, Facebook, Zalo… không phát được giọng đọc.</li>
          <li>Bấm <b>⋯</b> (góc trên bên phải) → <b>Mở bằng trình duyệt</b> / <b>Mở trong Safari</b> (Android: <b>Chrome</b>).</li>
          <li>Đăng nhập lại một lần. Nên bấm <b>Chia sẻ → Thêm vào MH chính</b> để lần sau mở thẳng app.</li>
        </ol>
      ) : r === 'silent' ? (
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Tăng âm lượng; iPhone: gạt nút bên hông ra khỏi chế độ <b>im lặng</b>.</li>
          <li>Mở app bằng <b>Safari</b> (iPhone) hoặc <b>Chrome</b> (Android), không mở trong Messenger/Facebook.</li>
          <li>Nếu vẫn im: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → <b>Tiếng Séc</b> → tải giọng <b>Zuzana</b>, rồi tắt hẳn app và mở lại.</li>
        </ol>
      ) : r === 'unsupported' ? (
        <p className="mt-2">{tx("Trình duyệt này không hỗ trợ đọc to. Hãy mở app bằng Safari (iPhone/iPad) hoặc Chrome.")}</p>
      ) : (
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>{tx("Mở")} <b>{tx("Cài đặt")}</b> → <b>{tx("Trợ năng")}</b> → <b>{tx("Nội dung được đọc")}</b> → <b>{tx("Giọng nói")}</b>.</li>
          <li>{tx("Chọn")} <b>{tx("Tiếng Séc")}</b> {tx("→ tải giọng")} <b>Zuzana</b>.</li>
          <li>{tx("Tắt hẳn app rồi mở lại.")}</li>
        </ol>
      )}
      <button onClick={() => setR(null)} className="mt-4 h-12 w-full rounded-2xl bg-white font-black text-ink">{tx("Đã hiểu")}</button>
    </div>
  )
}

// Chữ song ngữ: tiếng Séc to, tiếng Việt nhỏ bên dưới (bật/tắt trong cài đặt)
// Ẩn tiếng Việt tạm thời (bài kiểm tra / thi thử tiếng Séc của người lớn khi chưa nộp)
export const HideVi = createContext(false)
// Luôn hiện tiếng Việt (luyện tập của người lớn), kể cả khi đang bật chế độ chỉ tiếng Séc
export const ForceVi = createContext(false)

export function T({ bi, big, className = '' }: { bi: Bi; big?: boolean; className?: string }) {
  const showVi = (useStore().showVi || useContext(ForceVi)) && !useContext(HideVi)
  return (
    <span className={`block ${className}`}>
      <span className={`block whitespace-pre-line ${big ? 'text-2xl sm:text-3xl font-extrabold leading-tight' : ''}`}>{bi.cs}</span>
      {showVi && bi.vi !== bi.cs && <span lang="vi" className={`block whitespace-pre-line text-vi ${big ? 'text-base mt-1' : 'text-[18px]'}`}>{bi.vi}</span>}
    </span>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white rounded-3xl shadow-[0_2px_0_rgba(20,30,60,.08),0_8px_24px_rgba(20,30,60,.06)] p-5 ${className}`}>{children}</div>
}

export function Btn({ children, onClick, tone = 'main', className = '', disabled }: { children: ReactNode; onClick?: () => void; tone?: 'main' | 'soft' | 'ghost'; className?: string; disabled?: boolean }) {
  const t = {
    main: 'bg-[var(--c)] text-white shadow-[0_4px_0_var(--cd)] active:translate-y-[3px] active:shadow-[0_1px_0_var(--cd)]',
    soft: 'bg-[var(--cl)] text-[var(--cd)]',
    ghost: 'bg-transparent text-ink/70 underline underline-offset-4',
  }[tone]
  return (
    <button disabled={disabled} onClick={onClick} className={`min-h-12 px-5 py-2 rounded-2xl font-extrabold text-lg transition [&_.text-vi]:text-current [&_.text-vi]:opacity-85 [&_.text-vi]:text-sm [&_.text-vi]:font-bold disabled:opacity-40 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--c)] ${t} ${className}`}>
      {children}
    </button>
  )
}

export function Bar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div className={`h-3 rounded-full bg-ink/10 overflow-hidden ${className}`}>
      <div className="h-full rounded-full bg-[var(--c)] transition-all" style={{ width: `${Math.min(100, Math.round(value * 100))}%` }} />
    </div>
  )
}

const coinStyle = (v: number) =>
  v >= 10
    ? 'bg-gradient-to-br from-amber-200 to-amber-500 text-amber-950 border-amber-600'
    : 'bg-gradient-to-br from-slate-100 to-slate-400 text-slate-800 border-slate-500'

export function VisualView({ v }: { v: Visual }) {
  if (v.type === 'text') return <Passage v={v} />
  if (v.type === 'objects')
    return (
      <div className="flex flex-wrap items-center justify-center gap-3">
        {v.groups.map((n, gi) => (
          <div key={gi} className="flex flex-wrap justify-center gap-1 max-w-[11rem] rounded-2xl bg-[var(--cl)] p-3 text-3xl">
            {Array.from({ length: n }, (_, i) => <span key={i}>{v.emoji}</span>)}
          </div>
        ))}
      </div>
    )
  if (v.type === 'coins')
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {v.values.map((c, i) => (
          <div key={i} className={`grid place-items-center rounded-full border-4 font-black ${coinStyle(c)} ${c >= 10 ? 'size-20 text-xl' : 'size-16 text-lg'}`}>
            <span className="leading-none text-center">{c}<span className="block text-[13px]">Kč</span></span>
          </div>
        ))}
      </div>
    )
  if (v.type === 'column') {
    const w = Math.max(String(v.a).length, String(v.b).length) + 1
    const pad = (s: string) => s.padStart(w, ' ')
    return (
      <pre className="mx-auto w-fit font-mono text-4xl font-bold leading-snug tracking-[.25em] bg-[var(--cl)] rounded-2xl px-6 py-3">
        {pad(String(v.a))}{'\n'}{v.op}{pad(String(v.b)).slice(1)}{'\n'}<span className="block border-t-4 border-ink">{pad('?')}</span>
      </pre>
    )
  }
  if (v.type === 'fraction')
    return (
      <div className="mx-auto flex h-16 w-full max-w-sm overflow-hidden rounded-xl border-4 border-ink">
        {Array.from({ length: v.den }, (_, i) => (
          <div key={i} className={`flex-1 ${i < v.num ? 'bg-[var(--c)]' : 'bg-white'} ${i ? 'border-l-4 border-ink' : ''}`} />
        ))}
      </div>
    )
  if (v.type === 'emoji') return <div className="text-center text-8xl leading-none" aria-hidden>{v.char}</div>
  if (v.type === 'clock') {
    // đồng hồ kim: kim giờ ngắn, kim phút dài
    const hA = ((v.h % 12) + v.m / 60) * 30, mA = v.m * 6
    return (
      <svg viewBox="0 0 200 200" className="mx-auto block size-48" role="img" aria-label="hodiny">
        <circle cx="100" cy="100" r="92" fill="#fff" stroke="var(--cd)" strokeWidth="8" />
        {Array.from({ length: 60 }, (_, i) => {
          const big = i % 5 === 0, a = (i * 6 * Math.PI) / 180
          const r1 = big ? 74 : 80
          return <line key={i} x1={100 + r1 * Math.sin(a)} y1={100 - r1 * Math.cos(a)} x2={100 + 86 * Math.sin(a)} y2={100 - 86 * Math.cos(a)} stroke="#1b2340" strokeWidth={big ? 3 : 1} />
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) * 30 * Math.PI) / 180
          return <text key={i} x={100 + 60 * Math.sin(a)} y={100 - 60 * Math.cos(a) + 7} textAnchor="middle" fontSize="19" fontWeight="800" fill="#1b2340">{i + 1}</text>
        })}
        <line x1="100" y1="100" x2={100 + 42 * Math.sin((hA * Math.PI) / 180)} y2={100 - 42 * Math.cos((hA * Math.PI) / 180)} stroke="#1b2340" strokeWidth="8" strokeLinecap="round" />
        <line x1="100" y1="100" x2={100 + 70 * Math.sin((mA * Math.PI) / 180)} y2={100 - 70 * Math.cos((mA * Math.PI) / 180)} stroke="var(--c)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="6" fill="#1b2340" />
      </svg>
    )
  }
  if (v.type === 'shape') {
    const sh = {
      kruh: <circle cx="80" cy="60" r="50" />,
      čtverec: <rect x="30" y="10" width="100" height="100" rx="4" />,
      obdélník: <rect x="5" y="25" width="150" height="70" rx="4" />,
      trojúhelník: <polygon points="80,8 150,112 10,112" />,
    }[v.shape]
    return (
      <svg viewBox="0 0 160 120" className="mx-auto block h-36" role="img" aria-label="tvar">
        <g fill="var(--cl)" stroke="var(--cd)" strokeWidth="6" strokeLinejoin="round">{sh}</g>
      </svg>
    )
  }
  if (v.type === 'ruler') {
    // thước 0–12 cm, đoạn thẳng AB phía trên
    const X = (cm: number) => 14 + cm * 26
    return (
      <svg viewBox="0 0 340 110" className="mx-auto block w-full max-w-md" role="img" aria-label={`úsečka od ${v.from} do ${v.to} cm`}>
        <line x1={X(v.from)} y1="28" x2={X(v.to)} y2="28" stroke="var(--c)" strokeWidth="6" strokeLinecap="round" />
        <text x={X(v.from)} y="16" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1b2340">A</text>
        <text x={X(v.to)} y="16" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1b2340">B</text>
        <rect x="4" y="44" width="332" height="56" rx="6" fill="#fde9a8" stroke="#b58a12" strokeWidth="2" />
        {Array.from({ length: 121 }, (_, i) => (
          <line key={i} x1={X(i / 10)} y1="44" x2={X(i / 10)} y2={i % 10 === 0 ? 66 : i % 5 === 0 ? 58 : 52} stroke="#1b2340" strokeWidth={i % 10 === 0 ? 2 : 1} />
        ))}
        {Array.from({ length: 13 }, (_, i) => <text key={i} x={X(i)} y="86" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1b2340">{i}</text>)}
        <text x="320" y="96" textAnchor="end" fontSize="11" fill="#1b2340">cm</text>
      </svg>
    )
  }
  if (v.type === 'grid') {
    const C = 22, W = 10 * C, H = 8 * C
    return (
      <svg viewBox={`0 0 ${W + 2} ${H + 2}`} className="mx-auto block w-full max-w-xs" role="img" aria-label={`${v.a} × ${v.b} čtverečků`}>
        {Array.from({ length: 11 }, (_, i) => <line key={'v' + i} x1={1 + i * C} y1="1" x2={1 + i * C} y2={H + 1} stroke="#c9cfe0" />)}
        {Array.from({ length: 9 }, (_, i) => <line key={'h' + i} x1="1" y1={1 + i * C} x2={W + 1} y2={1 + i * C} stroke="#c9cfe0" />)}
        <rect x={1 + C} y={1 + C} width={v.a * C} height={v.b * C} fill="var(--cl)" stroke="var(--cd)" strokeWidth="3" />
      </svg>
    )
  }
  // hình chữ nhật có ghi cạnh
  const max = Math.max(v.a, v.b)
  const W = 40 + (v.a / max) * 200, H = 20 + (v.b / max) * 120
  return (
    <svg viewBox={`0 0 ${W + 90} ${H + 50}`} className="mx-auto block w-full max-w-xs" role="img" aria-label={`${v.a} × ${v.b} ${v.unit}`}>
      <rect x="10" y="10" width={W} height={H} rx="4" fill="var(--cl)" stroke="var(--cd)" strokeWidth="4" />
      <text x={10 + W / 2} y={H + 40} textAnchor="middle" fontSize="18" fontWeight="800" fill="#1b2340">a = {v.a} {v.unit}</text>
      <text x={W + 18} y={10 + H / 2 + 6} fontSize="18" fontWeight="800" fill="#1b2340">b = {v.b} {v.unit}</text>
    </svg>
  )
}

// Bàn phím số trên màn hình – to, dễ bấm cho trẻ, không bị bàn phím điện thoại che
export function Keypad({ onKey, slash, comma, minus }: { onKey: (k: string) => void; slash?: boolean; comma?: boolean; minus?: boolean }) {
  const special = slash ? '/' : comma ? ',' : minus ? '−' : ''
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', special, '0', '⌫', ...(minus && special !== '−' ? ['−', '', ''] : [])]
  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((k, i) =>
        k ? (
          <button key={i} onClick={() => onKey(k)} className="h-14 rounded-2xl bg-white text-2xl font-black shadow-[0_3px_0_rgba(20,30,60,.15)] active:translate-y-[2px] active:shadow-none focus-visible:outline-4 focus-visible:outline-[var(--c)]" aria-label={k === '⌫' ? 'smazat' : k}>
            {k}
          </button>
        ) : <span key={i} />,
      )}
    </div>
  )
}

// Cỡ nút đáp án theo độ dài chữ: ký hiệu ngắn → nút vuông to; từ → nút vừa; cả câu → hàng ngang rộng
export const choiceLen = (choices: string[]) => {
  const m = Math.max(...choices.map((c) => c.length))
  return m <= 3 ? 'sm' : m <= 14 ? 'md' : 'lg'
}
export const CHOICE_CLS = {
  sm: { wrap: 'flex flex-wrap items-end gap-3', btn: 'h-14 min-w-16 px-2 text-3xl' },
  md: { wrap: 'flex flex-wrap gap-2', btn: 'min-h-14 px-4 py-2 text-xl' },
  lg: { wrap: 'grid gap-2', btn: 'w-full min-h-14 px-4 py-2 text-left text-lg leading-snug' },
}

// Đoạn văn đọc hiểu: chữ Séc to, bấm 🔊 để nghe, bản dịch tiếng Việt hiện khi bật CZ+VI
function Passage({ v }: { v: Extract<Visual, { type: 'text' }> }) {
  const showVi = (useStore().showVi || useContext(ForceVi)) && !useContext(HideVi)
  return (
    <div className="rounded-2xl border-2 border-[var(--c)] bg-[var(--cl)] p-4 text-left">
      <div className="flex items-center gap-2">
        <span className="flex-1 text-lg font-black">📄 {v.title}</span>
        <SpeakBtn text={v.cs} className="bg-white!" />
      </div>
      <p className="mt-2 text-[19px] leading-relaxed" lang="cs">{v.cs}</p>
      {showVi && <p className="mt-2 border-t border-ink/10 pt-2 text-[17px] text-vi" lang="vi">{v.vi}</p>}
    </div>
  )
}

// Chọn ngôn ngữ giao diện (lưu trên máy, tải lại trang)
export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const cur = uiLang()
  const opt = (l: 'vi' | 'cs', label: string) => (
    <button key={l} onClick={() => l !== cur && setLang(l)} aria-pressed={cur === l}
      className={`rounded-full ${compact ? 'px-3 py-2 text-sm' : 'px-4 py-2'} font-black shadow-sm ${cur === l ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>{label}</button>
  )
  return <div className="flex gap-1.5">{opt('cs', compact ? 'CZ' : '🇨🇿 Čeština')}{opt('vi', compact ? 'VI' : '🇻🇳 Tiếng Việt')}</div>
}
