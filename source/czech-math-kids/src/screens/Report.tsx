// Nút „Báo câu sai“: phụ huynh / bé báo câu hỏi hoặc đáp án có vấn đề → chủ app xem trong Quản trị
import { useState } from 'react'
import type { Exercise } from '../types'
import { APP_VERSION, useStore } from '../store/progress'
import { sendReport, viError } from '../store/cloud'
import { CONTACT } from '../config'
import { Btn } from '../components/ui'
import { tx } from '../i18n'

const answerOf = (ex: Exercise) =>
  ex.kind === 'choice' ? ex.answer ?? '' : ex.kind === 'match' ? (ex.pairs ?? []).map((p) => p.join(' → ')).join('; ') : (ex.fields ?? []).map((f) => f.answer).join(', ')

export function ReportBtn({ lessonId, ex, className = '' }: { lessonId: string; ex: Exercise; className?: string }) {
  const s = useStore()
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [state, setSt] = useState<'' | 'busy' | 'ok'>('')
  const [err, setErr] = useState('')
  const answer = answerOf(ex)
  const submit = async () => {
    setErr('')
    if (s.mode !== 'cloud') {
      const body = encodeURIComponent(`Bài: ${lessonId}\nCâu hỏi: ${ex.prompt.cs}\nĐáp án trong app: ${answer}\nGhi chú: ${note}\nPhiên bản: ${APP_VERSION}`)
      location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(tx('Czech Kids – báo câu sai'))}&body=${body}`
      setSt('ok'); return
    }
    setSt('busy')
    try {
      await sendReport({ lesson_id: lessonId, skill: ex.skill, question: ex.prompt.cs + (ex.visual?.type === 'text' ? ` [${ex.visual.title}]` : ''), answer, note, app_version: APP_VERSION })
      setSt('ok')
    } catch (e) { setErr(viError(e)); setSt('') }
  }
  return (
    <>
      <button type="button" onClick={() => { setOpen(true); setSt(''); setNote('') }} className={`text-sm font-bold text-ink/50 underline-offset-2 hover:underline ${className}`} aria-label="Nahlásit chybu">⚑ Báo sai</button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true">
          <div className="pop w-full max-w-md rounded-3xl bg-white p-5 text-left">
            <div className="text-xl font-black">{tx("⚑ Báo câu hỏi sai · Nahlásit chybu")}</div>
            {state === 'ok' ? (
              <>
                <p className="mt-3 font-bold text-emerald-700">{tx("✅ Cảm ơn! Chủ app sẽ kiểm tra và sửa.")}</p>
                <Btn className="mt-4 w-full" onClick={() => setOpen(false)}>{tx("Đóng")}</Btn>
              </>
            ) : (
              <>
                <div className="mt-3 rounded-2xl bg-ink/5 p-3 text-[16px]">
                  <div className="font-bold">{ex.prompt.cs}</div>
                  <div className="mt-1 text-sm text-ink/70">{tx("Đáp án trong app:")} <b>{answer}</b></div>
                </div>
                <label className="mt-3 block text-sm font-bold">{tx("Sai ở đâu? (không bắt buộc)")}
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} rows={3} placeholder={tx("Ví dụ: đáp án đúng phải là …, chính tả sai, câu khó hiểu…")}
                    className="mt-1 w-full rounded-xl border-2 border-ink/15 p-3 text-base focus:border-[var(--c)] focus:outline-none" /></label>
                {err && <p className="mt-2 font-bold text-rose-700">{err}</p>}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Btn tone="soft" onClick={() => setOpen(false)}>{tx("Hủy")}</Btn>
                  <Btn disabled={state === 'busy'} onClick={() => void submit()}>{state === 'busy' ? tx('Đang gửi…') : tx('Gửi báo lỗi')}</Btn>
                </div>
                {s.mode !== 'cloud' && <p className="mt-2 text-xs text-ink/60">{tx("Đang dùng thử: báo lỗi sẽ mở email để gửi cho chủ app.")}</p>}
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
