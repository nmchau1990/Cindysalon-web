// Luyện viết + luyện nói (người lớn). Tự so với bài mẫu (miễn phí) hoặc nhờ AI chấm
// (Edge Function cmk-ai-grade, giữ khóa trên máy chủ, giới hạn 5 lượt/người/ngày).
import { useEffect, useRef, useState } from 'react'
import { CEFRS, levelFree, type Cefr } from '../content/adult'
import { countWords, writeLocked, type SpeakTask, type WriteTask } from '../content/adult/produce'
import { PRODUCE } from '../content/adult/produceAll'
import { buildSpeakExam } from '../content/adult/examSpeak'
import { useCourse } from './courseCtx'
import { entitlements, mine, recordAttempt, useStore, type Student } from '../store/progress'
import { sb } from '../store/cloud'
import { Btn, Card, SpeakBtn } from '../components/ui'
import { LockCard } from './Lock'

export type ProduceKind = 'write' | 'speak'
const attemptId = (kind: ProduceKind, id: string) => `ad${kind}:${id}`
const draftKey = (sid: string, id: string) => `cmk-draft-${sid}-${id}`
const loadDraft = (sid: string, id: string) => { try { return localStorage.getItem(draftKey(sid, id)) ?? '' } catch { return '' } }
const saveDraft = (sid: string, id: string, t: string) => { try { localStorage.setItem(draftKey(sid, id), t) } catch { /* bỏ qua */ } }

// ---------- danh sách đề ----------
export function ProducePage({ student, kind }: { student: Student; kind: ProduceKind }) {
  const s = useStore()
  const open = entitlements(s).adult
  const co = useCourse()
  const { write: WRITE_TASKS, speak: SPEAK_TASKS } = PRODUCE[co.id]
  const [lv, setLv] = useState<Cefr>('A1')
  const [cur, setCur] = useState<string | null>(null)
  useEffect(() => { scrollTo(0, 0) }, [cur])
  const list = (kind === 'write' ? WRITE_TASKS : SPEAK_TASKS).filter((t) => t.level === lv)
  const done = new Set(mine(s, student.id).map((a) => a.lessonId))
  if (cur) {
    const back = () => setCur(null)
    const t = [...WRITE_TASKS, ...SPEAK_TASKS].find((x) => x.id === cur)!
    if (writeLocked(t.id) && !open) return <div className="mx-auto max-w-3xl px-4 pt-4"><LockCard kind="adult" /></div>
    return kind === 'write' ? <WriteView key={t.id} t={t as WriteTask} student={student} onBack={back} /> : <SpeakView key={t.id} t={t as SpeakTask} student={student} onBack={back} />
  }
  return (
    <div className="mx-auto grid max-w-3xl gap-3 px-4 pb-14">
      <div className="flex items-center gap-4 pt-2">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--c)] text-4xl">{kind === 'write' ? '✍️' : '🗣️'}</span>
        <div>
          <div className="text-2xl font-black">{kind === 'write' ? co.t.write : co.t.speak} {co.flag}</div>
          <div className="font-bold text-vi">{kind === 'write' ? 'Luyện viết – theo dạng phần viết của bài thi' : 'Luyện nói – câu hỏi và tình huống giám khảo hay hỏi'}</div>
        </div>
      </div>
      <p className="rounded-2xl bg-[var(--cl)] p-3 text-[16px]">
        {kind === 'write' ? 'Đọc đề → viết đủ các ý → bấm „Xem bài mẫu“ để tự so, hoặc „🤖 AI chấm“ để được sửa lỗi từng câu.' : 'Nghe câu hỏi 🔊 → bấm 🎤 và trả lời to (hoặc gõ) → so với câu trả lời mẫu, hoặc nhờ 🤖 AI chấm.'}
        {co.t.modelNote ? ' ' + co.t.modelNote : ''}
      </p>
      <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-1 shadow" role="tablist">
        {CEFRS.map((c) => (
          <button key={c} role="tab" aria-selected={lv === c} onClick={() => setLv(c)} className={`rounded-xl py-2 text-lg font-black ${lv === c ? 'bg-[var(--c)] text-white' : ''}`}>{c}{!levelFree(c) && !open ? ' 🔒' : ''}</button>
        ))}
      </div>
      {!levelFree(lv) && !open && <LockCard kind="adult" compact />}
      {list.map((t, i) => {
        const title = 'title' in t ? t.title : { cs: t.q.cs, vi: t.q.vi }
        const icon = 'icon' in t ? t.icon : t.kind === 'sit' ? '🎭' : '❓'
        return (
          <button key={t.id} onClick={() => setCur(t.id)} className="flex items-center gap-3 rounded-3xl bg-white p-3 text-left shadow">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--cl)] text-2xl">{icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-ink/50">{lv} · {'kind' in t ? (t.kind === 'sit' ? 'Tình huống' : 'Câu hỏi') : `Bài ${i + 1}`}</span>
              <span className="block text-lg font-black leading-tight">{title.cs}</span>
              <span className="block text-[15px] leading-snug text-vi">{title.vi}</span>
            </span>
            <span className="text-sm font-bold">{!levelFree(lv) && !open ? '🔒' : done.has(attemptId(kind, t.id)) ? '✅' : ''}</span>
          </button>
        )
      })}
    </div>
  )
}

// ---------- AI chấm ----------
export function AiLock() {
  const [open, setOpen] = useState(false)
  return open ? <div className="sm:col-span-2"><LockCard kind="ai" /></div>
    : <Btn tone="soft" onClick={() => setOpen(true)}>🔒 AI chấm bài (cần mở khóa)</Btn>
}
export type AiResult = { score: number; pass: boolean; points?: { point: string; ok: boolean }[]; errors?: { wrong: string; right: string; vi: string }[]; corrected?: string; feedback_vi?: string; tip?: string }
export const AI_ERR: Record<string, string> = {
  no_key: 'Chủ app chưa bật AI chấm (chưa có khóa). Hiện bạn vẫn tự so với bài mẫu được.',
  ai_limit: 'Hôm nay bạn đã dùng hết 5 lượt AI chấm. Mai dùng tiếp nhé.',
  ai_busy: 'Hôm nay hệ thống AI đã đủ lượt. Mai thử lại nhé.',
  locked_ai: 'AI chấm đang khóa – gửi yêu cầu để chủ app mở.',
  key_problem: 'Khóa AI có vấn đề (hết tiền nạp hoặc sai khóa). Báo chủ app kiểm tra Claude Console.',
  empty: 'Bạn chưa viết gì.', too_long: 'Bài quá dài (tối đa khoảng 400 từ).',
  ai_error: 'AI đang bận hoặc lỗi. Thử lại sau ít phút – lượt này không bị trừ.',
  chat_over: 'Buổi nói chuyện đã hết lượt hoặc quá 40 phút. Bắt đầu buổi mới nhé.',
}
export function useAi(student: Student) {
  const s = useStore()
  const cloud = s.mode === 'cloud'
  const allowed = entitlements(s).ai
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<AiResult | null>(null)
  const [err, setErr] = useState('')
  const [left, setLeft] = useState<number | null>(null)
  const co = useCourse()
  const run = async (body: { kind: ProduceKind; task_id: string; level: Cefr; task: string; points?: string[]; text: string }) => {
    setBusy(true); setErr(''); setRes(null)
    try {
      const { data, error } = await sb.functions.invoke('cmk-ai-grade', { body: { ...body, lang: co.id, student_id: student.id } })
      if (error) throw error
      if (data?.error) setErr(AI_ERR[data.error] ?? 'Không chấm được, thử lại sau.')
      else { setRes(data.result as AiResult); setLeft(data.left) }
      return data?.result as AiResult | undefined
    } catch { setErr('Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.') }
    finally { setBusy(false) }
  }
  return { cloud, allowed, busy, res, err, left, run }
}

export function AiBox({ r, left }: { r: AiResult; left: number | null }) {
  const ok = r.score >= 60
  return (
    <Card className={ok ? 'ring-2 ring-green-500' : 'ring-2 ring-amber-500'}>
      <div className="flex items-center gap-3">
        <span className="text-4xl">{ok ? '🎉' : '💪'}</span>
        <div className="flex-1">
          <div className="text-2xl font-black">{Math.round(r.score)} / 100 · {ok ? 'Đạt' : 'Chưa đạt'}</div>
          {left !== null && <div className="text-sm text-ink/60">AI chấm · hôm nay còn {left} lượt</div>}
        </div>
      </div>
      {r.feedback_vi && <p className="mt-3 text-[17px]">{r.feedback_vi}</p>}
      {!!r.points?.length && <ul className="mt-3 grid gap-1">{r.points.map((p, i) => <li key={i} className="text-[16px]">{p.ok ? '✅' : '❌'} {p.point}</li>)}</ul>}
      {!!r.errors?.length && (
        <div className="mt-4">
          <div className="font-black">Lỗi cần sửa</div>
          <ul className="mt-2 grid gap-2">
            {r.errors.map((e, i) => (
              <li key={i} className="rounded-2xl bg-[var(--cl)] p-3">
                <div><s className="text-red-700">{e.wrong}</s> → <b className="text-green-800">{e.right}</b></div>
                <div className="text-[15px] text-vi">{e.vi}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {r.corrected && (
        <div className="mt-4">
          <div className="flex items-center gap-2 font-black">Bài đã sửa <SpeakBtn text={r.corrected} /></div>
          <p className="mt-1 whitespace-pre-line rounded-2xl bg-green-50 p-3 text-[17px]">{r.corrected}</p>
        </div>
      )}
      {r.tip && <p className="mt-3 text-[16px]">💡 <b>{r.tip}</b></p>}
      <p className="mt-3 text-xs text-ink/50">AI có thể nhầm – nếu thấy sửa lạ, so thêm với bài mẫu.</p>
    </Card>
  )
}

// ---------- một đề viết ----------
function WriteView({ t, student, onBack }: { t: WriteTask; student: Student; onBack: () => void }) {
  const co = useCourse()
  const [text, setText] = useState(() => loadDraft(student.id, t.id))
  const [model, setModel] = useState(false)
  const [vi, setVi] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(() => t.points.map(() => false))
  const [saved, setSaved] = useState(false)
  const ai = useAi(student)
  const started = useRef(Date.now())
  const n = countWords(text)
  const [lo, hi] = t.words
  const record = (correct: number, total: number) => recordAttempt({ sid: student.id, lessonId: attemptId('write', t.id), mode: 'practice', level: 'medium', correct, total,
    seconds: Math.round((Date.now() - started.current) / 1000), at: Date.now(), wrong: correct < total ? ['adult-write'] : [] })
  const onText = (v: string) => { setText(v); saveDraft(student.id, t.id, v) }
  return (
    <div className="mx-auto grid max-w-3xl gap-3 px-4 pb-14">
      <button onClick={onBack} className="justify-self-start pt-2 font-bold text-ink/60">← Danh sách đề</button>
      <Card>
        <div className="flex items-start gap-3">
          <span className="text-4xl">{t.icon}</span>
          <div className="flex-1">
            <div className="text-sm font-bold text-ink/50">{t.level} · Psaní</div>
            <div className="text-xl font-black leading-tight">{t.title.cs}</div>
            <div className="font-bold text-vi">{t.title.vi}</div>
          </div>
        </div>
        <div className="mt-3 flex items-start gap-2"><p className="flex-1 text-[18px] font-bold">{t.task.cs}<span className="block text-[16px] font-normal text-vi">{t.task.vi}</span></p><SpeakBtn text={t.task.cs} /></div>
        <div className="mt-3 font-black">Napište (viết đủ các ý):</div>
        <ul className="mt-1 grid gap-1">
          {t.points.map((p, i) => (
            <li key={i}><label className="flex items-start gap-2 text-[17px]"><input type="checkbox" className="mt-1 size-5" checked={checked[i]} onChange={(e) => setChecked((c) => c.map((x, k) => (k === i ? e.target.checked : x)))} /><span>{p.cs} <span className="text-vi">– {p.vi}</span></span></label></li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-ink/60">Độ dài: {lo}–{hi} từ. Viết xong thì tự tick các ý đã có.</p>
      </Card>
      <textarea value={text} onChange={(e) => onText(e.target.value)} rows={8} lang={co.lang} spellCheck={false} placeholder={co.t.writeHere}
        className="w-full rounded-3xl border-2 border-ink/10 bg-white p-4 text-[18px] leading-relaxed outline-none focus:border-[var(--c)]" />
      <div className={`text-right text-sm font-bold ${n < lo ? 'text-amber-700' : n > hi ? 'text-red-700' : 'text-green-700'}`}>{n} từ {n < lo ? `· cần thêm ${lo - n}` : n > hi ? '· hơi dài' : '· vừa đủ ✓'}</div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Btn tone="soft" onClick={() => { setModel((m) => !m); if (!saved && n >= 3) { record(checked.filter(Boolean).length, t.points.length); setSaved(true) } }}>{model ? 'Ẩn bài mẫu' : '📝 Xem bài mẫu'}</Btn>
        {ai.cloud && !ai.allowed ? <AiLock /> : ai.cloud ? (
          <Btn disabled={ai.busy || n < 3} onClick={async () => {
            const r = await ai.run({ kind: 'write', task_id: t.id, level: t.level, task: t.task.cs, points: t.points.map((p) => p.cs), text })
            if (r && !saved) { record(Math.round(Math.max(0, Math.min(100, r.score)) / 10), 10); setSaved(true) }
          }}>{ai.busy ? '⏳ AI đang chấm…' : '🤖 AI chấm bài'}</Btn>
        ) : <p className="self-center text-sm text-ink/60">AI chấm chỉ có khi đăng nhập tài khoản gia đình.</p>}
      </div>
      {ai.err && <p className="rounded-2xl bg-amber-50 p-3 font-bold text-amber-800">{ai.err}</p>}
      {ai.res && <AiBox r={ai.res} left={ai.left} />}
      {model && (
        <Card>
          <div className="flex items-center gap-2 font-black">Bài mẫu <SpeakBtn text={t.model.cs} /></div>
          <p className="mt-2 whitespace-pre-line text-[18px] leading-relaxed">{t.model.cs}</p>
          <button onClick={() => setVi((v) => !v)} className="mt-2 text-sm font-bold text-[var(--cd)] underline">{vi ? 'Ẩn bản dịch' : 'Xem bản dịch tiếng Việt'}</button>
          {vi && <p className="mt-1 whitespace-pre-line text-[16px] text-vi">{t.model.vi}</p>}
          <p className="mt-3 text-sm text-ink/60">Tự so: bài của bạn có đủ các ý chưa? Động từ chia đúng người chưa (já píšu, my píšeme)? Có chào hỏi đầu thư và ký tên cuối thư chưa?</p>
        </Card>
      )}
    </div>
  )
}

// ---------- một câu nói ----------
export type Rec = { start: () => void; stop: () => void; lang: string; interimResults: boolean; continuous: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void; onend: () => void; onerror: (e: { error: string }) => void }
export const recCtor = () => (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition

function SpeakView({ t, student, onBack }: { t: SpeakTask; student: Student; onBack: () => void }) {
  const co = useCourse()
  const [text, setText] = useState('')
  const [live, setLive] = useState('')
  const [rec, setRec] = useState<Rec | null>(null)
  const [micErr, setMicErr] = useState('')
  const [model, setModel] = useState(false)
  const [saved, setSaved] = useState(false)
  const ai = useAi(student)
  const started = useRef(Date.now())
  const Ctor = recCtor()
  useEffect(() => () => rec?.stop(), [rec])
  const record = (correct: number, total: number) => recordAttempt({ sid: student.id, lessonId: attemptId('speak', t.id), mode: 'practice', level: 'medium', correct, total,
    seconds: Math.round((Date.now() - started.current) / 1000), at: Date.now(), wrong: correct < total ? ['adult-speak'] : [] })
  const mic = () => {
    if (rec) { rec.stop(); return }
    if (!Ctor) return
    setMicErr('')
    const r = new Ctor()
    r.lang = co.rec; r.interimResults = true; r.continuous = false
    r.onresult = (e) => {
      let fin = '', tmp = ''
      for (let i = 0; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) fin += x[0].transcript; else tmp += x[0].transcript }
      if (fin) setText((v) => (v ? v + ' ' : '') + fin.trim())
      setLive(tmp)
    }
    r.onerror = (e) => setMicErr(e.error === 'not-allowed' ? 'Chưa cho phép micro. Vào Cài đặt điện thoại → Safari/Chrome → Micro → Cho phép.' : 'Không nghe rõ, thử lại hoặc gõ câu trả lời.')
    r.onend = () => { setRec(null); setLive('') }
    try { r.start(); setRec(r) } catch { setMicErr('Không bật được micro.') }
  }
  return (
    <div className="mx-auto grid max-w-3xl gap-3 px-4 pb-14">
      <button onClick={onBack} className="justify-self-start pt-2 font-bold text-ink/60">← Danh sách câu</button>
      <Card>
        <div className="text-sm font-bold text-ink/50">{t.level} · {t.kind === 'sit' ? 'Tình huống' : 'Câu hỏi của giám khảo'}</div>
        <div className="mt-1 flex items-start gap-2"><p className="flex-1 text-xl font-black leading-tight">{t.q.cs}<span className="mt-1 block text-[16px] font-bold text-vi">{t.q.vi}</span></p><SpeakBtn text={t.q.cs} /></div>
      </Card>
      <div className="grid justify-items-center gap-2">
        {Ctor ? (
          <button onClick={mic} className={`grid size-24 place-items-center rounded-full text-5xl shadow-lg ${rec ? 'animate-pulse bg-red-500 text-white' : 'bg-[var(--c)] text-white'}`} aria-label="Nói">{rec ? '⏹' : '🎤'}</button>
        ) : <p className="text-center text-sm text-ink/60">Trình duyệt này không nghe được giọng nói – hãy gõ câu trả lời (hoặc dùng nút 🎤 trên bàn phím điện thoại).</p>}
        {Ctor && <div className="text-sm font-bold text-ink/60">{rec ? `Đang nghe… nói ${co.vi} rồi bấm ⏹` : `Bấm 🎤 rồi trả lời to bằng ${co.vi}`}</div>}
        {micErr && <p className="text-center font-bold text-amber-800">{micErr}</p>}
      </div>
      <textarea value={text + (live ? (text ? ' ' : '') + live : '')} onChange={(e) => setText(e.target.value)} rows={4} lang={co.lang} spellCheck={false} placeholder="Câu trả lời của bạn hiện ở đây (sửa được)…"
        className="w-full rounded-3xl border-2 border-ink/10 bg-white p-4 text-[18px] outline-none focus:border-[var(--c)]" />
      <div className="grid gap-2 sm:grid-cols-2">
        <Btn tone="soft" onClick={() => { setModel((m) => !m); if (!saved && text.trim()) { record(1, 1); setSaved(true) } }}>{model ? 'Ẩn trả lời mẫu' : '💬 Xem trả lời mẫu'}</Btn>
        {ai.cloud && !ai.allowed ? <AiLock /> : ai.cloud ? (
          <Btn disabled={ai.busy || countWords(text) < 2} onClick={async () => {
            const r = await ai.run({ kind: 'speak', task_id: t.id, level: t.level, task: t.q.cs, text })
            if (r && !saved) { record(Math.round(Math.max(0, Math.min(100, r.score)) / 10), 10); setSaved(true) }
          }}>{ai.busy ? '⏳ AI đang chấm…' : '🤖 AI chấm câu trả lời'}</Btn>
        ) : <p className="self-center text-sm text-ink/60">AI chấm chỉ có khi đăng nhập tài khoản gia đình.</p>}
      </div>
      {ai.err && <p className="rounded-2xl bg-amber-50 p-3 font-bold text-amber-800">{ai.err}</p>}
      {ai.res && <AiBox r={ai.res} left={ai.left} />}
      {model && (
        <Card>
          <div className="flex items-center gap-2 font-black">Trả lời mẫu <SpeakBtn text={t.model.cs} /></div>
          <p className="mt-2 text-[19px] leading-relaxed">{t.model.cs}</p>
          <p className="mt-1 text-[16px] text-vi">{t.model.vi}</p>
          {t.tip && <p className="mt-3 rounded-2xl bg-[var(--cl)] p-3 text-[16px]">💡 {t.tip}</p>}
          <p className="mt-3 text-sm text-ink/60">Mẹo: bấm 🔊 nghe mẫu 2–3 lần, rồi tự nói lại thật to. Trả lời 2–3 câu, đừng chỉ „ano/ne“.</p>
        </Card>
      )}
    </div>
  )
}

// ---------- phần THI NÓI của đề thi thử A1–B2 ----------
// 3 phần theo dạng đề thật (src/content/adult/examSpeak.ts: Goethe/ÖSD, Cambridge, kho Mluvení tiếng Séc);
// trả lời bằng micro hoặc gõ; AI chấm cả 3 phần trong 1 lượt. Hiện ngay sau khi nộp phần đọc–nghe
// (đậu cả đề khi phần 1 ≥ ngưỡng VÀ phần nói ≥ 60), hoặc mở riêng bằng nút „Chỉ thi nói“ (writtenPct bỏ trống).
const mmss = (x: number) => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`

export function OralExam({ level, examId, student, writtenPct, pass }: { level: Cefr; examId: string; student: Student; writtenPct?: number; pass: number }) {
  const co = useCourse()
  const [tasks] = useState(() => buildSpeakExam(co.id, level))
  const [ans, setAns] = useState<string[]>(() => tasks.map(() => ''))
  const [i, setI] = useState(0)
  const [live, setLive] = useState('')
  const [rec, setRec] = useState<Rec | null>(null)
  const [micErr, setMicErr] = useState('')
  const [started, setStarted] = useState(false)
  const [saved, setSaved] = useState(false)
  const ai = useAi(student)
  const t0 = useRef(Date.now())
  const Ctor = recCtor()
  const [left, setLeft] = useState(() => tasks[0]?.sec ?? 60)
  useEffect(() => () => rec?.stop(), [rec])
  // đồng hồ gợi ý thời gian nói từng phần (hết giờ chỉ nhắc, không khóa)
  useEffect(() => {
    if (!started) return
    const id = setInterval(() => setLeft((x) => Math.max(0, x - 1)), 1000)
    return () => clearInterval(id)
  }, [started, i])
  if (!tasks.length) return null
  const go = (k: number) => { rec?.stop(); setI(k); setLeft(tasks[k].sec) }
  const wOk = writtenPct === undefined || writtenPct >= pass
  const t = tasks[i]
  const setA = (v: string | ((x: string) => string)) => setAns((a) => a.map((x, k) => (k === i ? (typeof v === 'function' ? v(x) : v) : x)))
  const mic = () => {
    if (rec) { rec.stop(); return }
    if (!Ctor) return
    setMicErr('')
    const r = new Ctor()
    r.lang = co.rec; r.interimResults = true; r.continuous = false
    r.onresult = (e) => {
      let fin = '', tmp = ''
      for (let k = 0; k < e.results.length; k++) { const x = e.results[k]; if (x.isFinal) fin += x[0].transcript; else tmp += x[0].transcript }
      if (fin) setA((v) => (v ? v + ' ' : '') + fin.trim())
      setLive(tmp)
    }
    r.onerror = (e) => setMicErr(e.error === 'not-allowed' ? 'Chưa cho phép micro. Vào Cài đặt điện thoại → Safari/Chrome → Micro → Cho phép.' : 'Không nghe rõ, thử lại hoặc gõ câu trả lời.')
    r.onend = () => { setRec(null); setLive('') }
    try { r.start(); setRec(r) } catch { setMicErr('Không bật được micro.') }
  }
  const submit = async () => {
    rec?.stop()
    const r = await ai.run({
      kind: 'speak', task_id: `oral-${examId}`, level,
      task: ((co.id === 'cs' ? `Ústní část zkoušky ${level} – ${tasks.length} části: ` : `Speaking part of a ${level} exam – ${tasks.length} parts: `) + tasks.map((x, k) => `${k + 1}) ${x.title.cs}: ${x.q.cs}`).join(' ')).slice(0, 600),
      points: tasks.map((x, k) => `${k + 1}) ${x.title.cs}: ${x.q.cs}`.slice(0, 120)),
      text: tasks.map((x, k) => `${k + 1}) [${x.title.cs}] ${ans[k].trim() || '—'}`).join('\n'),
    })
    if (r && !saved) {
      recordAttempt({ sid: student.id, lessonId: `adoral:${examId}`, mode: 'test', level: 'mix', correct: Math.round(Math.max(0, Math.min(100, r.score))), total: 100,
        seconds: Math.round((Date.now() - t0.current) / 1000), at: Date.now(), wrong: r.score < 60 ? ['adult-speak'] : [] })
      setSaved(true)
    }
  }
  const oral = ai.res ? Math.round(ai.res.score) : null
  return (
    <Card className="mt-4 text-left">
      <div className="text-xl font-black">🗣️ {writtenPct === undefined ? `Thi nói ${level}` : 'Phần 2: Thi nói'}</div>
      <p className="mt-1 text-[16px]">Thi thật có phần nói riêng, phải đạt riêng. Ở đây có <b>{tasks.length} phần</b> giống đề thật trình độ {level}. Bấm 🎤 trả lời to bằng {co.vi}, nói thành câu đầy đủ, hoặc gõ. Xong cả {tasks.length} phần thì bấm nộp, AI chấm một lượt.</p>
      <ul className="mt-2 grid gap-1 text-[15px]">{tasks.map((x, k) => <li key={k}>• <b lang={co.lang}>{x.title.cs}</b> – {x.title.vi} (~{mmss(x.sec)})</li>)}</ul>
      {!started ? (
        ai.cloud && !ai.allowed ? <div className="mt-3"><AiLock /></div>
          : !ai.cloud ? <p className="mt-3 text-sm text-ink/60">Phần thi nói (AI chấm) chỉ có khi đăng nhập tài khoản gia đình.</p>
          : <Btn className="mt-3 w-full" onClick={() => { setStarted(true); t0.current = Date.now() }}>▶ Bắt đầu thi nói</Btn>
      ) : oral === null ? (
        <div className="mt-3 grid gap-3">
          <div className="flex gap-2">{tasks.map((_, k) => (
            <button key={k} onClick={() => go(k)} className={`h-10 flex-1 rounded-xl font-black ${k === i ? 'bg-[var(--c)] text-white' : ans[k].trim() ? 'bg-green-100 text-green-800' : 'bg-ink/5'}`}>{k + 1}{ans[k].trim() ? ' ✓' : ''}</button>
          ))}</div>
          <div className="rounded-2xl bg-[var(--cl)] p-3">
            <div className="flex items-start justify-between gap-2">
              <div><div className="text-sm font-black text-[var(--cd)]" lang={co.lang}>{t.title.cs}</div><div className="text-sm font-bold text-vi">{t.title.vi}</div></div>
              <div className={`shrink-0 rounded-xl px-2 py-1 font-black tabular-nums ${left === 0 ? 'bg-amber-100 text-amber-800' : 'bg-white'}`}>⏱ {mmss(left)}</div>
            </div>
            <div className="mt-2 flex items-start gap-2"><p className="flex-1 text-xl font-black leading-tight" lang={co.lang}>{t.q.cs}</p><SpeakBtn text={t.q.cs} /></div>
            <details className="mt-1 text-[15px] text-vi"><summary className="cursor-pointer font-bold">Không hiểu đề? Xem nghĩa</summary>{t.q.vi}</details>
            {!!t.hints?.length && <div className="mt-2 flex flex-wrap gap-1">{t.hints.map((h) => <span key={h} lang={co.lang} className="rounded-full bg-white px-3 py-1 text-sm font-bold">{h}</span>)}</div>}
            {left === 0 && <p className="mt-2 text-sm font-bold text-amber-800">Hết thời gian gợi ý – nói nốt rồi sang phần sau.</p>}
          </div>
          <div className="grid justify-items-center gap-1">
            {Ctor ? <button onClick={mic} className={`grid size-20 place-items-center rounded-full text-4xl shadow-lg ${rec ? 'animate-pulse bg-red-500 text-white' : 'bg-[var(--c)] text-white'}`} aria-label="Nói">{rec ? '⏹' : '🎤'}</button>
              : <p className="text-center text-sm text-ink/60">Trình duyệt này không nghe được giọng nói – hãy gõ (hoặc dùng nút 🎤 trên bàn phím).</p>}
            {micErr && <p className="text-center font-bold text-amber-800">{micErr}</p>}
          </div>
          <textarea value={ans[i] + (live ? (ans[i] ? ' ' : '') + live : '')} onChange={(e) => setA(e.target.value)} rows={3} lang={co.lang} spellCheck={false} placeholder="Câu trả lời hiện ở đây (sửa được)…"
            className="w-full rounded-2xl border-2 border-ink/10 bg-white p-3 text-[18px] outline-none focus:border-[var(--c)]" />
          {i < tasks.length - 1
            ? <Btn onClick={() => go(i + 1)}>Phần tiếp →</Btn>
            : <Btn disabled={ai.busy || ans.filter((a) => countWords(a) >= 2).length === 0} onClick={submit}>{ai.busy ? '⏳ AI đang chấm…' : '📨 Nộp phần nói'}</Btn>}
          {ai.err && <p className="rounded-2xl bg-amber-50 p-3 font-bold text-amber-800">{ai.err}</p>}
        </div>
      ) : (
        <div className="mt-3 grid gap-3">
          <div className={`grid gap-2 text-center ${writtenPct === undefined ? '' : 'grid-cols-2'}`}>
            {writtenPct !== undefined && <div className={`rounded-2xl p-3 ${wOk ? 'bg-emerald-100' : 'bg-rose-100'}`}><div className="text-sm font-bold">Đọc · nghe · ngữ pháp</div><div className="text-2xl font-black">{writtenPct} %</div><div className="text-sm">{wOk ? '✅ đạt' : `❌ cần ≥ ${pass} %`}</div></div>}
            <div className={`rounded-2xl p-3 ${oral >= 60 ? 'bg-emerald-100' : 'bg-rose-100'}`}><div className="text-sm font-bold">Nói</div><div className="text-2xl font-black">{oral} %</div><div className="text-sm">{oral >= 60 ? '✅ đạt' : '❌ cần ≥ 60 %'}</div></div>
          </div>
          <div className={`rounded-2xl p-3 text-center text-lg font-black ${wOk && oral >= 60 ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
            {writtenPct === undefined ? (oral >= 60 ? `🎉 ĐẠT phần thi nói ${level}` : `Phần thi nói ${level} chưa đạt – cần ≥ 60`)
              : wOk && oral >= 60 ? `🎉 ĐẬU cả đề thi thử ${level}` : `Chưa đậu cả đề – ${!wOk && oral < 60 ? 'cả 2 phần' : !wOk ? 'phần đọc–nghe' : 'phần nói'} cần cố thêm`}
          </div>
          <AiBox r={ai.res!} left={ai.left} />
          <details className="rounded-2xl bg-ink/5 p-3"><summary className="cursor-pointer font-black">Bài mẫu {tasks.length} phần</summary>
            {tasks.map((x, k) => (
              <div key={k} className="mt-3"><div className="text-sm font-black text-[var(--cd)]">{x.title.cs}</div><div className="font-bold">{x.q.cs}</div><div className="text-[15px] text-vi">{x.q.vi}</div>
                <div className="mt-1 flex items-start gap-2"><p className="flex-1 text-[17px]">{x.model.cs}</p><SpeakBtn text={x.model.cs} /></div><div className="text-[15px] text-vi">{x.model.vi}</div></div>
            ))}
          </details>
        </div>
      )}
    </Card>
  )
}
