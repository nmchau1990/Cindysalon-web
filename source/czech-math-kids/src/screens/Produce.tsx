// Luyện viết + luyện nói (người lớn). Tự so với bài mẫu (miễn phí) hoặc nhờ AI chấm
// (Edge Function cmk-ai-grade, giữ khóa trên máy chủ, giới hạn 5 lượt/người/ngày).
import { useEffect, useRef, useState } from 'react'
import { CEFRS, levelFree, type Cefr } from '../content/adult'
import { countWords, writeLocked, type SpeakTask, type WriteTask } from '../content/adult/produce'
import { PRODUCE } from '../content/adult/produceAll'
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
function useAi(student: Student) {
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
