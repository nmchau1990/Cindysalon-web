// Xem lại đáp án kiểu sách bài tập (British Council / Cambridge): câu có điền đáp án,
// ✔ / ✘, ô quy tắc giải thích bằng tiếng Việt. Dùng cho người lớn ở luyện tập và bài kiểm tra.
import type { Bi, Exercise } from '../types'
import { adultById } from '../content/adult'
import { answerVi, wordVi } from '../content/adult/answerVi'
import { SpeakBtn } from './ui'

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const tokens = (s: string) => new Set(norm(s).match(/[\p{L}\p{N}]{2,}/gu) ?? [])

// quy tắc trong bài học gần với câu hỏi nhất (trùng từ khóa với đáp án / câu hỏi)
const ruleFor = (ex: Exercise, lessonId: string): Bi | null => {
  const l = adultById(lessonId)
  if (!l) return null
  const ans = tokens(ex.answer ?? ''), q = tokens(ex.prompt.cs)
  let best: Bi | null = null, score = 0
  for (const t of l.theory) {
    const tt = tokens(`${t.cs} ${t.vi}`)
    let a = 0, b = 0
    ans.forEach((w) => { if (tt.has(w)) a++ })
    q.forEach((w) => { if (!ans.has(w) && tt.has(w)) b++ })
    // cần trùng cả đáp án lẫn từ trong câu hỏi, tránh bắt nhầm từ ngắn như „v“, „ve“
    const s = a && b ? a * 3 + b : 0
    if (s > score) { score = s; best = t }
  }
  return best ?? l.remember ?? null
}

export function AnswerReview({ ex, lessonId, picked, right }: { ex: Exercise; lessonId: string; picked?: string; right: boolean }) {
  if (ex.kind !== 'choice' || !ex.answer) return null
  const avi = answerVi(ex)
  const parts = ex.prompt.cs.split(/_{2,}/)
  const blank = parts.length === 2
  const pv = picked ? wordVi(picked) : ''
  const why = !ex.transcript && ex.explain.vi && ex.explain.vi !== ex.explain.cs ? ex.explain.vi : ''
  // bài nghe / đọc hiểu là hỏi nội dung, không gắn quy tắc ngữ pháp (tránh bắt nhầm)
  const rule = /-(listen|read)$/.test(ex.skill) ? null : ruleFor(ex, lessonId)
  // câu hỏi + bản dịch (bỏ phần hướng dẫn „Bấm nghe, rồi trả lời:“)
  const qcs = ex.prompt.cs.replace(/^[🎧📄]\s*/u, '')
  const qvi = (ex.prompt.vi ?? '').replace(/^.*?trả lời:\s*/u, '').replace(/^[🎧📄]\s*/u, '')
  const Box = ({ ok, children }: { ok: boolean; children: string }) => (
    <span className={`mx-1 inline-block rounded-md border-2 px-1.5 font-black ${ok ? 'border-emerald-600 text-emerald-700' : 'border-rose-500 text-rose-600'}`}>{children}</span>
  )
  return (
    <div className="grid gap-2 text-[17px] leading-relaxed">
      {!blank && qvi && qvi !== qcs && (
        <div className="rounded-xl bg-white/80 p-2"><b>❓ Câu hỏi:</b> {qcs}<div className="text-vi">{qvi}</div></div>
      )}
      {blank ? (
        <div className="text-[19px]">
          {parts[0]}
          {!right && picked && <><Box ok={false}>{picked}</Box><span className="text-rose-600">✘</span></>}
          <Box ok>{ex.answer}</Box>{right && <span className="text-emerald-600">✔</span>}
          {parts[1]}
          {qvi && qvi !== qcs && <div className="text-[16px] text-vi">{qvi}</div>}
        </div>
      ) : (
        <div>
          <span className="font-bold">{right ? '✔' : '✘'}</span> {!right && picked && <span className="text-rose-600 line-through">{picked}</span>}
          {!right && picked && ' → '}<Box ok>{ex.answer}</Box>
        </div>
      )}
      {ex.transcript && (
        <div className="rounded-xl bg-white/80 p-2">
          <div className="flex items-start gap-2"><div className="flex-1"><b>🎧 Bài nghe:</b> {ex.transcript.cs}</div><SpeakBtn text={ex.transcript.cs} lang={ex.speak?.lang} className="size-9 text-base" /></div>
          {ex.transcript.vi && <div className="text-vi">{ex.transcript.vi}</div>}
        </div>
      )}
      {(!right || avi || why || rule) && <div className="border-l-4 border-ink/70 bg-white/80 py-2 pl-3 pr-2">
        {!right && <div className="font-black text-emerald-700">Đáp án đúng: {ex.answer}{avi && <span className="font-bold"> – {avi}</span>}</div>}
        {right && avi && <div className="font-bold text-emerald-700">{ex.answer} – {avi}</div>}
        {!right && picked && pv && <div className="text-rose-700">„{picked}“ nghĩa là: {pv}</div>}
        {why && <div>▸ {why}</div>}
        {rule && <div className="mt-1">▸ <b>{rule.cs}</b><div className="text-[16px] text-ink/80">{rule.vi}</div></div>}
      </div>}
    </div>
  )
}
