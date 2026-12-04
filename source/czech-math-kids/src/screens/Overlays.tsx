// Cửa sổ nổi: chính sách quyền riêng tư (GDPR) và đặt mật khẩu mới
import { useState, type ReactNode } from 'react'
import { CONTACT } from '../config'
import { setState, useStore } from '../store/progress'
import { updatePassword, viError } from '../store/cloud'
import { Btn } from '../components/ui'
import { tx } from '../i18n'

const close = () => setState((x) => ({ ...x, overlay: undefined }))

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/50 p-4" role="dialog" aria-modal="true">
      <div className="pop mx-auto w-full max-w-2xl rounded-3xl bg-white p-5">{children}</div>
    </div>
  )
}

// Nội dung song ngữ Séc – Việt. Bản tiếng Séc là bản chính thức.
const PRIVACY: [string, string, string][] = [
  ['Kdo data zpracovává', tx('Ai xử lý dữ liệu'),
    `Správcem osobních údajů je provozovatel aplikace Czech Kids. Kontakt: ${CONTACT.email}, ${CONTACT.phone}.`],
  ['Jaké údaje ukládáme', tx('Lưu những dữ liệu gì'),
    'E-mail rodiče a heslo (šifrované), název rodiny, přezdívku dítěte, ročník, obrázek, volitelný PIN (jen šifrovaný otisk), výsledky učení (počet správných odpovědí, čas, známky z testů), žádosti o odemčení a hlášení chyb v úlohách. Neukládáme rodné číslo, adresu, fotografie ani polohu.'],
  ['Proč', tx('Mục đích'),
    'Abychom mohli poskytovat aplikaci: synchronizovat pokrok mezi zařízeními, ukazovat rodičům přehled, odemykat funkce a opravovat chyby v obsahu. Provozovatel může výsledky prohlížet kvůli podpoře a zlepšování úloh.'],
  ['Právní základ', tx('Cơ sở pháp lý'),
    'Plnění smlouvy (poskytování aplikace) a souhlas rodiče, který účet zakládá. Za dítě mladší 15 let souhlas uděluje rodič.'],
  ['Kde jsou data uložena', tx('Dữ liệu lưu ở đâu'),
    'V databázi Supabase v datovém centru ve Frankfurtu (EU). Aplikace běží na GitHub Pages; písmo se načítá z Google Fonts. Týdenní zálohy se ukládají do e-mailové schránky provozovatele (Gmail) a mažou se nejpozději po 3 měsících.'],
  ['Co neděláme', tx('Những việc không làm'),
    'Data neprodáváme, nepoužíváme reklamu ani sledovací cookies a nesdílíme je s nikým kromě technických zpracovatelů uvedených výše. Bez účtu (zkušební režim) zůstávají data jen v prohlížeči tohoto zařízení.'],
  ['Jak dlouho', tx('Lưu bao lâu'),
    'Dokud účet existuje. Po smazání účtu se rodina, děti a výsledky okamžitě smažou; ze záloh zmizí nejpozději do 3 měsíců. Hlášení chyb v úlohách zůstávají anonymně.'],
  ['Vaše práva', tx('Quyền của bạn'),
    'Máte právo na přístup k údajům, opravu, výmaz, omezení zpracování, přenositelnost a odvolání souhlasu. Účet smažete sami v Nastavení → Smazat účet, nebo nás kontaktujte. Stížnost můžete podat u Úřadu pro ochranu osobních údajů (uoou.gov.cz).'],
]
const PRIVACY_VI: string[] = [
  'Đơn vị xử lý dữ liệu là người vận hành app Czech Kids. Liên hệ: email và số điện thoại ở trên.',
  'Email và mật khẩu (đã mã hóa) của phụ huynh, tên gia đình, tên gọi của bé, lớp, hình đại diện, mã PIN (chỉ lưu dạng mã hóa), kết quả học (số câu đúng, thời gian, điểm kiểm tra), yêu cầu mở khóa và báo lỗi câu hỏi. Không lưu số căn cước, địa chỉ, ảnh hay vị trí.',
  'Để app hoạt động: đồng bộ điểm giữa các máy, báo cáo cho bố mẹ, mở khóa tính năng, sửa câu hỏi sai. Người vận hành có thể xem kết quả học để hỗ trợ và cải thiện bài.',
  'Thực hiện thỏa thuận sử dụng app và sự đồng ý của phụ huynh tạo tài khoản. Trẻ dưới 15 tuổi do phụ huynh đồng ý thay.',
  'Cơ sở dữ liệu Supabase tại trung tâm dữ liệu Frankfurt (EU). App chạy trên GitHub Pages; phông chữ tải từ Google Fonts. Bản sao lưu hằng tuần gửi vào hộp thư Gmail của người vận hành, xóa sau tối đa 3 tháng.',
  'Không bán dữ liệu, không quảng cáo, không cookie theo dõi, không chia sẻ cho ai ngoài các đơn vị kỹ thuật kể trên. Dùng thử không tài khoản thì dữ liệu chỉ nằm trong trình duyệt của máy đó.',
  'Lưu đến khi xóa tài khoản. Xóa tài khoản thì gia đình, các bé và điểm bị xóa ngay; trong bản sao lưu mất hẳn sau tối đa 3 tháng. Báo lỗi câu hỏi được giữ lại ở dạng ẩn danh.',
  'Bạn có quyền xem, sửa, xóa, hạn chế xử lý, chuyển dữ liệu và rút lại sự đồng ý. Tự xóa tài khoản trong Cài đặt → Xóa tài khoản, hoặc liên hệ chúng tôi. Có thể khiếu nại tới Văn phòng bảo vệ dữ liệu cá nhân Séc (uoou.gov.cz).',
]

export function Overlays() {
  const s = useStore()
  if (s.overlay === 'privacy')
    return (
      <Frame>
        <div className="flex items-start gap-3">
          <h2 className="flex-1 text-2xl font-black">🔐 Zásady ochrany osobních údajů<span className="block text-lg text-vi">{tx("Chính sách quyền riêng tư")}</span></h2>
          <button onClick={close} className="size-11 rounded-full bg-ink/5 text-xl font-black" aria-label={tx("Đóng")}>✕</button>
        </div>
        <p className="mt-1 text-sm text-ink/60">{tx("Platné od 4. 12. 2026 · Bản tiếng Séc là bản chính thức.")}</p>
        <div className="mt-4 grid gap-4">
          {PRIVACY.map(([cs, vi, text], i) => (
            <section key={cs}>
              <h3 className="font-black">{i + 1}. {cs} <span className="font-bold text-vi">· {vi}</span></h3>
              <p className="mt-1 text-[17px]" lang="cs">{text}</p>
              {s.showVi && <p className="mt-1 text-[16px] text-vi" lang="vi">{PRIVACY_VI[i]}</p>}
            </section>
          ))}
        </div>
        <Btn className="mt-5 w-full" onClick={close}>{tx("Đóng · Zavřít")}</Btn>
      </Frame>
    )
  if (s.overlay === 'password') return <NewPassword />
  return null
}

function NewPassword() {
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)
  const input = 'h-12 w-full rounded-xl border-2 border-ink/15 px-3 text-base focus:border-[var(--c)] focus:outline-none'
  return (
    <Frame>
      <h2 className="text-2xl font-black">{tx("🔑 Đặt mật khẩu mới")}</h2>
      {ok ? (
        <>
          <p className="mt-3 font-bold text-emerald-700">{tx("✅ Đã đổi mật khẩu. Lần sau đăng nhập bằng mật khẩu mới.")}</p>
          <Btn className="mt-4 w-full" onClick={close}>OK</Btn>
        </>
      ) : (
        <form className="mt-4 grid gap-3" onSubmit={async (e) => {
          e.preventDefault(); setErr('')
          if (pw.length < 8) return setErr(tx('Mật khẩu cần ít nhất 8 ký tự.'))
          if (pw !== pw2) return setErr(tx('Hai lần nhập không khớp.'))
          setBusy(true)
          try { await updatePassword(pw); setOk(true) } catch (x) { setErr(viError(x)) } finally { setBusy(false) }
        }}>
          <label className="grid gap-1 text-sm font-bold">{tx("Mật khẩu mới")}<input className={input} type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
          <label className="grid gap-1 text-sm font-bold">{tx("Nhập lại")}<input className={input} type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></label>
          {err && <p className="font-bold text-rose-700">{err}</p>}
          <Btn disabled={busy}>{busy ? tx('Đang lưu…') : tx('Lưu mật khẩu')}</Btn>
          <button type="button" onClick={close} className="text-sm font-bold text-ink/60">{tx("Để sau")}</button>
        </form>
      )}
    </Frame>
  )
}
