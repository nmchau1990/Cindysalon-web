// Các tính năng học thêm theo mô hình app ngoại ngữ lớn (Duolingo, Busuu, Babbel):
// ôn lỗi sai, kiểm tra trình độ, sổ tay ngữ pháp, luyện phát âm, thi nói với AI, chứng nhận.
import { theoryTr } from '../components/TheoryList'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Exercise, Lesson } from '../types'
import { CEFRS, courseOf, isRealie, levelFree, type Cefr } from '../content/adult'
import { useCourse } from './courseCtx'
import { setStartLv } from '../store/course'
import { entitlements, recordAttempt, useStore, type Student } from '../store/progress'
import { loadMistakes, type Mistake } from '../store/mistakes'
import { sb } from '../store/cloud'
import { shuffle } from '../engine/util'
import { Btn, Card, HideVi, SpeakBtn, VisualView, say } from '../components/ui'
import { Practice } from './Practice'
import { AI_ERR, AiBox, AiLock, recCtor, type AiResult, type Rec } from './Produce'
import { LockCard } from './Lock'
import { tvi } from '../content/adult/table-vi'

export type ExtraView = 'mistakes' | 'place' | 'grammar' | 'pron' | 'chat'
const levelOpen = (c: Cefr, open: boolean) => levelFree(c) || open

// ---------- ô công cụ trên trang chủ người lớn ----------
const mineC = (sid: string, c: string) => loadMistakes(sid).filter((m) => courseOf(m.ex.skill).id === c)
export function useMistakeCount(sid: string) {
  const c = useCourse().id
  const [n, setN] = useState(() => mineC(sid, c).length)
  useEffect(() => {
    const h = () => setN(mineC(sid, c).length)
    addEventListener('cmk-mistakes', h); h()
    return () => removeEventListener('cmk-mistakes', h)
  }, [sid, c])
  return n
}
export function ToolsGrid({ student, onOpen, onProduce }: { student: Student; onOpen: (v: ExtraView) => void; onProduce: (k: 'write' | 'speak') => void }) {
  const n = useMistakeCount(student.id)
  const t = useCourse().t
  const items: { k: string; icon: string; cs: string; vi: string; go: () => void; hot?: boolean }[] = [
    { k: 'w', icon: '✍️', cs: t.write, vi: 'Luyện viết', go: () => onProduce('write') },
    { k: 's', icon: '🗣️', cs: t.speak, vi: 'Luyện nói', go: () => onProduce('speak') },
    { k: 'm', icon: '🩹', cs: t.mistakes, vi: n ? `Lỗi sai · ${n}` : 'Lỗi sai', go: () => onOpen('mistakes'), hot: n > 0 },
    { k: 'p', icon: '🧭', cs: t.level, vi: 'Trình độ', go: () => onOpen('place') },
    { k: 'g', icon: '📘', cs: t.grammar, vi: 'Ngữ pháp', go: () => onOpen('grammar') },
    { k: 'r', icon: '👄', cs: t.pron, vi: 'Phát âm', go: () => onOpen('pron') },
    { k: 'c', icon: '🤖', cs: t.chat, vi: 'Nói với AI', go: () => onOpen('chat') },
  ]
  return (
    <div className="mt-3 grid grid-cols-4 gap-2">
      {items.map((it) => (
        <button key={it.k} onClick={it.go} aria-label={`${it.cs} – ${it.vi}`} className={`flex flex-col items-center gap-1 rounded-2xl bg-white px-1 py-2 text-center shadow ${it.hot ? 'ring-2 ring-amber-400' : ''}`}>
          <span className="text-3xl leading-none">{it.icon}</span>
          <span className="text-[13px] font-black leading-tight">{it.cs}</span>
          <span className="text-[12px] font-bold leading-tight text-vi">{it.vi}</span>
        </button>
      ))}
    </div>
  )
}

// ---------- ôn lỗi sai ----------
export function MistakeSession({ student, onExit }: { student: Student; onExit: () => void }) {
  const co = useCourse()
  const [list] = useState<Mistake[]>(() => shuffle(Math.random, mineC(student.id, co.id)).slice(0, 10))
  const lesson = useMemo<Lesson>(() => {
    let i = 0
    return {
      id: 'mistakes', grade: 0, subject: 'adult', icon: '🩹', title: { cs: co.t.myMistakes, vi: 'Ôn lỗi sai' }, rvp: '', theory: [], examples: [], terms: [], parentTip: '',
      gen: () => { const m = list[i % Math.max(1, list.length)]; i++; return { ...m.ex, choices: shuffle(Math.random, m.ex.choices ?? []) } as Exercise },
    }
  }, [list, co.t.myMistakes])
  if (!list.length)
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <div className="text-6xl">🎉</div>
        <div className="mt-3 text-2xl font-black">{co.t.noMistakes}</div>
        <p className="mt-2 text-[17px] text-vi">Chưa có câu sai nào cần ôn. Câu bạn làm sai trong bài luyện, bài kiểm tra và đề thi thử sẽ tự vào đây. Làm đúng 2 lần liên tiếp thì câu rời sổ.</p>
        <Btn className="mt-6" onClick={onExit}>← Về trang chính</Btn>
      </div>
    )
  return <Practice key="mistakes" student={student} lesson={lesson} mode="practice" startLevel="medium" count={list.length} onExit={onExit} />
}

// ---------- kiểm tra trình độ (thích ứng: qua mức → lên mức tiếp) ----------
const PER = 6, PASS = 4
const placeQs = (ADULT: ReturnType<typeof useCourse>['levels'], lv: Cefr): { ex: Exercise; lid: string }[] => {
  const pool = ADULT[lv].filter((l) => !isRealie(l.id))
  const out: { ex: Exercise; lid: string }[] = [], seen = new Set<string>()
  let guard = 0
  while (out.length < PER && guard++ < 500) {
    const l = pool[Math.floor(Math.random() * pool.length)]
    const ex = l.gen(Math.random() < 0.5 ? 'medium' : 'hard', Math.random)
    const k = ex.prompt.cs + '|' + ex.answer
    if (ex.kind !== 'choice' || ex.visual?.type === 'text' || seen.has(k)) continue
    seen.add(k); out.push({ ex, lid: l.id })
  }
  return out
}
export function PlacementTest({ student, onGo }: { student: Student; onGo: (lv: Cefr) => void }) {
  const co = useCourse(), LEVEL_INFO = co.info
  const [lvI, setLvI] = useState(0)
  const [qs, setQs] = useState(() => placeQs(co.levels, 'A1'))
  const [i, setI] = useState(0)
  const [right, setRight] = useState(0)
  const [pick, setPick] = useState<string | null>(null)
  const [passed, setPassed] = useState<Cefr[]>([])
  const [end, setEnd] = useState<null | Cefr | 'none'>(null)
  const [started] = useState(Date.now())
  const q = qs[i]
  useEffect(() => { if (q?.ex.skill.endsWith('-listen') && q.ex.speak) say(q.ex.speak.text, true, q.ex.speak.lang) }, [q])
  const finish = (p: Cefr[]) => {
    const best: Cefr | 'none' = p.length ? p[p.length - 1] : 'none'
    setEnd(best)
    recordAttempt({ sid: student.id, lessonId: co.id === 'cs' ? 'adplace' : `adplace:${co.id}`, mode: 'test', level: 'mix', correct: p.length, total: CEFRS.length, seconds: Math.round((Date.now() - started) / 1000), at: Date.now(), wrong: [] })
  }
  const next = () => {
    const ok = pick === q.ex.answer
    const r = right + (ok ? 1 : 0)
    setPick(null)
    if (i + 1 < qs.length) { setRight(r); setI(i + 1); return }
    // hết 6 câu của mức này
    if (r >= PASS) {
      const p = [...passed, CEFRS[lvI]]
      setPassed(p)
      if (lvI + 1 < CEFRS.length) { const n = lvI + 1; setLvI(n); setQs(placeQs(co.levels, CEFRS[n])); setI(0); setRight(0); return }
      return finish(p)
    }
    finish(passed)
  }
  if (end) {
    const start: Cefr = end === 'none' ? 'A1' : CEFRS[Math.min(CEFRS.indexOf(end) + 1, CEFRS.length - 1)]
    return (
      <div className="mx-auto max-w-xl px-4 py-8 text-center">
        <div className="text-6xl">🧭</div>
        <div className="mt-3 text-2xl font-black">{end === 'none' ? co.t.startLv : co.t.yourLv(end)}</div>
        <p className="mt-2 text-[17px]">
          {end === 'none' ? 'Bạn nên bắt đầu từ mức A1 – từ chào hỏi, số đếm, gia đình.'
            : end === 'B2' ? 'Bạn đã vững cả B2! Ôn đề thi thử B2 và luyện viết – nói để giữ trình độ.'
            : `Bạn đã vững mức ${end}. Nên học tiếp mức ${start} – ${LEVEL_INFO[start].vi.toLowerCase()}.`}
        </p>
        <p className="mt-2 text-sm text-ink/60">Kết quả chỉ là ước lượng nhanh (mỗi mức {PER} câu, đúng từ {PASS} câu là qua). Muốn chắc chắn, làm đề thi thử của mức đó.</p>
        <Btn className="mt-6 w-full" onClick={() => { setStartLv(student.id, co.id, start); onGo(start) }}>▶ Học mức {start}</Btn>
        <p className="mt-2 text-sm text-ink/60">Bấm nút này: thử thách hôm nay và từ mới sẽ bắt đầu từ mức {start} (đổi lại được ở „Học từ mức“ trên thẻ thử thách).</p>
      </div>
    )
  }
  return (
    <div className="mx-auto grid max-w-2xl gap-3 px-4 pb-14">
      <div className="flex items-center justify-between pt-2">
        <div className="text-xl font-black">🧭 {co.t.placement} {co.flag} · {CEFRS[lvI]}</div>
        <div className="text-sm font-bold text-ink/60">Câu {i + 1}/{PER}</div>
      </div>
      <div className="flex gap-1">{CEFRS.map((c, k) => <div key={c} className={`h-2 flex-1 rounded-full ${k < lvI ? 'bg-green-500' : k === lvI ? 'bg-[var(--c)]' : 'bg-ink/10'}`} />)}</div>
      <Card>
        <div className="flex items-start gap-2">
          <div className="flex-1 text-xl font-black leading-snug">{q.ex.prompt.cs}</div>
          {q.ex.speak && <SpeakBtn text={q.ex.speak.text} lang={q.ex.speak.lang} />}
        </div>
        {q.ex.visual && <div className="mt-3"><HideVi.Provider value><VisualView v={q.ex.visual} /></HideVi.Provider></div>}
        <div className="mt-4 grid gap-2">
          {q.ex.choices!.map((c) => (
            <button key={c} onClick={() => setPick(c)} className={`min-h-12 rounded-2xl border-2 p-3 text-left text-[18px] font-bold ${pick === c ? 'border-[var(--c)] bg-[var(--cl)]' : 'border-ink/10 bg-white'}`}>{c}</button>
          ))}
        </div>
      </Card>
      <Btn disabled={!pick} onClick={next}>{i + 1 < PER ? 'Tiếp →' : 'Xong mức này →'}</Btn>
      <p className="text-center text-sm text-ink/60">Không đoán bừa – không biết thì chọn đáp án bạn thấy gần nhất. Bài kiểm tra tự lên mức khi bạn làm tốt.</p>
    </div>
  )
}

// ---------- sổ tay ngữ pháp (Busuu „Grammar review“) ----------
export function GrammarBook({ student, onLesson }: { student: Student; onLesson: (lid: string) => void }) {
  const s = useStore()
  const open = entitlements(s).adult
  const co = useCourse(), ADULT = co.levels
  const [lv, setLv] = useState<Cefr>('A1')
  const [q, setQ] = useState('')
  const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const nq = norm(q.trim())
  const levels = nq ? CEFRS : [lv]
  void student
  return (
    <div className="mx-auto grid max-w-3xl gap-3 px-4 pb-14">
      <div className="flex items-center gap-3 pt-2"><span className="text-4xl">📘</span><div><div className="text-2xl font-black">{co.t.grammarBook} {co.flag}</div><div className="font-bold text-vi">Sổ tay ngữ pháp – tra nhanh mọi bảng và quy tắc</div></div></div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={co.t.search} className="h-12 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 text-[17px] outline-none focus:border-[var(--c)]" />
      {!nq && (
        <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-1 shadow" role="tablist">
          {CEFRS.map((c) => <button key={c} role="tab" aria-selected={lv === c} onClick={() => setLv(c)} className={`rounded-xl py-2 text-lg font-black ${lv === c ? 'bg-[var(--c)] text-white' : ''}`}>{c}{levelOpen(c, open) ? '' : ' 🔒'}</button>)}
        </div>
      )}
      {levels.flatMap((c) => ADULT[c].filter((l) => !isRealie(l.id)).map((l) => {
        const text = norm([l.title.cs, l.title.vi, ...l.theory.flatMap((t) => [t.cs, t.vi]), ...l.data.tables.flatMap((t) => [t.title, ...t.rows.flat()])].join(' '))
        if (nq && !text.includes(nq)) return null
        const locked = !levelOpen(c, open)
        return (
          <details key={l.id} className="rounded-3xl bg-white p-4 shadow" open={!!nq}>
            <summary className="cursor-pointer list-none">
              <span className="text-sm font-bold text-ink/50">{c}</span>
              <span className="block text-lg font-black leading-tight">{l.icon} {l.title.cs}</span>
              <span className="block text-[15px] text-vi">{l.title.vi}</span>
            </summary>
            {locked ? <p className="mt-3 text-sm font-bold text-amber-800">🔒 Mức {c} cần chủ app mở.</p> : (
              <div className="mt-3 grid gap-3">
                {l.theory.slice(0, 8).map((t, k) => (
                  <div key={k} className="flex items-start gap-2"><div className="flex-1"><div className="font-bold">{t.cs}</div>{theoryTr(t) && <div className="text-[15px] font-semibold text-sky-800">= {theoryTr(t)}</div>}<div className="text-[15px] text-ink/80">💡 {t.vi}</div></div><SpeakBtn text={t.cs} className="size-9 text-base" /></div>
                ))}
                {l.data.tables.map((t) => (
                  <div key={t.title} className="overflow-x-auto">
                    <div className="mb-1 font-black">{t.title}{tvi(t.title) && <span lang="vi" className="block text-[15px] font-semibold text-vi">{tvi(t.title)}</span>}</div>
                    <table className={`w-full border-collapse text-[15px] ${t.rows[0].length > 4 ? 'min-w-max' : ''}`}>
                      <thead><tr>{t.rows[0].map((h, k) => <th key={k} className="border border-ink/10 bg-[var(--cl)] p-2 text-left">{h}{tvi(h) && <span lang="vi" className="block text-[0.8em] font-semibold text-vi">{tvi(h)}</span>}</th>)}</tr></thead>
                      <tbody>{t.rows.slice(1).map((r, k) => <tr key={k}>{r.map((x, j) => <td key={j} className="border border-ink/10 p-2">{x}{tvi(x) && <span lang="vi" className="block text-[0.8em] text-vi">{tvi(x)}</span>}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                ))}
                <button onClick={() => onLesson(l.id)} className="justify-self-start font-bold text-[var(--cd)] underline">Mở bài học →</button>
              </div>
            )}
          </details>
        )
      }))}
    </div>
  )
}

// ---------- micro: nghe giọng nói (tiếng đang học) ----------
function useMic(onFinal: (t: string) => void, lang = 'cs-CZ') {
  const Ctor = recCtor()
  const [rec, setRec] = useState<Rec | null>(null)
  const [live, setLive] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => () => rec?.stop(), [rec])
  const toggle = () => {
    if (rec) { rec.stop(); return }
    if (!Ctor) return
    setErr('')
    const r = new Ctor()
    r.lang = lang; r.interimResults = true; r.continuous = false
    r.onresult = (e) => {
      let fin = '', tmp = ''
      for (let i = 0; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) fin += x[0].transcript; else tmp += x[0].transcript }
      if (fin) onFinal(fin.trim())
      setLive(tmp)
    }
    r.onerror = (e) => setErr(e.error === 'not-allowed' ? 'Chưa cho phép micro. Vào Cài đặt điện thoại → trình duyệt → Micro → Cho phép.' : 'Không nghe rõ, thử lại.')
    r.onend = () => { setRec(null); setLive('') }
    try { r.start(); setRec(r) } catch { setErr('Không bật được micro.') }
  }
  return { supported: !!Ctor, on: !!rec, live, err, toggle }
}
const words = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean)

// ---------- luyện phát âm (đọc câu mẫu → tô màu từ đúng/sai) ----------
export function PronPage({ student }: { student: Student }) {
  const s = useStore()
  const open = entitlements(s).adult
  const co = useCourse(), ADULT = co.levels
  const [lv, setLv] = useState<Cefr>('A1')
  const pool = useMemo(() => shuffle(Math.random, ADULT[lv].flatMap((l) => l.phrases ?? []).filter((p) => words(p.cs).length >= 2 && words(p.cs).length <= 14)), [lv, ADULT])
  const [i, setI] = useState(0)
  const [heard, setHeard] = useState('')
  const mic = useMic((t) => setHeard((h) => (h ? h + ' ' : '') + t), co.rec)
  const p = pool[i % Math.max(1, pool.length)]
  const target = p ? words(p.cs) : []
  const got = new Set(words(heard))
  const okN = target.filter((w) => got.has(w)).length
  const pct = target.length ? Math.round((okN / target.length) * 100) : 0
  const next = () => {
    if (heard) recordAttempt({ sid: student.id, lessonId: co.id === 'cs' ? 'adpron' : `adpron:${co.id}`, mode: 'practice', level: 'medium', correct: pct >= 80 ? 1 : 0, total: 1, seconds: 0, at: Date.now(), wrong: pct >= 80 ? [] : ['adult-pron'] })
    setHeard(''); setI(i + 1)
  }
  return (
    <div className="mx-auto grid max-w-2xl gap-3 px-4 pb-14">
      <div className="flex items-center gap-3 pt-2"><span className="text-4xl">👄</span><div><div className="text-2xl font-black">{co.t.pron} {co.flag}</div><div className="font-bold text-vi">Luyện phát âm: nghe mẫu → đọc to → xem từ nào máy nghe đúng</div></div></div>
      <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-1 shadow" role="tablist">
        {CEFRS.map((c) => <button key={c} role="tab" aria-selected={lv === c} onClick={() => { setLv(c); setI(0); setHeard('') }} className={`rounded-xl py-2 text-lg font-black ${lv === c ? 'bg-[var(--c)] text-white' : ''}`}>{c}{levelOpen(c, open) ? '' : ' 🔒'}</button>)}
      </div>
      {!levelOpen(lv, open) ? <LockCard kind="adult" compact /> : !p ? null : (
        <>
          <Card>
            <div className="flex items-start gap-2">
              <div className="flex-1 text-2xl font-black leading-snug">
                {heard ? p.cs.split(/\s+/).map((w, k) => { const ok = got.has(words(w)[0] ?? ''); return <span key={k} className={ok ? 'text-green-700' : 'text-red-600 underline decoration-wavy'}>{w} </span> }) : p.cs}
              </div>
              <SpeakBtn text={p.cs} />
            </div>
            <div className="mt-1 text-[16px] text-vi">{p.vi}</div>
          </Card>
          <div className="grid justify-items-center gap-2">
            {mic.supported ? (
              <button onClick={mic.toggle} className={`grid size-24 place-items-center rounded-full text-5xl text-white shadow-lg ${mic.on ? 'animate-pulse bg-red-500' : 'bg-[var(--c)]'}`} aria-label="Đọc">{mic.on ? '⏹' : '🎤'}</button>
            ) : <p className="text-center text-sm text-ink/60">Trình duyệt này không nghe được giọng nói. Hãy mở app bằng Safari (iPhone) hoặc Chrome (Android).</p>}
            {mic.live && <div className="text-ink/60">{mic.live}…</div>}
            {mic.err && <p className="font-bold text-amber-800">{mic.err}</p>}
          </div>
          {heard && (
            <Card className={pct >= 80 ? 'ring-2 ring-green-500' : 'ring-2 ring-amber-500'}>
              <div className="text-2xl font-black">{pct >= 80 ? '🎉 ' + co.t.great[0] : pct >= 50 ? '👍 ' + co.t.great[1] : '💪 ' + co.t.great[2]} · {pct} %</div>
              <div className="mt-1 text-sm text-ink/60">Máy nghe được: „{heard}“</div>
              <p className="mt-2 text-[15px]">Từ <b className="text-red-600">màu đỏ</b> là từ máy chưa nhận ra – nghe mẫu 🔊 rồi đọc lại chậm, rõ từng âm ({co.t.pronTip}).</p>
            </Card>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Btn tone="soft" onClick={() => setHeard('')}>↺ Đọc lại</Btn>
            <Btn onClick={next}>Câu tiếp →</Btn>
          </div>
        </>
      )}
    </div>
  )
}

// ---------- thi nói thử với AI (giám khảo hỏi 4 câu, chấm cả buổi) ----------
const TOPICS_CS: Record<Cefr, string[]> = {
  A1: ['Představení a rodina', 'Můj den', 'Nákupy a jídlo', 'Bydlení'],
  A2: ['Práce a povolání', 'Volný čas a dovolená', 'U lékaře', 'Život v Česku'],
  B1: ['Vzdělání a děti', 'Podnikání', 'Česko a Vietnam – svátky a tradice', 'Média a technologie'],
  B2: ['Integrace cizinců', 'Životní prostředí', 'Pracovní trh a kariéra', 'Bydlení a ekonomika'],
}
const TOPICS: Record<string, Record<Cefr, string[]>> = {
  cs: TOPICS_CS,
  en: {
    A1: ['About me and my family', 'My day', 'Food and shopping', 'My home'],
    A2: ['Work and jobs', 'Holidays and free time', 'Health', 'Travelling'],
    B1: ['Customer service', 'Education and learning', 'Technology in my life', 'Festivals and traditions'],
    B2: ['Working abroad', 'The environment', 'Running a small business', 'Social media'],
  },
  de: {
    A1: ['Ich und meine Familie', 'Mein Tag', 'Essen und Einkaufen', 'Meine Wohnung'],
    A2: ['Arbeit und Beruf', 'Urlaub und Freizeit', 'Beim Arzt', 'Unterwegs'],
    B1: ['Kunden im Salon', 'Leben in Österreich', 'Schule und Kinder', 'Feste und Traditionen'],
    B2: ['Arbeitswelt und Karriere', 'Umwelt', 'Selbstständig sein', 'Medien und Digitalisierung'],
  },
}
type Msg = { r: 'ai' | 'me'; t: string }
export function ChatPage({ student }: { student: Student }) {
  const s = useStore()
  const ent = entitlements(s)
  const co = useCourse()
  const [lv, setLv] = useState<Cefr>('A2')
  const [topic, setTopic] = useState<string | null>(null)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [useId, setUseId] = useState(0)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [res, setRes] = useState<AiResult | null>(null)
  const mic = useMic((t) => setText((v) => (v ? v + ' ' : '') + t), co.rec)
  const bottom = useRef<HTMLDivElement>(null)
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, res])
  const call = async (history: Msg[], tp: string, id: number) => {
    setBusy(true); setErr('')
    try {
      const { data, error } = await sb.functions.invoke('cmk-ai-grade', { body: { mode: 'chat', lang: co.id, student_id: student.id, level: lv, topic: tp, history, use_id: id || undefined } })
      if (error) throw error
      if (data?.error) { setErr(AI_ERR[data.error] ?? 'Không kết nối được AI, thử lại sau.'); return }
      setUseId(data.use_id)
      if (data.done) {
        setRes(data.result)
        recordAttempt({ sid: student.id, lessonId: co.id === 'cs' ? `adchat:${lv.toLowerCase()}` : `adchat:${co.id}-${lv.toLowerCase()}`, mode: 'test', level: 'mix', correct: Math.round(Math.max(0, Math.min(100, data.result.score)) / 10), total: 10, seconds: 0, at: Date.now(), wrong: [] })
      } else { setMsgs([...history, { r: 'ai', t: data.reply }]); say(data.reply, true, co.lang) }
    } catch { setErr('Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.') }
    finally { setBusy(false) }
  }
  if (s.mode !== 'cloud') return <div className="mx-auto max-w-2xl px-4 pt-4"><Card><div className="text-xl font-black">🤖 {co.t.chat} · AI</div><p className="mt-2">Thi nói với AI chỉ có khi đăng nhập tài khoản gia đình.</p></Card></div>
  if (!ent.ai) return <div className="mx-auto grid max-w-2xl gap-3 px-4 pt-4"><Card><div className="text-xl font-black">🤖 {co.t.chat} · AI</div><p className="mt-2 text-[17px]">AI đóng vai giám khảo, hỏi bạn 4 câu theo chủ đề như phần thi nói, rồi chấm điểm cả buổi và chỉ lỗi bằng tiếng Việt.</p></Card><AiLock /></div>
  if (!topic)
    return (
      <div className="mx-auto grid max-w-2xl gap-3 px-4 pb-14">
        <div className="flex items-center gap-3 pt-2"><span className="text-4xl">🤖</span><div><div className="text-2xl font-black">{co.t.chat} · AI {co.flag}</div><div className="font-bold text-vi">Thi nói thử: AI là giám khảo, hỏi 4 câu rồi chấm cả buổi</div></div></div>
        <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-1 shadow" role="tablist">
          {CEFRS.map((c) => <button key={c} role="tab" aria-selected={lv === c} onClick={() => setLv(c)} className={`rounded-xl py-2 text-lg font-black ${lv === c ? 'bg-[var(--c)] text-white' : ''}`}>{c}{levelOpen(c, ent.adult) ? '' : ' 🔒'}</button>)}
        </div>
        {!levelOpen(lv, ent.adult) ? <LockCard kind="adult" compact /> : TOPICS[co.id][lv].map((t) => (
          <button key={t} onClick={() => { setTopic(t); setMsgs([]); setUseId(0); setRes(null); void call([], t, 0) }} className="rounded-3xl bg-white p-4 text-left text-lg font-black shadow">💬 {t}</button>
        ))}
        <p className="text-sm text-ink/60">Mỗi buổi tính là 1 lượt AI (trong 5 lượt/ngày). Trả lời bằng 🎤 hoặc gõ phím, mỗi câu 2–3 câu nói.</p>
      </div>
    )
  const mine = msgs.filter((m) => m.r === 'me').length
  return (
    <div className="mx-auto grid max-w-2xl gap-3 px-4 pb-14">
      <div className="flex items-center justify-between pt-2"><div className="text-xl font-black">💬 {topic} · {lv}</div><div className="text-sm font-bold text-ink/60">{Math.min(mine, 4)}/4</div></div>
      {msgs.map((m, k) => (
        <div key={k} className={`max-w-[85%] rounded-3xl p-3 text-[18px] shadow ${m.r === 'ai' ? 'justify-self-start bg-white' : 'justify-self-end bg-[var(--cl)]'}`}>
          {m.r === 'ai' && <span className="mr-1">🧑‍🏫</span>}{m.t}
          {m.r === 'ai' && <button onClick={() => say(m.t, false, co.lang)} className="ml-2 align-middle text-lg" aria-label="Nghe">🔊</button>}
        </div>
      ))}
      {busy && <div className="justify-self-start rounded-3xl bg-white p-3 text-ink/60 shadow">⏳ …</div>}
      {err && <p className="rounded-2xl bg-amber-50 p-3 font-bold text-amber-800">{err}</p>}
      {res ? (
        <>
          <AiBox r={res} left={null} />
          <Btn onClick={() => setTopic(null)}>Buổi mới</Btn>
        </>
      ) : msgs.length > 0 && !busy && (
        <div className="sticky bottom-2 grid gap-2 rounded-3xl bg-white p-3 shadow-lg">
          <textarea value={text + (mic.live ? (text ? ' ' : '') + mic.live : '')} onChange={(e) => setText(e.target.value)} rows={2} lang={co.lang} placeholder={`${co.t.answer} (bấm 🎤 để nói)`} className="w-full rounded-2xl border-2 border-ink/10 p-3 text-[17px] outline-none focus:border-[var(--c)]" />
          {mic.err && <p className="text-sm font-bold text-amber-800">{mic.err}</p>}
          <div className="grid grid-cols-[auto_1fr] gap-2">
            {mic.supported && <button onClick={mic.toggle} className={`grid size-12 place-items-center rounded-2xl text-2xl text-white ${mic.on ? 'animate-pulse bg-red-500' : 'bg-[var(--c)]'}`} aria-label="Nói">{mic.on ? '⏹' : '🎤'}</button>}
            <Btn disabled={!text.trim()} onClick={() => { const h: Msg[] = [...msgs, { r: 'me', t: text.trim() }]; setMsgs(h); setText(''); void call(h, topic, useId) }}>{mine >= 3 ? 'Gửi & chấm điểm' : 'Gửi →'}</Btn>
          </div>
        </div>
      )}
      <div ref={bottom} />
    </div>
  )
}

// ---------- chứng nhận khi qua đề thi thử ----------
export const printCertificate = (name: string, title: string, pct: number, at: number) => {
  const w = window.open('', '_blank')
  if (!w) return
  const d = new Date(at).toLocaleDateString('cs-CZ')
  const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
  w.document.write(`<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>Osvědčení – ${esc(title)}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:Georgia,serif;margin:0;padding:24px;background:#f6f1e7;color:#1d2440}.c{max-width:720px;margin:auto;background:#fff;border:10px double #1e4f8a;padding:40px;text-align:center}
h1{font-size:34px;margin:8px 0}.n{font-size:30px;font-weight:bold;margin:18px 0;color:#1e4f8a}.s{font-size:18px;line-height:1.6}.f{margin-top:30px;font-size:13px;color:#666}
button{margin:20px auto 0;display:block;font-size:18px;padding:10px 24px;border-radius:12px;border:0;background:#1e4f8a;color:#fff}@media print{button{display:none}body{background:#fff}}</style></head>
<body><div class="c"><div style="font-size:54px">🏅</div><h1>Osvědčení · Chứng nhận</h1><div class="s">Tímto potvrzujeme, že · Xác nhận rằng</div><div class="n">${esc(name)}</div>
<div class="s">úspěšně složil(a) cvičnou zkoušku · đã làm đạt bài thi thử<br><b>${esc(title)}</b><br>s výsledkem <b>${pct} %</b> · dne ${d}</div>
<div class="f">Czech Kids – cindysalon.at/hoc · Cvičný test v aplikaci, nejde o oficiální certifikát. Đây là chứng nhận luyện tập trong app, không phải chứng chỉ chính thức.</div></div>
<button onclick="print()">🖨️ In / Lưu PDF</button></body></html>`)
  w.document.close()
}
