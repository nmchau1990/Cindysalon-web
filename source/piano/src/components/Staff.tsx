// Khuông nhạc SVG đơn giản: khóa Sol / khóa Fa, nốt tròn/trắng/đen/móc đơn, dòng kẻ phụ, con trỏ.
import { useEffect, useRef } from 'react'
import type { NoteItem } from '../content/types'
import { isBlack, pc } from '../audio/notes'

const DIA = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6]
const diatonic = (midi: number) => (Math.floor(midi / 12) - 1) * 7 + DIA[pc(midi)]
const BOTTOM = { treble: diatonic(64) /* E4 */, bass: diatonic(43) /* G2 */ }

export type NoteState = 'ok' | 'bad' | 'current' | null
interface Props {
  notes: NoteItem[]
  clef?: 'treble' | 'bass'
  states?: NoteState[]
  /** vị trí con trỏ tính theo phách (chế độ theo nhịp) */
  cursorBeat?: number | null
  compact?: boolean
}

const SP = 10 // khoảng cách giữa 2 dòng kẻ
export function Staff({ notes, clef = 'treble', states = [], cursorBeat = null, compact }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const top = 34
  const bottomY = top + 4 * SP
  const x0 = 58
  const unit = compact ? 30 : 34 // px mỗi phách
  const xs: number[] = []
  let x = x0
  for (const n of notes) { xs.push(x); x += Math.max(22, unit * Math.sqrt(n.beats) * (n.beats >= 2 ? 1.15 : 1)) }
  const width = x + 20
  const beatX = (b: number) => {
    // nội suy vị trí x theo phách
    let acc = 0
    for (let i = 0; i < notes.length; i++) {
      if (b <= acc + notes[i].beats) return xs[i] + ((b - acc) / notes[i].beats) * ((xs[i + 1] ?? xs[i] + 30) - xs[i])
      acc += notes[i].beats
    }
    return width - 10
  }
  const cur = states.findIndex(s => s === 'current')
  const focusX = cursorBeat != null ? beatX(cursorBeat) : cur >= 0 ? xs[cur] : 0

  useEffect(() => {
    const el = box.current
    if (el && focusX) el.scrollTo({ left: Math.max(0, focusX - el.clientWidth / 3), behavior: cursorBeat != null ? 'auto' : 'smooth' })
  }, [focusX, cursorBeat])

  const yOf = (midi: number, flat = false) => bottomY - (diatonic(midi) + (flat && isBlack(midi) ? 1 : 0) - BOTTOM[clef]) * (SP / 2)
  const H = 112

  return (
    <div ref={box} className="w-full overflow-x-auto rounded-xl bg-white ring-1 ring-black/5">
      <svg width={Math.max(width, 280)} height={H} role="img" aria-label="staff">
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={8} x2={Math.max(width, 280) - 8} y1={top + i * SP} y2={top + i * SP} stroke="#9a96b3" strokeWidth={1} />)}
        <text x={12} y={clef === 'treble' ? bottomY + 6 : top + 22} fontSize={clef === 'treble' ? 52 : 34} fill="#1d1b3a" fontFamily="'Noto Music','Apple Symbols','Segoe UI Symbol',serif">{clef === 'treble' ? '𝄞' : '𝄢'}</text>
        {cursorBeat != null && <line x1={beatX(cursorBeat)} x2={beatX(cursorBeat)} y1={8} y2={H - 8} stroke="#6d4aff" strokeWidth={3} strokeLinecap="round" opacity={0.75} />}
        {notes.map((n, i) => {
          const y = yOf(n.midi, n.flat)
          const cx = xs[i]
          const st = states[i]
          const color = st === 'ok' ? '#16a34a' : st === 'bad' ? '#ef4444' : st === 'current' ? '#6d4aff' : '#1d1b3a'
          const hollow = n.beats >= 2
          const stem = n.beats < 4
          const up = y > top + 2 * SP
          const ledgers: number[] = []
          for (let ly = bottomY + SP; ly <= y + 0.1; ly += SP) ledgers.push(ly)
          for (let ly = top - SP; ly >= y - 0.1; ly -= SP) ledgers.push(ly)
          const dotted = n.beats === 1.5 || n.beats === 3
          return (
            <g key={i}>
              {st === 'current' && <rect x={cx - 13} y={6} width={26} height={H - 12} rx={8} fill="#6d4aff" opacity={0.08} />}
              {ledgers.map(ly => <line key={ly} x1={cx - 11} x2={cx + 11} y1={ly} y2={ly} stroke="#9a96b3" />)}
              {isBlack(n.midi) && <text x={cx - 20} y={y + 5} fontSize={15} fill={color}>{n.flat ? '♭' : '♯'}</text>}
              {(n.chord ?? [n.midi]).map(cm => { const yy = yOf(cm, n.flat && cm === n.midi); const lg: number[] = []; for (let ly = bottomY + SP; ly <= yy + 0.1; ly += SP) lg.push(ly); for (let ly = top - SP; ly >= yy - 0.1; ly -= SP) lg.push(ly); return (
                <g key={cm}>
                  {cm !== n.midi && lg.map(ly => <line key={ly} x1={cx - 11} x2={cx + 11} y1={ly} y2={ly} stroke="#9a96b3" />)}
                  {cm !== n.midi && isBlack(cm) && <text x={cx - 20} y={yy + 5} fontSize={15} fill={color}>♯</text>}
                  <ellipse cx={cx} cy={yy} rx={6.6} ry={4.8} transform={`rotate(-20 ${cx} ${yy})`} fill={hollow ? '#fff' : color} stroke={color} strokeWidth={hollow ? 2 : 1} />
                </g>) })}
              {n.label && <text x={cx} y={14} fontSize={12} fontWeight={900} textAnchor="middle" fill={color}>{n.label}</text>}
              {stem && <line x1={up ? cx + 6 : cx - 6} x2={up ? cx + 6 : cx - 6} y1={y} y2={up ? y - 32 : y + 32} stroke={color} strokeWidth={1.6} />}
              {n.beats === 0.5 && <path d={up ? `M${cx + 6},${y - 32} q 9,8 7,20` : `M${cx - 6},${y + 32} q 9,-8 7,-20`} fill="none" stroke={color} strokeWidth={2} />}
              {dotted && <circle cx={cx + 11} cy={y - (Math.round((y - top) / (SP / 2)) % 2 === 0 ? 4 : 0)} r={2} fill={color} />}
              {n.finger && <text x={cx} y={H - 6} fontSize={11} fontWeight={800} textAnchor="middle" fill="#8a86a3">{n.finger}</text>}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
