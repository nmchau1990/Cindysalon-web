// Khu „Tiếng Séc cho người lớn“ (A1–B2): hồ sơ người lớn, trang chủ theo trình độ, bài học, thi thử.
// Dành cho người Việt nên chữ giao diện viết thẳng tiếng Việt (khu này ẩn khi app chạy giao diện tiếng Séc).
import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Level } from '../types'
import { CEFRS, COURSES, COURSE_IDS, adultExamLessonId, adultFree, courseOf, levelFree, isRealie, type AdultExamId, type AdultLessonT, type Cefr, type CourseId, type Q } from '../content/adult'
import { useCourse } from './courseCtx'
import { examLevel } from '../content/adult/examSpeak'
import { getCourseId, getStartLv, setCourseId, useCourseVer } from '../store/course'
import { MAX_ADULTS, adults, entitlements, lessonStats, mine, setState, stars, streak, useStore, type Student } from '../store/progress'
import { addStudent, viError } from '../store/cloud'
import { exKey, loadRecent, rememberQuestions } from '../engine/recent'
import { Btn, Card, SpeakBtn, T } from '../components/ui'
import { LockCard } from './Lock'
import { TheoryList } from '../components/TheoryList'
import { OralExam } from './Produce'
import { TestRun } from './Test'
import { WordsCard } from './Words'
import { AdultPlan } from './AdultPlan'
import { ToolsGrid, printCertificate, type ExtraView } from './AdultExtra'
import { isCs } from '../i18n'
import { tvi } from '../content/adult/table-vi'

const ADULT_AVATARS = ['🧑', '👩', '👨', '👵', '👴', '🌸', '🌿', '⭐']

// ---------- Màn hình chọn người học: khối người lớn ----------
export function AdultSection({ onPick }: { onPick: (id: string) => void }) {
  const s = useStore()
  const [add, setAdd] = useState(false)
  if (isCs()) return null
  const list = adults(s)
  return (
    <div className="mt-8">
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-xl font-black">🌍 Ngoại ngữ cho người lớn</div>
          <div className="text-ink/70">🇨🇿 Tiếng Séc · 🇬🇧 Tiếng Anh · 🇩🇪 Tiếng Đức – từ A1 đến B2, giải thích tiếng Việt</div>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {list.map((st) => (
          <button key={st.id} onClick={() => onPick(st.id)} className="tone-0 group text-left">
            <div className="flex items-center gap-3 rounded-3xl bg-[var(--c)] p-4 text-white shadow-[0_5px_0_var(--cd)] transition group-active:translate-y-1 group-active:shadow-[0_2px_0_var(--cd)]">
              <span className="grid size-14 place-items-center rounded-full bg-white/25 text-3xl">{st.avatar}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xl font-black">{st.name}</span>
                <span className="block text-sm font-bold opacity-90">⭐ {stars(s, st.id)} · 🔥 {streak(s, st.id)} · {levelOf(s, st)}</span>
              </span>
            </div>
          </button>
        ))}
        {list.length < MAX_ADULTS && !add && (
          <button onClick={() => setAdd(true)} className="tone-0 flex items-center gap-3 rounded-3xl border-4 border-dashed border-[var(--c)]/40 bg-white p-4 text-left">
            <span className="grid size-14 place-items-center rounded-full bg-[var(--cl)] text-3xl">➕</span>
            <span><span className="block text-lg font-black">Thêm người học</span><span className="block text-sm text-ink/70">Bố, mẹ, ông bà… mỗi người một hồ sơ</span></span>
          </button>
        )}
      </div>
      {add && <Card className="tone-0 mt-3"><AdultForm onDone={() => setAdd(false)} /></Card>}
    </div>
  )
}

const levelOf = (s: ReturnType<typeof useStore>, st: Student) => {
  const co = COURSES[getCourseId(st.id)], ADULT = co.levels
  const done = (c: Cefr) => ADULT[c].filter((l) => lessonStats(s, st.id, l.id).bestTest >= 0.75).length
  const cur = CEFRS.find((c) => done(c) < ADULT[c].length) ?? 'B2'
  return `${co.flag} ${cur} · ${done(cur)}/${ADULT[cur].length} bài`
}

export function AdultForm({ onDone }: { onDone?: () => void }) {
  const s = useStore()
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(ADULT_AVATARS[0])
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr('')
    if (!name.trim()) return
    if (pin && !/^\d{4}$/.test(pin)) return setErr('Mã PIN phải gồm đúng 4 chữ số (hoặc để trống).')
    if (s.mode !== 'cloud') {
      setState((x) => ({ ...x, students: [...x.students, { id: `a${Date.now()}`, name: name.trim(), grade: 0, avatar }] }))
      onDone?.(); return
    }
    setBusy(true)
    try { await addStudent(name.trim(), 0, avatar, pin); onDone?.() } catch (x) { setErr(viError(x)) } finally { setBusy(false) }
  }
  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="text-lg font-black">🧑 Người học ngoại ngữ</div>
      <label className="grid gap-1">
        <span className="text-sm font-bold text-ink/70">Tên gọi</span>
        <input required maxLength={30} value={name} onChange={(e) => setName(e.target.value)} className="h-12 rounded-xl border-2 border-ink/15 px-3 text-base font-bold focus:border-[var(--c)] focus:outline-none" />
      </label>
      <div className="flex flex-wrap gap-1">
        {ADULT_AVATARS.map((a) => <button type="button" key={a} onClick={() => setAvatar(a)} className={`size-11 rounded-xl text-2xl ${avatar === a ? 'bg-[var(--cl)] ring-2 ring-[var(--c)]' : ''}`}>{a}</button>)}
      </div>
      {s.mode === 'cloud' && (
        <label className="grid gap-1">
          <span className="text-sm font-bold text-ink/70">Mã PIN 4 số (để trống nếu không cần)</span>
          <input inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} className="h-12 w-32 rounded-xl border-2 border-ink/15 px-3 text-center text-base font-bold tracking-widest focus:border-[var(--c)] focus:outline-none" />
        </label>
      )}
      <p className="text-sm text-ink/60">Hồ sơ người lớn không tính vào số bé của gia đình. Một hồ sơ học được cả tiếng Séc, Anh, Đức. Bài học A1 và A2 miễn phí; B1, B2 và thi thử A2–B2 cần chủ app mở.</p>
      {err && <p className="font-bold text-rose-700">{err}</p>}
      <div className="grid grid-cols-2 gap-2">
        {onDone && <Btn tone="soft" onClick={onDone}>Huỷ</Btn>}
        <Btn disabled={busy}>{busy ? 'Đang lưu…' : 'Thêm'}</Btn>
      </div>
    </form>
  )
}

// ---------- Trang chủ người lớn ----------
export function AdultHome({ student, onLesson, onExam, onWords, onProduce, onExtra, startLv }: { startLv?: Cefr; onExtra: (x: ExtraView) => void; student: Student; onLesson: (lid: string) => void; onExam: () => void; onWords: (mode: 'new' | 'review', extra?: number) => void; onProduce: (kind: 'write' | 'speak') => void }) {
  const s = useStore()
  const co = useCourse(), ADULT = co.levels, LEVEL_INFO = co.info
  const open = entitlements(s).adult
  useEffect(() => { scrollTo(0, 0) }, [])
  const [lv, setLv] = useState<Cefr>(() => startLv ?? CEFRS.slice(CEFRS.indexOf(getStartLv(student.id, co.id))).find((c) => ADULT[c].some((l) => lessonStats(s, student.id, l.id).bestTest < 0.75)) ?? getStartLv(student.id, co.id))
  // đổi „Học từ mức“ trên thẻ thử thách → danh sách bài nhảy theo
  useCourseVer()
  const chosen = getStartLv(student.id, co.id)
  const [seen, setSeen] = useState(chosen)
  if (seen !== chosen) { setSeen(chosen); setLv(chosen) }
  const info = LEVEL_INFO[lv]
  const listRef = useRef<HTMLParagraphElement>(null)
  const locked = !levelFree(lv) && !open
  const a1exam = co.exams[0]
  const a1 = mine(s, student.id).filter((a) => a.lessonId === adultExamLessonId(a1exam.id))
  const a1best = Math.max(0, ...a1.map((a) => Math.round((a.correct / a.total) * 100)))
  const a1pass = a1best >= a1exam.pass
  return (
    <div className="mx-auto max-w-3xl px-4 pb-14">
      <CoursePicker student={student} />
      <div className="mt-2 grid grid-cols-4 gap-2 rounded-2xl bg-white p-1 shadow" role="tablist">
        {CEFRS.map((c) => (
          <button key={c} role="tab" aria-selected={lv === c} onClick={() => { setLv(c); setTimeout(() => listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50) }} className={`rounded-xl px-1 py-2 text-center ${lv === c ? 'bg-[var(--c)] text-white' : ''}`}>
            <span className="block text-xl font-black">{LEVEL_INFO[c].icon} {c}</span>
            <span className="block text-xs font-bold leading-tight opacity-80">{LEVEL_INFO[c].vi}{!levelFree(c) && !open ? ' 🔒' : ''}</span>
          </button>
        ))}
      </div>
      <AdultPlan student={student} onWords={(m) => onWords(m)} onLesson={onLesson} />
      <WordsCard student={student} onStart={onWords} />
      <ToolsGrid student={student} onOpen={onExtra} onProduce={onProduce} />
      <p ref={listRef} className="mt-5 scroll-mt-20 rounded-2xl bg-[var(--cl)] p-3 text-[17px]"><b>{LEVEL_INFO[lv].icon} {lv} – {info.cs}.</b> {info.note}</p>
      {locked && <div className="mt-3"><LockCard kind="adult" compact /></div>}
      <div className="mt-4 grid gap-3">
        {ADULT[lv].map((l, k) => {
          const st = lessonStats(s, student.id, l.id)
          const ok = st.bestTest >= 0.75
          const head = isRealie(l.id) && !isRealie(ADULT[lv][k - 1]?.id ?? '')
          return (<div key={l.id} className="grid gap-3">
            {head && <div className="mt-4 rounded-2xl bg-[var(--cl)] p-3"><div className="text-lg font-black">📜 České reálie</div><div className="text-[16px]">Bài thi kiến thức về Séc khi xin quốc tịch: 30 câu, mỗi chủ đề 1 câu, 30 phút. 7 bài dưới đây bao đủ 30 chủ đề.</div></div>}
            <button onClick={() => onLesson(l.id)} className="flex items-center gap-3 rounded-3xl bg-white p-3 text-left shadow">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--cl)] text-3xl">{l.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-ink/50">{isRealie(l.id) ? 'Reálie' : `${lv} · Bài ${k + 1}`}</span>
                <span className="block text-lg font-black leading-tight">{l.title.cs}</span>
                <span className="block text-[16px] leading-snug text-vi">{l.title.vi}</span>
              </span>
              <span className="shrink-0 text-right text-sm font-bold">
                {locked ? '🔒' : ok ? '✅' : st.sessions ? `${Math.round(st.acc * 100)} %` : ''}
              </span>
            </button>
          </div>)
        })}
        {lv === 'A1' && (
          <button onClick={onExam} className={`flex items-center gap-3 rounded-3xl p-4 text-left shadow ${a1pass ? 'bg-green-100' : 'bg-white ring-2 ring-[var(--c)]'}`}>
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--cl)] text-3xl">{a1pass ? '🏅' : '🎓'}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-ink/50">Bài thi cuối A1 {co.flag}</span>
              <span className="block text-lg font-black leading-tight">{a1pass ? 'Đã qua A1 ✅' : 'Thi qua A1'}</span>
              <span className="block text-[16px] leading-snug text-vi">{a1pass ? `Điểm tốt nhất ${a1best} % – có thể học tiếp A2.` : a1.length ? `Tốt nhất ${a1best} % – cần ≥ 60 % để qua.` : `25 câu, 30 phút, đạt ≥ 60 %. Làm khi đã học xong ${ADULT.A1.length} bài.`}</span>
            </span>
            <span className="text-2xl">›</span>
          </button>
        )}
      </div>
      <button onClick={onExam} className="mt-6 flex w-full items-center gap-3 rounded-3xl bg-white p-4 text-left shadow">
        <span className="grid size-12 place-items-center rounded-2xl bg-[var(--cl)] text-2xl">🎯</span>
        <span className="flex-1"><span className="block text-lg font-black">{co.t.exam}</span><span className="block text-sm font-bold text-vi">{co.id === 'cs' ? 'Thi A1 · A2 (thường trú) · B1 (quốc tịch) · B2 · reálie' : `Thi thử ${co.vi} A1 · A2 · B1 · B2`}</span></span>
        <span className="text-2xl">›</span>
      </button>
    </div>
  )
}

// ---------- Một bài học ----------
type Tab = 'learn' | 'practice' | 'test'
export function AdultLesson({ lesson, student, onStart }: { lesson: AdultLessonT; student: Student; onStart: (level: Level) => void }) {
  const s = useStore()
  const [tab, setTab] = useState<Tab>('learn')
  const [run, setRun] = useState<null | { qs: ReturnType<typeof testQs>; min: number }>(null)
  if (!adultFree(lesson.id) && !entitlements(s).adult) return <div className="mx-auto max-w-3xl px-4 pt-4"><LockCard kind="adult" /></div>
  if (run) return (
    <div className="mx-auto max-w-3xl px-4 pb-14">
      <TestRun qs={run.qs} min={run.min} scope="lesson" diff="mix" lesson={lesson} student={student} onNew={() => setRun(null)} />
    </div>
  )
  const d = lesson.data
  return (
    <div className="mx-auto max-w-3xl px-4 pb-14">
      <div className="flex items-center gap-4 pt-2">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--c)] text-4xl">{lesson.icon}</span>
        <div><div className="text-sm font-black text-[var(--cd)]">{lesson.cefr}</div><T big bi={lesson.title} /></div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-white p-1 shadow" role="tablist">
        {([['learn', '📖', 'Học'], ['practice', '✏️', 'Luyện'], ['test', '📝', 'Kiểm tra']] as const).map(([id, i, vi]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`min-h-14 rounded-xl py-2 font-black ${tab === id ? 'bg-[var(--c)] text-white' : 'text-ink/70'}`}>
            <span className="block text-xl">{i}</span>{vi}
          </button>
        ))}
      </div>
      {tab === 'learn' && (
        <div className="mt-5 grid gap-4">
          <Card>
            <div className="text-sm font-black uppercase tracking-wide text-[var(--cd)]">Ngữ pháp & cách dùng</div>
            <div className="mt-3"><TheoryList items={lesson.theory} lang={lesson.lang ?? 'cs'} /></div>
          </Card>
          {d.tables.map((t, k) => (
            <Card key={`t${k}`}>
              <div className="text-sm font-black uppercase tracking-wide text-[var(--cd)]">📊 {t.title}{tvi(t.title) && <span lang="vi" className="block normal-case tracking-normal text-vi">{tvi(t.title)}</span>}</div>
              <div className="-mx-2 mt-2 overflow-x-auto px-2">
                <table className={`w-full border-collapse text-left text-[16px] ${t.rows[0].length > 4 ? 'min-w-max' : ''}`} lang={lesson.lang}>
                  <thead><tr>{t.rows[0].map((c, j) => <th key={j} className="border-b-2 border-[var(--c)] px-2 py-1.5 font-black">{c}{tvi(c) && <span lang="vi" className="block text-[0.8em] font-semibold text-vi">{tvi(c)}</span>}</th>)}</tr></thead>
                  <tbody>{t.rows.slice(1).map((r, i) => (
                    <tr key={i} className="odd:bg-[var(--cl)]/60">{r.map((c, j) => <td key={j} className={`px-2 py-1.5 align-top ${j === 0 ? 'font-bold' : ''}`}>{c}{tvi(c) && <span lang="vi" className="block text-[0.8em] font-normal text-vi">{tvi(c)}</span>}</td>)}</tr>
                  ))}</tbody>
                </table>
              </div>
            </Card>
          ))}
          {d.dialogs.map((g, k) => (
            <Card key={`d${k}`}>
              <div className="flex items-center gap-2">
                <div className="flex-1 text-sm font-black uppercase tracking-wide text-[var(--cd)]">💬 Hội thoại: {g.title}</div>
                <SpeakBtn text={g.lines.map((l) => l.cs).join(' ')} className="size-10! text-lg" />
              </div>
              <ul className="mt-3 grid gap-2">{g.lines.map((ln, i) => {
                const right = ln.who !== g.lines[0].who
                return (
                  <li key={i} className={`flex items-start gap-2 ${right ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`max-w-[85%] rounded-2xl p-3 ${right ? 'bg-[var(--c)] text-white' : 'bg-[var(--cl)]'}`}>
                      <div className="text-xs font-black opacity-70">{ln.who}</div>
                      <div className="text-[17px] font-bold" lang={lesson.lang}>{ln.cs}</div>
                      <div className="text-[15px] opacity-80">{ln.vi}</div>
                    </div>
                    <SpeakBtn text={ln.cs} className="size-9! shrink-0 text-base" />
                  </li>
                )
              })}</ul>
            </Card>
          ))}
          {d.readings.map((r, k) => <ReadingCard key={`r${k}`} r={r} lang={lesson.lang} />)}
          {lesson.remember && (
            <div className="rounded-3xl border-4 border-amber-300 bg-amber-50 p-5">
              <div className="font-black text-amber-700">⭐ {courseOf(lesson.id).t.remember} · Ghi nhớ</div>
              <div className="mt-2 text-xl font-extrabold" lang={lesson.lang}>{lesson.remember.cs}</div>
              <div className="mt-1 text-[17px]">{lesson.remember.vi}</div>
            </div>
          )}
          {lesson.phrases && lesson.phrases.length > 0 && (
            <Card>
              <div className="text-sm font-black uppercase tracking-wide text-[var(--cd)]">🗣️ Mẫu câu dùng ngay</div>
              <ul className="mt-2">{lesson.phrases.map((p, k) => (
                <li key={k} className="flex items-center gap-3 border-t border-ink/10 py-3 first:border-0">
                  <span className="flex-1"><span className="block text-lg font-bold" lang={lesson.lang}>{p.cs}</span><span className="block text-[16px] text-ink/70">{p.vi}</span></span>
                  <SpeakBtn text={p.cs} />
                </li>
              ))}</ul>
            </Card>
          )}
          <Card>
            <div className="text-sm font-black uppercase tracking-wide text-[var(--cd)]">📚 Từ vựng – bấm 🔊 để nghe</div>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {d.words.map(([cs, vi, e]) => (
                <li key={cs} className="flex items-center gap-3 rounded-2xl bg-[var(--cl)] p-2">
                  {e && <span className="text-2xl">{e}</span>}
                  <span className="min-w-0 flex-1"><span className="block text-lg font-black" lang={lesson.lang}>{cs}</span><span className="block text-[15px]">{vi}</span></span>
                  <SpeakBtn text={cs} className="size-10! bg-white! text-lg" />
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <div className="text-lg font-black">💡 Mẹo học</div>
            <p className="mt-1">{lesson.parentTip}</p>
            {lesson.mistakes && lesson.mistakes.length > 0 && (<>
              <div className="mt-3 text-lg font-black">⚠️ Lỗi hay gặp</div>
              <ul className="mt-1 grid list-disc gap-1 pl-5">{lesson.mistakes.map((m, k) => <li key={k}>{m}</li>)}</ul>
            </>)}
          </Card>
          <Btn onClick={() => setTab('practice')} className="w-full">✏️ Luyện tập ngay</Btn>
        </div>
      )}
      {tab === 'practice' && (
        <div className="mt-5 grid gap-3">
          <Card><p className="font-bold">Luyện từng câu, sai được làm lại, có gợi ý. Câu có 🎧 là bài nghe – máy tự đọc, bấm 🔊 để nghe lại.</p></Card>
          {([['easy', '🟢 Dễ – từ vựng'], ['medium', '🟡 Trung bình – ngữ pháp + nghe'], ['hard', '🔴 Khó – như đề thi']] as const).map(([lv, label], k) => (
            <Btn key={lv} tone={k === 0 ? 'main' : 'soft'} onClick={() => onStart(lv)}>{label}</Btn>
          ))}
        </div>
      )}
      {tab === 'test' && (
        <div className="mt-5 grid gap-3">
          <Card><p>Bài kiểm tra có giờ, làm xong mới chấm. Điểm theo thang 1–5 của trường Séc (1 = giỏi nhất). Đạt từ 75 % thì bài được đánh dấu ✅.</p></Card>
          {[[10, 10], [20, 20]].map(([n, min]) => (
            <Btn key={n} tone={n === 10 ? 'main' : 'soft'} onClick={() => {
              const qs = testQs(lesson, n, loadRecent(student.id))
              rememberQuestions(student.id, qs.map((q) => q.ex))
              setRun({ qs, min }); scrollTo(0, 0)
            }}>📝 {n} câu · {min} phút</Btn>
          ))}
          <p className="text-sm text-ink/60">Đã làm: {mine(s, student.id).filter((a) => a.lessonId === lesson.id && a.mode === 'test').length} bài · tốt nhất {Math.round(lessonStats(s, student.id, lesson.id).bestTest * 100)} %</p>
        </div>
      )}
    </div>
  )
}

function ReadingCard({ r, lang }: { r: AdultLessonT['data']['readings'][number]; lang: string }) {
  const [vi, setVi] = useState(false)
  const [ans, setAns] = useState<Record<number, string>>({})
  return (
    <Card>
      <div className="flex items-center gap-2">
        <div className="flex-1 text-sm font-black uppercase tracking-wide text-[var(--cd)]">📄 Bài đọc: {r.title}</div>
        <SpeakBtn text={r.cs} className="size-10! text-lg" />
      </div>
      <p className="mt-2 rounded-2xl bg-[var(--cl)] p-3 text-[18px] leading-relaxed" lang={lang}>{r.cs}</p>
      <button onClick={() => setVi(!vi)} className="mt-2 text-sm font-bold text-[var(--cd)] underline">{vi ? 'Ẩn bản dịch' : '🇻🇳 Xem bản dịch'}</button>
      {vi && <p className="mt-1 text-[16px] text-ink/80">{r.vi}</p>}
      <ol className="mt-3 grid gap-3">{r.qs.map(([q, qv, a, wrong, ev], i) => {
        const picked = ans[i]
        const opts = [a, ...wrong].sort()
        return (
          <li key={i}>
            <div className="font-bold" lang={lang}>{i + 1}. {q}</div>
            <div className="text-sm text-ink/60">{qv}</div>
            <div className="mt-1 flex flex-wrap gap-2">{opts.map((o) => (
              <button key={o} onClick={() => setAns({ ...ans, [i]: o })}
                className={`rounded-xl border-2 px-3 py-1.5 text-left font-bold ${picked === o ? (o === a ? 'border-emerald-500 bg-emerald-50' : 'border-rose-400 bg-rose-50') : 'border-ink/10'}`}>{o}</button>
            ))}</div>
            {picked && <div className={`mt-1 text-sm font-bold ${picked === a ? 'text-emerald-700' : 'text-rose-700'}`}>{picked === a ? '✅ Đúng. ' : '❌ Chưa đúng. '}{ev}</div>}
          </li>
        )
      })}</ol>
    </Card>
  )
}

const testQs = (lesson: AdultLessonT, n: number, avoid: Set<string>) => {
  const out: { ex: ReturnType<AdultLessonT['gen']>; lesson: AdultLessonT }[] = []
  const seen = new Set<string>()
  const lv: Level[] = ['easy', 'medium', 'medium', 'hard', 'hard']
  for (const allow of [false, true]) {
    let g = 0
    while (out.length < n && g++ < 400) {
      const ex = lesson.gen(lv[out.length % lv.length], Math.random)
      const k = ex.prompt.cs + '|' + (ex.speak?.text ?? '') + '|' + (ex.answer ?? '')
      if (seen.has(k) || (!allow && avoid.has(exKey(ex)))) continue
      seen.add(k); out.push({ ex, lesson })
    }
  }
  return out
}

// ---------- Thi thử ----------
// thi thử A1–B2 có thêm phần nói 3 phần (AI chấm) sau phần đọc–nghe; reálie không có
const oralLevel = examLevel

export function AdultExamPage({ student }: { student: Student }) {
  const s = useStore()
  const co = useCourse()
  const open = entitlements(s).adult
  const [run, setRun] = useState<null | { id: AdultExamId; qs: Q[] }>(null)
  const [oralOnly, setOralOnly] = useState<AdultExamId | null>(null)
  if (oralOnly) {
    const e = co.exams.find((x) => x.id === oralOnly)!
    return (
      <div className="mx-auto max-w-3xl px-4 pb-14">
        <OralExam level={oralLevel(e.id)!} examId={e.id} student={student} pass={e.pass} />
        <Btn tone="soft" className="mt-4 w-full" onClick={() => { setOralOnly(null); scrollTo(0, 0) }}>← Về đề thi thử</Btn>
      </div>
    )
  }
  if (run) {
    const e = co.exams.find((x) => x.id === run.id)!
    return (
      <div className="mx-auto max-w-3xl px-4 pb-14">
        <TestRun key={run.qs.length} qs={run.qs} min={e.min} scope="lesson" diff="mix" lesson={run.qs[0].lesson} student={student}
          exam={{ lessonId: adultExamLessonId(e.id), pass: e.pass }} onNew={() => setRun(null)}
          after={oralLevel(e.id) ? (pct) => <OralExam level={oralLevel(e.id)!} examId={e.id} student={student} writtenPct={pct} pass={e.pass} /> : undefined} />
      </div>
    )
  }
  return (
    <div className="mx-auto grid max-w-3xl gap-4 px-4 pb-14">
      <div className="flex items-center gap-4 pt-2">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--c)] text-4xl">🎯</span>
        <T big bi={{ cs: `${co.flag} ${co.t.exam}`, vi: `Thi thử ${co.vi}` }} />
      </div>
      {co.exams.map((e) => {
        const ok = open || !!e.free
        const tries = mine(s, student.id).filter((a) => a.lessonId === adultExamLessonId(e.id))
        const best = Math.max(0, ...tries.map((a) => Math.round((a.correct / a.total) * 100)))
        const slv = oralLevel(e.id)
        const sTries = slv ? mine(s, student.id).filter((a) => a.lessonId === `adoral:${e.id}`) : []
        const sBest = Math.max(0, ...sTries.map((a) => Math.round((a.correct / a.total) * 100)))
        return (
          <Card key={e.id}>
            <div className="flex items-start gap-3">
              <span className="text-4xl">{e.icon}</span>
              <div className="flex-1">
                <div className="text-xl font-black leading-tight">{e.title.cs}</div>
                <div className="font-bold text-vi">{e.title.vi}</div>
                <p className="mt-1 text-[16px]">{e.desc}</p>
                {slv && <p className="mt-1 text-[16px] font-bold">＋ 🗣️ Phần thi nói 3 phần như đề thật (AI chấm) ngay sau khi nộp – phải đạt cả 2 phần như thi thật.</p>}
                <p className="mt-1 text-sm font-bold">⏱ {e.min} phút · đạt ≥ {e.pass} %{tries.length ? ` · đã thi ${tries.length} lần, tốt nhất ${best} %` : ''}</p>
              </div>
            </div>
            <Btn className="mt-3 w-full" disabled={!ok} onClick={() => {
              const qs = co.build(e.id, loadRecent(student.id))
              rememberQuestions(student.id, qs.map((q) => q.ex))
              setRun({ id: e.id, qs }); scrollTo(0, 0)
            }}>{ok ? (slv ? '📝 Đọc – Nghe – Ngữ pháp' : '▶ Bắt đầu') : '🔒 Cần chủ app mở'}</Btn>
            {slv && ok && <Btn tone="soft" className="mt-2 w-full" onClick={() => { setOralOnly(e.id); scrollTo(0, 0) }}>🗣️ Chỉ thi nói{sTries.length ? ` · tốt nhất ${sBest}/100` : ''}</Btn>}
            {best >= e.pass && (() => { const top = tries.reduce((m, t) => (t.correct / t.total > m.correct / m.total ? t : m)); return (
              <Btn tone="soft" className="mt-2 w-full" onClick={() => printCertificate(student.name, co.id === 'cs' ? e.title.cs : `${e.title.cs} – ${co.native}`, best, top.at)}>🏅 Xem chứng nhận</Btn>) })()}
          </Card>
        )
      })}
      {!open && <LockCard kind="adult" />}
      <p className="px-2 text-sm text-ink/60">{co.id === 'cs' ? 'Đề tự soạn theo định dạng bài thi (không phải đề thật). Bài thi A2 đổi định dạng từ 11/4/2026 – xem bài mẫu chính thức trên cestina-pro-cizince.cz. Câu hỏi reálie thật lấy từ ngân hàng công khai của NPI ČR.' : co.id === 'en' ? 'Đề tự soạn theo khung CEFR (không phải đề thật). Đề mẫu chính thức: cambridgeenglish.org (A2 Key, B1 Preliminary, B2 First).' : 'Đề tự soạn theo khung CEFR (không phải đề thật). Đề mẫu chính thức: goethe.de và osd.at (Modelltests A1–B2).'}</p>
    </div>
  )
}

// ---------- chọn thứ tiếng (Séc / Anh / Đức) ----------
function CoursePicker({ student }: { student: Student }) {
  const co = useCourse()
  return (
    <div className="mt-2 grid grid-cols-3 gap-2" role="tablist" aria-label="Chọn thứ tiếng">
      {COURSE_IDS.map((c: CourseId) => {
        const x = COURSES[c]
        return (
          <button key={c} role="tab" aria-selected={co.id === c} onClick={() => { setCourseId(student.id, c); scrollTo(0, 0) }}
            className={`flex items-center justify-center gap-1 rounded-2xl px-1 py-2 font-black shadow ${co.id === c ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
            <span className="text-2xl">{x.flag}</span><span className="text-[15px] leading-tight">{x.vi.replace('tiếng ', 'Tiếng ')}</span>
          </button>
        )
      })}
    </div>
  )
}
