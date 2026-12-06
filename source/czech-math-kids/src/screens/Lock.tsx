// Thẻ "đang khóa": giải thích, thông tin liên hệ chủ app và nút gửi yêu cầu mở khóa
import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { CONTACT, PAYMENT, familyVS, spd } from '../config'
import { setState, useStore } from '../store/progress'
import { requestUnlock, viError } from '../store/cloud'
import { Btn, Card } from '../components/ui'
import { tx } from '../i18n'

type Kind = 'student' | 'exam' | 'upper' | 'adult' | 'ai'
const TEXT: Record<Kind, { icon: string; title: string; body: string }> = {
  student: { icon: '👧', title: tx('Thêm bé cần được duyệt'), body: tx('Mỗi tài khoản gia đình dùng được cho 1 bé. Muốn thêm bé, hãy gửi yêu cầu hoặc liên hệ chủ app.') },
  exam: { icon: '🎯', title: tx('Phần ôn thi gymnázium / cấp 3 đang khóa'), body: tx('Phần thi thử chấm điểm /50 cần được chủ app mở cho gia đình bạn.') },
  upper: { icon: '📚', title: tx('Lớp 6–9 đang khóa'), body: tx('Nội dung lớp 6–9 (13 môn) cần được chủ app mở cho gia đình bạn.') },
  adult: { icon: '🌍', title: tx('Ngoại ngữ người lớn B1–B2 và thi thử đang khóa'), body: tx('Bài học A1 và A2 (tiếng Séc, Anh, Đức) dùng miễn phí. Mức B1, B2 và các đề thi thử A2–B2 cần được chủ app mở cho gia đình bạn.') },
  ai: { icon: '🤖', title: tx('AI chấm bài đang khóa'), body: tx('Bạn vẫn tự so với bài mẫu miễn phí. Muốn AI chấm và sửa lỗi bài viết, bài nói, hãy gửi yêu cầu để chủ app mở cho gia đình bạn.') },
}

export function LockCard({ kind, compact }: { kind: Kind; compact?: boolean }) {
  const s = useStore()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const t = TEXT[kind]
  const sent = s.requests?.includes(kind)
  const subject = encodeURIComponent(`Czech Kids – xin mở: ${t.title}`)
  const body = encodeURIComponent(`Gia đình: ${s.family?.name ?? ''}\nTài khoản: ${s.email ?? ''}\nMã gia đình: ${s.family?.invite_code ?? ''}\n`)
  return (
    <Card className="border-4 border-amber-300 bg-amber-50!">
      <div className="flex items-start gap-3">
        <span className="text-4xl">🔒</span>
        <div className="flex-1">
          <div className="text-lg font-black">{t.icon} {t.title}</div>
          {!compact && <p className="mt-1 text-[17px]">{t.body}</p>}
        </div>
      </div>
      {s.mode === 'cloud' && s.family && PAYMENT.iban && PAYMENT.prices[kind] > 0 && <PayBox kind={kind} familyId={s.family.id} />}
      {s.mode === 'cloud' ? (
        <>
          {sent ? (
            <p className="mt-3 rounded-xl bg-white p-3 font-bold text-emerald-700">{tx("✅ Đã gửi yêu cầu – đang chờ chủ app duyệt. Duyệt xong, mở lại app là dùng được.")}</p>
          ) : (
            <Btn className="mt-3 w-full" disabled={busy} onClick={async () => {
              setBusy(true); setErr('')
              try { await requestUnlock(kind) } catch (e) { setErr(viError(e)) } finally { setBusy(false) }
            }}>{busy ? tx('Đang gửi…') : tx('📩 Gửi yêu cầu mở khóa')}</Btn>
          )}
          {err && <p className="mt-2 font-bold text-rose-700">{err}</p>}
          <p className="mt-3 text-sm">{tx("Mã gia đình của bạn:")} <b className="tracking-widest">{s.family?.invite_code}</b> {tx("(ghi mã này khi liên hệ)")}</p>
        </>
      ) : (
        <>
          <p className="mt-3 text-sm">{tx("Bạn đang dùng thử không có tài khoản. Hãy tạo tài khoản gia đình trước, sau đó gửi yêu cầu mở khóa.")}</p>
          <Btn className="mt-2 w-full" onClick={() => setState((x) => ({ ...x, mode: null }))}>{tx("Tạo tài khoản / Đăng nhập")}</Btn>
        </>
      )}
      <div className="mt-3 grid gap-1 text-[17px]">
        <div className="font-bold">{tx("Liên hệ chủ app:")}</div>
        <a className="font-bold text-[var(--cd)] underline" href={`mailto:${CONTACT.email}?subject=${subject}&body=${body}`}>✉️ {CONTACT.email}</a>
        {CONTACT.phone && <a className="font-bold text-[var(--cd)] underline" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>📞 {CONTACT.phone}</a>}
      </div>
    </Card>
  )
}

// Thông báo khi chủ app vừa duyệt yêu cầu của gia đình
const GAINED: Record<string, string> = { student: tx('👧 Thêm bé'), exam: tx('🎯 Ôn thi gymnázium / cấp 3'), upper: tx('📚 Nội dung lớp 6–9'), adult: tx('🌍 Ngoại ngữ người lớn (Séc, Anh, Đức) B1–B2 + thi thử'), ai: tx('🤖 AI chấm bài viết/nói') }
export function ApprovedPopup() {
  const s = useStore()
  const a = s.approved
  if (!a) return null
  const close = () => setState((x) => ({ ...x, approved: undefined }))
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true">
      <div className="pop w-full max-w-sm rounded-3xl bg-white p-6 text-center">
        <div className="text-6xl">🎉</div>
        <div className="mt-2 text-2xl font-black">{tx("Đã được duyệt!")}</div>
        <p className="mt-1 text-ink/70">{tx("Schváleno · Chủ app đã mở cho gia đình bạn:")}</p>
        <ul className="mt-3 grid gap-1 text-lg font-bold">{a.kinds.map((k) => <li key={k}>✅ {GAINED[k] ?? k}</li>)}</ul>
        {a.reload ? (
          <>
            <p className="mt-3 text-[17px]">{tx("Mời bạn tải lại trang để bắt đầu dùng.")}</p>
            <Btn className="mt-4 w-full" onClick={() => { setState((x) => ({ ...x, approved: undefined })); location.reload() }}>{tx("🔄 Tải lại trang")}</Btn>
            <button onClick={close} className="mt-2 text-sm font-bold text-ink/60">{tx("Để sau")}</button>
          </>
        ) : (
          <Btn className="mt-4 w-full" onClick={close}>{tx("OK – bắt đầu học")}</Btn>
        )}
      </div>
    </div>
  )
}

// Hộp thanh toán QR Platba: phụ huynh quét bằng app ngân hàng, rồi bấm „Gửi yêu cầu“
const PAY_LABEL: Record<Kind, string> = { student: tx('Thêm 1 bé'), exam: tx('Mở ôn thi gymnázium / cấp 3'), upper: tx('Mở nội dung lớp 6–9'), adult: tx('Mở tiếng Séc người lớn A2–B2'), ai: tx('Mở AI chấm bài') }
function PayBox({ kind, familyId }: { kind: Kind; familyId: string }) {
  const [img, setImg] = useState('')
  const vs = familyVS(familyId)
  const amount = PAYMENT.prices[kind]
  useEffect(() => { QRCode.toDataURL(spd(amount, vs, `Czech Kids ${PAY_LABEL[kind]}`), { margin: 1, width: 240 }).then(setImg).catch(() => setImg('')) }, [amount, vs, kind])
  return (
    <div className="mt-3 rounded-2xl bg-white p-3 text-center">
      <div className="font-black">💳 {PAY_LABEL[kind]}: {amount} Kč ({PAYMENT.period})</div>
      {img && <img src={img} alt="QR Platba" className="mx-auto mt-2 size-48" />}
      <div className="mt-2 grid gap-0.5 text-sm">
        <div>{tx("Quét mã bằng app ngân hàng Séc (QR Platba)")}</div>
        {PAYMENT.accountLabel && <div>{tx("Số tài khoản:")} <b>{PAYMENT.accountLabel}</b>{PAYMENT.accountName && ` · ${PAYMENT.accountName}`}</div>}
        <div>Variabilní symbol: <b className="tracking-wider">{vs}</b></div>
      </div>
      <p className="mt-2 text-sm text-ink/70">{tx("Chuyển khoản xong, bấm „Gửi yêu cầu mở khóa“ bên dưới. Chủ app kiểm tra tiền về rồi duyệt.")}</p>
    </div>
  )
}
