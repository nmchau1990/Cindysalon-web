import { useState } from 'react'
import type { Exercise, Lesson, Level } from '../types'
import { getTeach, COMMON_PHRASES, type Worked } from '../content/textbook'
import { recordAttempt, useStore, type Student } from '../store/progress'
import { fieldOk } from '../engine/util'
import { Btn, CHOICE_CLS, Card, SpeakBtn, T, VisualView, choiceLen } from '../components/ui'
import { TestTab } from './Test'
import { ReportBtn } from './Report'
import { LESSONS } from '../content/curriculum'
import { isCs, tx } from '../i18n'

type Tab = 'learn' | 'practice' | 'test' | 'teach'
const TABS: { id: Tab; icon: string; cs: string; vi: string }[] = [
  { id: 'learn', icon: '📖', cs: 'Výklad', vi: 'Lý thuyết' },
  { id: 'practice', icon: '✏️', cs: 'Cvičení', vi: 'Bài tập' },
  { id: 'test', icon: '📝', cs: 'Test', vi: 'Kiểm tra' },
  { id: 'teach', icon: '👩‍🏫', cs: 'Pro rodiče', vi: 'Mẹ dạy con' },
]

export function LessonPage({ lesson, student, onStart, startTab }: { lesson: Lesson; student: Student; onStart: (mode: 'practice' | 'test', level: Level) => void; startTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(startTab ?? 'learn')
  return (
    <div className="mx-auto max-w-3xl px-4 pb-14">
      <div className="flex items-center gap-4 pt-2">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--c)] text-4xl">{lesson.icon}</span>
        <T big bi={lesson.title} />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1 rounded-2xl bg-white p-1 shadow" role="tablist">
        {TABS.filter((t) => !(isCs() && t.id === 'teach')).map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`min-h-16 rounded-xl px-1 py-2 text-center leading-tight ${tab === t.id ? 'bg-[var(--c)] text-white' : 'text-ink/70'}`}>
            <span className="block text-xl">{t.icon}</span>
            <span className="block text-[16px] font-black">{t.cs}</span>
            <span className="vi-only block text-[15px] font-bold opacity-80">{t.vi}</span>
          </button>
        ))}
      </div>
      <div className="mt-5">
        {tab === 'learn' && <Learn lesson={lesson} onPractice={() => setTab('practice')} />}
        {tab === 'practice' && <PracticeTab lesson={lesson} student={student} onStart={onStart} />}
        {tab === 'test' && <TestTab lesson={lesson} student={student} gradeLessons={LESSONS.filter((l) => l.grade === lesson.grade && (l.subject ?? 'math') === (lesson.subject ?? 'math'))} />}
        {tab === 'teach' && <TeachGuide lesson={lesson} />}
      </div>
    </div>
  )
}

// ---------- 📖 Lý thuyết ----------
function Line({ bi, className = '' }: { bi: { cs: string; vi: string }; className?: string }) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <T bi={bi} className="flex-1" />
      <SpeakBtn text={bi.cs} className="size-10! text-lg" />
    </div>
  )
}

function Learn({ lesson, onPractice }: { lesson: Lesson; onPractice: () => void }) {
  const tb = getTeach(lesson)
  return (
    <div className="grid gap-4">
      <Card>
        <T bi={{ cs: 'Co se naučíme', vi: 'Hôm nay học gì' }} className="text-sm font-black uppercase tracking-wide text-[var(--cd)]" />
        <div className="mt-3 grid gap-4">{lesson.theory.map((b, k) => <Line key={k} bi={b} className="text-lg font-semibold" />)}</div>
      </Card>

      {lesson.vocab && (
        <Card>
          <T bi={{ cs: 'Slovíčka', vi: `Từ vựng – bấm 🔊 để nghe giọng ${lesson.vocabLang === 'de' ? tx('Đức') : 'Anh'}` }} className="text-sm font-black uppercase tracking-wide text-[var(--cd)]" />
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {lesson.vocab.map((w) => (
              <li key={w.en} className="flex items-center gap-3 rounded-2xl bg-[var(--cl)] p-2">
                {w.e && <span className="text-3xl">{w.e}</span>}
                <span className="flex-1"><span className="block text-xl font-black" lang={lesson.vocabLang ?? 'en'}>{w.en}</span><span className="block text-[16px]">{w.cs}<span className="text-vi"> · {w.vi}</span></span></span>
                <SpeakBtn text={w.en} lang={lesson.vocabLang ?? 'en'} className="size-10! bg-white! text-lg" />
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="rounded-3xl border-4 border-amber-300 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <div className="font-black text-amber-700">⭐ Zapamatuj si! <span className="font-bold">{tx("· Ghi nhớ")}</span></div>
            <T bi={tb.remember} className="mt-2 text-xl font-extrabold" />
          </div>
          <SpeakBtn text={tb.remember.cs} />
        </div>
      </div>

      <T bi={{ cs: 'Řešené příklady', vi: 'Ví dụ giải mẫu – xem từng bước' }} className="mt-2 text-xl font-black" />
      {tb.worked.map((w, k) => <WorkedCard key={k} w={w} n={k + 1} />)}

      <Btn onClick={onPractice} className="mt-2 w-full"><T bi={{ cs: '✏️ Teď to zkus sám', vi: 'Giờ con tự làm nhé' }} /></Btn>
    </div>
  )
}

function WorkedCard({ w, n }: { w: Worked; n: number }) {
  const [shown, setShown] = useState(1)
  const all = shown >= w.steps.length
  return (
    <Card>
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--c)] font-black text-white">{n}</span>
        <T bi={w.task} className="flex-1 text-2xl font-black" />
        <SpeakBtn text={w.task.cs} />
      </div>
      {w.visual && <div className="mt-4"><VisualView v={w.visual} /></div>}
      <ol className="mt-4 grid gap-3">
        {w.steps.slice(0, shown).map((s, k) => (
          <li key={k} className={`pop flex items-start gap-3 rounded-2xl p-3 ${k === w.steps.length - 1 && all ? 'bg-emerald-50' : 'bg-[var(--cl)]'}`}>
            <span className="mt-0.5 text-sm font-black text-[var(--cd)]">{k + 1}.</span>
            <T bi={s} className="flex-1 text-lg font-bold" />
            <SpeakBtn text={s.cs} className="size-10! bg-white! text-lg" />
          </li>
        ))}
      </ol>
      {!all && (
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <Btn tone="soft" onClick={() => setShown(shown + 1)}><T bi={{ cs: 'Další krok ▶', vi: 'Bước tiếp theo' }} /></Btn>
          <Btn tone="ghost" onClick={() => setShown(w.steps.length)}>{tx("Vše · Hết")}</Btn>
        </div>
      )}
    </Card>
  )
}

// ---------- ✏️ Luyện tập (trang bài tập như sách) ----------
const SECTIONS: { level: Level; n: number; cs: string; vi: string }[] = [
  { level: 'easy', n: 10, cs: 'Cvičení – lehké', vi: 'Bài tập – dễ' },
  { level: 'medium', n: 10, cs: 'Cvičení – střední', vi: 'Bài tập – trung bình' },
  { level: 'hard', n: 10, cs: 'Cvičení – těžší', vi: 'Bài tập – nâng cao' },
]
const PRACTICE_LEVELS: { id: Level; icon: string; cs: string; vi: string }[] = [
  { id: 'easy', icon: '🌱', cs: 'Lehký', vi: 'Dễ' },
  { id: 'medium', icon: '⭐', cs: 'Střední', vi: 'Trung bình' },
  { id: 'hard', icon: '🚀', cs: 'Těžký', vi: 'Khó' },
]

// Tab Luyện tập: chọn độ khó trên đầu (giống bài kiểm tra), rồi làm 1 trang 10 câu đúng mức đó; trò chơi cũng theo mức đã chọn
function PracticeTab({ lesson, student, onStart }: { lesson: Lesson; student: Student; onStart: (mode: 'practice' | 'test', level: Level) => void }) {
  const [level, setLevel] = useState<Level>('medium')
  const sec = SECTIONS.find((x) => x.level === level)!
  return (
    <div className="grid gap-6">
      <div>
        <T bi={{ cs: 'Obtížnost', vi: 'Độ khó' }} className="mb-2 font-black" />
        <div className="grid grid-cols-3 gap-2">
          {PRACTICE_LEVELS.map((d) => (
            <button key={d.id} onClick={() => setLevel(d.id)} aria-pressed={level === d.id}
              className={`rounded-2xl p-3 text-center ${level === d.id ? 'bg-[var(--c)] text-white' : 'bg-white'}`}>
              <span className="block text-2xl">{d.icon}</span>
              <span className="block font-black">{d.cs}</span>
              <span className="vi-only block text-sm font-bold opacity-80">{d.vi}</span>
            </button>
          ))}
        </div>
        {level === 'easy' && <T bi={{ cs: 'Pozor: do dnešního plánu se počítá jen Střední a Těžký.', vi: 'Lưu ý: kế hoạch hôm nay chỉ tính bài mức Trung bình và Khó.' }} className="mt-2 rounded-2xl bg-amber-50 p-3 text-sm font-bold" />}
      </div>
      <div className="rounded-2xl bg-white/70 p-4 text-[18px]">
        <T bi={{ cs: 'Vypočítej příklady. Pak klepni na „Zkontrolovat“.', vi: 'Con làm hết các câu, rồi bấm „Zkontrolovat“ (Kiểm tra) để chấm cả bài.' }} />
      </div>
      <Section key={level} lesson={lesson} student={student} sec={sec} />
      <Play level={level} onStart={onStart} />
    </div>
  )
}
const LETTERS = 'abcdefghijklmnop'

const genSheet = (lesson: Lesson, level: Level, n: number) => {
  const out: Exercise[] = []
  const seen = new Set<string>()
  let guard = 0
  while (out.length < n && guard++ < 200) {
    const ex = lesson.gen(level, Math.random)
    if (ex.kind === 'match' || seen.has(ex.prompt.cs + JSON.stringify(ex.visual ?? ''))) continue
    seen.add(ex.prompt.cs + JSON.stringify(ex.visual ?? ''))
    out.push(ex)
  }
  return out
}


function Section({ lesson, student, sec }: { lesson: Lesson; student: Student; sec: (typeof SECTIONS)[number] }) {
  const [items, setItems] = useState(() => genSheet(lesson, sec.level, sec.n))
  const [vals, setVals] = useState<string[][]>(() => items.map((e) => (e.fields ?? [{}]).map(() => '')))
  const [status, setStatus] = useState<('ok' | 'bad' | null)[]>(() => items.map(() => null))
  const [shown, setShown] = useState<boolean[]>(() => items.map(() => false))
  const [saved, setSaved] = useState(false)
  const [round, setRound] = useState(0)
  const [started] = useState(Date.now())

  const ok = (ex: Exercise, k: number) =>
    ex.kind === 'choice' ? vals[k][0] === ex.answer : ex.fields!.every((f, j) => fieldOk(f, vals[k][j] ?? ''))
  const filled = vals.every((v) => v.every((x) => x))
  const allOk = status.every((x) => x === 'ok')
  const nOk = status.filter((x) => x === 'ok').length

  const check = () => {
    const st = items.map((e, k) => (ok(e, k) ? 'ok' : 'bad') as 'ok' | 'bad')
    setStatus(st); setRound((r) => r + 1)
    if (!saved) {
      // điểm tính theo lần chấm đầu tiên
      setSaved(true)
      recordAttempt({
          sid: student.id, lessonId: lesson.id, mode: 'practice', level: sec.level, correct: st.filter((x) => x === 'ok').length, total: items.length,
          seconds: Math.round((Date.now() - started) / 1000), at: Date.now(), wrong: items.filter((_, k) => st[k] === 'bad').map((e) => e.skill),
        })
    }
  }
  const fresh = () => {
    const it = genSheet(lesson, sec.level, sec.n)
    setItems(it); setVals(it.map((e) => (e.fields ?? [{}]).map(() => '')))
    setStatus(it.map(() => null)); setShown(it.map(() => false)); setSaved(false)
  }
  const set = (k: number, j: number, v: string) => {
    setVals((all) => all.map((row, i) => (i !== k ? row : row.map((x, jj) => (jj === j ? v : x)))))
    if (status[k] === 'bad') setStatus((st) => st.map((x, i) => (i === k ? null : x)))
  }

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <span className="rounded-xl bg-[var(--c)] px-3 py-1 text-lg font-black text-white">{sec.cs}</span>
        <span className="text-vi font-bold">{sec.vi}</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((ex, k) => {
          const good = status[k] === 'ok'
          const bad = status[k] === 'bad'
          return (
            <div key={k} className={`rounded-3xl border-4 bg-white p-4 ${good ? 'border-emerald-400' : bad ? 'border-rose-400' : 'border-transparent'}`}>
              <div className="flex items-start gap-2">
                <span className="font-black text-[var(--cd)]">{LETTERS[k]})</span>
                <T bi={ex.prompt} className="flex-1 text-lg font-bold" />
                <SpeakBtn text={ex.speak?.text ?? ex.prompt.cs} lang={ex.speak?.lang} className="size-9! text-base" />
              </div>
              <div className="text-right"><ReportBtn lessonId={lesson.id} ex={ex} /></div>
              {ex.visual && <div className="mt-3 origin-top scale-90"><VisualView v={ex.visual} /></div>}
              <div className={`mt-3 ${ex.kind === 'choice' ? CHOICE_CLS[choiceLen(ex.choices!)].wrap : 'flex flex-wrap items-end gap-3'}`}>
                {ex.kind === 'choice' ? ex.choices!.map((c) => (
                  <button key={c} disabled={good} onClick={() => set(k, 0, c)}
                    className={`rounded-2xl border-4 font-black ${CHOICE_CLS[choiceLen(ex.choices!)].btn} ${vals[k][0] === c ? (bad ? 'border-rose-400 bg-rose-50' : 'border-[var(--c)] bg-[var(--cl)]') : 'border-ink/10'}`}>{c}</button>
                )) : ex.fields!.map((f, j) => (
                  <label key={j} className="flex items-center gap-2">
                    {f.label && <span className="text-sm font-bold">{f.label.cs}{f.label.vi !== f.label.cs && <span className="block text-xs text-vi">{f.label.vi}</span>}</span>}
                    <input value={vals[k][j]} disabled={good} onChange={(e) => set(k, j, e.target.value.replace(/[^\d/,.\-−]/g, ''))}
                      inputMode={/[/-]/.test(f.answer) ? 'text' : f.answer.includes(',') ? 'decimal' : 'numeric'} aria-label={`odpověď ${LETTERS[k]}`}
                      className={`h-14 w-28 rounded-2xl border-4 px-3 text-center text-2xl font-black focus:border-[var(--c)] focus:outline-none disabled:bg-emerald-50 ${bad ? 'border-rose-400 bg-rose-50' : 'border-ink/15'}`} />
                    {f.suffix && <span className="font-extrabold">{f.suffix}</span>}
                  </label>
                ))}
                {good && <span className="text-3xl">✅</span>}
              </div>
              {bad && (
                <div key={round} className="shake mt-3 rounded-2xl bg-rose-50 p-3" role="alert">
                  <T bi={ex.kind === 'choice'
                    ? { cs: '✗ To není správně. Vyber znovu!', vi: 'Chưa đúng rồi, con chọn lại nhé!' }
                    : { cs: '✗ To není správně. Oprav to!', vi: 'Chưa đúng rồi, con sửa lại nhé!' }} className="font-black text-rose-700" />
                  <T bi={{ cs: `💡 ${ex.hint.cs}`, vi: ex.hint.vi }} className="mt-1 text-[18px]" />
                  {!shown[k] ? (
                    <button onClick={() => setShown((x) => x.map((v, i) => (i === k ? true : v)))} className="mt-2 text-sm font-bold underline underline-offset-4">{tx("👀 Ukázat řešení · Xem đáp án")}</button>
                  ) : (
                    <div className="mt-2 rounded-xl bg-white p-2 text-[18px]">
                      <div className="font-black">{isCs() ? 'Správně:' : 'Správně · Đáp án:'} {ex.kind === 'choice' ? ex.answer : ex.fields!.map((f) => `${f.answer}${f.suffix ? ' ' + f.suffix : ''}`).join(' / ')}</div>
                      <T bi={ex.explain} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {allOk ? (
          <>
            <div className="grid place-items-center rounded-2xl bg-emerald-100 p-3 text-xl font-black text-emerald-800">🏆 Výborně!{isCs() ? '' : ' · Giỏi lắm!'} {items.length}/{items.length}</div>
            <Btn onClick={fresh}><T bi={{ cs: '🔄 Nové příklady', vi: 'Làm bài mới' }} /></Btn>
          </>
        ) : (
          <>
            <Btn onClick={check} disabled={!filled} className={round ? '' : 'sm:col-span-2'}>
              <T bi={round ? { cs: 'Zkontrolovat znovu', vi: 'Kiểm tra lại' } : { cs: 'Zkontrolovat', vi: 'Kiểm tra cả bài' }} />
            </Btn>
            {round > 0 && <div className="grid place-items-center rounded-2xl bg-white p-3 font-black">✅ {nOk} / {items.length}</div>}
          </>
        )}
      </div>
    </section>
  )
}

// ---------- 👩‍🏫 Mẹ dạy con (tiếng Việt trước) ----------
function PhraseRow({ p }: { p: { cs: string; vi: string } }) {
  return (
    <li className="flex items-center gap-3 border-t border-ink/10 py-3 first:border-0">
      <span className="flex-1">
        <span className="block font-bold">{p.vi}</span>
        <span className="block text-[18px] text-[var(--cd)]" lang="cs">🇨🇿 {p.cs}</span>
      </span>
      <SpeakBtn text={p.cs} />
    </li>
  )
}

function TeachGuide({ lesson }: { lesson: Lesson }) {
  const tb = getTeach(lesson)
  return (
    <div className="grid gap-4" lang="vi">
      <Card className="bg-[var(--cl)]!">
        <div className="text-xl font-black">{tx("Bố mẹ không cần giỏi tiếng Séc")}</div>
        <p className="mt-1">{tx("App đọc tiếng Séc giúp bố mẹ: bấm 🔊 để nghe và bật cho con nghe. Bố mẹ chỉ cần làm theo kế hoạch dưới đây, nói tiếng Việt để giải thích, dùng các câu tiếng Séc có sẵn khi hỏi con.")}</p>
      </Card>

      <Card>
        <div className="text-lg font-black">{tx("📋 Kế hoạch một buổi học (~25 phút)")}</div>
        <ol className="mt-3 grid gap-3">
          {tb.plan.map((p, k) => (
            <li key={k} className="grid grid-cols-[4.5rem_1fr] gap-3">
              <span className="rounded-xl bg-[var(--c)] px-2 py-1 text-center text-sm font-black text-white">{p.time}</span>
              <span>{p.vi}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <div className="text-lg font-black">{tx("💡 Mẹo dạy")}</div>
        <p className="mt-2">{lesson.parentTip}</p>
      </Card>

      {tb.phrases.length > 0 && (
        <Card>
          <div className="text-lg font-black">{tx("🗣️ Câu tiếng Séc nói với con trong bài này")}</div>
          <ul className="mt-2">{tb.phrases.map((p, k) => <PhraseRow key={k} p={p} />)}</ul>
        </Card>
      )}

      {tb.mistakes.length > 0 && (
        <Card>
          <div className="text-lg font-black">{tx("⚠️ Lỗi con hay mắc")}</div>
          <ul className="mt-2 grid list-disc gap-2 pl-5">{tb.mistakes.map((m, k) => <li key={k}>{m}</li>)}</ul>
        </Card>
      )}

      <Card>
        <div className="text-lg font-black">{tx("📚 Từ vựng toán Séc – Việt")}</div>
        <ul className="mt-2">{lesson.terms.map((t, k) => <PhraseRow key={k} p={t} />)}</ul>
      </Card>

      <Card>
        <div className="text-lg font-black">{tx("💬 Câu dùng cho mọi bài")}</div>
        <ul className="mt-2">{COMMON_PHRASES.map((p, k) => <PhraseRow key={k} p={p} />)}</ul>
      </Card>

      <p className="px-2 text-sm text-ink/60">Tham chiếu chương trình: {lesson.rvp}. Thứ tự bài trên lớp tùy bộ sách của trường – xem vở của con để dạy theo đúng cách cô giáo dạy.</p>
    </div>
  )
}

// ---------- 🎮 Trò chơi và kiểm tra ----------
function Play({ level, onStart }: { level: Level; onStart: (mode: 'practice' | 'test', level: Level) => void }) {
  const s = useStore()
  const name = PRACTICE_LEVELS.find((x) => x.id === level)!
  return (
    <div className="grid gap-3">
      <Card>
        <T bi={{ cs: '🎮 Hra: jeden příklad po druhém, sbírej hvězdy ⭐', vi: 'Trò chơi: luyện từng câu, có gợi ý, tự đổi độ khó, nhận sao ⭐' }} className="font-bold" />
      </Card>
      <Btn onClick={() => onStart('practice', level)}>
        <T bi={{ cs: `▶ Hrát – ${name.cs}`, vi: `Chơi – mức ${name.vi}` }} />
      </Btn>
      {!s.showVi && <p className="text-center text-sm text-ink/60">{tx("Bấm CZ ở góc trên để hiện tiếng Việt.")}</p>}
    </div>
  )
}
