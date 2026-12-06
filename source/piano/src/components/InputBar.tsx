// Thanh chọn cách nhập nốt: micro (đàn thật), MIDI, màn hình. Trạng thái dùng chung toàn app.
import { useEffect, useState, useSyncExternalStore } from 'react'
import { onMicLevel, onNote, setMicSensitivity, startMic, startMidi, stopMic, type MicState, type MidiState, type NoteSource } from '../audio/engine'
import { noteName } from '../audio/notes'
import { tr, UI, V } from '../i18n'
import { getState } from '../store/progress'
import { applyDevice, getDevice } from '../store/device'

let mic: MicState = 'off' as MicState
let midi: { state: MidiState | 'off'; names: string[] } = { state: 'off', names: [] }
let lastSource: NoteSource | null = null
const subs = new Set<() => void>()
let snap: { mic: MicState; midi: typeof midi; lastSource: NoteSource | null } = { mic, midi, lastSource }
const notify = () => { snap = { mic, midi, lastSource }; subs.forEach(f => f()) }
export const useInputs = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => snap, () => snap)
onNote(e => { if (e.source !== lastSource) { lastSource = e.source; notify() } })

export async function toggleMic() {
  if (mic === 'on') { stopMic(); mic = 'off'; notify(); return }
  mic = 'starting'; notify()
  if (getDevice().threshold != null) applyDevice(); else setMicSensitivity(getState().settings.sensitivity)
  mic = await startMic()
  notify()
}
export async function connectMidi() {
  const s = await startMidi((st, names) => { midi = { state: st, names }; notify() })
  if (s === 'unsupported' || s === 'denied') { midi = { state: s, names: [] }; notify() }
}

export function InputBar({ compact = false }: { compact?: boolean }) {
  const { mic, midi } = useInputs()
  const [level, setLevel] = useState(0)
  const [heard, setHeard] = useState<string | null>(null)
  const naming = getState().settings.naming

  useEffect(() => {
    if (mic !== 'on') return
    onMicLevel(l => setLevel(Math.min(1, l * 12)))
    return () => onMicLevel(null)
  }, [mic])
  useEffect(() => onNote(e => { if (e.source === 'mic' || e.source === 'midi') setHeard(noteName(e.midi, naming, true)) }), [naming])

  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => { void toggleMic() }}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold transition ${mic === 'on' ? 'bg-emerald-500 text-white' : 'bg-[#efeaff] text-[#4b2fd6]'}`}
        >
          <span>🎤</span>
          {mic === 'on' ? tr(UI.micOn) : mic === 'starting' ? '…' : tr(UI.micOff)}
          {mic === 'on' && (
            <span className="ml-1 inline-block h-2 w-14 overflow-hidden rounded-full bg-white/40">
              <span className="block h-full bg-white transition-[width] duration-75" style={{ width: `${level * 100}%` }} />
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => { void connectMidi() }}
          className={`rounded-full px-4 py-2 text-sm font-extrabold ${midi.state === 'connected' ? 'bg-emerald-500 text-white' : 'bg-[#efeaff] text-[#4b2fd6]'}`}
        >
          🎹 {midi.state === 'connected' ? tr(UI.midiConnected, midi.names.join(', ')) : tr(UI.connectMidi)}
        </button>
        {heard && <span className="ml-auto rounded-full bg-[#f4f2fb] px-3 py-1.5 text-sm font-bold text-[#5b5775]">{tr(UI.heard)}: <b className="text-[#1d1b3a]">{heard}</b></span>}
      </div>
      {mic === 'denied' && <p className="mt-2 text-sm font-semibold text-red-600">{tr(UI.micDenied)}</p>}
      {(mic === 'unsupported' || mic === 'error') && <p className="mt-2 text-sm font-semibold text-red-600">{tr(UI.micUnsupported)}</p>}
      {(midi.state === 'unsupported' || midi.state === 'denied') && <p className="mt-2 text-sm font-semibold text-amber-700">{tr(UI.midiUnsupported)}</p>}
      {midi.state === 'no-device' && <p className="mt-2 text-sm font-semibold text-amber-700">{tr(UI.midiNone)}</p>}
      {!compact && <p className="mt-2 text-xs font-semibold text-[#8a86a3]">{mic === 'on' ? '🎹 ' + tr(V('Đánh trên đàn thật – app đang nghe. ', 'Hraj na skutečný klavír – aplikace poslouchá. ')) + tr(UI.micTip) : tr(UI.screenKeys)}</p>}
    </div>
  )
}
