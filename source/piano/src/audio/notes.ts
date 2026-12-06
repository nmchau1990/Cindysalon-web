// Nốt nhạc: số MIDI ↔ tên ↔ tần số. A4 = MIDI 69 = 440 Hz. Piano 88 phím: A0 (21) → C8 (108).
export const LOWEST = 21
export const HIGHEST = 108
export const MIDDLE_C = 60

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
// Tên solfège kiểu Việt / Pháp (Đô Rê Mi…)
const SOLFEGE = ['Đô', 'Đô#', 'Rê', 'Rê#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si']
// Tên kiểu Đức / Séc: B = Si giáng, H = Si
const GERMAN = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H']

export type NoteNaming = 'letter' | 'solfege' | 'german'

export const isBlack = (midi: number) => [1, 3, 6, 8, 10].includes(((midi % 12) + 12) % 12)
export const octaveOf = (midi: number) => Math.floor(midi / 12) - 1
export const pc = (midi: number) => ((midi % 12) + 12) % 12

export function noteName(midi: number, naming: NoteNaming = 'letter', withOctave = false): string {
  const table = naming === 'solfege' ? SOLFEGE : naming === 'german' ? GERMAN : SHARP
  return table[pc(midi)] + (withOctave ? String(octaveOf(midi)) : '')
}

/** 'C4', 'F#3', 'Bb2' → số MIDI */
export function parseNote(s: string): number {
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(s.trim())
  if (!m) throw new Error('Bad note: ' + s)
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1].toUpperCase() as 'C']
  const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0
  return (Number(m[3]) + 1) * 12 + base + acc
}

export const midiToFreq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)
export const freqToMidiFloat = (f: number) => 69 + 12 * Math.log2(f / 440)
