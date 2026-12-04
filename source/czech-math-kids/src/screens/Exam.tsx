// Ôn thi vào gymnázium / cấp 3 (Jednotná přijímací zkouška – CERMAT)
import { useState } from 'react'
import type { Lesson } from '../types'
import { entitlements, useStore, mine, type Student } from '../store/progress'
import { LockCard } from './Lock'
import { Btn, Card, T } from '../components/ui'
import { TestRun } from './Test'
import { EXAMS, EXAM_FORMAT, SUBSTITUTE_DATES, buildExam, daysUntil, examById, examFor, examLessonId, examLessons, parseExamId, type ExamId, type ExamQ, type ExamSubject } from '../content/exam'
import { loadRecent, rememberQuestions } from '../engine/recent'

const fmtDate = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${m}. ${y}` }
const SUBJECTS: ExamSubject[] = ['math', 'czech']

export function ExamPage({ student, onLesson }: { student: Student; onLesson: (lid: string) => void }) {
  const s = useStore()
  const [id, setId] = useState<ExamId>(examFor(student.grade)?.id ?? '8')
  const [run, setRun] = useState<null | { qs: ExamQ[]; min: number; lid: string }>(null)
  const [topics, setTopics] = useState<ExamSubject | null>(null)
  const e = examById(id)
  const open = entitlements(s).exam

  if (run)
    return (
      <div className="mx-auto max-w-3xl px-4 pb-14">
        <TestRun key={run.lid + run.qs.length} qs={run.qs} min={run.min} scope="lesson" diff="mix" lesson={run.qs[0].lesson as Lesson} student={student}
          exam={{ lessonId: run.lid }} onNew={() => setRun(null)} />
      </div>
    )

  const start = (subject: ExamSubject, quick: boolean) => {
    const qs = buildExam(id, subject, quick, Math.random, loadRecent(student.id))
    rememberQuestions(student.id, qs.map((q) => q.ex))
    setRun({ qs, min: quick ? 20 : EXAM_FORMAT[subject].min, lid: examLessonId(id, subject, quick) })
    scrollTo(0, 0)
  }
  const days = daysUntil(e.dates[0])
  const history = mine(s, student.id).filter((a) => a.lessonId.startsWith(`exam:${id}:`)).slice(-8).reverse()

  return (
    <div className="mx-auto grid max-w-3xl gap-4 px-4 pb-14">
      <div className="flex items-center gap-4 pt-2">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--c)] text-4xl">🎯</span>
        <T big bi={{ cs: 'Přijímačky nanečisto', vi: 'Ôn thi vào gymnázium / cấp 3' }} />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {EXAMS.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} aria-pressed={id === x.id}
            className={`rounded-2xl p-2 text-center ${id === x.id ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
            <span className="block text-2xl">{x.icon}</span>
            <span className="block text-sm font-black leading-tight">{x.short}</span>
            <span className="block text-xs font-bold opacity-80">{x.from.vi}</span>
          </button>
        ))}
      </div>

      <Card>
        <T bi={{ cs: `${e.title.cs} – ${e.from.cs}`, vi: `${e.title.vi} – ${e.from.vi}` }} className="text-lg font-black" />
        <div className="mt-3 flex items-center gap-4 rounded-2xl bg-[var(--cl)] p-3">
          <span className="shrink-0 text-5xl font-black tabular-nums text-[var(--cd)]">{Math.max(0, days)}</span>
          <T className="flex-1 font-bold" bi={{ cs: 'dní do 1. termínu jednotné přijímací zkoušky', vi: 'ngày nữa đến lần thi thứ nhất' }} />
        </div>
        <ul className="mt-3 grid gap-1 text-[17px]">
          <li>📅 <b>1. termín:</b> {fmtDate(e.dates[0])} · <b>2. termín:</b> {fmtDate(e.dates[1])}</li>
          <li>🔁 <b>Náhradní termín:</b> {fmtDate(SUBSTITUTE_DATES[0])} a {fmtDate(SUBSTITUTE_DATES[1])} <span className="text-vi">(thi bù nếu ốm)</span></li>
          <li className="text-vi">Thi 2 lần, tính kết quả tốt hơn của từng môn.</li>
        </ul>
      </Card>

      {!open && <LockCard kind="exam" />}

      {SUBJECTS.map((sub) => {
        const f = EXAM_FORMAT[sub]
        const best = Math.max(0, ...mine(s, student.id).filter((a) => a.lessonId === examLessonId(id, sub, false)).map((a) => a.correct))
        return (
          <Card key={sub}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{f.icon}</span>
              <div className="flex-1">
                <T bi={{ cs: f.cs, vi: f.vi }} className="text-lg font-black" />
                <div className="text-sm font-bold text-ink/70">⏱ {f.min} min · {f.points} bodů{best > 0 && ` · nejlepší / cao nhất: ${best} b.`}</div>
              </div>
            </div>
            {open && <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Btn onClick={() => start(sub, false)}><T bi={{ cs: `🎯 Zkouška nanečisto (${f.min} min)`, vi: 'Thi thử đầy đủ như thật' }} /></Btn>
              <Btn tone="soft" onClick={() => start(sub, true)}><T bi={{ cs: '⚡ Rychlý trénink (20 min)', vi: 'Luyện nhanh 20 phút' }} /></Btn>
            </div>}
            <button onClick={() => setTopics(topics === sub ? null : sub)} className="mt-3 w-full rounded-xl bg-[var(--cl)] p-2 text-sm font-black">
              📚 {topics === sub ? 'Skrýt témata · Ẩn' : 'Témata k opakování · Các bài cần ôn'}
            </button>
            {topics === sub && (
              <ul className="mt-2 grid gap-1">
                {examLessons(id, sub).map((l) => (
                  <li key={l.id}>
                    <button onClick={() => onLesson(l.id)} className="flex w-full items-center gap-3 rounded-xl bg-white p-2 text-left shadow-sm">
                      <span className="text-2xl">{l.icon}</span>
                      <span className="flex-1"><span className="block font-bold">{l.title.cs}</span><span className="block text-sm text-vi">{l.title.vi} · lớp {l.grade}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )
      })}

      {history.length > 0 && (
        <Card>
          <T bi={{ cs: 'Moje zkoušky nanečisto', vi: 'Các lần thi thử gần đây' }} className="font-black" />
          <ul className="mt-2 grid gap-2">
            {history.map((a, k) => {
              const p = parseExamId(a.lessonId)
              const pct = a.correct / a.total
              return (
                <li key={k} className="flex items-center gap-3">
                  <span className="text-2xl">{EXAM_FORMAT[p.subject]?.icon}</span>
                  <span className="flex-1 text-sm font-bold">{EXAM_FORMAT[p.subject]?.vi}{p.quick ? ' (luyện nhanh)' : ''} · {new Date(a.at).toLocaleDateString('vi-VN')}</span>
                  <span className="h-3 w-24 overflow-hidden rounded-full bg-ink/10"><span className="block h-full bg-[var(--c)]" style={{ width: `${pct * 100}%` }} /></span>
                  <span className="w-20 text-right font-black tabular-nums">{a.correct}/{a.total} b.</span>
                </li>
              )
            })}
          </ul>
        </Card>
      )}

      <Card className="text-[17px]" >
        <div className="font-black">👨‍👩‍👧 Dành cho bố mẹ</div>
        <ul className="mt-2 grid list-disc gap-2 pl-5">
          <li>Kỳ thi chung do CERMAT tổ chức: <b>Toán 70 phút</b>, <b>Tiếng Séc 60 phút</b>, mỗi môn tối đa <b>50 điểm</b>. Thi Toán buổi sáng trước, tiếng Séc sau.</li>
          <li>Kết quả kỳ thi chung chiếm ít nhất 60 % tổng điểm xét tuyển; phần còn lại do từng trường tự quy định (điểm học bạ, bài thi riêng…).</li>
          <li>Phòng thi chỉ cho mang bút bi xanh/đen, bút chì và đồ vẽ hình – <b>không dùng máy tính</b>. Khi luyện ở nhà cũng nên tính tay.</li>
          <li>Đề thi các năm trước kèm đáp án có miễn phí trên <b>prijimacky.cermat.cz</b> – nên in ra cho con làm thử trên giấy, bấm giờ thật.</li>
          <li>Học sinh từng học ở nước ngoài có thể được xin miễn bài thi tiếng Séc (nhà trường kiểm tra tiếng Séc bằng phỏng vấn) – điều kiện cụ thể hỏi trường.</li>
          <li>Đề thi thử trong app được ghép từ bài tập tự sinh và câu hỏi theo kiểu đề CERMAT, <b>không phải đề thật</b>. Dùng để luyện tốc độ và tìm phần yếu.</li>
        </ul>
      </Card>
    </div>
  )
}
