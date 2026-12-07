import { useState, type ReactNode } from 'react'
import { GRADES, type Grade, type Subject } from '../types'
import { LESSONS, OUTLINE, SUBJECTS, lessonById, skillName, skillNameCs, subjectsFor } from '../content/curriculum'
import {
  BADGES, dayKey, type State, lessonStats, mine, resetAll, setState, stars, streak, useStore, type Student,
} from '../store/progress'
import { Bar, Btn, Card, Keypad, LangSwitch, T, say } from '../components/ui'
import { AVATARS, StudentForm } from './Account'
import { checkFamilyPin, deleteMyAccount, deleteStudent, familyPinExists, resetCloudProgress, setFamilyPin, setPin, signOut, updateStudent, viError } from '../store/cloud'
import { listCzechVoices, setPreferredVoice } from '../engine/speech'
import { APP_VERSION, entitlements, isAdult, kids, studentLocked, trialDaysLeft } from '../store/progress'
import { ALL_ADULT_LESSONS as ADULT_LESSONS } from '../content/adult'
import { AdultSection } from './Adult'
import { LockCard } from './Lock'
import { SubjectReview, TestHistory } from './History'
import { useEffect } from 'react'
import { both, isCs, pick, tx, uiLang } from '../i18n'
import { MASTER, MAX_TRIES, PASS, PRACTICE_GOAL, schoolYearProgress, dailyPlan, dayProgress, lessonToday } from '../engine/daily'


const GRADE_CS = (g: Grade) => `${g}. třída`

// ---------- Thanh trên cùng ----------
export function TopBar({ student, onHome, right }: { student?: Student; onHome?: () => void; right?: ReactNode }) {
  const s = useStore()
  return (
    <header className="sticky top-0 z-10 bg-paper/90 backdrop-blur pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3">
        {onHome ? (
          <button onClick={onHome} className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 shadow">
            <span className="grid size-10 place-items-center rounded-full bg-[var(--cl)] text-2xl">{student?.avatar ?? '🏠'}</span>
            <span className="font-extrabold">{student?.name ?? 'Domů'}</span>
          </button>
        ) : <span className="text-xl font-black">Czech Kids</span>}
        <span className="flex-1" />
        {student && <span className="rounded-full bg-white px-3 py-2 font-black shadow">⭐ {stars(s, student.id)}</span>}
        {!isCs() && <button
          onClick={() => setState((x) => ({ ...x, showVi: !x.showVi }))}
          className={`rounded-full px-3 py-2 text-sm font-black shadow ${s.showVi ? 'bg-[var(--c)] text-white' : 'bg-white'}`}
          aria-pressed={s.showVi}
          title={tx("Hiện / ẩn tiếng Việt")}
        >CZ{s.showVi ? '+VI' : ''}</button>}
        {right}
      </div>
    </header>
  )
}

// ---------- Chọn học sinh ----------
// Nút đăng xuất góc trên màn hình chọn bé (bấm 2 lần)
function SignOutTop() {
  const [ask, setAsk] = useState(false)
  useEffect(() => { if (!ask) return; const t = setTimeout(() => setAsk(false), 5000); return () => clearTimeout(t) }, [ask])
  return ask
    ? <button onClick={() => void signOut()} className="rounded-full bg-rose-600 px-4 py-2 text-sm font-black text-white shadow">{tx("Bấm lần nữa để đăng xuất")}</button>
    : <button onClick={() => setAsk(true)} className="rounded-full bg-white px-4 py-2 text-sm font-black shadow">{tx("🚪 Đăng xuất")}</button>
}

// Đăng xuất ngay ở màn hình chọn bé (bấm 2 lần để các bé không lỡ tay)
function SignOutRow() {
  const s = useStore()
  const [ask, setAsk] = useState(false)
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-ink/60">
      <span>☁️ {s.family?.name} · {s.email}</span>
      {ask ? (<>
        <button onClick={() => void signOut()} className="rounded-full bg-rose-600 px-3 py-1.5 font-bold text-white">{tx("Đăng xuất thật?")}</button>
        <button onClick={() => setAsk(false)} className="rounded-full bg-white px-3 py-1.5 font-bold shadow-sm">{tx("Không")}</button>
      </>) : (
        <button onClick={() => setAsk(true)} className="rounded-full bg-white px-3 py-1.5 font-bold text-ink shadow-sm">{tx("🚪 Đăng xuất")}</button>
      )}
    </div>
  )
}

export function PickStudent({ onPick, onParent }: { onPick: (id: string) => void; onParent: () => void }) {
  const s = useStore()
  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-[max(env(safe-area-inset-top),24px)]">
      <div className="py-6">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-black uppercase tracking-wide text-ink/50">Czech Kids</div>
          <div className="flex items-center gap-2"><LangSwitch compact />{s.mode === 'cloud' && <SignOutTop />}</div>
        </div>
        <T big bi={{ cs: 'Kdo se bude dnes učit?', vi: 'Hôm nay ai học nào?' }} className="mt-1" />
      </div>
      {(() => {
        const d = trialDaysLeft(s)
        if (!d || s.isAdmin) return null
        const end = new Date(Date.parse(s.family!.trial_until!)).toLocaleDateString(uiLang() === 'cs' ? 'cs-CZ' : 'vi-VN')
        return <T className="mb-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 font-bold"
          bi={{ cs: `🎁 Zkušební verze: vše odemčeno ještě ${d} ${d === 1 ? 'den' : d < 5 ? 'dny' : 'dní'} (do ${end}) – přijímačky, 6.–9. třída, jazyky pro dospělé i AI.`, vi: `🎁 Dùng thử đầy đủ: mở hết mọi phần còn ${d} ngày (đến ${end}) – ôn thi, lớp 6–9, ngoại ngữ người lớn và AI. Sau đó bố mẹ gửi yêu cầu mở khóa cho chủ app.` }} />
      })()}
      <div className="grid gap-4 sm:grid-cols-3">
        {kids(s).map((st) => {
          const today = Math.round(dayProgress(s, st) * 100)
          const locked = studentLocked(s, st.id)
          return (
            <button key={st.id} onClick={() => !locked && onPick(st.id)} aria-disabled={locked} className={`tone-${st.grade} group relative text-left ${locked ? 'opacity-50 grayscale' : ''}`}>
              {locked && <span className="absolute right-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-sm font-black text-ink">{tx("🔒 Cần duyệt")}</span>}
              <div className="rounded-[2rem] bg-[var(--c)] p-5 text-white shadow-[0_6px_0_var(--cd)] transition group-active:translate-y-1 group-active:shadow-[0_2px_0_var(--cd)]">
                <div className="flex items-center gap-4 sm:block">
                  <div className="grid size-20 place-items-center rounded-full bg-white/25 text-5xl sm:size-24 sm:text-6xl">{st.avatar}</div>
                  <div className="sm:mt-4">
                    <div className="text-2xl font-black">{st.name}</div>
                    <div className="font-bold opacity-90">{GRADE_CS(st.grade)}</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm font-bold">
                  <span>⭐ {stars(s, st.id)}</span>
                  <span>🔥 {streak(s, st.id)}</span>
                  <span>{today >= 100 ? '✅ ' : ''}{today} %</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/30"><div className="h-full bg-white" style={{ width: `${today}%` }} /></div>
              </div>
            </button>
          )
        })}
      </div>
      <AdultSection onPick={onPick} />
      <button onClick={onParent} className="tone-p mt-8 flex w-full items-center gap-4 rounded-3xl bg-white p-5 text-left shadow">
        <span className="grid size-14 place-items-center rounded-2xl bg-[var(--cl)] text-3xl">👨‍👩‍👧</span>
        <span className="flex-1">
          <span className="block text-lg font-black">{tx("Dành cho bố mẹ")}</span>
          <span className="block text-ink/70">{tx("Báo cáo tiến độ, điểm yếu, cài đặt")}</span>
        </span>
        <span className="text-2xl">›</span>
      </button>
      {s.mode === 'local' && (
        <button onClick={() => setState((x) => ({ ...x, mode: null }))} className="mt-4 w-full text-center font-bold text-[var(--cd)] underline underline-offset-4">{tx("☁️ Đăng nhập / tạo tài khoản gia đình")}</button>
      )}
      {s.mode === 'cloud' && <SignOutRow />}
      <p className="mt-6 text-center text-sm text-ink/50">{tx("Phiên bản {0}", APP_VERSION)}</p>
    </div>
  )
}

// ---------- Kế hoạch hôm nay ----------
// Dòng chữ song ngữ nhỏ: tiếng Séc trước, tiếng Việt nhỏ bên dưới (khi bật CZ+VI)
function Bi2({ b, className = '' }: { b: { cs: string; vi: string }; className?: string }) {
  const showVi = useStore().showVi && !isCs()
  return <span className={`block ${className}`}>{b.cs}{showVi && b.vi !== b.cs && <span lang="vi" className="text-vi block text-[0.85em] font-semibold opacity-80" style={{ color: "inherit" }}>{b.vi}</span>}</span>
}

function DailyPlan({ student, onLesson }: { student: Student; onLesson: (id: string, tab?: 'practice' | 'test') => void }) {
  const s = useStore()
  const plan = dailyPlan(s, student)
  const pct = Math.round(dayProgress(s, student) * 100)
  const [info, setInfo] = useState(false)
  if (!plan.length) return null
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between font-bold">
        <span className="min-w-0">🎯 Dnešní plán{s.showVi && tx(" · Hôm nay học")}</span>
        <span className="whitespace-nowrap text-xl font-black tabular-nums">{pct >= 100 ? '✅ ' : ''}{pct} %</span>
      </div>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-white/30"><div className="h-full rounded-full bg-amber-300 transition-all" style={{ width: `${pct}%` }} /></div>
      <Bi2 className="mt-2 text-sm font-bold" b={pct >= 100 ? both('Giỏi lắm! Hôm nay con đã học xong hết. 🎉') : both('Muốn được 100 %: làm xong cả {0} bài dưới đây. Mỗi bài có 2 bước – bấm vào bước để làm.', plan.length)} />
      <Bi2 className="mt-1 text-xs font-bold opacity-80" b={both('📅 Bài được chọn theo tiến độ năm học ở trường (khoảng {0} % chương trình lớp), không học trước quá xa.', Math.round(schoolYearProgress() * 100))} />
      <div className="mt-2 grid gap-2">
        {plan.map((l) => {
          const t = lessonToday(s, student.id, l.id)
          const practiceOk = t.mastered || t.practice >= PRACTICE_GOAL
          const testOk = t.test >= PASS
          const triesLeft = Math.max(0, MAX_TRIES - t.tries)
          const step = 'flex w-full items-start gap-2 rounded-xl px-2 py-1.5 text-left text-sm font-bold active:scale-[.98]'
          return (
            <div key={l.id} className="rounded-2xl bg-white/15 p-2">
              <button onClick={() => onLesson(l.id)} className="flex w-full items-center gap-3 text-left">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25 text-2xl">{t.done ? '✅' : l.icon}</span>
                <Bi2 className="min-w-0 flex-1 font-extrabold leading-tight" b={l.title} />
                <span className="text-sm font-black tabular-nums">{Math.round(t.p * 100)} %</span>
              </button>
              {t.done ? (
                <Bi2 className="mt-1 px-2 text-sm font-bold" b={t.mastered ? both('⭐ Kiểm tra đạt {0} % – xong bài này!', Math.round(t.test * 100)) : both('✅ Xong bài này!')} />
              ) : (
                <div className="mt-1 grid gap-1">
                  <button onClick={() => onLesson(l.id, 'practice')} className={`${step} ${practiceOk ? 'bg-white/10 opacity-80' : 'bg-amber-300 text-ink'}`}>
                    <span>{practiceOk ? '✅' : '①'}</span>
                    <span className="flex-1"><Bi2 b={both('✏️ Luyện tập: làm đúng {0} câu mức Trung bình hoặc Khó ({1}/{0})', PRACTICE_GOAL, Math.min(t.practice, PRACTICE_GOAL))} /></span>
                  </button>
                  <button onClick={() => onLesson(l.id, 'test')} className={`${step} ${testOk ? 'bg-white/10 opacity-80' : practiceOk || t.practice > 0 ? 'bg-amber-300 text-ink' : 'bg-white/20'}`}>
                    <span>{testOk ? '✅' : '②'}</span>
                    <span className="flex-1"><Bi2 b={both('📝 Kiểm tra „Bài này“ mức Trung bình trở lên, đạt từ {0} %', PASS * 100)} />
                      <Bi2 className="text-xs opacity-90" b={testOk ? both('Đã đạt {0} %', Math.round(t.test * 100)) : triesLeft ? (t.test > 0 ? both('Còn {0} lượt hôm nay · lần trước {1} %', triesLeft, Math.round(t.test * 100)) : both('Còn {0} lượt hôm nay', triesLeft)) : both('Hết lượt hôm nay – mai kiểm tra lại')} />
                    </span>
                  </button>
                  {!t.mastered && triesLeft > 0 && <Bi2 className="px-2 text-xs font-bold opacity-90" b={both('⭐ Mẹo: kiểm tra đạt từ {0} % là xong luôn, không cần luyện tập.', MASTER * 100)} />}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <button onClick={() => setInfo(!info)} className="mt-2 text-sm font-bold underline underline-offset-4 opacity-90">{tx('Cách tính %?')}</button>
      {info && <p className="mt-1 text-sm opacity-95">{tx('App tự chọn bài (con không đổi được): mỗi ngày bài tiếp theo chưa vững của Toán, Tiếng Séc và 1 môn khác (Prvouka, Tiếng Anh… đổi theo ngày, cả tuần đủ các môn). Mỗi bài: 50 %: làm đúng {0} câu bài tập mức Trung bình hoặc Khó (mức Dễ không tính) + 50 %: bài kiểm tra "Bài này" có giờ, mức Trung bình trở lên, đạt ≥ {1} % (điểm 2- trở lên); chỉ 2 lần kiểm tra đầu tiên trong ngày được tính. Học bài khác hay làm trò chơi không cộng %. 100 % = hôm nay con đã học và kiểm tra đạt tất cả các bài trong kế hoạch; hôm sau tự sang bài mới.', PRACTICE_GOAL, PASS * 100)} {tx('Kiểm tra đạt từ {0} % (điểm 1-) thì bài đó tính đủ luôn, không cần luyện tập thêm.', MASTER * 100)}</p>}
    </div>
  )
}

// ---------- Trang chủ của bé ----------
export function Home({ student, onLesson, onExam }: { student: Student; onLesson: (id: string, tab?: 'practice' | 'test') => void; onExam?: () => void }) {
  const s = useStore()
  const [picked, setSubject] = useState<Subject>('math')
  const subject: Subject = OUTLINE[picked][student.grade].length ? picked : 'math'
  const outline = OUTLINE[subject][student.grade]
  const subj = SUBJECTS.find((x) => x.id === subject)!
  return (
    <div className="mx-auto max-w-4xl px-4 pb-12">
      <div className="pt-2" />
      {onExam && (
        <button onClick={onExam} className="mb-3 flex w-full items-center gap-3 rounded-2xl border-2 border-[var(--c)] bg-white px-4 py-2.5 text-left shadow-sm">
          <span className="text-2xl">{entitlements(s).exam ? '🎯' : '🔒'}</span>
          <span className="min-w-0 flex-1 leading-tight"><span className="block font-black">Přijímačky nanečisto</span>
            <span className="block truncate text-sm font-bold text-vi">Ôn thi gymnázium / cấp 3{student.grade < 4 ? tx(' · lớp 4–9') : tx(' · thi thử /50')}</span></span>
          <span className="text-xl">›</span>
        </button>
      )}
      <div className="grid gap-4 pt-2 md:grid-cols-[1.3fr_1fr]">
        <Card className="bg-[var(--c)]! text-white">
          <div className="text-3xl font-black">Ahoj, {student.name}! 👋</div>
          {s.showVi && <div className="opacity-90">{tx("Chào con!")}</div>}
          <DailyPlan student={student} onLesson={onLesson} />
        </Card>
        <Card>
          <T bi={{ cs: 'Moje odznaky', vi: 'Huy hiệu của con' }} className="font-black" />
          <div className="mt-3 grid grid-cols-6 gap-1 text-3xl">
            {BADGES.map((b) => <span key={b.id} title={`${b.cs} · ${b.vi}`} className={b.test(s, student.id) ? '' : 'opacity-20 grayscale'}>{b.icon}</span>)}
          </div>
          <div className="mt-3 font-bold">🔥 {streak(s, student.id)} {s.showVi ? tx('ngày liền') : 'dní v řadě'}</div>
        </Card>
      </div>


      {student.grade > 5 && !entitlements(s).upper ? <div className="mt-6"><LockCard kind="upper" /></div> : <>
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist">
        {subjectsFor(student.grade).map((sub) => (
          <button key={sub.id} role="tab" aria-selected={subject === sub.id} onClick={() => setSubject(sub.id)}
            className={`flex min-h-12 shrink-0 items-center gap-2 rounded-full px-4 py-2 font-extrabold ${subject === sub.id ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
            {sub.icon} {sub.cs}
          </button>
        ))}
      </div>

      <T big bi={{ cs: `${subj.cs} – ${GRADE_CS(student.grade)}`, vi: `${subj.vi} lớp ${student.grade}` }} className="mt-4" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {outline.map((t, k) => {
          const l = t.lessonId ? lessonById(t.lessonId) : undefined
          const st = l ? lessonStats(s, student.id, l.id) : null
          return l ? (
            <button key={k} onClick={() => onLesson(l.id)} className="flex items-center gap-4 rounded-3xl bg-white p-4 text-left shadow transition active:scale-[.98]">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--cl)] text-3xl">{l.icon}</span>
              <span className="flex-1">
                <T bi={l.title} className="font-extrabold" />
                <Bar value={st!.bestTest || st!.acc * 0.7} className="mt-2" />
              </span>
              {st!.bestTest >= 0.8 && <span className="text-2xl" title="Zvládnuto">🏅</span>}
            </button>
          ) : (
            <div key={k} className="flex items-center gap-4 rounded-3xl border-2 border-dashed border-ink/15 p-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink/5 text-2xl">🔒</span>
              <span className="flex-1 text-ink/60">
                <T bi={t.title} className="font-bold" />
                <span className="text-sm">Připravujeme{s.showVi && tx(' · Đang soạn')}</span>
              </span>
            </div>
          )
        })}
      </div>
      </>}
    </div>
  )
}

// ---------- Khu vực phụ huynh ----------
export function ParentGate({ onOk }: { onOk: () => void }) {
  const s = useStore()
  const [pin, setPin] = useState('')
  const [first, setFirst] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  // Tài khoản gia đình: PIN lưu trên máy chủ, dùng chung mọi máy. 'offline' = không hỏi được → dùng PIN trên máy này.
  const cloud = s.mode === 'cloud' && !!s.family
  const [remote, setRemote] = useState<'loading' | 'set' | 'none' | 'offline'>(cloud ? 'loading' : 'offline')
  useEffect(() => {
    if (!cloud) return
    familyPinExists().then((x) => setRemote(x ? 'set' : 'none')).catch(() => setRemote('offline'))
  }, [cloud])
  const creating = remote === 'set' ? false : !s.pin
  const ok = (p: string) => { setState((x) => ({ ...x, pin: p })); onOk() }
  const key = (k: string) => {
    if (busy || remote === 'loading') return
    if (k === '⌫') return setPin((p) => p.slice(0, -1))
    const p = (pin + k).slice(0, 4)
    setPin(p)
    if (p.length < 4) return
    setTimeout(async () => {
      setPin('')
      if (!creating) {
        if (remote === 'set') {
          setBusy(true)
          try { return (await checkFamilyPin(p)) ? ok(p) : setErr(tx('Sai mã PIN, thử lại nhé.')) }
          catch { return p === s.pin ? ok(p) : setErr(tx('Không kết nối được. Thử lại sau nhé.')) }
          finally { setBusy(false) }
        }
        if (p !== s.pin) return setErr(tx('Sai mã PIN, thử lại nhé.'))
        if (remote === 'none') void setFamilyPin(p).catch(() => {}) // đưa PIN cũ của máy này lên cho cả gia đình
        return ok(p)
      }
      if (!first) { setFirst(p); setErr(''); return }
      if (first !== p) { setFirst(''); return setErr(tx('Hai lần nhập không khớp, làm lại từ đầu nhé.')) }
      if (cloud && remote !== 'offline') {
        setBusy(true)
        try { await setFamilyPin(p) } catch { setBusy(false); setFirst(''); return setErr(tx('Không lưu được mã PIN (mất mạng?). Thử lại nhé.')) }
        setBusy(false)
      }
      ok(p)
    }, 150)
  }
  return (
    <div className="tone-p mx-auto max-w-sm px-4 py-10 text-center">
      <div className="text-5xl">🔐</div>
      <h1 className="mt-3 text-2xl font-black">{creating ? (first ? tx('Nhập lại mã PIN') : tx('Tạo mã PIN cho bố mẹ')) : tx('Nhập mã PIN bố mẹ')}</h1>
      <p className="mt-1 text-ink/70">{remote === 'loading' ? tx('Đang kiểm tra…') : creating ? `${tx('4 chữ số – để các con không vào được phần cài đặt.')}${cloud ? tx(' Dùng chung cho mọi máy của gia đình.') : ''}` : `${tx('Khu vực dành riêng cho bố mẹ.')}${cloud ? tx(' Mã PIN chung của gia đình.') : ''}`}</p>
      <div className="my-6 flex justify-center gap-3">
        {[0, 1, 2, 3].map((k) => <span key={k} className={`size-5 rounded-full ${k < pin.length ? 'bg-ink' : 'bg-ink/15'}`} />)}
      </div>
      {err && <p className="mb-4 font-bold text-rose-600">{err}</p>}
      <Keypad onKey={key} />
    </div>
  )
}

const DAY = 864e5
export function ParentDashboard({ onSettings, onAdmin }: { onSettings: () => void; onAdmin: () => void }) {
  const s = useStore()
  return (
    <div className="tone-p mx-auto max-w-5xl px-4 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <h1 className="min-w-full text-3xl font-black sm:min-w-0">{tx("Báo cáo học tập")}</h1>
        <div className="flex gap-2">
          {s.isAdmin && <Btn tone="soft" onClick={onAdmin}>{tx("🛡️ Quản trị")}</Btn>}
          <Btn tone="soft" onClick={onSettings}>{tx("⚙️ Cài đặt")}</Btn>
        </div>
      </div>
      <p className="mt-2 text-ink/70">{s.mode === 'cloud'
        ? tx('☁️ Số liệu của gia đình „{0}“, đồng bộ trên mọi máy đăng nhập cùng tài khoản.', s.family?.name ?? '')
        : tx('Đang dùng thử: số liệu chỉ lưu trên máy này. Tạo tài khoản gia đình (trong Cài đặt) để dùng chung trên nhiều máy.')}</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {s.students.map((st) => <StudentReport key={st.id} st={st} />)}
      </div>
    </div>
  )
}

export function StudentReport({ st, src }: { st: Student; src?: State }) {
  const store = useStore()
  const s = src ?? store
  const a = mine(s, st.id)
  const total = a.reduce((n, x) => n + x.total, 0)
  const correct = a.reduce((n, x) => n + x.correct, 0)
  const minutes = Math.round(a.reduce((n, x) => n + x.seconds, 0) / 60)
  const lessons = (isAdult(st) ? ADULT_LESSONS : LESSONS.filter((l) => l.grade === st.grade)).map((l) => ({ l, st: lessonStats(s, st.id, l.id) }))
  const mastered = lessons.filter((x) => x.st.bestTest >= 0.8 || (x.st.total >= 16 && x.st.acc >= 0.85))
  const weak = lessons.filter((x) => x.st.total >= 6 && x.st.acc < 0.6)
  const errs = Object.entries(a.flatMap((x) => x.wrong).reduce<Record<string, number>>((m, k) => ((m[k] = (m[k] ?? 0) + 1), m), {}))
    .sort((p, q) => q[1] - p[1]).slice(0, 3)
  const now = new Date(); now.setHours(0, 0, 0, 0)
  const days = Array.from({ length: 7 }, (_, k) => {
    const d = now.getTime() - (6 - k) * DAY
    return { label: new Date(d).toLocaleDateString(uiLang() === 'cs' ? 'cs-CZ' : 'vi-VN', { weekday: 'short' }), v: a.filter((x) => dayKey(x.at) === dayKey(d)).reduce((n, x) => n + x.correct, 0) }
  })
  const weeks = Array.from({ length: 4 }, (_, k) => {
    const end = now.getTime() + DAY - (3 - k) * 7 * DAY, start = end - 7 * DAY
    return { label: k === 3 ? tx('Tuần này') : tx('{0} tuần trước', 3 - k), v: a.filter((x) => x.at >= start && x.at < end).reduce((n, x) => n + x.correct, 0) }
  })
  const Bars = ({ rows }: { rows: { label: string; v: number }[] }) => {
    const max = Math.max(1, ...rows.map((r) => r.v))
    return (
      <div className="grid gap-1">
        {rows.map((r, k) => (
          <div key={k} className="grid grid-cols-[5.5rem_1fr_2rem] items-center gap-2 text-sm">
            <span className="truncate text-ink/70">{r.label}</span>
            <span className="h-3 rounded-full bg-ink/5"><span className="block h-full rounded-full bg-[var(--c)]" style={{ width: `${(r.v / max) * 100}%` }} /></span>
            <span className="text-right font-bold tabular-nums">{r.v}</span>
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className={`tone-${st.grade}`}>
      <Card>
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full bg-[var(--cl)] text-3xl">{st.avatar}</span>
          <div><div className="text-xl font-black">{st.name}</div><div className="text-ink/60">{isAdult(st) ? tx('Người lớn · tiếng Séc') : tx("Lớp {0}", st.grade)}</div></div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[['⭐', stars(s, st.id), tx('sao')], ['✅', a.length, tx('lượt học')], ['⏱️', minutes, tx('phút')]].map(([i, v, l]) => (
            <div key={l as string} className="rounded-2xl bg-[var(--cl)] p-2"><div className="text-xl font-black">{i} {v}</div><div className="text-xs font-bold text-ink/60">{l}</div></div>
          ))}
        </div>
        <div className="mt-3 text-sm">{tx("Tỉ lệ đúng:")} <b>{total ? Math.round((correct / total) * 100) : 0}%</b> {tx("· Chuỗi ngày học:")} <b>{streak(s, st.id)}</b></div>

        <div className="mt-4 font-black">{tx("Đã nắm vững")}</div>
        <div className="text-sm">{mastered.length ? mastered.map((x) => pick(x.l.title)).join(' · ') : <span className="text-ink/50">{tx("Chưa có (cần làm bài kiểm tra đạt từ 8/10)")}</span>}</div>
        <div className="mt-3 font-black">{tx("Còn yếu")}</div>
        <div className="text-sm">{weak.length ? weak.map((x) => `${pick(x.l.title)} (${Math.round(x.st.acc * 100)}%)`).join(' · ') : <span className="text-ink/50">{tx("Chưa thấy chủ đề yếu")}</span>}</div>
        <div className="mt-3 font-black">{tx("Lỗi hay gặp")}</div>
        {errs.length ? (
          <ul className="text-sm">{errs.map(([k, n]) => <li key={k}>• {isCs() ? skillNameCs(k) : skillName(k)}: {tx('sai {0} lần', n)}</li>)}</ul>
        ) : <div className="text-sm text-ink/50">{tx("Chưa có dữ liệu")}</div>}

        <SubjectReview attempts={a} grade={st.grade} />
        <TestHistory attempts={a} />

        <div className="mt-4 font-black">{tx("Câu đúng 7 ngày qua")}</div>
        <div className="mt-2"><Bars rows={days} /></div>
        <div className="mt-4 font-black">{tx("Câu đúng 4 tuần qua")}</div>
        <div className="mt-2"><Bars rows={weeks} /></div>
      </Card>
    </div>
  )
}

export function Settings() {
  const s = useStore()
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="tone-p mx-auto max-w-3xl px-4 pb-12">
      <h1 className="pt-2 text-3xl font-black">{tx("Cài đặt")}</h1>
      <Card className="mt-4"><div className="mb-2 text-lg font-black">🌐 Jazyk aplikace · Ngôn ngữ</div><LangSwitch /><p className="mt-2 text-sm text-ink/60">{tx('Tiếng Séc: toàn bộ app bằng tiếng Séc, ẩn tiếng Việt (cho gia đình người Séc).')}</p></Card>
      <div className="mt-4 grid gap-4">
        <VoiceSettings />
        {s.mode === 'cloud' ? <AccountCard /> : (
          <Card className="tone-3 border-2 border-[var(--cl)]">
            <div className="text-lg font-black">{tx("☁️ Dùng trên nhiều máy, cho bạn bè dùng")}</div>
            <p className="mt-1 text-sm text-ink/70">{tx("Đang dùng thử: dữ liệu chỉ nằm trên máy này. Tạo tài khoản gia đình để đồng bộ điểm giữa các máy – dữ liệu hiện có sẽ được chuyển lên.")}</p>
            <Btn className="mt-3 w-full" onClick={() => setState((x) => ({ ...x, mode: null }))}>{tx("Tạo tài khoản / Đăng nhập")}</Btn>
          </Card>
        )}
        {s.students.map((st) => <StudentCard key={st.id} st={st} />)}
        <button onClick={() => setState((x) => ({ ...x, overlay: 'privacy' }))} className="text-left font-bold text-[var(--cd)] underline">{tx("🔐 Chính sách quyền riêng tư (GDPR)")}</button>
        {s.mode === 'cloud' && kids(s).length < entitlements(s).maxStudents && (
          <Card>
            <div className="mb-3 text-lg font-black">{tx("➕ Thêm bé")}</div>
            <StudentForm />
          </Card>
        )}
        {kids(s).length >= entitlements(s).maxStudents && <LockCard kind="student" />}
        {s.mode === 'cloud' && !entitlements(s).upper && <LockCard kind="upper" compact />}
        {s.mode === 'cloud' && !entitlements(s).exam && <LockCard kind="exam" compact />}
        <Card>
          {[
            ...(isCs() ? [] : [['showVi', tx('Hiện tiếng Việt'), tx('Bé chủ yếu học tiếng Séc; bật khi bố mẹ cùng học.')]]),
            ['speak', tx('Tự đọc đề cho lớp 1'), tx('Đọc đề bằng giọng tiếng Séc (cần máy có giọng đọc Séc).')],
            ['keepAwake', tx('Giữ màn hình luôn sáng'), tx('Màn hình không tự tối khi bé đang học (chỉ khi app đang mở).')],
          ].map(([k, t, d]) => (
            <label key={k} className="flex items-center gap-4 border-b border-ink/10 py-3 last:border-0">
              <span className="flex-1"><span className="block font-bold">{t}</span><span className="block text-sm text-ink/60">{d}</span></span>
              <input type="checkbox" className="size-6 accent-[var(--c)]" checked={k === 'keepAwake' ? s.keepAwake !== false : s[k as 'showVi' | 'speak']} onChange={(e) => setState((x) => ({ ...x, [k]: e.target.checked }))} />
            </label>
          ))}
          <div className="flex flex-wrap gap-3 pt-3">
            <Btn tone="soft" onClick={async () => { if (s.mode === 'cloud') { try { await setFamilyPin('') } catch { return alert(tx('Không kết nối được, thử lại sau.')) } } setState((x) => ({ ...x, pin: '' })) }}>{tx("Đổi mã PIN bố mẹ")}</Btn>
            {confirm
              ? <Btn onClick={() => { if (s.mode === 'cloud') void resetCloudProgress(); else resetAll(); setConfirm(false) }} className="bg-rose-600! shadow-none!">{tx("Chắc chắn xoá toàn bộ điểm?")}</Btn>
              : <Btn tone="soft" onClick={() => setConfirm(true)}>{tx("Xoá toàn bộ tiến độ")}</Btn>}
          </div>
        </Card>
      </div>
    </div>
  )
}

function VoiceSettings() {
  const s = useStore()
  const [list, setList] = useState(() => listCzechVoices())
  useEffect(() => {
    const h = () => setList(listCzechVoices())
    const t = setTimeout(h, 500)
    try { speechSynthesis.addEventListener('voiceschanged', h) } catch { /* không hỗ trợ */ }
    return () => { clearTimeout(t); try { speechSynthesis.removeEventListener('voiceschanged', h) } catch { /* */ } }
  }, [])
  const current = list.find((v) => v.voiceURI === s.voiceURI) ?? list.find((v) => /zuzana/i.test(v.name)) ?? list[0]
  return (
    <Card>
      <div className="text-lg font-black">{tx("🔊 Giọng đọc tiếng Séc")}</div>
      {list.length ? (
        <>
          <p className="mt-1 text-sm text-ink/70">{tx("App chỉ đọc bằng giọng tiếng Séc, không dùng giọng tiếng Việt của máy.")}</p>
          <div className="mt-3 grid gap-2">
            {list.map((v) => (
              <button key={v.voiceURI} onClick={() => { setState((x) => ({ ...x, voiceURI: v.voiceURI })); setPreferredVoice(v.voiceURI) }}
                className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-left font-bold ${current?.voiceURI === v.voiceURI ? 'bg-[var(--c)] text-white' : 'bg-[var(--cl)]'}`}>
                <span className="flex-1">{v.name} <span className="text-sm opacity-75">({v.lang})</span></span>
                {current?.voiceURI === v.voiceURI && <span>✓</span>}
              </button>
            ))}
          </div>
          <Btn className="mt-3 w-full" onClick={() => say('Ahoj! Šest krát sedm je čtyřicet dva. Tři čtvrtiny z dvaceti je patnáct.')}>{tx("▶ Thử giọng")}</Btn>
        </>
      ) : (
        <div className="mt-2">
          <p className="font-bold text-rose-700">{tx("Máy này chưa có giọng tiếng Séc nên app sẽ không đọc (để tránh đọc bằng giọng Việt).")}</p>
          {/Android|HarmonyOS|HUAWEI|HONOR/i.test(navigator.userAgent) ? (
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>{tx("Tải app đọc giọng miễn phí RHVoice:")} <a className="font-bold text-[var(--c)] underline" href="https://f-droid.org/packages/com.github.olga_yakovleva.rhvoice.android/" target="_blank" rel="noreferrer">f-droid.org → RHVoice</a> {tx("(bấm „Tải APK“, mở file, cho phép cài).")}</li>
            <li>{tx("Mở RHVoice → chọn")} <b>Čeština</b> {tx("→ tải giọng tiếng Séc.")}</li>
            <li>{tx("Vào")} <b>{tx("Cài đặt")}</b> → <b>{tx("Hỗ trợ tiếp cận")}</b> → <b>{tx("Chuyển văn bản thành giọng nói")}</b> {tx("→ chọn công cụ")} <b>RHVoice</b>.</li>
            <li>{tx("Đóng hẳn Chrome rồi mở lại trang.")}</li>
          </ol>
          ) : (
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>{tx("Mở")} <b>{tx("Cài đặt")}</b> {tx("của iPhone →")} <b>{tx("Trợ năng")}</b> → <b>{tx("Nội dung được đọc")}</b> → <b>{tx("Giọng nói")}</b>.</li>
            <li>{tx("Chọn")} <b>{tx("Tiếng Séc")}</b> {tx("→ tải giọng")} <b>Zuzana</b>.</li>
            <li>{tx("Tắt hẳn Safari (vuốt lên đóng app) rồi mở lại trang.")}</li>
          </ol>
          )}
          {/Android|HarmonyOS|HUAWEI|HONOR/i.test(navigator.userAgent) && <Btn className="mt-3 w-full" onClick={() => say('Ahoj! Šest krát sedm je čtyřicet dva.')}>{tx("▶ Thử giọng")}</Btn>}
          <Btn tone="soft" className="mt-3 w-full" onClick={() => setList(listCzechVoices())}>{tx("🔄 Kiểm tra lại")}</Btn>
        </div>
      )}
      <p className="mt-3 text-sm text-ink/60">{tx("Phiên bản app: {0}", APP_VERSION)}</p>
    </Card>
  )
}

function DeleteAccount() {
  const s = useStore()
  const [step, setStep] = useState(0)
  const [txt, setTxt] = useState('')
  const [err, setErr] = useState('')
  if (s.isAdmin) return null
  if (step === 0) return <button onClick={() => setStep(1)} className="mt-4 text-sm font-bold text-rose-700 underline">{tx("🗑️ Xóa tài khoản và toàn bộ dữ liệu")}</button>
  return (
    <div className="mt-4 rounded-2xl border-2 border-rose-300 bg-rose-50 p-3">
      <div className="font-black text-rose-800">{tx("Xóa vĩnh viễn tài khoản?")}</div>
      <p className="mt-1 text-sm">{tx("Nếu bạn là người duy nhất trong gia đình, gia đình, hồ sơ các bé và toàn bộ điểm sẽ bị xóa ngay, không khôi phục được. Nếu còn bố/mẹ kia, chỉ tài khoản của bạn bị xóa.")}</p>
      <label className="mt-2 block text-sm font-bold">{tx("Gõ chữ XOA để xác nhận")}
        <input value={txt} onChange={(e) => setTxt(e.target.value)} className="mt-1 h-11 w-full rounded-xl border-2 border-rose-300 px-3" /></label>
      {err && <p className="mt-2 font-bold text-rose-700">{err}</p>}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Btn tone="soft" onClick={() => { setStep(0); setTxt('') }}>{tx("Hủy")}</Btn>
        <Btn className="bg-rose-600! shadow-none!" disabled={!['XOA', 'SMAZAT'].includes(txt.trim().toUpperCase())} onClick={async () => { setErr(''); try { await deleteMyAccount() } catch (e) { setErr(viError(e)) } }}>{tx("Xóa vĩnh viễn")}</Btn>
      </div>
    </div>
  )
}

function AccountCard() {
  const s = useStore()
  const [copied, setCopied] = useState(false)
  return (
    <Card className="tone-3">
      <div className="text-lg font-black">{tx("👨‍👩‍👧 Tài khoản gia đình")}</div>
      <div className="mt-2 text-sm">{tx("Đăng nhập:")} <b>{s.email}</b></div>
      <div className="text-sm">{tx("Gia đình:")} <b>{s.family?.name}</b></div>
      <div className="mt-3 rounded-2xl bg-[var(--cl)] p-3">
        <div className="text-sm font-bold">{tx("Mã mời cho bố/mẹ còn lại")}</div>
        <div className="flex items-center gap-3">
          <span className="flex-1 text-3xl font-black tracking-[.3em]">{s.family?.invite_code}</span>
          <Btn tone="soft" className="bg-white!" onClick={async () => { try { await navigator.clipboard.writeText(s.family?.invite_code ?? ''); setCopied(true) } catch { /* */ } }}>{copied ? tx('Đã chép') : tx('Chép')}</Btn>
        </div>
        <p className="mt-1 text-xs text-ink/60">{tx("Người kia tạo tài khoản riêng, chọn „Tham gia gia đình đã có“ và nhập mã này. Chỉ đưa mã cho người trong nhà.")}</p>
      </div>
      {s.pending.length > 0 && <p className="mt-2 text-sm text-amber-700">⏳ {tx('{0} kết quả chờ gửi (đang mất mạng) – sẽ tự gửi khi có mạng.', s.pending.length)}</p>}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <Btn tone="soft" onClick={() => setState((x) => ({ ...x, overlay: 'password' }))}>{tx("🔑 Đổi mật khẩu")}</Btn>
        <Btn tone="soft" onClick={() => void signOut()}>{tx("Đăng xuất")}</Btn>
      </div>
      <DeleteAccount />
    </Card>
  )
}

function StudentCard({ st }: { st: Student }) {
  const s = useStore()
  const cloud = s.mode === 'cloud'
  const [name, setName] = useState(st.name)
  const [pin, setPinV] = useState('')
  const [msg, setMsg] = useState('')
  const [del, setDel] = useState(false)
  const upd = async (p: Partial<Student>) => {
    setMsg('')
    if (!cloud) return setState((x) => ({ ...x, students: x.students.map((y) => (y.id === st.id ? { ...y, ...p } : y)) }))
    try { await updateStudent(st.id, p as { name?: string; grade?: Grade; avatar?: string }) } catch (e) { setMsg(viError(e)) }
  }
  return (
    <Card className={`tone-${st.grade}`}>
      <label className="block text-sm font-bold text-ink/60" htmlFor={`n-${st.id}`}>{tx("Tên hiển thị")}</label>
      <input id={`n-${st.id}`} value={name} maxLength={30} onChange={(e) => setName(e.target.value)} onBlur={() => name.trim() && name !== st.name && void upd({ name: name.trim() })}
        className="mt-1 h-12 w-full rounded-xl border-2 border-ink/15 px-3 text-base font-bold focus:border-[var(--c)] focus:outline-none" />
      {!isAdult(st) && <><div className="mt-3 text-sm font-bold text-ink/60">{tx("Lớp")}</div>
      <div className="mt-1 grid grid-cols-5 gap-2">
        {GRADES.map((g) => (
          <button key={g} onClick={() => (g > 5 && !entitlements(s).upper ? setMsg(tx('Lớp 6–9 đang khóa – cần chủ app duyệt.')) : void upd({ grade: g }))}
            className={`h-11 flex-1 rounded-xl text-sm font-black ${st.grade === g ? 'bg-[var(--c)] text-white' : 'bg-[var(--cl)]'} ${g > 5 && !entitlements(s).upper ? 'opacity-50' : ''}`}>{g > 5 && !entitlements(s).upper ? '🔒 ' : ''}{tx('Lớp {0}', g)}</button>
        ))}
      </div></>}
      <div className="mt-3 text-sm font-bold text-ink/60">{tx("Hình đại diện")}</div>
      <div className="mt-1 flex flex-wrap gap-1">
        {AVATARS.map((av) => (
          <button key={av} onClick={() => void upd({ avatar: av })} className={`size-11 rounded-xl text-2xl ${st.avatar === av ? 'bg-[var(--cl)] ring-2 ring-[var(--c)]' : ''}`}>{av}</button>
        ))}
      </div>
      {cloud && (
        <>
          <div className="mt-4 text-sm font-bold text-ink/60">{tx("Mã PIN của bé:")} {st.hasPin ? tx('🔒 đã đặt') : tx('chưa đặt')}</div>
          <div className="mt-1 flex gap-2">
            <input inputMode="numeric" maxLength={4} placeholder={tx("4 số")} value={pin} onChange={(e) => setPinV(e.target.value.replace(/\D/g, ''))}
              className="h-12 w-28 rounded-xl border-2 border-ink/15 px-3 text-center text-base font-bold tracking-widest focus:border-[var(--c)] focus:outline-none" aria-label={tx("PIN mới")} />
            <Btn tone="soft" disabled={pin.length !== 4} onClick={async () => { try { await setPin(st.id, pin); setPinV(''); setMsg(tx('Đã lưu PIN mới.')) } catch (e) { setMsg(viError(e)) } }}>{tx("Lưu PIN")}</Btn>
            {st.hasPin && <Btn tone="ghost" onClick={async () => { try { await setPin(st.id, ''); setMsg(tx('Đã bỏ PIN.')) } catch (e) { setMsg(viError(e)) } }}>{tx("Bỏ PIN")}</Btn>}
          </div>
          <div className="mt-4">
            {del
              ? <Btn className="bg-rose-600! shadow-none!" onClick={async () => { try { await deleteStudent(st.id) } catch (e) { setMsg(viError(e)) } }}>{tx('Chắc chắn xoá {0} và toàn bộ điểm?', st.name)}</Btn>
              : <Btn tone="ghost" onClick={() => setDel(true)}>{tx("Xoá hồ sơ bé này")}</Btn>}
          </div>
        </>
      )}
      {msg && <p className="mt-2 text-sm font-bold">{msg}</p>}
    </Card>
  )
}
