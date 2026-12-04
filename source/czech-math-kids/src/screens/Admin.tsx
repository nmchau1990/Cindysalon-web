// Màn hình quản trị (chỉ tài khoản gốc): xem mọi gia đình, chỉ đọc
import { useEffect, useState } from 'react'
import { adminFamily, adminOverview, viError, type FamilyOverview } from '../store/cloud'
import { useStore, type Attempt, type Student } from '../store/progress'
import { Btn } from '../components/ui'
import { StudentReport } from './Screens'

const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }) : 'chưa học')

export function AdminView() {
  const s = useStore()
  const [list, setList] = useState<FamilyOverview[] | null>(null)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState<FamilyOverview | null>(null)
  const [data, setData] = useState<{ students: Student[]; attempts: Attempt[] } | null>(null)
  const [q, setQ] = useState('')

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
        <p className="mt-1 text-sm text-ink/50">🔒 Chế độ chỉ xem – không sửa được dữ liệu của gia đình này.</p>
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
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tên gia đình hoặc email…" aria-label="Tìm"
        className="mt-4 h-12 w-full rounded-xl border-2 border-ink/15 bg-white px-3 text-base focus:border-[var(--c)] focus:outline-none" />
      {err && <p className="mt-3 font-bold text-rose-700">{err}</p>}
      {!list ? <p className="mt-6">Đang tải…</p> : (
        <div className="mt-4 grid gap-3">
          {shown.map((f) => (
            <button key={f.family_id} onClick={() => setOpen(f)} className="rounded-3xl bg-white p-4 text-left shadow active:scale-[.99]">
              <div className="flex items-center gap-3">
                <span className="flex-1 text-lg font-black">{f.family_name}</span>
                <span className="text-2xl">›</span>
              </div>
              <div className="text-sm text-ink/70">{f.parents.join(' · ')}</div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <span>👧 {f.students} bé</span>
                <span>✏️ {f.attempts} lượt học</span>
                <span>🕒 Học gần nhất: {when(f.last_activity)}</span>
                <span className="text-ink/50">Tạo: {when(f.created_at)}</span>
              </div>
            </button>
          ))}
          {shown.length === 0 && <p className="text-ink/60">Không tìm thấy gia đình nào.</p>}
        </div>
      )}
    </div>
  )
}
