import { useState } from 'react'
import { LANGS, setLang, tr, UI, useLang, T4 as t } from '../i18n'
import { niceError, resetPassword, signIn, signUp, startGuest } from '../store/cloud'
import { Piano } from '../components/Piano'
import { APP_NAME } from '../config'

export function LangPicker() {
  const lang = useLang()
  return (
    <div className="flex gap-1">
      {LANGS.map(l => (
        <button key={l.id} type="button" onClick={() => setLang(l.id)} title={l.label}
          className={`rounded-full px-2 py-1 text-lg ${lang === l.id ? 'bg-[#efeaff] ring-2 ring-[#6d4aff]' : 'opacity-60'}`}>{l.flag}</button>
      ))}
    </div>
  )
}

const FEATURES = [
  { icon: '🎤', title: t('Nghe đàn thật', 'Listens to your real piano', 'Hört dein echtes Klavier', 'Poslouchá skutečný klavír'), body: t('Micro nhận nốt bạn đánh trên piano cơ, piano điện hay organ.', 'The mic recognises notes on acoustic, digital pianos and keyboards.', 'Das Mikro erkennt Töne auf Akustik-, Digitalpiano und Keyboard.', 'Mikrofon pozná tóny na akustickém i digitálním klavíru a klávesách.') },
  { icon: '✅', title: t('Sửa lỗi ngay', 'Instant feedback', 'Sofortiges Feedback', 'Okamžitá zpětná vazba'), body: t('Đúng/sai từng nốt, chấm nhịp, sao và % chính xác.', 'Right/wrong per note, timing, stars and accuracy.', 'Richtig/falsch pro Ton, Timing, Sterne und Genauigkeit.', 'Správně/špatně u každého tónu, rytmus, hvězdy a přesnost.') },
  { icon: '🎹', title: t('Đàn MIDI', 'MIDI keyboards', 'MIDI-Keyboards', 'MIDI klávesy'), body: t('Cắm đàn MIDI để nhận nốt chính xác tuyệt đối (Chrome/Edge).', 'Plug in a MIDI keyboard for perfect accuracy (Chrome/Edge).', 'MIDI-Keyboard anschließen für perfekte Erkennung (Chrome/Edge).', 'Připojte MIDI klávesy pro dokonalou přesnost (Chrome/Edge).') },
  { icon: '🔥', title: t('Học mỗi ngày', 'Practise daily', 'Täglich üben', 'Cvičte denně'), body: t('Chuỗi ngày, XP, huy hiệu, mục tiêu phút mỗi ngày.', 'Streaks, XP, badges and a daily minutes goal.', 'Serien, XP, Abzeichen und Tagesziel.', 'Série, XP, odznaky a denní cíl.') },
]

export function Landing({ onAuth }: { onAuth: (m: 'login' | 'signup') => void }) {
  useLang()
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-4">
      <header className="flex items-center justify-between">
        <div className="text-xl font-black">🎹 {APP_NAME}</div>
        <LangPicker />
      </header>
      <section className="mt-8 text-center">
        <h1 className="text-[2rem] font-black leading-tight sm:text-5xl">{tr(UI.appTagline)}</h1>
        <p className="mx-auto mt-3 max-w-xl text-base font-semibold text-[#5b5775]">{tr(UI.heroText)}</p>
        <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
          <button type="button" className="btn-primary w-full text-lg sm:w-auto" onClick={() => onAuth('signup')}>{tr(UI.startFree)}</button>
          <button type="button" className="btn-ghost w-full sm:w-auto" onClick={() => onAuth('login')}>{tr(UI.login)}</button>
        </div>
        <button type="button" className="mt-3 text-sm font-bold text-[#6d4aff] underline" onClick={startGuest}>{tr(UI.tryNoAccount)}</button>
      </section>
      <div className="mt-8"><Piano focus={[60, 72]} height={120} /></div>
      <section className="mt-8 grid gap-3 sm:grid-cols-2">
        {FEATURES.map(f => (
          <div key={f.icon} className="rounded-3xl bg-white p-4 ring-1 ring-black/5">
            <div className="text-2xl">{f.icon}</div>
            <div className="mt-1 font-black">{tr(f.title)}</div>
            <div className="text-sm font-semibold text-[#5b5775]">{tr(f.body)}</div>
          </div>
        ))}
      </section>
      <section className="mt-8 rounded-3xl bg-[#1d1b3a] p-5 text-white">
        <div className="font-black">{tr(UI.plansTitle)}</div>
        <p className="mt-1 text-sm font-semibold text-white/80">✓ {tr(UI.planFree)}</p>
        <p className="text-sm font-semibold text-white/60">⏳ {tr(UI.planPremium)}</p>
      </section>
    </div>
  )
}

export function AuthScreen({ initial, onBack }: { initial: 'login' | 'signup'; onBack: () => void }) {
  useLang()
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initial)
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null); setInfo(null); setBusy(true)
    try {
      if (mode === 'login') await signIn(email.trim(), pw)
      else if (mode === 'signup') {
        if (pw.length < 8) throw new Error('Password should be at least 8')
        const r = await signUp(email.trim(), pw, name.trim())
        if (r.needsConfirm) setInfo(tr(t('Đã gửi email xác nhận. Mở email rồi bấm link để kích hoạt tài khoản.', 'Confirmation email sent. Open it and click the link to activate your account.', 'Bestätigungs-E-Mail gesendet. Öffne sie und klicke auf den Link.', 'Potvrzovací e-mail odeslán. Otevřete jej a klikněte na odkaz.')))
      } else { await resetPassword(email.trim()); setInfo(tr(UI.resetSent)) }
    } catch (x) { setErr(niceError(x)) } finally { setBusy(false) }
  }

  return (
    <div className="mx-auto max-w-sm px-4 pb-10 pt-4">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="text-sm font-bold text-[#6d4aff]">← {tr(UI.back)}</button>
        <LangPicker />
      </div>
      <h1 className="mt-6 text-2xl font-black">{mode === 'signup' ? tr(UI.signup) : mode === 'login' ? tr(UI.login) : tr(UI.forgot)}</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        {mode === 'signup' && <input className="field" placeholder={tr(UI.name)} value={name} onChange={e => setName(e.target.value)} maxLength={60} />}
        <input className="field" type="email" required autoComplete="email" placeholder={tr(UI.email)} value={email} onChange={e => setEmail(e.target.value)} />
        {mode !== 'forgot' && <input className="field" type="password" required minLength={mode === 'signup' ? 8 : 1} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder={tr(UI.password)} value={pw} onChange={e => setPw(e.target.value)} />}
        {err && <p className="text-sm font-bold text-red-600">{err}</p>}
        {info && <p className="text-sm font-bold text-emerald-700">{info}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full">{busy ? '…' : mode === 'signup' ? tr(UI.signup) : mode === 'login' ? tr(UI.login) : tr(UI.next)}</button>
      </form>
      <button type="button" disabled className="mt-3 w-full cursor-not-allowed rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#8a86a3] ring-1 ring-black/10">G&nbsp; {tr(UI.google)}</button>
      <div className="mt-4 space-y-2 text-center text-sm font-bold text-[#6d4aff]">
        {mode !== 'login' && <button type="button" className="block w-full" onClick={() => setMode('login')}>{tr(UI.haveAccount)}</button>}
        {mode !== 'signup' && <button type="button" className="block w-full" onClick={() => setMode('signup')}>{tr(UI.noAccount)}</button>}
        {mode === 'login' && <button type="button" className="block w-full text-[#8a86a3]" onClick={() => setMode('forgot')}>{tr(UI.forgot)}</button>}
      </div>
    </div>
  )
}
