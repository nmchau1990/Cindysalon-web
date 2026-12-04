import { useState } from 'react'
import type { Level } from './types'
import { lessonById } from './content/curriculum'
import { useStore } from './store/progress'
import { Home, ParentDashboard, ParentGate, PickStudent, Settings, TopBar } from './screens/Screens'
import { Practice } from './screens/Practice'
import { LessonPage } from './screens/Lesson'
import { VoiceNotice } from './components/ui'
import { setPreferredVoice } from './engine/speech'

type View =
  | { v: 'pick' }
  | { v: 'home'; sid: string }
  | { v: 'lesson'; sid: string; lid: string }
  | { v: 'run'; sid: string; lid: string; mode: 'practice' | 'test'; level: Level }
  | { v: 'gate' }
  | { v: 'parent' }
  | { v: 'settings' }

export default function App() {
  const s = useStore()
  setPreferredVoice(s.voiceURI)
  const [view, go] = useState<View>({ v: 'pick' })
  const student = 'sid' in view ? s.students.find((x) => x.id === view.sid) : undefined
  const tone = student ? `tone-${student.grade}` : 'tone-p'

  const top = (back: () => void, label?: string) => (
    <TopBar student={student} onHome={back} right={label && <span className="sr-only">{label}</span>} />
  )

  let body
  if (view.v === 'pick') body = <PickStudent onPick={(sid) => go({ v: 'home', sid })} onParent={() => go({ v: 'gate' })} />
  else if (view.v === 'home' && student)
    body = <>{top(() => go({ v: 'pick' }))}<Home student={student} onLesson={(lid) => go({ v: 'lesson', sid: student.id, lid })} /></>
  else if (view.v === 'lesson' && student) {
    const l = lessonById(view.lid)!
    body = <>{top(() => go({ v: 'home', sid: student.id }))}<LessonPage lesson={l} student={student} onStart={(mode, level) => go({ v: 'run', sid: student.id, lid: l.id, mode, level })} /></>
  } else if (view.v === 'run' && student)
    body = (
      <div className="pt-[env(safe-area-inset-top)]">
        <Practice key={`${view.lid}-${view.mode}-${view.level}`} student={student} lesson={lessonById(view.lid)!} mode={view.mode} startLevel={view.level}
          onExit={() => go({ v: 'lesson', sid: student.id, lid: view.lid })} />
      </div>
    )
  else if (view.v === 'gate') body = <><TopBar onHome={() => go({ v: 'pick' })} /><ParentGate onOk={() => go({ v: 'parent' })} /></>
  else if (view.v === 'parent') body = <><TopBar onHome={() => go({ v: 'pick' })} /><ParentDashboard onSettings={() => go({ v: 'settings' })} /></>
  else if (view.v === 'settings') body = <><TopBar onHome={() => go({ v: 'parent' })} /><Settings /></>
  else body = <PickStudent onPick={(sid) => go({ v: 'home', sid })} onParent={() => go({ v: 'gate' })} />

  return <div className={`${tone} min-h-dvh pb-[env(safe-area-inset-bottom)]`}>{body}<VoiceNotice /></div>
}
