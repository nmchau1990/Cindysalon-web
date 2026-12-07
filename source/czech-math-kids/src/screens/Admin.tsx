// Màn hình quản trị (chỉ tài khoản gốc): xem mọi gia đình (chỉ đọc) và duyệt quyền: số bé, ôn thi, lớp 6–9
import { useEffect, useState } from 'react'
import { adminFamily, adminOverview, adminReportStatus, adminReports, adminResetPassword, adminSetFamily, adminSetTrial, viError, type FamilyOverview, type Report } from '../store/cloud'
import { lessonById } from '../content/curriculum'
import { familyVS } from '../config'
import { useStore, type Attempt, type Student } from '../store/progress'
import { Btn } from '../components/ui'
import { StudentReport } from './Screens'

const REQ: Record<string, string> = { student: 'thêm bé', exam: 'ôn thi', upper: 'lớp 6–9', adult: 'tiếng Séc người lớn A2–B2', ai: '🤖 AI chấm bài viết/nói' }

function Access({ f, onSaved }: { f: FamilyOverview; onSaved: () => void }) {
  const [max, setMax] = useState(f.max_students)
  const [exam, setExam] = useState(f.allow_exam)
  const [upper, setUpper] = useState(f.allow_upper)
  const [adult, setAdult] = useState(!!f.allow_adult)
  const [ai, setAi] = useState(!!f.allow_ai)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const changed = max !== f.max_students || exam !== f.allow_exam || upper !== f.allow_upper || adult !== !!f.allow_adult || ai !== !!f.allow_ai
  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
    <button onClick={() => set(!on)} className={`flex items-center justify-between rounded-2xl p-3 font-bold ${on ? 'bg-emerald-100' : 'bg-ink/5'}`}>
      <span>{label}</span><span className="text-xl">{on ? '✅ Mở' : '🔒 Khóa'}</span>
    </button>
  )
  return (
    <div className="mt-4 rounded-3xl bg-white p-4 shadow">
      <div className="text-lg font-black">🔑 Quyền sử dụng (sếp duyệt)</div>
      {f.open_requests.length > 0 && <p className="mt-1 font-bold text-rose-700">📩 Đang xin: {f.open_requests.map((k) => REQ[k] ?? k).join(', ')}</p>}
      <div className="mt-3 grid gap-2">
        <div className="flex items-center justify-between rounded-2xl bg-ink/5 p-3 font-bold">
          <span>👧 Số bé tối đa (đang có {f.students})</span>
          <span className="flex items-center gap-2">
            <button onClick={() => setMax(Math.max(0, max - 1))} className="size-10 rounded-xl bg-white text-xl font-black shadow">−</button>
            <span className="w-8 text-center text-2xl font-black tabular-nums">{max}</span>
            <button onClick={() => setMax(Math.min(20, max + 1))} className="size-10 rounded-xl bg-white text-xl font-black shadow">+</button>
          </span>
        </div>
        <Toggle on={exam} set={setExam} label="🎯 Ôn thi gymnázium / cấp 3" />
        <Toggle on={upper} set={setUpper} label="📚 Nội dung lớp 6–9" />
        <Toggle on={adult} set={setAdult} label={`🌍 Ngoại ngữ người lớn (Séc, Anh, Đức) B1–B2 + thi thử (đang có ${f.adults ?? 0} người lớn)`} />
        <Toggle on={ai} set={setAi} label={`🤖 AI chấm bài viết/nói (30 ngày qua: ${f.ai_uses ?? 0} lượt)`} />
      </div>
      <Btn className="mt-3 w-full" disabled={!changed || busy} onClick={async () => {
        setBusy(true); setMsg('')
        try { await adminSetFamily(f.family_id, max, exam, upper, adult, ai); setMsg('✅ Đã lưu. Gia đình mở lại app là có hiệu lực.'); onSaved() } catch (e) { setMsg(viError(e)) } finally { setBusy(false) }
      }}>{busy ? 'Đang lưu…' : 'Lưu quyền'}</Btn>
      {msg && <p className="mt-2 font-bold">{msg}</p>}
      <Trial f={f} onSaved={onSaved} />
    </div>
  )
}

// 🎁 Dùng thử đầy đủ: xem hạn, gia hạn hoặc kết thúc
const trialLeft = (t: string | null) => { const ms = t ? Date.parse(t) - Date.now() : 0; return ms > 0 ? Math.ceil(ms / 86400000) : 0 }
function Trial({ f, onSaved }: { f: FamilyOverview; onSaved: () => void }) {
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const left = trialLeft(f.trial_until)
  const run = async (days: number) => {
    setBusy(true); setMsg('')
    try {
      const t = await adminSetTrial(f.family_id, days)
      setMsg(days > 0 ? `✅ Đã gia hạn tới ${new Date(t).toLocaleDateString('vi-VN')}. Gia đình mở lại app là có hiệu lực.` : '✅ Đã kết thúc dùng thử.')
      onSaved()
    } catch (e) { setMsg(viError(e)) } finally { setBusy(false) }
  }
  return (
    <div className="mt-4 rounded-2xl bg-amber-50 p-3">
      <div className="font-black">🎁 Dùng thử đầy đủ (mở mọi phần, tối đa 5 bé)</div>
      <p className="mt-1 font-bold">{left ? `Còn ${left} ngày – đến ${new Date(Date.parse(f.trial_until!)).toLocaleDateString('vi-VN')}` : 'Đã hết hạn / chưa dùng thử'}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[7, 10, 30].map((d) => <Btn key={d} tone="soft" disabled={busy} onClick={() => run(d)}>+{d} ngày</Btn>)}
      </div>
      {left > 0 && <Btn tone="soft" className="mt-2 w-full" disabled={busy} onClick={() => run(0)}>⏹ Kết thúc dùng thử ngay</Btn>}
      {msg && <p className="mt-2 font-bold">{msg}</p>}
    </div>
  )
}

function ReportsPanel({ onCount }: { onCount: (n: number) => void }) {
  const [list, setList] = useState<Report[] | null>(null)
  const [err, setErr] = useState('')
  const [show, setShow] = useState<'open' | 'all'>('open')
  const load = () => adminReports().then((l) => { setList(l); onCount(l.filter((r) => r.status === 'open').length) }).catch((e) => setErr(viError(e)))
  useEffect(() => { void load() }, [])
  const mark = async (id: string, st: 'fixed' | 'ok' | 'open') => { try { await adminReportStatus(id, st); await load() } catch (e) { setErr(viError(e)) } }
  const shown = (list ?? []).filter((r) => show === 'all' || r.status === 'open')
  return (
    <div className="mt-4 grid gap-3">
      <div className="flex gap-2">
        {(['open', 'all'] as const).map((k) => <Btn key={k} tone={show === k ? undefined : 'soft'} onClick={() => setShow(k)}>{k === 'open' ? 'Chưa xử lý' : 'Tất cả'}</Btn>)}
      </div>
      {err && <p className="font-bold text-rose-700">{err}</p>}
      {!list ? (err ? null : <p>Đang tải…</p>) : shown.length === 0 ? <p className="text-ink/60">Không có báo lỗi nào. 🎉</p> : shown.map((r) => {
        const l = lessonById(r.lesson_id)
        return (
          <div key={r.id} className={`rounded-3xl bg-white p-4 shadow ${r.status === 'open' ? 'border-l-8 border-rose-400' : 'opacity-70'}`}>
            <div className="text-sm text-ink/60">{when(r.created_at)} · {l ? `${l.title.cs} (lớp ${l.grade})` : r.lesson_id} · {r.app_version}</div>
            <div className="mt-1 text-lg font-bold">{r.question}</div>
            <div className="text-sm">Đáp án trong app: <b>{r.answer}</b></div>
            {r.note && <div className="mt-1 rounded-xl bg-amber-50 p-2">💬 {r.note}</div>}
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <span className="font-bold">{r.status === 'open' ? '🔴 Chưa xử lý' : r.status === 'fixed' ? '✅ Đã sửa' : '👌 Câu đúng, không cần sửa'}</span>
              <span className="flex-1" />
              {r.status === 'open' ? <>
                <Btn tone="soft" onClick={() => void mark(r.id, 'ok')}>Câu đúng</Btn>
                <Btn onClick={() => void mark(r.id, 'fixed')}>Đã sửa</Btn>
              </> : <Btn tone="soft" onClick={() => void mark(r.id, 'open')}>Mở lại</Btn>}
            </div>
          </div>
        )
      })}
      <p className="text-sm text-ink/60">Mẹo: chép nội dung báo lỗi gửi cho Claude để sửa câu hỏi trong bản cập nhật tiếp theo.</p>
    </div>
  )
}

function ResetPanel() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [msg, setMsg] = useState('')
  const gen = () => setPw('Hoc' + Math.random().toString(36).slice(2, 7) + Math.floor(10 + Math.random() * 89))
  return (
    <div className="mt-4 rounded-3xl bg-white p-4 shadow">
      <div className="text-lg font-black">🔑 Đặt mật khẩu tạm cho phụ huynh quên mật khẩu</div>
      <p className="mt-1 text-sm text-ink/70">Nhập email của phụ huynh, tạo mật khẩu tạm rồi báo cho họ qua điện thoại. Họ đăng nhập xong vào Cài đặt → Đổi mật khẩu.</p>
      <div className="mt-3 grid gap-2">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="email phụ huynh" className="h-12 rounded-xl border-2 border-ink/15 px-3" />
        <div className="flex gap-2">
          <input value={pw} onChange={(e) => setPw(e.target.value)} placeholder="mật khẩu tạm (≥ 8 ký tự)" className="h-12 flex-1 rounded-xl border-2 border-ink/15 px-3 font-mono" />
          <Btn tone="soft" onClick={gen}>🎲 Tạo</Btn>
        </div>
        <Btn disabled={!email || pw.length < 8} onClick={async () => { setMsg(''); try { await adminResetPassword(email, pw); setMsg(`✅ Đã đặt. Báo phụ huynh: email ${email.trim()} – mật khẩu ${pw}`) } catch (e) { setMsg(viError(e)) } }}>Đặt mật khẩu tạm</Btn>
        {msg && <p className="font-bold">{msg}</p>}
      </div>
    </div>
  )
}

const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }) : 'chưa học')

export function AdminView() {
  const s = useStore()
  const [list, setList] = useState<FamilyOverview[] | null>(null)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState<FamilyOverview | null>(null)
  const [data, setData] = useState<{ students: Student[]; attempts: Attempt[] } | null>(null)
  const [q, setQ] = useState('')
  const [tab, setTab] = useState<'fam' | 'rep' | 'pw'>('fam')
  const [repCount, setRepCount] = useState(0)
  useEffect(() => { adminReports().then((l) => setRepCount(l.filter((r) => r.status === 'open').length)).catch(() => {}) }, [])

  const load = () => { setErr(''); adminOverview().then(setList).catch((e) => setErr(viError(e))) }
  useEffect(load, [])
  useEffect(() => {
    setData(null)
    if (open) adminFamily(open.family_id).then(setData).catch((e) => setErr(viError(e)))
  }, [open])

  if (!s.isAdmin) return <div className="p-6 text-center">Không có quyền.</div>

  if (open)
    return (
      <div className="tone-p mx-auto max-w-5xl px-4 pb-12">
        <button onClick={() => setOpen(null)} className="pt-2 font-bold text-ink/60">‹ Tất cả gia đình</button>
        <h1 className="mt-2 text-3xl font-black">{open.family_name}</h1>
        <p className="text-ink/70">{open.parents.join(' · ')}</p>
        <p className="text-sm text-ink/60">Variabilní symbol (đối chiếu chuyển khoản): <b className="tracking-wider">{familyVS(open.family_id)}</b></p>
        <p className="mt-1 text-sm text-ink/50">🔒 Điểm và hồ sơ của gia đình này chỉ xem, không sửa được. Sếp chỉ đổi được quyền sử dụng.</p>
        <Access key={open.family_id + (open.trial_until ?? '') + open.max_students + String(open.allow_exam) + String(open.allow_upper) + String(open.allow_adult) + String(open.allow_ai)} f={open} onSaved={() => adminOverview().then((l) => { setList(l); setOpen(l.find((x) => x.family_id === open.family_id) ?? null) }).catch(() => {})} />
        {err && <p className="mt-3 font-bold text-rose-700">{err}</p>}
        {!data ? <p className="mt-6">Đang tải…</p> : data.students.length === 0 ? <p className="mt-6">Gia đình này chưa thêm bé nào.</p> : (
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {data.students.map((st) => <StudentReport key={st.id} st={st} src={{ ...s, students: data.students, attempts: data.attempts }} />)}
          </div>
        )}
      </div>
    )

  const shown = (list ?? []).filter((f) => !q || (f.family_name + ' ' + f.parents.join(' ')).toLowerCase().includes(q.toLowerCase()))
  const totals = (list ?? []).reduce((t, f) => ({ fam: t.fam + 1, kids: t.kids + Number(f.students), att: t.att + Number(f.attempts) }), { fam: 0, kids: 0, att: 0 })
  return (
    <div className="tone-p mx-auto max-w-5xl px-4 pb-12">
      <div className="flex flex-wrap items-end gap-3 pt-2">
        <h1 className="flex-1 text-3xl font-black">🛡️ Quản trị</h1>
        <Btn tone="soft" onClick={load}>🔄 Tải lại</Btn>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[['Gia đình', totals.fam], ['Học sinh', totals.kids], ['Lượt học', totals.att]].map(([l, v]) => (
          <div key={l as string} className="rounded-2xl bg-white p-3 shadow"><div className="text-2xl font-black tabular-nums">{v}</div><div className="text-sm text-ink/60">{l}</div></div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {([['fam', '👨‍👩‍👧 Gia đình'], ['rep', `⚑ Báo lỗi${repCount ? ` (${repCount})` : ''}`], ['pw', '🔑 Mật khẩu']] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-2xl p-3 font-black ${tab === k ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>{l}</button>
        ))}
      </div>
      {tab === 'rep' ? <ReportsPanel onCount={setRepCount} /> : tab === 'pw' ? <ResetPanel /> : <>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tên gia đình hoặc email…" aria-label="Tìm"
        className="mt-4 h-12 w-full rounded-xl border-2 border-ink/15 bg-white px-3 text-base focus:border-[var(--c)] focus:outline-none" />
      {err && <p className="mt-3 font-bold text-rose-700">{err}</p>}
      {!list ? (err ? null : <p className="mt-6">Đang tải…</p>) : (
        <div className="mt-4 grid gap-3">
          {shown.map((f) => (
            <button key={f.family_id} onClick={() => setOpen(f)} className="rounded-3xl bg-white p-4 text-left shadow active:scale-[.99]">
              <div className="flex items-center gap-3">
                <span className="flex-1 text-lg font-black">{f.family_name}</span>
                <span className="text-2xl">›</span>
              </div>
              <div className="text-sm text-ink/70">{f.parents.join(' · ')}</div>
              {trialLeft(f.trial_until) > 0 && <div className="mt-1 inline-block rounded-xl bg-amber-50 px-2 py-0.5 text-sm font-black text-amber-800">🎁 Dùng thử còn {trialLeft(f.trial_until)} ngày</div>}
              {f.open_requests.length > 0 && <div className="mt-1 rounded-xl bg-rose-50 px-2 py-1 text-sm font-black text-rose-700">📩 Chờ duyệt: {f.open_requests.map((k) => REQ[k] ?? k).join(', ')}</div>}
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <span>👧 {f.students}/{f.max_students} bé</span>{Number(f.adults) > 0 && <span>🧑 {f.adults} người lớn{f.allow_adult ? ' ✅' : ''}</span>}
                <span>{f.allow_exam ? '🎯 ôn thi' : '🔒 ôn thi'}</span>
                <span>{f.allow_upper ? '📚 lớp 6–9' : '🔒 lớp 6–9'}</span>
                <span>✏️ {f.attempts} lượt học</span>
                <span>🕒 Học gần nhất: {when(f.last_activity)}</span>
                <span className="text-ink/50">Tạo: {when(f.created_at)}</span>
              </div>
            </button>
          ))}
          {shown.length === 0 && <p className="text-ink/60">Không tìm thấy gia đình nào.</p>}
        </div>
      )}
      </>}
    </div>
  )
}
