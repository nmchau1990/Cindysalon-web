// Cài đặt đàn lần đầu trên máy này (giống Simply Piano): chọn loại đàn → đo tiếng ồn → dò lệch tông → thử nốt.
import { useEffect, useRef, useState } from 'react'
import { onNote, onRawPitch, setTuning } from '../audio/engine'
import { noteName } from '../audio/notes'
import { tr, useLang, V } from '../i18n'
import { centsFromSamples, setDevice, thresholdFromNoise, useDevice, type InputKind } from '../store/device'
import { connectMidi, toggleMic, useInputs } from '../components/InputBar'
import { Mascot } from '../components/kid'
import { go } from '../components/ui'
import { useStore } from '../store/progress'

type Step = 'pick' | 'noise' | 'tune' | 'try' | 'midi'

export function Setup() {
  useLang()
  const dev = useDevice()
  const { mic, midi } = useInputs()
  const { settings } = useStore()
  const [step, setStep] = useState<Step>('pick')
  const [noiseLeft, setNoiseLeft] = useState(3)
  const [tune, setTune] = useState<number | null | 'fail'>(null)
  const [heard, setHeard] = useState<number[]>([])
  const samples = useRef<number[]>([])
  const levels = useRef<number[]>([])

  const pick = async (k: InputKind) => {
    setDevice({ input: k })
    if (k === 'mic') {
      if (mic !== 'on') await toggleMic()
      setStep('noise')
    } else if (k === 'midi') { await connectMidi(); setStep('midi') }
    else finish()
  }
  const finish = () => { setDevice({ setupAt: new Date().toISOString() }); go('') }

  // 1) đo tiếng ồn phòng trong 3 giây
  useEffect(() => {
    if (step !== 'noise' || mic !== 'on') return
    levels.current = []
    onRawPitch((_m, rms) => { levels.current.push(rms) })
    let left = 3
    setNoiseLeft(3)
    const id = window.setInterval(() => {
      left--; setNoiseLeft(left)
      if (left <= 0) {
        clearInterval(id)
        const sorted = levels.current.slice().sort((a, b) => a - b)
        const noise = sorted[Math.floor(sorted.length * 0.5)] ?? 0.002
        setDevice({ threshold: thresholdFromNoise(noise) })
        setStep('tune')
      }
    }, 1000)
    return () => { clearInterval(id); onRawPitch(null) }
  }, [step, mic])

  // 2) dò lệch tông: bé đánh Đô giữa vài lần
  useEffect(() => {
    if (step !== 'tune') return
    samples.current = []
    setTune(null)
    setTuning(0)
    onRawPitch(m => {
      if (m == null) return
      samples.current.push(m)
      if (samples.current.length >= 25) {
        const c = centsFromSamples(samples.current)
        if (c != null) { onRawPitch(null); setTune(c); setDevice({ tuneCents: Math.abs(c) >= 10 ? c : 0 }) }
        else if (samples.current.length > 300) { onRawPitch(null); setTune('fail') }
      }
    })
    return () => onRawPitch(null)
  }, [step])

  // 3) thử đánh tự do
  useEffect(() => {
    if (step !== 'try' && step !== 'midi') return
    return onNote(e => { if (e.source === 'mic' || e.source === 'midi') setHeard(h => [...h.slice(-11), e.midi]) })
  }, [step])

  const Card = ({ icon, title, sub, k }: { icon: string; title: string; sub: string; k: InputKind }) => (
    <button type="button" onClick={() => { void pick(k) }} className={`flex w-full items-center gap-3 rounded-3xl bg-white p-4 text-left ring-2 active:scale-[.98] ${dev.input === k ? 'ring-[#6d4aff]' : 'ring-black/5'}`}>
      <span className="text-4xl">{icon}</span>
      <span><span className="block text-lg font-black">{title}</span><span className="block text-sm font-semibold text-[#5b5775]">{sub}</span></span>
    </button>
  )

  return (
    <div className="mx-auto max-w-md space-y-4 px-1 pb-10">
      <h1 className="text-2xl font-black">🎹 {tr(V('Cài đặt đàn', 'Nastavení klavíru'))}</h1>
      {step === 'pick' && <>
        <Mascot text={tr(V('Bé chơi trên đàn nào?', 'Na jaký nástroj hraješ?'))} />
        <Card k="mic" icon="🎹" title={tr(V('Đàn piano ở nhà (nghe bằng micro)', 'Klavír doma (přes mikrofon)'))} sub={tr(V('Piano cơ, piano điện, organ – đặt máy lên giá nhạc cạnh đàn.', 'Akustický, digitální klavír i keyboard – zařízení polož na pultík.'))} />
        <Card k="midi" icon="🔌" title={tr(V('Piano điện cắm dây USB / Bluetooth (MIDI)', 'Digitální klavír přes USB / Bluetooth (MIDI)'))} sub={tr(V('Chính xác nhất. Chỉ chạy trên Chrome/Edge (máy tính, Android), không chạy trên iPhone/iPad.', 'Nejpřesnější. Jen Chrome/Edge (počítač, Android), ne iPhone/iPad.'))} />
        <Card k="screen" icon="📱" title={tr(V('Chưa có đàn – bấm trên màn hình', 'Bez klavíru – klávesy na obrazovce'))} sub={tr(V('Dùng tạm khi đi xa.', 'Na cesty.'))} />
      </>}

      {step === 'noise' && <>
        <Mascot text={tr(V('Suỵt! Giữ yên lặng 3 giây để mèo Klavi nghe tiếng ồn trong phòng nhé.', 'Pst! 3 sekundy ticho – Klavi poslouchá hluk v místnosti.'))} />
        {mic === 'denied' && <p className="font-bold text-red-600">{tr(V('Máy đang chặn micro. Vào Cài đặt của máy → trình duyệt → cho phép Micro, rồi tải lại trang.', 'Mikrofon je zablokovaný. Povolte ho v nastavení prohlížeče a obnovte stránku.'))}</p>}
        <div className="text-center text-6xl font-black text-[#6d4aff]">{mic === 'on' ? noiseLeft : '…'}</div>
      </>}

      {step === 'tune' && <>
        <Mascot text={tr(V('Giờ đánh nốt ĐÔ GIỮA (C4) – phím trắng bên trái 2 phím đen, ở giữa đàn. Đánh 3–4 lần, giữ phím cho vang.', 'Teď zahraj STŘEDNÍ C (C4) – bílá klávesa vlevo od dvou černých uprostřed klavíru. 3–4×, nech ji znít.'))} />
        {tune === null && <div className="text-center text-5xl">👂</div>}
        {typeof tune === 'number' && (
          <div className={`rounded-2xl p-4 font-bold ${Math.abs(tune) < 10 ? 'bg-emerald-50 text-emerald-800' : Math.abs(tune) < 50 ? 'bg-amber-50 text-amber-800' : 'bg-red-50 text-red-800'}`}>
            {Math.abs(tune) < 10 ? tr(V('✅ Đàn chuẩn tông. Tuyệt!', '✅ Klavír je naladěný. Super!'))
              : tr(V('Đàn đang lệch {0} cent ({1} chuẩn). App đã tự bù để nghe đúng.' + (Math.abs(tune) >= 30 ? ' Nên gọi thợ lên dây đàn để bé tập tai cho chuẩn.' : ''), 'Klavír je rozladěný o {0} centů ({2}). Aplikace to vyrovná.' + (Math.abs(tune) >= 30 ? ' Doporučujeme ladiče, aby si dítě zvykalo na správné tóny.' : '')), Math.abs(tune), tune > 0 ? 'cao hơn' : 'thấp hơn', tune > 0 ? 'výš' : 'níž')}
          </div>
        )}
        {tune === 'fail' && <p className="font-bold text-amber-700">{tr(V('Chưa nghe rõ Đô giữa. Đặt máy gần đàn hơn rồi thử lại, hoặc bỏ qua.', 'Střední C jsem neslyšel. Dej zařízení blíž a zkus znovu, nebo přeskoč.'))}</p>}
        <div className="flex gap-2">
          {tune === 'fail' && <button type="button" className="btn-ghost flex-1" onClick={() => { setStep('noise'); window.setTimeout(() => setStep('tune'), 0) }}>↺</button>}
          <button type="button" className="btn-primary flex-1" onClick={() => setStep('try')}>{tune === null ? tr(V('Bỏ qua', 'Přeskočit')) : tr(V('Tiếp →', 'Dále →'))}</button>
        </div>
      </>}

      {(step === 'try' || step === 'midi') && <>
        <Mascot text={step === 'midi' && midi.state !== 'connected' ? tr(V('Cắm đàn vào máy rồi bấm "Kết nối".', 'Připoj klavír a stiskni „Připojit“.')) : tr(V('Đánh thử vài nốt bất kỳ – app sẽ hiện tên nốt bên dưới.', 'Zahraj pár tónů – uvidíš jejich jména.'))} />
        {step === 'midi' && midi.state === 'connected' && <p className="rounded-2xl bg-emerald-50 p-3 font-bold text-emerald-800">✅ {tr(V('Đã nối: {0}', 'Připojeno: {0}'), midi.names.join(', '))}</p>}
        {step === 'midi' && midi.state !== 'connected' && <button type="button" className="btn-ghost w-full" onClick={() => { void connectMidi() }}>🔌 {tr(V('Kết nối', 'Připojit'))}</button>}
        {(midi.state === 'unsupported' || midi.state === 'denied') && step === 'midi' && <p className="text-sm font-bold text-amber-700">{tr(V('Trình duyệt này không có MIDI. Quay lại chọn "Đàn piano ở nhà (micro)".', 'Tento prohlížeč MIDI nemá. Vyber „Klavír doma (mikrofon)“.'))}</p>}
        <div className="flex min-h-16 flex-wrap justify-center gap-1.5 rounded-2xl bg-white p-3 ring-1 ring-black/5">
          {heard.map((m, i) => <span key={i} className="rounded-xl bg-[#efeaff] px-3 py-1.5 text-lg font-black text-[#4b2fd6]">{noteName(m, settings.naming, true)}</span>)}
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn-ghost flex-1" onClick={() => setStep('pick')}>← {tr(V('Chọn lại', 'Změnit'))}</button>
          <button type="button" className="btn-primary flex-1" onClick={finish}>{tr(V('Xong – học thôi!', 'Hotovo – jdeme hrát!'))}</button>
        </div>
      </>}
    </div>
  )
}
