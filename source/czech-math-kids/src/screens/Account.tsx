// Màn hình tài khoản: chào mừng, đăng ký/đăng nhập, gia đình, thêm bé, PIN của bé
import { useState, type FormEvent, type ReactNode } from 'react'
import { GRADES, type Grade } from '../types'
import { entitlements, setState, useStore, type Student } from '../store/progress'
import { addStudent, checkPin, createFamily, importLocal, joinFamily, localHasData, requestPasswordReset, signIn, signUp, viError } from '../store/cloud'
import { CONTACT } from '../config'
import { Btn, Card, Keypad, LangSwitch } from '../components/ui'
import { isCs, tx } from '../i18n'
import { AdultForm } from './Adult'

export const AVATARS = ['🦊', '🐼', '🐰', '🐯', '🦁', '🐸', '🐨', '🦄', '🐙', '🐳']

function Shell({ children }: { children: ReactNode }) {
  return <div className="tone-3 mx-auto max-w-md px-4 pb-12 pt-[max(env(safe-area-inset-top),28px)]">{children}</div>
}
function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink/70">{label}</span>
      <input {...p} className="mt-1 h-12 w-full rounded-xl border-2 border-ink/15 bg-white px-3 text-base focus:border-[var(--c)] focus:outline-none" />
    </label>
  )
}
const Err = ({ m }: { m: string }) => (m ? <p role="alert" className="rounded-xl bg-rose-50 p-3 font-bold text-rose-700">{m}</p> : null)

// ---------- Chào mừng ----------
export function Welcome() {
  const notice = useStore().authNotice
  const [view, setView] = useState<'home' | 'login' | 'signup'>('home')
  if (view !== 'home') return <AuthForm kind={view} onBack={() => setView('home')} onSwitch={() => setView(view === 'login' ? 'signup' : 'login')} />
  return (
    <Shell>
      <div className="mb-4 flex justify-center"><LangSwitch /></div>
      <div className="text-center">
        <img src="./icon.svg" alt="" className="mx-auto size-24 rounded-3xl shadow-lg" />
        <h1 className="mt-4 text-3xl font-black">Czech Kids</h1>
        <p className="mt-1 text-ink/70">{isCs() ? tx("Các môn học lớp 1–9 theo chương trình Séc, song ngữ Séc – Việt cho con và bố mẹ.") : 'Học các môn lớp 1–9 theo chương trình Séc cho con, và học – ôn thi tiếng Séc cho bố mẹ. Song ngữ Séc – Việt.'}</p>
      </div>
      {!isCs() && (
        <div className="mt-5 grid gap-3">
          <div className="flex items-start gap-3 rounded-3xl bg-white p-4 shadow">
            <span className="w-10 shrink-0 text-center text-3xl leading-none">🧒</span>
            <div className="min-w-0"><div className="font-black">Cho các con · lớp 1–9</div>
              <div className="text-[15px] text-ink/75">Toán, tiếng Séc, tự nhiên – xã hội, tiếng Anh, tiếng Đức… theo chương trình trường Séc. Có bài tập, kiểm tra chấm điểm kiểu Séc, ôn thi vào gymnázium / cấp 3, hướng dẫn bằng tiếng Việt cho bố mẹ.</div></div>
          </div>
          <div className="flex items-start gap-3 rounded-3xl bg-white p-4 shadow">
            <span className="w-10 shrink-0 text-center text-3xl leading-none">🇨🇿</span>
            <div className="min-w-0"><div className="font-black">Cho người lớn · tiếng Séc A1–B2</div>
              <div className="text-[15px] text-ink/75">Học từ đầu đến nâng cao, giải thích bằng tiếng Việt. Ôn thi <b>thường trú (A2)</b>, <b>quốc tịch (B1 + reálie)</b> và <b>B2</b> với đề thi thử có giờ. Mỗi ngày từ mới và ôn tập, luyện nghe – viết – nói, luyện phát âm, AI chấm bài và thi nói thử với AI giám khảo.</div></div>
          </div>
        </div>
      )}
      {notice && <p className="mt-4 rounded-2xl bg-amber-100 p-3 text-center font-bold text-amber-900">{notice}</p>}
      <div className="mt-8 grid gap-3">
        <Btn onClick={() => setView('login')}>{tx("Đăng nhập")}</Btn>
        <Btn tone="soft" onClick={() => setView('signup')}>{tx("Tạo tài khoản gia đình")}</Btn>
        <Btn tone="ghost" onClick={() => setState((s) => ({ ...s, mode: 'local' }))}>{tx("Dùng thử trên máy này (không cần tài khoản)")}</Btn>
      </div>
      <Card className="mt-8 text-sm">
        <div className="font-black">{tx("Tài khoản dùng để làm gì?")}</div>
        <ul className="mt-2 grid list-disc gap-1 pl-5 text-ink/80">
          <li>{tx("Bố mẹ đăng nhập bằng email. Các con không cần email – mỗi bé chọn tên mình và nhập mã PIN 4 số.")}</li>
          <li>{tx("Điểm số đồng bộ giữa điện thoại, iPad và máy tính.")}</li>
          <li>{tx("Mỗi gia đình chỉ thấy dữ liệu của nhà mình.")}</li>
          <li>{tx("Mỗi tài khoản gia đình dùng cho 1 bé, lớp 1–5. Thêm bé, mở lớp 6–9 và phần ôn thi gymnázium cần chủ app duyệt (gửi yêu cầu ngay trong app).")}</li>
          {!isCs() && <li>Ngoại ngữ người lớn (Séc, Anh, Đức): mỗi gia đình tối đa 4 người lớn, bài học A1 và A2 miễn phí (thi thử A1 cũng miễn phí); B1–B2, đề thi thử A2–B2 và AI chấm cần chủ app mở.</li>}
          <li>{tx("Người quản lý app có thể xem số liệu học tập (tên gọi, lớp, điểm) để hỗ trợ và cải thiện bài học – không sửa, không chia sẻ cho ai.")}</li>
        </ul>
        <button onClick={() => setState((x) => ({ ...x, overlay: 'privacy' }))} className="mt-3 font-bold text-[var(--cd)] underline">{tx("🔐 Chính sách quyền riêng tư · Ochrana osobních údajů")}</button>
      </Card>
    </Shell>
  )
}

function AuthForm({ kind, onBack, onSwitch }: { kind: 'login' | 'signup'; onBack: () => void; onSwitch: () => void }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [forgot, setForgot] = useState<'' | 'form' | 'sent'>('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setErr('')
    if (kind === 'signup' && pw.length < 8) return setErr(tx('Mật khẩu cần ít nhất 8 ký tự.'))
    if (kind === 'signup' && pw !== pw2) return setErr(tx('Hai lần nhập mật khẩu không khớp.'))
    setBusy(true)
    try {
      if (kind === 'login') await signIn(email.trim(), pw)
      else {
        const r = await signUp(email.trim(), pw)
        if (r.needsConfirm) setSent(true)
        else await signIn(email.trim(), pw)
      }
    } catch (x) { setErr(viError(x)) } finally { setBusy(false) }
  }
  if (forgot)
    return (
      <Shell>
        <button onClick={() => setForgot('')} className="mb-4 font-bold text-ink/60">{tx("‹ Quay lại")}</button>
        <h1 className="text-3xl font-black">{tx("Quên mật khẩu")}</h1>
        {forgot === 'sent' ? (
          <p className="mt-4">{tx("📧 Nếu email")} <b>{email}</b> {tx("có tài khoản, hệ thống đã gửi liên kết đặt lại mật khẩu. Mở email (xem cả mục Spam), bấm liên kết rồi đặt mật khẩu mới.")}</p>
        ) : (
          <form className="mt-6 grid gap-4" onSubmit={async (e) => {
            e.preventDefault(); setErr(''); setBusy(true)
            try { await requestPasswordReset(email); setForgot('sent') } catch (x) { setErr(viError(x)) } finally { setBusy(false) }
          }}>
            <Field label={tx("Email đã đăng ký")} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <Err m={err} />
            <Btn disabled={busy}>{busy ? tx('Đang gửi…') : tx('Gửi liên kết đặt lại mật khẩu')}</Btn>
          </form>
        )}
        <p className="mt-6 text-sm text-ink/70">{tx("Không nhận được email? Liên hệ chủ app để được đặt mật khẩu tạm:")} <a className="font-bold underline" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a> · <a className="font-bold underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
      </Shell>
    )
  if (sent)
    return (
      <Shell>
        <div className="text-center text-6xl">📧</div>
        <h1 className="mt-3 text-center text-2xl font-black">{tx("Kiểm tra hộp thư")}</h1>
        <p className="mt-2 text-center">{tx("Đã gửi email xác nhận tới")} <b>{email}</b>{tx(". Bấm vào liên kết trong email (xem cả mục Spam), rồi quay lại đây đăng nhập.")}</p>
        <Btn className="mt-6 w-full" onClick={onSwitch}>{tx("Đăng nhập")}</Btn>
      </Shell>
    )
  return (
    <Shell>
      <button onClick={onBack} className="mb-4 font-bold text-ink/60">{tx("‹ Quay lại")}</button>
      <h1 className="text-3xl font-black">{kind === 'login' ? tx('Đăng nhập') : tx('Tạo tài khoản gia đình')}</h1>
      <p className="mt-1 text-ink/70">{kind === 'login' ? tx('Dành cho bố mẹ.') : tx('Bố hoặc mẹ tạo một lần. Người còn lại tham gia bằng mã mời.')}</p>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label={tx("Mật khẩu")} type="password" autoComplete={kind === 'login' ? 'current-password' : 'new-password'} required value={pw} onChange={(e) => setPw(e.target.value)} />
        {kind === 'signup' && <Field label={tx("Nhập lại mật khẩu")} type="password" autoComplete="new-password" required value={pw2} onChange={(e) => setPw2(e.target.value)} />}
        <Err m={err} />
        {kind === 'signup' && <p className="text-sm text-ink/70">{tx("Bấm „Tạo tài khoản“ là bạn đồng ý với")} <button type="button" onClick={() => setState((x) => ({ ...x, overlay: 'privacy' }))} className="font-bold underline">{tx("chính sách quyền riêng tư")}</button> {tx("và cho phép lưu dữ liệu học tập của con.")}</p>}
        <Btn disabled={busy}>{busy ? tx('Đang xử lý…') : kind === 'login' ? tx('Đăng nhập') : tx('Tạo tài khoản')}</Btn>
      </form>
      {kind === 'login' && <button type="button" onClick={() => { setErr(''); setForgot('form') }} className="mt-4 w-full text-center font-bold text-ink/70 underline underline-offset-4">{tx("Quên mật khẩu?")}</button>}
      <button onClick={onSwitch} className="mt-5 w-full text-center font-bold text-[var(--cd)] underline underline-offset-4">
        {kind === 'login' ? tx('Chưa có tài khoản? Tạo tài khoản') : tx('Đã có tài khoản? Đăng nhập')}
      </button>
    </Shell>
  )
}

// ---------- Tạo / tham gia gia đình ----------
export function FamilySetup() {
  const s = useStore()
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const run = async (f: () => Promise<void>) => { setErr(''); setBusy(true); try { await f() } catch (x) { setErr(viError(x)) } finally { setBusy(false) } }
  return (
    <Shell>
      <h1 className="text-3xl font-black">{tx("Chào bố mẹ! 👋")}</h1>
      <p className="mt-1 text-ink/70">{tx("Đăng nhập:")} {s.email}</p>
      <Card className="mt-6">
        <div className="text-lg font-black">{tx("🏠 Tạo gia đình mới")}</div>
        <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) void run(() => createFamily(name.trim())) }} className="mt-3 grid gap-3">
          <Field label={tx("Tên gia đình (ví dụ: Nhà Nguyễn)")} required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
          <Btn disabled={busy}>{tx("Tạo gia đình")}</Btn>
        </form>
      </Card>
      <Card className="mt-4">
        <div className="text-lg font-black">{tx("🔑 Tham gia gia đình đã có")}</div>
        <p className="mt-1 text-sm text-ink/70">{tx("Dành cho bố/mẹ thứ hai: nhập mã mời 6 ký tự (xem trong Cài đặt của người đã tạo).")}</p>
        <form onSubmit={(e) => { e.preventDefault(); if (code.trim()) void run(() => joinFamily(code)) }} className="mt-3 grid gap-3">
          <Field label={tx("Mã mời")} required maxLength={6} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} className="uppercase tracking-widest" />
          <Btn tone="soft" disabled={busy}>Tham gia</Btn>
        </form>
      </Card>
      <div className="mt-4"><Err m={err} /></div>
    </Shell>
  )
}

// ---------- Thêm bé ----------
export function StudentForm({ onDone, submitLabel = tx('Thêm bé') }: { onDone?: () => void; submitLabel?: string }) {
  const upper = entitlements(useStore()).upper
  const [name, setName] = useState('')
  const [grade, setGrade] = useState<Grade>(1)
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr('')
    if (pin && !/^\d{4}$/.test(pin)) return setErr(tx('Mã PIN phải gồm đúng 4 chữ số (hoặc để trống).'))
    setBusy(true)
    try { await addStudent(name.trim(), grade, avatar, pin); setName(''); setPin(''); onDone?.() } catch (x) { setErr(viError(x)) } finally { setBusy(false) }
  }
  return (
    <form onSubmit={submit} className="grid gap-3">
      <Field label={tx("Tên của bé (tên gọi ở nhà là đủ)")} required maxLength={30} value={name} onChange={(e) => setName(e.target.value)} />
      <div>
        <div className="text-sm font-bold text-ink/70">{tx("Lớp")}</div>
        <div className="mt-1 grid grid-cols-5 gap-2">
          {GRADES.map((g) => (
            <button type="button" key={g} onClick={() => (g > 5 && !upper ? setErr(tx('Lớp 6–9 đang khóa – cần chủ app duyệt (xem mục Liên hệ trong Cài đặt).')) : setGrade(g))}
              className={`h-11 flex-1 rounded-xl font-black ${grade === g ? 'bg-[var(--c)] text-white' : 'bg-[var(--cl)]'} ${g > 5 && !upper ? 'opacity-50' : ''}`}>{g > 5 && !upper ? `🔒${g}` : g}</button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-sm font-bold text-ink/70">{tx("Hình đại diện")}</div>
        <div className="mt-1 flex flex-wrap gap-1">
          {AVATARS.map((a) => <button type="button" key={a} onClick={() => setAvatar(a)} className={`size-11 rounded-xl text-2xl ${avatar === a ? 'bg-[var(--cl)] ring-2 ring-[var(--c)]' : ''}`}>{a}</button>)}
        </div>
      </div>
      <Field label={tx("Mã PIN 4 số của bé (để trống nếu không cần)")} inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
      <Err m={err} />
      <Btn disabled={busy}>{busy ? tx('Đang lưu…') : submitLabel}</Btn>
    </form>
  )
}

export function KidsSetup() {
  const s = useStore()
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const canImport = localHasData()
  return (
    <Shell>
      <h1 className="text-3xl font-black">{tx("Thêm các con")}</h1>
      <p className="mt-1 text-ink/70">{tx("Gia đình:")} <b>{s.family?.name}</b></p>
      {canImport && (
        <Card className="mt-6 border-2 border-[var(--c)]">
          <div className="font-black">{tx("📲 Chuyển dữ liệu trên máy này lên tài khoản")}</div>
          <p className="mt-1 text-sm">{tx("Máy này đã có hồ sơ và điểm của các con từ lúc dùng thử. Chuyển hết lên tài khoản để không mất.")}</p>
          <Btn className="mt-3 w-full" disabled={busy} onClick={async () => { setBusy(true); setErr(''); try { await importLocal() } catch (x) { setErr(viError(x)) } finally { setBusy(false) } }}>
            {busy ? tx('Đang chuyển…') : tx('Chuyển dữ liệu lên')}
          </Btn>
          <div className="mt-2"><Err m={err} /></div>
        </Card>
      )}
      <Card className="mt-4">
        <StudentForm />
      </Card>
      {!isCs() && <Card className="tone-0 mt-4"><p className="mb-3 text-ink/70">{tx('Chỉ muốn học tiếng Séc cho người lớn? Thêm hồ sơ người học ở đây:')}</p><AdultForm /></Card>}
    </Shell>
  )
}

// ---------- Bé nhập PIN ----------
export function KidPin({ student, onOk, onCancel }: { student: Student; onOk: () => void; onCancel: () => void }) {
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const key = async (k: string) => {
    if (busy) return
    if (k === '⌫') return setPin((p) => p.slice(0, -1))
    const p = (pin + k).slice(0, 4)
    setPin(p)
    if (p.length < 4) return
    setBusy(true)
    try {
      if (await checkPin(student.id, p)) onOk()
      else { setErr(tx('Sai mã rồi, thử lại nhé! · Špatný kód, zkus to znovu.')); setPin('') }
    } catch (x) { setErr(viError(x)); setPin('') } finally { setBusy(false) }
  }
  return (
    <div className={`tone-${student.grade} mx-auto max-w-sm px-4 py-10 text-center`}>
      <div className="mx-auto grid size-24 place-items-center rounded-full bg-[var(--cl)] text-6xl">{student.avatar}</div>
      <h1 className="mt-3 text-2xl font-black">Ahoj, {student.name}!</h1>
      <p className="text-ink/70">{tx("Zadej svůj PIN · Nhập mã PIN của con")}</p>
      <div className="my-6 flex justify-center gap-3">
        {[0, 1, 2, 3].map((k) => <span key={k} className={`size-5 rounded-full ${k < pin.length ? 'bg-ink' : 'bg-ink/15'}`} />)}
      </div>
      {err && <p className="mb-4 font-bold text-rose-600">{err}</p>}
      <Keypad onKey={(k) => void key(k)} />
      <button onClick={onCancel} className="mt-6 font-bold text-ink/60 underline underline-offset-4">{tx("Zpět · Quay lại")}</button>
    </div>
  )
}
