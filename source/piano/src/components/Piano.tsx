// Bàn phím 88 phím (A0–C8): cuộn ngang, tự canh giữa vùng đang học, chuột/cảm ứng, tô sáng, phản hồi đúng/sai.
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HIGHEST, isBlack, LOWEST, noteName, type NoteNaming } from '../audio/notes'
import { emitNote, onNote, playTone } from '../audio/engine'
import { noteColor } from './kid'

export type KeyMark = 'target' | 'hint'
export type KeyFlash = 'good' | 'bad'

interface Props {
  /** vùng cần thấy (tự cuộn tới) */
  focus?: [number, number]
  marks?: Map<number, KeyMark>
  fingers?: Map<number, number>
  showNames?: boolean
  naming?: NoteNaming
  /** cho phép bấm (tắt khi chỉ minh hoạ) */
  interactive?: boolean
  /** chiều cao phím trắng (px) */
  height?: number
  /** số phím trắng tối thiểu hiển thị cùng lúc theo bề ngang */
  visibleWhites?: number
  /** phản hồi từ bên ngoài: nốt → màu (tự tắt sau 450 ms) */
  flash?: { midi: number; kind: KeyFlash; id: number } | null
  /** tô phím cần đánh theo màu nốt (chế độ trẻ em) */
  colorize?: boolean
}

const WHITE_COUNT = (() => { let n = 0; for (let m = LOWEST; m <= HIGHEST; m++) if (!isBlack(m)) n++; return n })()
const whiteIndex = (midi: number) => { let n = 0; for (let m = LOWEST; m < midi; m++) if (!isBlack(m)) n++; return n }

export const Piano = memo(function Piano({ focus = [48, 84], marks, fingers, showNames = true, naming = 'letter', interactive = true, height = 150, visibleWhites, flash, colorize = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(360)
  const [pressed, setPressed] = useState<Set<number>>(new Set())
  const [flashes, setFlashes] = useState<Map<number, KeyFlash>>(new Map())

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  // độ rộng phím: đủ cho vùng focus (+1 phím mỗi bên), tối thiểu 26px để dễ bấm trên điện thoại
  const focusWhites = whiteIndex(focus[1]) - whiteIndex(focus[0]) + 3
  const want = visibleWhites ?? Math.max(focusWhites, 8)
  const ww = Math.max(26, Math.min(64, width / want))
  const totalW = ww * WHITE_COUNT
  const bw = ww * 0.62
  const bh = height * 0.62

  // tự cuộn tới vùng focus (lần đầu nhảy thẳng, sau đó trượt mượt)
  const scrolledOnce = useRef(false)
  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const a = whiteIndex(focus[0]) * ww, b = (whiteIndex(focus[1]) + 1) * ww
    const left = Math.max(0, (a + b) / 2 - el.clientWidth / 2)
    if (!scrolledOnce.current) { el.scrollLeft = left; scrolledOnce.current = true }
    else el.scrollTo({ left, behavior: 'smooth' })
  }, [focus[0], focus[1], ww]) // eslint-disable-line react-hooks/exhaustive-deps

  // hiệu ứng nhấn cho mọi nguồn (micro, MIDI, bàn phím máy tính)
  useEffect(() => onNote(e => {
    setPressed(p => new Set(p).add(e.midi))
    window.setTimeout(() => setPressed(p => { const n = new Set(p); n.delete(e.midi); return n }), 220)
  }), [])

  useEffect(() => {
    if (!flash) return
    setFlashes(f => new Map(f).set(flash.midi, flash.kind))
    const id = window.setTimeout(() => setFlashes(f => { const n = new Map(f); n.delete(flash.midi); return n }), 450)
    return () => clearTimeout(id)
  }, [flash])

  const press = (midi: number) => {
    if (!interactive) return
    playTone(midi)
    emitNote(midi, 'screen')
  }

  const keys: React.ReactNode[] = []
  for (let m = LOWEST; m <= HIGHEST; m++) {
    const black = isBlack(m)
    const mark = marks?.get(m)
    const fl = flashes.get(m)
    const isPressed = pressed.has(m)
    const finger = fingers?.get(m)
    const left = black ? whiteIndex(m) * ww - bw / 2 : whiteIndex(m) * ww
    const bg = fl === 'good' ? '#22c55e' : fl === 'bad' ? '#ef4444'
      : mark === 'target' ? (colorize ? noteColor(m) : black ? '#6d4aff' : '#b9a8ff') : mark === 'hint' ? (black ? '#8b74ff' : '#e4dcff')
      : black ? (isPressed ? '#3b3561' : '#1d1b2e') : (isPressed ? '#e9e6f5' : '#ffffff')
    const label = showNames && !black && (ww >= 30 || m % 12 === 0)
    keys.push(
      <button
        key={m}
        type="button"
        aria-label={noteName(m, naming, true)}
        data-midi={m}
        tabIndex={-1}
        onPointerDown={e => { e.preventDefault(); press(m) }}
        className="absolute select-none touch-none flex flex-col items-center justify-end transition-[background-color,transform] duration-100"
        style={{
          left, top: 0, width: black ? bw : ww, height: black ? bh : height, zIndex: black ? 2 : 1,
          background: bg,
          border: black ? 'none' : '1px solid #d6d2e6',
          borderTop: 'none',
          borderRadius: black ? '0 0 5px 5px' : '0 0 8px 8px',
          transform: isPressed ? 'translateY(2px)' : undefined,
          boxShadow: black ? 'inset 0 -4px 0 rgba(255,255,255,.12)' : 'inset 0 -6px 0 #ece9f5',
          cursor: interactive ? 'pointer' : 'default',
        }}
      >
        {finger !== undefined && (
          <span className="mb-1 grid place-items-center rounded-full text-[11px] font-black" style={{ width: Math.min(22, ww - 6), height: Math.min(22, ww - 6), background: black ? '#fff' : '#6d4aff', color: black ? '#6d4aff' : '#fff' }}>{finger}</span>
        )}
        {label && (
          <span className="mb-1.5 font-bold leading-none" style={{ fontSize: Math.min(13, ww * 0.38), color: m === 60 ? '#6d4aff' : '#8a86a3' }}>
            {noteName(m, naming, m % 12 === 0)}
          </span>
        )}
      </button>,
    )
  }

  return (
    <div ref={wrap} className="piano-scroll w-full overflow-x-auto overflow-y-hidden rounded-xl bg-[#1d1b2e] pt-2" style={{ scrollbarWidth: 'thin' }}>
      <div className="relative" style={{ width: totalW, height }}>{keys}</div>
    </div>
  )
})
