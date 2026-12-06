import { useEffect, useState } from 'react'
import type { Level } from './types'
import { lessonById } from './content/curriculum'
import { entitlements, setState, studentLocked, useStore } from './store/progress'
import { LockCard } from './screens/Lock'
import { Home, ParentDashboard, ParentGate, PickStudent, Settings, TopBar } from './screens/Screens'
import { Practice } from './screens/Practice'
import { LessonPage } from './screens/Lesson'
import { SpeakLang, VoiceNotice } from './components/ui'
import { CourseCtx } from './screens/courseCtx'
import { getCourseId, useCourseVer } from './store/course'
import { inAppBrowser } from './engine/speech'

const inApp = inAppBrowser()
function InAppBanner() {
  return (
    <div className="bg-amber-100 px-4 py-2 text-center text-[15px] font-bold text-amber-950">
      ⚠️ Đang mở trong Messenger/Facebook – giọng đọc 🔊 và micro 🎤 có thể không chạy. Bấm <b>⋯</b> → <b>Mở bằng trình duyệt</b> (Safari / Chrome).
    </div>
  )
}
import { setPreferredVoice } from './engine/speech'
import { FamilySetup, KidPin, KidsSetup, Welcome } from './screens/Account'
import { checkApproval, loadAll, onPasswordRecovery } from './store/cloud'
import { Overlays } from './screens/Overlays'
import { ApprovedPopup } from './screens/Lock'
import { AdminView } from './screens/Admin'
import { ExamPage } from './screens/Exam'
import { loadActiveTest } from './engine/activeTest'
import { findLesson } from './content/exam'
import { TestRun } from './screens/Test'
import { AdultExamPage, AdultHome, AdultLesson } from './screens/Adult'
import { WordSession } from './screens/Words'
import { ProducePage } from './screens/Produce'
import { ChatPage, GrammarBook, MistakeSession, PlacementTest, PronPage, type ExtraView } from './screens/AdultExtra'
import type { Cefr } from './content/adult'
import { COURSES, adultById, courseOf } from './content/adult'

type View =
  | { v: 'pick' }
  | { v: 'pin'; sid: string }
  | { v: 'home'; sid: string; lv?: Cefr }
  | { v: 'extra'; sid: string; x: ExtraView }
  | { v: 'lesson'; sid: string; lid: string; back?: 'exam'; tab?: 'practice' | 'test' }
  | { v: 'exam'; sid: string }
  | { v: 'aexam'; sid: string }
  | { v: 'produce'; sid: string; kind: 'write' | 'speak' }
  | { v: 'words'; sid: string; mode: 'new' | 'review'; extra?: number }
  | { v: 'run'; sid: string; lid: string; mode: 'practice' | 'test'; level: Level }
  | { v: 'gate' }
  | { v: 'parent' }
  | { v: 'settings' }
  | { v: 'admin' }
  | { v: 'resume'; sid: string }

export default function App() {
  const s = useStore()
  useCourseVer()
  setPreferredVoice(s.voiceURI)
  // đang làm dở bài kiểm tra mà tải lại trang → mở lại đúng bài đó
  const [saved] = useState(loadActiveTest)
  const [view, go] = useState<View>(() => (saved && s.students.some((x) => x.id === saved.sid) ? { v: 'resume', sid: saved.sid } : { v: 'pick' }))
  useEffect(() => {
    if (saved && view.v === 'pick' && s.students.some((x) => x.id === saved.sid) && loadActiveTest()) go({ v: 'resume', sid: saved.sid })
  }, [s.students.length]) // eslint-disable-line react-hooks/exhaustive-deps
  // mở app ở chế độ tài khoản → tải dữ liệu mới nhất từ máy chủ (dùng bản lưu trên máy nếu mất mạng)
  useEffect(() => { if (s.mode === 'cloud') loadAll().catch(() => {}) }, [s.mode])
  // bấm liên kết đặt lại mật khẩu trong email → mở hộp đặt mật khẩu mới
  useEffect(() => { const sub = onPasswordRecovery(() => setState((x) => ({ ...x, overlay: 'password' }))); return () => sub.unsubscribe() }, [])

  // giữ màn hình sáng khi đang dùng app (Screen Wake Lock; trình duyệt tự nhả khi chuyển app nên xin lại khi quay về)
  const awake = s.keepAwake !== false
  useEffect(() => {
    const wl = (navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } }).wakeLock
    if (!awake || !wl) return
    let lock: { release: () => Promise<void> } | null = null
    let alive = true
    const get = () => {
      if (document.visibilityState !== 'visible') return
      wl.request('screen').then((l) => { if (alive) lock = l; else void l.release() }).catch(() => {})
    }
    get()
    document.addEventListener('visibilitychange', get)
    return () => { alive = false; document.removeEventListener('visibilitychange', get); void lock?.release().catch(() => {}) }
  }, [awake])

  // chờ chủ app duyệt: chỉ khi gia đình đang có yêu cầu chờ duyệt – kiểm tra mỗi 30 giây và khi quay lại app
  const waiting = (s.requests?.length ?? 0) > 0
  useEffect(() => {
    if (s.mode !== 'cloud' || !s.family || s.isAdmin || !waiting) return
    const run = () => { if (document.visibilityState === 'visible') checkApproval().catch(() => {}) }
    const t = setInterval(run, 30000)
    document.addEventListener('visibilitychange', run)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', run) }
  }, [s.mode, s.family?.id, s.isAdmin, waiting])
  const pick = (sid: string) => {
    const st = s.students.find((x) => x.id === sid)
    go(s.mode === 'cloud' && st?.hasPin ? { v: 'pin', sid } : { v: 'home', sid })
  }
  const student = 'sid' in view ? s.students.find((x) => x.id === view.sid) : undefined
  const tone = student ? `tone-${student.grade}` : 'tone-p'

  const top = (back: () => void, label?: string) => (
    <TopBar student={student} onHome={back} right={label && <span className="sr-only">{label}</span>} />
  )

  // khu người lớn: thứ tiếng đang học (bài học mở từ sổ ngữ pháp… thì theo mã bài)
  const course = student?.grade === 0 ? ('lid' in view && adultById(view.lid) ? courseOf(view.lid) : COURSES[getCourseId(student.id)]) : COURSES.cs
  let body
  if (s.mode === null) body = <Welcome />
  else if (s.mode === 'cloud' && !s.family) body = <FamilySetup />
  else if (s.mode === 'cloud' && s.students.length === 0) body = <KidsSetup />
  else if (view.v === 'pin' && student) body = <KidPin student={student} onOk={() => go({ v: 'home', sid: student.id })} onCancel={() => go({ v: 'pick' })} />
  else if (student?.grade === 0 && view.v === 'home')
    body = <>{top(() => go({ v: 'pick' }))}<AdultHome key={course.id + (view.v === 'home' ? view.lv ?? '' : '')} startLv={view.v === 'home' ? view.lv : undefined} onExtra={(x) => go({ v: 'extra', sid: student.id, x })} student={student} onLesson={(lid) => go({ v: 'lesson', sid: student.id, lid })} onExam={() => go({ v: 'aexam', sid: student.id })} onWords={(mode, extra) => go({ v: 'words', sid: student.id, mode, extra })} onProduce={(kind) => go({ v: 'produce', sid: student.id, kind })} /></>
  else if (student?.grade === 0 && view.v === 'words')
    body = <div className="pt-[env(safe-area-inset-top)]"><WordSession key={view.mode + (view.extra ?? '')} student={student} mode={view.mode} extra={view.extra} onExit={() => go({ v: 'home', sid: student.id })} /></div>
  else if (student?.grade === 0 && view.v === 'extra') {
    const home = () => go({ v: 'home', sid: student.id })
    body = view.x === 'mistakes' ? <div className="pt-[env(safe-area-inset-top)]"><MistakeSession student={student} onExit={home} /></div>
      : <>{top(home)}{view.x === 'place' ? <PlacementTest student={student} onGo={(lv) => go({ v: 'home', sid: student.id, lv })} />
        : view.x === 'grammar' ? <GrammarBook student={student} onLesson={(lid) => go({ v: 'lesson', sid: student.id, lid })} />
        : view.x === 'pron' ? <PronPage student={student} /> : <ChatPage student={student} />}</>
  }
  else if (student?.grade === 0 && view.v === 'produce')
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<ProducePage key={view.kind} student={student} kind={view.kind} /></>
  else if (student?.grade === 0 && view.v === 'aexam')
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<AdultExamPage student={student} /></>
  else if (student?.grade === 0 && view.v === 'lesson' && adultById(view.lid)) {
    const l = adultById(view.lid)!
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<AdultLesson key={l.id} lesson={l} student={student} onStart={(level) => go({ v: 'run', sid: student.id, lid: l.id, mode: 'practice', level })} /></>
  }
  else if (student && studentLocked(s, student.id)) body = <PickStudent onPick={pick} onParent={() => go({ v: 'gate' })} />
  else if ((view.v === 'lesson' || view.v === 'run') && student && lessonById(view.lid)!.grade > 5 && !entitlements(s).upper)
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<div className="mx-auto max-w-3xl px-4 pt-4"><LockCard kind="upper" /></div></>
  else if (view.v === 'resume' && student && saved) {
    const qs = saved.qs.map((q) => ({ ex: q.ex, lesson: findLesson(q.lid)!, points: q.points })).filter((q) => q.lesson)
    const main = findLesson(saved.lessonId) ?? qs[0]?.lesson
    const back = () => go(saved.exam ? { v: 'exam', sid: student.id } : main && lessonById(main.id) ? { v: 'lesson', sid: student.id, lid: main.id } : { v: 'home', sid: student.id })
    body = !main || qs.length !== saved.qs.length ? <PickStudent onPick={pick} onParent={() => go({ v: 'gate' })} /> : <>{top(back)}<div className="mx-auto max-w-3xl px-4 pb-14 pt-4">
      <TestRun qs={qs} min={saved.min} scope={saved.scope} diff={saved.diff as never} lesson={main} student={student} exam={saved.exam} resume={{ started: saved.started, vals: saved.vals }} onNew={back} />
    </div></>
  }
  else if (view.v === 'pick') body = <PickStudent onPick={pick} onParent={() => go({ v: 'gate' })} />
  else if (view.v === 'home' && student)
    body = <>{top(() => go({ v: 'pick' }))}<Home student={student} onLesson={(lid, tab) => go({ v: 'lesson', sid: student.id, lid, tab })} onExam={() => go({ v: 'exam', sid: student.id })} /></>
  else if (view.v === 'exam' && student)
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<ExamPage student={student} onLesson={(lid) => go({ v: 'lesson', sid: student.id, lid, back: 'exam' })} /></>
  else if (view.v === 'lesson' && student) {
    const l = lessonById(view.lid)!
    body = <>{top(() => go(view.back === 'exam' ? { v: 'exam', sid: student.id } : { v: 'home', sid: student.id }))}<LessonPage key={l.id + (view.tab ?? '')} lesson={l} student={student} startTab={view.tab} onStart={(mode, level) => go({ v: 'run', sid: student.id, lid: l.id, mode, level })} /></>
  } else if (view.v === 'run' && student)
    body = (
      <div className="pt-[env(safe-area-inset-top)]">
        <Practice key={`${view.lid}-${view.mode}-${view.level}`} student={student} lesson={lessonById(view.lid)!} mode={view.mode} startLevel={view.level}
          onExit={() => go({ v: 'lesson', sid: student.id, lid: view.lid })} />
      </div>
    )
  else if (view.v === 'gate') body = <><TopBar onHome={() => go({ v: 'pick' })} /><ParentGate onOk={() => go({ v: 'parent' })} /></>
  else if (view.v === 'parent') body = <><TopBar onHome={() => go({ v: 'pick' })} /><ParentDashboard onSettings={() => go({ v: 'settings' })} onAdmin={() => go({ v: 'admin' })} /></>
  else if (view.v === 'admin') body = <><TopBar onHome={() => go({ v: 'parent' })} /><AdminView /></>
  else if (view.v === 'settings') body = <><TopBar onHome={() => go({ v: 'parent' })} /><Settings /></>
  else body = <PickStudent onPick={pick} onParent={() => go({ v: 'gate' })} />

  return <div className={`${tone} min-h-dvh pb-[env(safe-area-inset-bottom)]`}>{inApp && <InAppBanner />}<CourseCtx.Provider value={course}><SpeakLang.Provider value={course.lang}>{body}</SpeakLang.Provider></CourseCtx.Provider><VoiceNotice /><ApprovedPopup /><Overlays /></div>
}
