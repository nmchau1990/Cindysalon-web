import { useEffect, useState } from 'react'
import { initAuth, useAuth } from './store/cloud'
import { tr, UI, useLang } from './i18n'
import { go, useRoute } from './components/ui'
import { AuthScreen, Landing, LangPicker } from './screens/Auth'
import { AiTeacher, FreePlay, Home, Learn, LessonScreen, Progress, Settings, SongScreen, Songs, useComputerKeyboard } from './screens/Main'
import { APP_NAME } from './config'

export default function App() {
  const { mode } = useAuth()
  const route = useRoute()
  useLang()
  const [authView, setAuthView] = useState<null | 'login' | 'signup'>(null)
  useEffect(() => { void initAuth() }, [])
  useComputerKeyboard()

  if (mode === 'loading') return <div className="grid min-h-dvh place-items-center text-4xl">🎹</div>
  if (mode === 'none' || (mode === 'guest' && route[0] === 'account')) {
    if (authView || route[0] === 'account') return <AuthScreen initial={authView ?? 'signup'} onBack={() => { setAuthView(null); if (route[0] === 'account') go('') }} />
    return <Landing onAuth={setAuthView} />
  }
  if (route[0] === 'account') { go(''); return null }

  const [r0, r1] = route
  const page =
    r0 === 'learn' ? <Learn /> :
    r0 === 'lesson' && r1 ? <LessonScreen id={r1} /> :
    r0 === 'songs' ? <Songs /> :
    r0 === 'song' && r1 ? <SongScreen id={r1} /> :
    r0 === 'piano' ? <FreePlay /> :
    r0 === 'progress' ? <Progress /> :
    r0 === 'settings' ? <Settings /> :
    r0 === 'ai' ? <AiTeacher /> :
    <Home />
  const inLesson = r0 === 'lesson'
  const nav: [string, string, string][] = [['', '🏠', tr(UI.navHome)], ['learn', '📚', tr(UI.navLearn)], ['songs', '🎵', tr(UI.navSongs)], ['piano', '🎹', tr(UI.navPiano)], ['progress', '📈', tr(UI.navProgress)]]
  const active = r0 === 'lesson' ? 'learn' : r0 === 'song' ? 'songs' : r0 ?? ''
  return (
    <div className="min-h-dvh pb-24 md:pb-6">
      {!inLesson && (
        <header className="sticky top-0 z-20 border-b border-black/5 bg-[#faf8ff]/90 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2">
            <button type="button" onClick={() => go('')} className="text-lg font-black">🎹 {APP_NAME}</button>
            <nav className="ml-2 hidden gap-0.5 md:flex">
              {nav.map(([p, i, l]) => <button key={p} type="button" onClick={() => go(p)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold ${active === p ? 'bg-[#efeaff] text-[#4b2fd6]' : 'text-[#5b5775]'}`}>{i} {l}</button>)}
            </nav>
            <div className="ml-auto flex items-center gap-1">
              <LangPicker />
              <button type="button" onClick={() => go('settings')} className="rounded-full px-2 py-1 text-xl" aria-label={tr(UI.navSettings)}>⚙️</button>
            </div>
          </div>
        </header>
      )}
      <main className="mx-auto max-w-3xl px-4 pt-4">{page}</main>
      {!inLesson && (
        <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-black/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
          {nav.map(([p, i, l]) => (
            <button key={p} type="button" onClick={() => go(p)} className={`flex flex-col items-center py-2 text-[11px] font-bold ${active === p ? 'text-[#6d4aff]' : 'text-[#8a86a3]'}`}>
              <span className="text-xl">{i}</span>{l}
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
