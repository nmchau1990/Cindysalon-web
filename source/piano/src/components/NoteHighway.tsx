// "Nốt chạy" kiểu Yousician/Synthesia: các thanh nốt màu trôi về vạch đánh. Bé đánh khi nốt chạm vạch.
import { useMemo } from 'react'
import type { NoteItem } from '../content/types'
import { noteName, type NoteNaming } from '../audio/notes'
import { noteColor } from './kid'
import type { NoteState } from './Staff'

interface Props { notes: NoteItem[]; beat: number | null; states: NoteState[]; naming: NoteNaming; colors: boolean }
const PX = 62 // px mỗi phách
const HIT_X = 70
const H = 150

export function NoteHighway({ notes, beat, states, naming, colors }: Props) {
  const rows = useMemo(() => [...new Set(notes.map(n => n.midi))].sort((a, b) => b - a), [notes])
  const starts = useMemo(() => { let t = 0; return notes.map(n => { const s = t; t += n.beats; return s }) }, [notes])
  const rowH = Math.min(28, (H - 16) / Math.max(1, rows.length))
  const b = beat ?? -1.5
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#1d1b3a]" style={{ height: H }} aria-label="note highway">
      {rows.map((m, i) => <div key={m} className="absolute left-0 right-0 border-t border-white/5" style={{ top: 8 + i * rowH + rowH / 2 }} />)}
      <div className="absolute bottom-0 top-0 w-1 rounded bg-white/80 shadow-[0_0_12px_#fff]" style={{ left: HIT_X }} />
      {notes.map((n, i) => {
        const x = HIT_X + (starts[i] - b) * PX
        const w = Math.max(18, n.beats * PX - 6)
        if (x > 2000 || x + w < -40) return null
        const st = states[i]
        const c = colors ? noteColor(n.midi) : '#8b74ff'
        const y = 8 + rows.indexOf(n.midi) * rowH
        return (
          <div key={i} className="absolute flex items-center overflow-hidden rounded-lg pl-1.5 text-[12px] font-black text-white"
            style={{ transform: `translateX(${x}px)`, top: y + 2, width: w, height: rowH - 4, background: st === 'bad' ? '#ef444455' : c, opacity: st === 'ok' ? 0.35 : 1, boxShadow: st === 'ok' ? '0 0 14px #22c55e' : undefined, outline: st === 'ok' ? '2px solid #22c55e' : undefined }}>
            {n.label ?? noteName(n.midi, naming, false)}
          </div>
        )
      })}
    </div>
  )
}
