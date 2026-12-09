import { useEffect, useState } from 'react'
import { initAuth, useAuth } from './store/cloud'
import { useProfiles, useStore } from './store/progress'
import { setBilingual, tr1 as tr, UI, useLang, V } from './i18n'
import { go, useRoute } from './components/ui'
import { AuthScreen, Landing } from './screens/Auth'
import { AiTeacher, CourseMap, Courses, FreePlay, Home, KidSettings, KidTopBar, LessonScreen, SongScreen, Songs, StickerBook, useComputerKeyboard, WeakPractice } from './screens/Kid'
import { ParentArea, ProfilePicker } from './screens/Parent'
import { Setup } from './screens/Setup'
import { useDevice } from './store/device'

export default function App() {
  const { mode } = useAuth()
  const { pid } = useProfiles()
  const dev = useDevice()
  const st = useStore()
  const route = useRoute()
  // song ngữ theo cài đặt của bé đang học (khu bố mẹ / chọn bé: tiếng Việt thuần)
  useEffect(() => { setBilingual(!!pid && st.settings.bilingual && route[0] !== 'parent') }, [pid, st.settings.bilingual, route[0]]) // eslint-disable-line react-hooks/exhaustive-deps
  useLang()
  const [authView, setAuthView] = useState<null | 'login' | 'signup'>(null)
  useEffect(() => { void initAuth() }, [])
  useComputerKeyboard()

  if (mode === 'loading') return <div className="grid min-h-dvh place-items-center text-5xl">🐱</div>
  if (mode === 'none' || (mode === 'guest' && route[0] === 'account')) {
    if (authView || route[0] === 'account') return <AuthScreen initial={authView ?? 'signup'} onBack={() => { setAuthView(null); if (route[0] === 'account') go('parent') }} />
    return <Landing onAuth={setAuthView} />
  }
  if (route[0] === 'account') { go('parent'); return null }
  if (route[0] === 'parent') return <ParentArea />
  if (!pid) return <ProfilePicker />

  const [r0, r1] = route
  const page =
    !dev.setupAt || r0 === 'setup' ? <Setup /> :
    r0 === 'learn' ? <Courses /> :
    r0 === 'course' && r1 ? <CourseMap id={r1} /> :
    r0 === 'lesson' && r1 ? <LessonScreen id={r1} /> :
    r0 === 'songs' ? <Songs /> :
    r0 === 'song' && r1 ? <SongScreen id={r1} /> :
    r0 === 'piano' ? <FreePlay /> :
    r0 === 'stickers' ? <StickerBook /> :
    r0 === 'weak' ? <WeakPractice /> :
    r0 === 'ai' ? <AiTeacher /> :
    r0 === 'settings' ? <KidSettings /> :
    <Home />
  const focusMode = r0 === 'lesson' || r0 === 'song' || r0 === 'weak'
  const nav: [string, string, string][] = [['', '🏠', tr(UI.navHome)], ['learn', '🗺️', tr(UI.navLearn)], ['songs', '🎵', tr(UI.navSongs)], ['stickers', '🦄', tr(V('Sticker', 'Samolepky'))], ['piano', '🎹', tr(UI.navPiano)]]
  const active = r0 === 'lesson' || r0 === 'course' ? 'learn' : r0 === 'song' ? 'songs' : r0 ?? ''
  return (
    <div className="min-h-dvh pb-24 md:pb-6">
      {!focusMode && (
        <header className="sticky top-0 z-20 border-b border-black/5 bg-[#faf8ff]/90 backdrop-blur">
          <div className="mx-auto max-w-3xl px-4 py-2"><KidTopBar /></div>
          <nav className="mx-auto hidden max-w-3xl gap-1 px-4 pb-2 md:flex">
            {nav.map(([p, i, l]) => <button key={p} type="button" onClick={() => go(p)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold ${active === p ? 'bg-[#efeaff] text-[#4b2fd6]' : 'text-[#5b5775]'}`}>{i} {l}</button>)}
          </nav>
        </header>
      )}
      <main className="mx-auto max-w-3xl px-4 pt-4">{page}</main>
      {!focusMode && (
        <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-black/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
          {nav.map(([p, i, l]) => (
            <button key={p} type="button" onClick={() => go(p)} className={`flex flex-col items-center py-2 text-[11px] font-bold ${active === p ? 'text-[#6d4aff]' : 'text-[#8a86a3]'}`}>
              <span className="text-2xl">{i}</span>{l}
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
