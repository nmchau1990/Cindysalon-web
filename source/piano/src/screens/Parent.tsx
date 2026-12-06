// Chọn bé + khu bố mẹ (có cổng phụ huynh kiểu app trẻ em: giải phép nhân).
import { useEffect, useState } from 'react'
import { COURSES } from '../content/courses'
import { LANGS, tr, UI, useLang, V, type Lang } from '../i18n'
import { dayKey, lastNDays, levelOf, readState, useProfiles, type Profile } from '../store/progress'
import { addProfile, deleteProfile, familyOverview, niceError, openProfile, signOut, updateChildSettings, updateProfile, useAuth, type ChildOverview } from '../store/cloud'
import { Card, go } from '../components/ui'
import { Mascot } from '../components/kid'
import { noteName } from '../audio/notes'
import { itemTitle } from './Kid'
import { LangPicker } from './Auth'
import { APP_NAME, VERSION } from '../config'

export const AVATARS = ['🐱', '🐶', '🐰', '🦊', '🐼', '🐨', '🦁', '🐸', '🦄', '🐧', '🐢', '🐬']

// ---------------- chọn bé ----------------
export function ProfilePicker() {
  useLang()
  const { profiles } = useProfiles()
  const [adding, setAdding] = useState(profiles.length === 0)
  if (adding) return <ChildForm onDone={p => { setAdding(false); if (p) void openProfile(p.id) }} first={profiles.length === 0} />
  return (
    <div className="mx-auto max-w-md space-y-5 px-4 pt-6">
      <div className="flex items-center justify-between"><div className="text-xl font-black">🎹 {APP_NAME}</div><LangPicker /></div>
      <Mascot text={tr(V('Ai chơi đàn hôm nay?', 'Kdo dnes hraje?'))} />
      <div className="grid grid-cols-2 gap-3">
        {profiles.map(p => (
          <button key={p.id} type="button" onClick={() => { void openProfile(p.id) }} className="flex flex-col items-center gap-2 rounded-3xl bg-white p-4 shadow-[0_4px_0_rgba(29,27,58,.08)] ring-1 ring-black/5 active:scale-95">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-[#ffe7b3] text-5xl">{p.avatar}</span>
            <span className="text-lg font-black">{p.name}</span>
            <span className="text-xs font-bold text-[#8a86a3]">⭐ {readState(p.id).xp} · {LANGS.find(l => l.id === p.lang)?.flag}</span>
          </button>
        ))}
      </div>
      <button type="button" className="btn-ghost w-full" onClick={() => go('parent')}>👨‍👩‍👧 {tr(V('Bố mẹ (thêm bé, xem tiến độ)', 'Rodiče (přidat dítě, pokrok)'))}</button>
    </div>
  )
}

export function ChildForm({ onDone, edit, first }: { onDone: (p: Profile | null) => void; edit?: Profile; first?: boolean }) {
  useLang()
  const [name, setName] = useState(edit?.name ?? '')
  const [avatar, setAvatar] = useState(edit?.avatar ?? AVATARS[0])
  const [lang, setLangV] = useState<Lang>(edit?.lang ?? 'cs')
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const save = async () => {
    if (!name.trim()) return
    setBusy(true); setErr(null)
    try {
      if (edit) { await updateProfile({ ...edit, name: name.trim(), avatar, lang }); onDone(edit) }
      else {
        const p = await addProfile(name.trim(), avatar, lang)
        // tên nốt mặc định: bé học ở Séc → C D E … H; tiếng Việt → Đô Rê Mi
        await updateChildSettings(p.id, { naming: lang === 'cs' ? 'german' : 'solfege' })
        onDone(p)
      }
    } catch (e) { setErr(niceError(e)) } finally { setBusy(false) }
  }
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 pt-6">
      <h1 className="text-2xl font-black">{edit ? tr(V('Sửa hồ sơ', 'Upravit profil')) : first ? tr(V('Tạo hồ sơ cho bé', 'Vytvořit profil dítěte')) : tr(V('Thêm bé', 'Přidat dítě'))}</h1>
      <input className="field text-lg" placeholder={tr(V('Tên bé', 'Jméno dítěte'))} value={name} maxLength={30} onChange={e => setName(e.target.value)} />
      <div className="grid grid-cols-6 gap-2">
        {AVATARS.map(a => <button key={a} type="button" onClick={() => setAvatar(a)} className={`grid aspect-square place-items-center rounded-2xl text-3xl ${avatar === a ? 'bg-[#efeaff] ring-2 ring-[#6d4aff]' : 'bg-white ring-1 ring-black/5'}`}>{a}</button>)}
      </div>
      <div>
        <div className="mb-1 text-sm font-bold">{tr(V('Ngôn ngữ của bé trong app', 'Jazyk aplikace pro dítě'))}</div>
        <div className="flex gap-2">{LANGS.map(l => <button key={l.id} type="button" onClick={() => setLangV(l.id)} className={`flex-1 rounded-2xl px-3 py-3 font-black ${lang === l.id ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{l.flag} {l.label}</button>)}</div>
      </div>
      {err && <p className="text-sm font-bold text-red-600">{err}</p>}
      <div className="flex gap-2">
        {!first && <button type="button" className="btn-ghost flex-1" onClick={() => onDone(null)}>{tr(UI.back)}</button>}
        <button type="button" className="btn-primary flex-1" disabled={!name.trim() || busy} onClick={() => { void save() }}>{busy ? '…' : tr(UI.done)}</button>
      </div>
    </div>
  )
}

// ---------------- cổng phụ huynh ----------------
let gateOpen = false
function Gate({ onOk }: { onOk: () => void }) {
  useLang()
  const [[a, b]] = useState(() => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)])
  const [v, setV] = useState('')
  const [bad, setBad] = useState(false)
  return (
    <div className="mx-auto max-w-sm space-y-4 px-4 pt-10 text-center">
      <div className="text-5xl">👨‍👩‍👧</div>
      <h1 className="text-xl font-black">{tr(V('Dành cho bố mẹ', 'Pro rodiče'))}</h1>
      <p className="font-semibold text-[#5b5775]">{tr(V('Trả lời để vào:', 'Odpovězte pro vstup:'))} <b className="text-2xl">{a} × {b} = ?</b></p>
      <input className="field text-center text-2xl" inputMode="numeric" value={v} onChange={e => { setV(e.target.value); setBad(false) }} />
      {bad && <p className="font-bold text-red-600">✗</p>}
      <div className="flex gap-2">
        <button type="button" className="btn-ghost flex-1" onClick={() => history.back()}>{tr(UI.back)}</button>
        <button type="button" className="btn-primary flex-1" onClick={() => { if (Number(v) === a * b) { gateOpen = true; onOk() } else setBad(true) }}>OK</button>
      </div>
    </div>
  )
}

// ---------------- khu bố mẹ ----------------
export function ParentArea() {
  useLang()
  const [ok, setOk] = useState(gateOpen)
  const { mode, email, syncStatus } = useAuth()
  const { profiles } = useProfiles()
  const [data, setData] = useState<ChildOverview[] | null>(null)
  const [form, setForm] = useState<'add' | Profile | null>(null)
  const [del, setDel] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  useEffect(() => { if (ok && !form) { setData(null); void familyOverview().then(setData) } }, [ok, form, profiles.length])
  if (!ok) return <Gate onOk={() => setOk(true)} />
  if (form) return <ChildForm edit={form === 'add' ? undefined : form} onDone={() => setForm(null)} />
  const days = lastNDays(7)
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 pb-16 pt-4">
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => go('')} className="text-sm font-bold text-[#6d4aff]">← {tr(V('Về app của bé', 'Zpět k dětem'))}</button>
        <div className="ml-auto"><LangPicker /></div>
      </div>
      <h1 className="text-2xl font-black">👨‍👩‍👧 {tr(V('Bố mẹ', 'Rodiče'))}</h1>

      <Card>
        <div className="font-black">{tr(UI.account)}</div>
        {mode === 'user' ? (
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span>{email} · {syncStatus === 'ok' ? '✓ ' + tr(UI.synced) : syncStatus === 'offline' ? '⚠︎ offline' : '…'}</span>
            <button type="button" className="btn-ghost ml-auto !py-2" onClick={() => { void signOut() }}>🚪 {tr(UI.logout)}</button>
          </div>
        ) : (
          <div className="mt-1 space-y-2 text-sm font-semibold">
            <p>{tr(V('Đang dùng không tài khoản: dữ liệu chỉ ở máy này, chưa dùng được thầy AI.', 'Bez účtu: data jen v tomto zařízení, AI učitel nefunguje.'))}</p>
            <button type="button" className="btn-primary" onClick={() => go('account')}>{tr(UI.signup)} / {tr(UI.login)}</button>
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black">{tr(V('Các bé', 'Děti'))}</h2>
        <button type="button" className="btn-primary !py-2" onClick={() => setForm('add')}>＋ {tr(V('Thêm bé', 'Přidat dítě'))}</button>
      </div>
      {err && <p className="text-sm font-bold text-red-600">{err}</p>}
      {!data && <p className="text-center font-bold text-[#8a86a3]">…</p>}
      {data?.map(c => {
        const mins = days.map(d => Math.round((c.days[d] ?? 0) / 60))
        const max = Math.max(10, ...mins)
        const week = mins.reduce((a, b) => a + b, 0)
        const s = readState(c.profile.id)
        return (
          <Card key={c.profile.id}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#ffe7b3] text-4xl">{c.profile.avatar}</span>
              <div className="min-w-0">
                <div className="text-lg font-black">{c.profile.name} <span className="text-sm">{LANGS.find(l => l.id === c.profile.lang)?.flag}</span></div>
                <div className="text-sm font-semibold text-[#5b5775]">{tr(UI.level, levelOf(c.xp))} · ⭐ {c.xp} XP · 🔥 {c.streak} · {tr(V('Lần cuối', 'Naposledy'))}: {c.lastDay ? (c.lastDay === dayKey() ? tr(V('hôm nay', 'dnes')) : c.lastDay) : '—'}</div>
              </div>
            </div>
            <div className="mt-3 text-sm font-black">{tr(V('7 ngày qua: {0} phút (mục tiêu {1} phút/ngày)', 'Posledních 7 dní: {0} min (cíl {1} min/den)'), week, s.goalMin)}</div>
            <div className="mt-1 flex h-20 items-end gap-1.5">
              {mins.map((m, i) => <div key={days[i]} className="flex flex-1 flex-col items-center gap-0.5"><div className={`w-full rounded-t ${m >= s.goalMin ? 'bg-emerald-500' : 'bg-[#b9a8ff]'}`} style={{ height: `${Math.max(4, (100 * m) / max)}%` }} /><span className="text-[10px] font-bold text-[#8a86a3]">{days[i].slice(8)}</span></div>)}
            </div>
            <div className="mt-3 space-y-1">
              {COURSES.map(co => { const d = co.lessons.filter(l => c.done.includes(l.id)).length; return (
                <div key={co.id} className="flex items-center gap-2 text-xs font-bold"><span className="w-40 truncate">{co.icon} {tr(co.title)}</span><div className="h-2 flex-1 rounded-full bg-[#efeaff]"><div className="h-full rounded-full" style={{ width: `${(100 * d) / co.lessons.length}%`, background: co.color }} /></div><span className="w-10 text-right">{d}/{co.lessons.length}</span></div>) })}
            </div>
            {c.weak.length > 0 && <div className="mt-3 flex flex-wrap items-center gap-1 text-sm font-bold">{tr(V('Hay sai:', 'Časté chyby:'))} {c.weak.map(([m, n]) => <span key={m} className="rounded-full bg-red-50 px-2 py-0.5 text-red-700">{noteName(m, s.settings.naming, true)} ×{n}</span>)}</div>}
            {c.history.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-black text-[#6d4aff]">{tr(V('Lịch sử luyện tập', 'Historie cvičení'))} ({c.history.length})</summary>
                <div className="mt-2 max-h-60 space-y-1 overflow-y-auto text-xs font-semibold">
                  {c.history.slice(0, 40).map((h, i) => <div key={i} className="flex gap-2 border-b border-black/5 py-1"><span className="w-24 shrink-0 text-[#8a86a3]">{new Date(h.at).toLocaleString().slice(0, 16)}</span><span className="flex-1 truncate">{itemTitle(h.item)} {h.mode === 'tempo' ? '⏱️' : ''}</span><span className={h.acc >= 75 ? 'text-emerald-600' : h.acc >= 50 ? 'text-amber-600' : 'text-red-600'}>{h.acc}%</span></div>)}
                </div>
              </details>
            )}
            <div className="mt-3 grid gap-2 border-t border-black/5 pt-3 text-sm font-bold">
              <label className="flex items-center justify-between">{tr(V('Mở khóa tất cả bài (bé đã biết chơi)', 'Odemknout všechny lekce'))}<input type="checkbox" className="h-5 w-5" checked={s.settings.unlockAll} onChange={e => { void updateChildSettings(c.profile.id, { unlockAll: e.target.checked }).then(() => setData(d => d ? [...d] : d)).catch(x => setErr(niceError(x))) }} /></label>
              <label className="flex items-center justify-between">{tr(UI.dailyGoal)}
                <select className="rounded-lg bg-[#f4f2fb] px-2 py-1" value={s.goalMin} onChange={e => { void updateChildSettings(c.profile.id, {}, Number(e.target.value)).then(() => setData(d => d ? [...d] : d)) }}>
                  {[5, 10, 15, 20, 30, 45].map(m => <option key={m} value={m}>{tr(UI.minutes, m)}</option>)}
                </select>
              </label>
              <div className="flex gap-2">
                <button type="button" className="btn-ghost flex-1 !py-2" onClick={() => setForm(c.profile)}>✏️ {tr(V('Sửa', 'Upravit'))}</button>
                {del === c.profile.id
                  ? <button type="button" className="flex-1 rounded-2xl bg-red-600 px-3 py-2 font-black text-white" onClick={() => { void deleteProfile(c.profile.id).catch(x => setErr(niceError(x))); setDel(null) }}>{tr(V('Bấm lần nữa để XÓA hết dữ liệu', 'Znovu = SMAZAT vše'))}</button>
                  : <button type="button" className="btn-ghost flex-1 !py-2 text-red-600" onClick={() => setDel(c.profile.id)}>🗑️ {tr(V('Xóa', 'Smazat'))}</button>}
              </div>
            </div>
          </Card>
        )
      })}
      <Card>
        <div className="font-black">💡 {tr(V('Mẹo cho bố mẹ', 'Tipy pro rodiče'))}</div>
        <ul className="mt-1 list-disc pl-5 text-sm font-semibold text-[#5b5775]">
          <li>{tr(V('10–15 phút mỗi ngày tốt hơn 1 giờ mỗi tuần.', '10–15 minut denně je lepší než hodina týdně.'))}</li>
          <li>{tr(V('Đặt máy cạnh đàn, phòng yên tĩnh để micro nghe rõ. Đàn điện có cổng USB-MIDI thì cắm vào máy tính/Android (Chrome) để chính xác nhất.', 'Zařízení ke klavíru, tichá místnost. Digitální piano s USB-MIDI připojte k počítači/Androidu (Chrome) pro nejvyšší přesnost.'))}</li>
          <li>{tr(V('Thầy AI: tối đa 20 lượt/bé/ngày, chi phí rất nhỏ (Claude Haiku, dùng chung khóa API với Czech Kids).', 'AI učitel: max. 20 dotazů/dítě/den.'))}</li>
        </ul>
      </Card>
      <p className="text-center text-xs font-bold text-[#8a86a3]">{APP_NAME} v{VERSION}</p>
    </div>
  )
}
