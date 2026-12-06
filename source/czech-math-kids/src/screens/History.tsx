// Lịch sử bài kiểm tra & thi thử của một bé: biểu đồ % đúng theo thời gian, xu hướng, tiến bộ từng bài.
import { useState } from 'react'
import { LESSONS, SUBJECTS, lessonById } from '../content/curriculum'
import { ALL_EXAMS as ADULT_EXAMS, ALL_ADULT_LESSONS as ADULT_LESSONS, adultExamLessonId, courseOfAttempt } from '../content/adult'
import { ALL_SPEAK as SPEAK_TASKS, ALL_WRITE as WRITE_TASKS } from '../content/adult/produceAll'
import type { Attempt } from '../store/progress'
import { znamka } from '../engine/grade'
import { isCs, pick, tx, uiLang } from '../i18n'

const LV_VI: Record<string, string> = { easy: tx('dễ'), medium: tx('trung bình'), hard: 'khó', mix: tx('trộn'), expert: tx('học sinh giỏi') }
const pct = (t: Attempt) => (t.total ? Math.round((t.correct / t.total) * 100) : 0)
const date = (at: number) => new Date(at).toLocaleDateString(uiLang() === 'cs' ? 'cs-CZ' : 'vi-VN', { day: 'numeric', month: 'numeric' })
const dateY = (at: number) => new Date(at).toLocaleDateString(uiLang() === 'cs' ? 'cs-CZ' : 'vi-VN', { day: 'numeric', month: 'numeric', year: '2-digit' })
const subjOf = (t: Attempt) => (/^(adexam|words|adwrite|adspeak|adchat|adoral|adplace|adpron):|^(mistakes|adplace|adpron)$/.test(t.lessonId) ? 'adult' : t.lessonId.startsWith('all:') ? t.lessonId.split(':')[1] : lessonById(t.lessonId)?.subject ?? 'math')
const nameOf = (t: Attempt) => {
  if (t.lessonId.startsWith('all:')) return tx('Tổng hợp {0}', SUBJECTS.find((x) => x.id === t.lessonId.split(':')[1])?.[isCs() ? 'cs' : 'vi'] ?? '')
  const fl = ({ en: ' 🇬🇧', de: ' 🇩🇪' } as Record<string, string>)[courseOfAttempt(t.lessonId)] ?? ''
  if (t.lessonId.startsWith('words:')) return (t.lessonId.startsWith('words:new') ? 'Từ mới hôm nay' : 'Ôn từ vựng') + fl
  if (t.lessonId === 'mistakes') return 'Ôn lỗi sai'
  if (t.lessonId.startsWith('adplace')) return 'Kiểm tra trình độ' + fl
  if (t.lessonId.startsWith('adpron')) return 'Luyện phát âm' + fl
  if (t.lessonId.startsWith('adoral:')) return `Thi thử – phần nói (${t.lessonId.slice(7).replace(/^(en|de)-/, '').toUpperCase()})${fl}`
  if (t.lessonId.startsWith('adchat:')) return `Thi nói với AI (${t.lessonId.slice(7).replace(/^(en|de)-/, '').toUpperCase()})${fl}`
  if (/^ad(write|speak):/.test(t.lessonId)) {
    const id = t.lessonId.split(':')[1]
    const w = WRITE_TASKS.find((x) => x.id === id), sp = SPEAK_TASKS.find((x) => x.id === id)
    return w ? `Viết: ${w.title.vi}` : sp ? `Nói: ${sp.q.vi}` : t.lessonId
  }
  if (t.lessonId.startsWith('adexam:')) return ADULT_EXAMS.find((e) => adultExamLessonId(e.id) === t.lessonId)?.title.vi ?? t.lessonId
  if (t.lessonId.startsWith('exam:')) {
    const [, id, sub, q] = t.lessonId.split(':')
    return `${sub === 'math' ? tx('Toán') : tx('Tiếng Séc')} · ${id === '4' ? tx('cấp 3') : tx('gym. {0} năm', id)}${q ? tx(' · nhanh') : ''}`
  }
  const l = lessonById(t.lessonId)
  return l ? pick(l.title) : t.lessonId
}
// nhãn điểm có dấu trừ, tính lại từ số câu đúng (bài cũ cũng hiện đúng)
const glabel = (t: Attempt) => (t.total ? znamka(t.correct, t.total).label : String(t.znamka ?? ''))
const gradeColor = (z?: number) => (z === undefined ? 'bg-ink/40' : z <= 2 ? 'bg-emerald-500' : z === 3 ? 'bg-amber-500' : 'bg-rose-500')
const dotColor = (p: number) => (p >= 75 ? '#10b981' : p >= 50 ? '#f59e0b' : '#f43f5e')

// Xu hướng: trung bình 3 bài gần nhất so với 3 bài trước đó
const trend = (list: Attempt[]) => {
  if (list.length < 2) return null
  const k = Math.min(3, Math.floor(list.length / 2))
  const avg = (xs: Attempt[]) => xs.reduce((n, t) => n + pct(t), 0) / xs.length
  const d = Math.round(avg(list.slice(-k)) - avg(list.slice(-2 * k, -k)))
  return d >= 5 ? { icon: '📈', text: tx('Tiến bộ: +{0} điểm %', d), cls: 'bg-emerald-100 text-emerald-800' }
    : d <= -5 ? { icon: '📉', text: tx('Đi xuống: {0} điểm % – nên ôn lại', d), cls: 'bg-rose-100 text-rose-800' }
      : { icon: '➡️', text: tx('Ổn định'), cls: 'bg-ink/5 text-ink/70' }
}

function Chart({ list, max = 100, unit = '%' }: { list: Attempt[]; max?: number; unit?: string }) {
  const pts = list.slice(-15)
  const W = 320, H = 130, L = 30, R = 8, T = 10, B = 22
  const x = (i: number) => (pts.length === 1 ? (L + W - R) / 2 : L + (i * (W - L - R)) / (pts.length - 1))
  const val = (t: Attempt) => (unit === '%' ? pct(t) : t.correct)
  const y = (v: number) => T + (1 - v / max) * (H - T - B)
  const ticks = [0, Math.round(max / 2), max]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={tx("Biểu đồ kết quả theo thời gian")}>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={0.1} />
          <text x={L - 4} y={y(v) + 4} fontSize="10" textAnchor="end" fill="currentColor" fillOpacity={0.5}>{v}{unit === '%' ? '%' : ''}</text>
        </g>
      ))}
      {pts.length > 1 && <polyline fill="none" stroke="var(--c)" strokeWidth="2.5" strokeLinejoin="round" points={pts.map((t, i) => `${x(i)},${y(val(t))}`).join(' ')} />}
      {pts.map((t, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(val(t))} r="5" fill={dotColor(pct(t))} stroke="white" strokeWidth="1.5"><title>{`${nameOf(t)} · ${val(t)}${unit} · ${date(t.at)}`}</title></circle>
          {(pts.length <= 8 || i % 2 === pts.length % 2 || i === pts.length - 1) && (
            <text x={x(i)} y={H - 6} fontSize="9" textAnchor="middle" fill="currentColor" fillOpacity={0.5}>{date(t.at)}</text>
          )}
        </g>
      ))}
    </svg>
  )
}

export function TestHistory({ attempts }: { attempts: Attempt[] }) {
  const tests = attempts.filter((x) => x.mode === 'test' && x.znamka !== undefined && !x.lessonId.startsWith('exam:')).sort((p, q) => p.at - q.at)
  const exams = attempts.filter((x) => x.lessonId.startsWith('exam:')).sort((p, q) => p.at - q.at)
  const subs = [...new Set(tests.map(subjOf))]
  const [sub, setSub] = useState<string>('all')
  const [all, setAll] = useState(false)
  const shown = sub === 'all' ? tests : tests.filter((t) => subjOf(t) === sub)
  const tr = trend(shown)

  // Từng bài đã kiểm tra từ 2 lần: điểm lần đầu → lần gần nhất
  const byLesson = Object.values(shown.reduce<Record<string, Attempt[]>>((m, t) => ((m[t.lessonId] ??= []).push(t), m), {}))
    .filter((xs) => xs.length >= 2).sort((p, q) => q[q.length - 1].at - p[p.length - 1].at).slice(0, 6)

  const list = [...shown].reverse()
  const examGroups = Object.values(exams.reduce<Record<string, Attempt[]>>((m, t) => ((m[t.lessonId] ??= []).push(t), m), {}))

  return (
    <div>
      <div className="mt-4 font-black">{tx("📊 Lịch sử bài kiểm tra")}</div>
      {!tests.length ? <div className="text-sm text-ink/50">{tx("Chưa làm bài kiểm tra nào")}</div> : (<>
        {subs.length > 1 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['all', ...subs].map((id) => (
              <button key={id} onClick={() => setSub(id)}
                className={`rounded-full px-3 py-1 text-sm font-bold ${sub === id ? 'bg-[var(--c)] text-white' : 'bg-ink/5'}`}>
                {id === 'all' ? tx('Tất cả') : `${SUBJECTS.find((x) => x.id === id)?.icon ?? ''} ${SUBJECTS.find((x) => x.id === id)?.[isCs() ? 'cs' : 'vi'] ?? id}`}
              </button>
            ))}
          </div>
        )}
        <Chart list={shown} />
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
          {tr && <span className={`rounded-full px-3 py-1 font-bold ${tr.cls}`}>{tr.icon} {tr.text}</span>}
          <span className="text-ink/60">{tx('{0} bài · trung bình {1}%', shown.length, shown.length ? Math.round(shown.reduce((n, t) => n + pct(t), 0) / shown.length) : 0)}</span>
        </div>

        {byLesson.length > 0 && (<>
          <div className="mt-3 text-sm font-black">{tx("Tiến bộ từng bài (điểm 1–5)")}</div>
          <ul className="mt-1 grid gap-1 text-sm">
            {byLesson.map((xs) => {
              const first = xs[0].znamka!, last = xs[xs.length - 1].znamka!
              return (
                <li key={xs[0].lessonId} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate">{nameOf(xs[0])}</span>
                  <span className="flex items-center gap-0.5">
                    {xs.slice(-5).map((t, k) => <span key={k} className={`grid h-6 min-w-6 place-items-center rounded-full px-1 text-xs font-black text-white ${gradeColor(t.znamka)}`}>{glabel(t)}</span>)}
                  </span>
                  <span className="w-5 text-center">{last < first ? '⬆️' : last > first ? '⬇️' : '·'}</span>
                </li>
              )
            })}
          </ul>
        </>)}

        <div className="mt-3 text-sm font-black">{tx("Các lần kiểm tra")}</div>
        <ul className="mt-1 grid gap-1 text-sm">
          {(all ? list : list.slice(0, 5)).map((t, k) => (
            <li key={k} className="flex items-center gap-2">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full font-black text-white ${gradeColor(t.znamka)}`}>{glabel(t)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate">{nameOf(t)}</span>
                <span className="text-xs text-ink/60">{tx('{0}/{1} đúng', t.correct, t.total)} · {pct(t)}%{LV_VI[t.level] ? ` · ${LV_VI[t.level]}` : ''} · {Math.max(1, Math.round(t.seconds / 60))}{t.minutes ? `/${t.minutes}` : ''} {tx('phút')}</span>
              </span>
              <span className="shrink-0 text-ink/50">{dateY(t.at)}</span>
            </li>
          ))}
        </ul>
        {list.length > 5 && (
          <button onClick={() => setAll(!all)} className="mt-1 text-sm font-bold text-[var(--cd)] underline">
            {all ? tx('Thu gọn') : tx('Xem tất cả {0} bài', list.length)}
          </button>
        )}
      </>)}

      {examGroups.length > 0 && (<>
        <div className="mt-4 font-black">{tx("🎯 Thi thử vào gymnázium / cấp 3 (điểm /50)")}</div>
        {examGroups.map((xs) => {
          const tre = trend(xs)
          return (
            <div key={xs[0].lessonId} className="mt-2 rounded-2xl bg-ink/[.03] p-2">
              <div className="flex items-center justify-between gap-2 text-sm">
                <b>{nameOf(xs[0])}</b>
                <span className="text-ink/60">{tx('gần nhất {0}/{1} · cao nhất {2}', xs[xs.length - 1].correct, xs[xs.length - 1].total, Math.max(...xs.map((t) => t.correct)))}</span>
              </div>
              {xs.length > 1 && <Chart list={xs} max={xs[0].total || 50} unit=" b." />}
              {tre && xs.length > 1 && <span className={`mt-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold ${tre.cls}`}>{tre.icon} {tre.text}</span>}
            </div>
          )
        })}
      </>)}
    </div>
  )
}

// Đánh giá từng môn: tỉ lệ đúng (ưu tiên 20 lượt gần nhất), điểm kiểm tra trung bình, chủ đề đã vững, bài yếu nhất
const verdict = (p: number) => (p >= 85 ? { t: tx('Giỏi'), c: 'bg-emerald-500' } : p >= 70 ? { t: 'Khá', c: 'bg-lime-600' } : p >= 50 ? { t: tx('Trung bình'), c: 'bg-amber-500' } : { t: tx('Cần ôn thêm'), c: 'bg-rose-500' })

export function SubjectReview({ attempts, grade }: { attempts: Attempt[]; grade: number }) {
  const learn = attempts.filter((x) => !x.lessonId.startsWith('exam:')).sort((p, q) => p.at - q.at)
  const subs = SUBJECTS.filter((sub) => learn.some((t) => subjOf(t) === sub.id))
  if (!subs.length) return null
  return (
    <div>
      <div className="mt-4 font-black">{tx("📚 Đánh giá từng môn")}</div>
      <div className="mt-2 grid gap-2">
        {subs.map((sub) => {
          const mine = learn.filter((t) => subjOf(t) === sub.id)
          const recent = mine.slice(-20)
          const c = recent.reduce((n, t) => n + t.correct, 0), tot = recent.reduce((n, t) => n + t.total, 0)
          const acc = tot ? Math.round((c / tot) * 100) : 0
          const tests = mine.filter((t) => t.mode === 'test' && t.znamka !== undefined)
          const avgZ = tests.length ? tests.reduce((n, t) => n + t.znamka!, 0) / tests.length : 0
          const lessons = sub.id === 'adult' ? ADULT_LESSONS : LESSONS.filter((l) => l.grade === grade && (l.subject ?? 'math') === sub.id)
          const st = lessons.map((l) => {
            const xs = mine.filter((t) => t.lessonId === l.id)
            const cc = xs.reduce((n, t) => n + t.correct, 0), tt = xs.reduce((n, t) => n + t.total, 0)
            const best = Math.max(0, ...xs.filter((t) => t.mode === 'test').map((t) => t.correct / t.total))
            return { l, tt, acc: tt ? cc / tt : 0, ok: best >= 0.8 || (tt >= 16 && cc / tt >= 0.85) }
          })
          const done = st.filter((x) => x.ok).length
          const tried = st.filter((x) => x.tt > 0).length
          const weakest = st.filter((x) => x.tt >= 6 && !x.ok).sort((p, q) => p.acc - q.acc)[0]
          const tr = trend(tests)
          const v = verdict(acc)
          return (
            <div key={sub.id} className="rounded-2xl bg-ink/[.03] p-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{sub.icon}</span>
                <b className="min-w-0 flex-1 truncate">{pick(sub)}</b>
                <span className={`shrink-0 rounded-full px-3 py-0.5 text-sm font-black text-white ${v.c}`}>{v.t}</span>
              </div>
              <div className="mt-2 h-2.5 rounded-full bg-ink/10"><div className={`h-full rounded-full ${v.c}`} style={{ width: `${acc}%` }} /></div>
              <div className="mt-2 grid grid-cols-3 gap-1 text-center text-sm">
                <div><div className="font-black">{acc}%</div><div className="text-xs text-ink/60">{tx("tỉ lệ đúng")}</div></div>
                <div><div className="font-black">{tests.length ? avgZ.toFixed(1).replace('.', ',') : '–'}</div><div className="text-xs text-ink/60">{tx('điểm TB · {0} KT', tests.length)}</div></div>
                <div><div className="font-black">{done}/{lessons.length || tried}</div><div className="text-xs text-ink/60">{tx("chủ đề vững")}</div></div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                {tr && tests.length > 1 && <span className={`rounded-full px-2 py-0.5 font-bold ${tr.cls}`}>{tr.icon} {tr.text}</span>}
                {weakest && <span className="rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-800">{tx('Nên ôn:')} {pick(weakest.l.title)} ({Math.round(weakest.acc * 100)}%)</span>}
                {lessons.length > tried && <span className="rounded-full bg-ink/5 px-2 py-0.5 text-ink/70">{tx('Chưa học {0} chủ đề', lessons.length - tried)}</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
