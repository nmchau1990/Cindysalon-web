import { useEffect, useMemo, useState } from 'react'
import { BEGINNER, SONGS } from '../content/beginner'
import type { Lesson } from '../content/types'
import { LANGS, setLang, tr, UI, useLang, T4 as t } from '../i18n'
import { completeLesson, dayKey, lastNDays, levelOf, liveStreak, setState, useStore, xpForLevel, type State } from '../store/progress'
import { signOut, useAuth } from '../store/cloud'
import { Card, go, Soon, Stars } from '../components/ui'
import { Piano } from '../components/Piano'
import { Staff } from '../components/Staff'
import { Player } from '../components/Player'
import { InputBar } from '../components/InputBar'
import { bindComputerKeyboard, onNote, playTone, setMicSensitivity } from '../audio/engine'
import { noteName } from '../audio/notes'
import { APP_NAME, VERSION } from '../config'

const unlocked = (s: State, i: number) => i === 0 || !!s.lessons[BEGINNER.lessons[i - 1].id]?.completed
const nextLesson = (s: State) => BEGINNER.lessons.find(l => !s.lessons[l.id]?.completed) ?? null
const todayMin = (s: State) => Math.floor((s.days[dayKey()] ?? 0) / 60)

// ---------------- Trang chủ ----------------
export function Home() {
  const s = useStore()
  const { mode } = useAuth()
  useLang()
  const lvl = levelOf(s.xp)
  const lvlFrom = xpForLevel(lvl), lvlTo = xpForLevel(lvl + 1)
  const next = nextLesson(s)
  const mins = todayMin(s)
  const goalPct = Math.min(100, (100 * mins) / s.goalMin)
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">{tr(UI.hello, s.name || '👋')}</h1>
      {mode === 'guest' && <div className="rounded-2xl bg-amber-50 p-3 text-sm font-bold text-amber-800 ring-1 ring-amber-200">{tr(UI.guestNote)} <button type="button" className="underline" onClick={() => go('account')}>{tr(UI.signup)}</button></div>}

      <div className="grid grid-cols-3 gap-2">
        <Stat icon="🔥" label={tr(UI.streak)} value={tr(UI.days, liveStreak(s))} />
        <Stat icon="⭐" label={tr(UI.level, lvl)} value={`${s.xp} XP`} bar={(s.xp - lvlFrom) / Math.max(1, lvlTo - lvlFrom)} />
        <Stat icon="⏱️" label={tr(UI.dailyPractice)} value={tr(UI.minutesOf, mins, s.goalMin)} bar={goalPct / 100} />
      </div>

      {next ? (
        <Card onClick={() => go('lesson/' + next.id)} className="!bg-[#6d4aff] text-white">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/70">{tr(UI.continueLearning)}</div>
          <div className="mt-1 flex items-center gap-3">
            <span className="text-4xl">{next.icon}</span>
            <div>
              <div className="text-lg font-black">{tr(next.title)}</div>
              <div className="text-sm font-semibold text-white/80">{tr(UI.lessonN, BEGINNER.lessons.indexOf(next) + 1)} · {tr(next.summary)}</div>
            </div>
            <span className="ml-auto rounded-full bg-white px-4 py-2 text-sm font-black text-[#6d4aff]">▶</span>
          </div>
        </Card>
      ) : (
        <Card className="!bg-emerald-500 text-white"><div className="text-lg font-black">🎉 {tr(BEGINNER.title)} – {tr(UI.completed)}</div></Card>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Tile icon="📚" title={tr(UI.myCourses)} sub={`${Object.values(s.lessons).filter(l => l.completed).length}/${BEGINNER.lessons.length}`} onClick={() => go('learn')} />
        <Tile icon="🎵" title={tr(UI.navSongs)} sub={`${SONGS.length}`} onClick={() => go('songs')} />
        <Tile icon="🎹" title={tr(UI.navPiano)} onClick={() => go('piano')} />
        <Tile icon="📈" title={tr(UI.navProgress)} onClick={() => go('progress')} />
        <Tile icon="🤖" title={tr(UI.aiTeacher)} onClick={() => go('ai')} soon />
        <Tile icon="⚙️" title={tr(UI.navSettings)} onClick={() => go('settings')} />
      </div>
    </div>
  )
}
function Stat({ icon, label, value, bar }: { icon: string; label: string; value: string; bar?: number }) {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5">
      <div className="text-xl">{icon}</div>
      <div className="truncate text-sm font-black">{value}</div>
      <div className="truncate text-[11px] font-bold text-[#8a86a3]">{label}</div>
      {bar !== undefined && <div className="mt-1 h-1.5 rounded-full bg-[#efeaff]"><div className="h-full rounded-full bg-[#6d4aff]" style={{ width: `${Math.max(0, Math.min(1, bar)) * 100}%` }} /></div>}
    </div>
  )
}
function Tile({ icon, title, sub, onClick, soon }: { icon: string; title: string; sub?: string; onClick: () => void; soon?: boolean }) {
  return (
    <Card onClick={onClick}>
      <div className="flex items-start justify-between"><span className="text-3xl">{icon}</span>{soon && <Soon>{tr(UI.comingSoon)}</Soon>}</div>
      <div className="mt-2 font-black">{title}</div>
      {sub && <div className="text-sm font-bold text-[#8a86a3]">{sub}</div>}
    </Card>
  )
}

// ---------------- Khóa học ----------------
export function Learn() {
  const s = useStore()
  useLang()
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(BEGINNER.title)}</h1>
      <p className="text-sm font-semibold text-[#5b5775]">{tr(BEGINNER.summary)}</p>
      <ol className="space-y-2">
        {BEGINNER.lessons.map((l, i) => {
          const p = s.lessons[l.id]
          const open = unlocked(s, i)
          return (
            <li key={l.id}>
              <Card onClick={open ? () => go('lesson/' + l.id) : undefined} className={open ? '' : 'opacity-50'}>
                <div className="flex items-center gap-3">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl ${p?.completed ? 'bg-emerald-100' : 'bg-[#efeaff]'}`}>{open ? l.icon : '🔒'}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#8a86a3]">{tr(UI.lessonN, i + 1)}</div>
                    <div className="truncate font-black">{tr(l.title)}</div>
                    <div className="truncate text-sm font-semibold text-[#5b5775]">{open ? tr(l.summary) : tr(UI.locked)}</div>
                  </div>
                  <div className="ml-auto">{p?.completed ? <Stars n={p.stars} /> : null}</div>
                </div>
              </Card>
            </li>
          )
        })}
      </ol>
      <Card className="opacity-70">
        <div className="flex items-center gap-2"><span className="font-black">{tr(t('Tiếp theo: Hợp âm, Gam, Nhạc lý, Cổ điển, Nhạc hiện đại', 'Next: Chords, Scales, Theory, Classical, Modern songs', 'Als Nächstes: Akkorde, Tonleitern, Theorie, Klassik, moderne Lieder', 'Dále: Akordy, stupnice, teorie, klasika, moderní písně'))}</span><Soon>{tr(UI.comingSoon)}</Soon></div>
      </Card>
    </div>
  )
}

// ---------------- Bài học ----------------
export function LessonScreen({ id }: { id: string }) {
  const s = useStore()
  useLang()
  const idx = BEGINNER.lessons.findIndex(l => l.id === id)
  const lesson: Lesson | undefined = BEGINNER.lessons[idx]
  const [stepI, setStepI] = useState(0)
  const [done, setDone] = useState<{ stars: number; bonus: number } | null>(null)
  useEffect(() => { setStepI(0); setDone(null) }, [id])
  if (!lesson) return <p>404</p>
  if (!unlocked(s, idx)) return <Card><p className="font-bold">🔒 {tr(UI.locked)}</p></Card>
  const step = lesson.steps[stepI]
  const playIdx = lesson.steps.map((st, i) => (st.kind === 'play' ? i : -1)).filter(i => i >= 0)
  const next = () => {
    if (stepI + 1 < lesson.steps.length) { setStepI(stepI + 1); window.scrollTo({ top: 0 }) }
    else setDone(completeLesson(lesson.id, playIdx))
  }
  const nextL = BEGINNER.lessons[idx + 1]

  if (done) return (
    <div className="space-y-4 text-center">
      <div className="text-6xl">🎉</div>
      <h1 className="text-2xl font-black">{tr(UI.lessonDone)}</h1>
      <div className="text-lg font-bold">{tr(lesson.title)}</div>
      <Stars n={done.stars} size={40} />
      {done.bonus > 0 && <div className="font-black text-[#6d4aff]">{tr(UI.xpEarned, done.bonus)}</div>}
      <div className="flex justify-center gap-2">
        <button type="button" className="btn-ghost" onClick={() => go('learn')}>{tr(UI.navLearn)}</button>
        {nextL && <button type="button" className="btn-primary" onClick={() => go('lesson/' + nextL.id)}>{tr(nextL.title)} →</button>}
      </div>
    </div>
  )

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go('learn')} className="text-2xl" aria-label={tr(UI.back)}>✕</button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#e9e5f7]"><div className="h-full rounded-full bg-[#6d4aff] transition-all" style={{ width: `${(100 * stepI) / lesson.steps.length}%` }} /></div>
        <span className="text-sm font-black text-[#8a86a3]">{stepI + 1}/{lesson.steps.length}</span>
      </div>
      {step.kind === 'info' ? (
        <div className="space-y-3">
          <div className="rounded-3xl bg-white p-5 ring-1 ring-black/5 animate-[pop_.25s_ease-out]" key={stepI}>
            <div className="text-3xl">{lesson.icon}</div>
            <h2 className="mt-1 text-xl font-black">{tr(step.title)}</h2>
            <p className="mt-2 text-base font-semibold leading-relaxed text-[#3c3857]">{tr(step.body)}</p>
            {step.demo && (
              <button type="button" className="mt-3 rounded-full bg-[#efeaff] px-4 py-2 text-sm font-extrabold text-[#4b2fd6]" onClick={() => {
                let tt = 0
                step.demo!.forEach(n => { window.setTimeout(() => playTone(n.midi, Math.min(1.4, n.beats * 0.6)), tt); tt += n.beats * 520 })
              }}>🔊 {tr(UI.listen)}</button>
            )}
          </div>
          {step.staff && <Staff notes={step.staff} clef={step.clef} />}
          <Piano focus={step.highlight?.length ? [Math.min(...step.highlight), Math.max(...step.highlight)] : step.staff ? [step.staff[0].midi, step.staff[step.staff.length - 1].midi] : [48, 72]}
            marks={new Map((step.highlight ?? []).map(m => [m, 'target' as const]))} showNames={s.settings.showNames} naming={s.settings.naming} />
          <button type="button" className="btn-primary w-full" onClick={next}>{tr(UI.next)} →</button>
        </div>
      ) : (
        <Player key={stepI} step={step} itemId={`${lesson.id}#${stepI}`} lessonId={lesson.id} stepIndex={stepI} onNext={next} nextLabel={stepI + 1 < lesson.steps.length ? tr(UI.next) : tr(UI.done)} />
      )}
    </div>
  )
}

// ---------------- Bài hát ----------------
export function Songs() {
  useLang()
  const s = useStore()
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navSongs)}</h1>
      <p className="text-sm font-semibold text-[#5b5775]">{tr(UI.songsIntro)}</p>
      {SONGS.map(song => {
        const best = s.lessons['song:' + song.id]?.best
        return (
          <Card key={song.id} onClick={() => go('song/' + song.id)}>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#efeaff] text-2xl">🎵</span>
              <div className="min-w-0">
                <div className="truncate font-black">{tr(song.title)}</div>
                <div className="truncate text-sm font-semibold text-[#8a86a3]">{tr(song.composer)} · {tr(UI.estTime, song.minutes)}</div>
                <div className="text-xs font-bold text-[#6d4aff]">{tr(UI.difficulty)}: {'●'.repeat(song.difficulty)}{'○'.repeat(5 - song.difficulty)}{song.left ? ` · ${tr(UI.rightHand)} + ${tr(UI.leftHand)}` : ''}</div>
              </div>
              {best !== undefined && <span className="ml-auto text-sm font-black text-emerald-600">{best}%</span>}
            </div>
          </Card>
        )
      })}
      <Card className="opacity-70"><div className="flex flex-wrap items-center gap-2"><span className="font-black">{tr(UI.songsMore)}</span><Soon>{tr(UI.comingSoon)}</Soon></div></Card>
    </div>
  )
}
export function SongScreen({ id }: { id: string }) {
  useLang()
  const song = SONGS.find(x => x.id === id)
  const [hand, setHand] = useState<'R' | 'L'>('R')
  if (!song) return <p>404</p>
  const step = hand === 'L' && song.left ? song.left : song.right
  return (
    <div className="space-y-3">
      <button type="button" onClick={() => go('songs')} className="text-sm font-bold text-[#6d4aff]">← {tr(UI.navSongs)}</button>
      <div className="text-sm font-semibold text-[#8a86a3]">{tr(song.composer)}</div>
      {song.left && (
        <div className="flex gap-2">
          {(['R', 'L'] as const).map(h => <button key={h} type="button" onClick={() => setHand(h)} className={`rounded-full px-4 py-1.5 text-sm font-extrabold ${hand === h ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{h === 'R' ? tr(UI.rightHand) : tr(UI.leftHand)}</button>)}
        </div>
      )}
      <Player key={song.id + hand} step={step} itemId={`song:${song.id}:${hand}`} lessonId={'song:' + song.id} stepIndex={hand === 'R' ? 0 : 1} />
    </div>
  )
}

// ---------------- Đàn tự do ----------------
export function FreePlay() {
  const s = useStore()
  useLang()
  const [log, setLog] = useState<number[]>([])
  useEffect(() => onNote(e => setLog(l => [...l.slice(-23), e.midi])), [])
  const shift = s.settings.kbShift
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navPiano)}</h1>
      <p className="text-sm font-semibold text-[#5b5775]">{tr(UI.freeIntro)}</p>
      <div className="flex min-h-12 flex-wrap gap-1 rounded-2xl bg-white p-3 ring-1 ring-black/5">
        {log.map((m, i) => <span key={i} className="rounded-lg bg-[#efeaff] px-2 py-1 text-sm font-black text-[#4b2fd6]">{noteName(m, s.settings.naming, true)}</span>)}
      </div>
      <Piano focus={[48 + shift, 84 + shift]} showNames={s.settings.showNames} naming={s.settings.naming} height={170} />
      <p className="text-center text-xs font-bold text-[#8a86a3] sm:hidden">↔ {tr(UI.rotate)}</p>
      <div className="flex items-center gap-2 text-sm font-bold">
        {tr(UI.octaveShift)}:
        {[-24, -12, 0, 12, 24].map(v => <button key={v} type="button" onClick={() => setState(st => ({ settings: { ...st.settings, kbShift: v } }))} className={`rounded-full px-3 py-1 ${shift === v ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{noteName(60 + v, 'letter', true)}</button>)}
      </div>
      <InputBar />
    </div>
  )
}

// ---------------- Tiến độ ----------------
const BADGES: { id: string; icon: string; name: ReturnType<typeof t>; test: (s: State) => boolean }[] = [
  { id: 'first', icon: '🎹', name: t('Bài đầu tiên', 'First lesson', 'Erste Lektion', 'První lekce'), test: s => Object.values(s.lessons).some(l => l.completed) },
  { id: 'five', icon: '🖐️', name: t('5 bài học', '5 lessons', '5 Lektionen', '5 lekcí'), test: s => BEGINNER.lessons.filter(l => s.lessons[l.id]?.completed).length >= 5 },
  { id: 'course', icon: '🎓', name: t('Xong khóa cơ bản', 'Beginner course done', 'Anfängerkurs geschafft', 'Kurz pro začátečníky hotov'), test: s => BEGINNER.lessons.every(l => s.lessons[l.id]?.completed) },
  { id: 'three', icon: '🌟', name: t('Bài 3 sao', 'A 3-star lesson', 'Eine 3-Sterne-Lektion', 'Lekce se 3 hvězdami'), test: s => Object.values(s.lessons).some(l => l.completed && l.stars === 3) },
  { id: 's3', icon: '🔥', name: t('Chuỗi 3 ngày', '3-day streak', '3-Tage-Serie', 'Série 3 dny'), test: s => s.streak >= 3 },
  { id: 's7', icon: '🏆', name: t('Chuỗi 7 ngày', '7-day streak', '7-Tage-Serie', 'Série 7 dní'), test: s => s.streak >= 7 },
  { id: 'x100', icon: '💯', name: t('100 XP', '100 XP', '100 XP', '100 XP'), test: s => s.xp >= 100 },
  { id: 'x500', icon: '🚀', name: t('500 XP', '500 XP', '500 XP', '500 XP'), test: s => s.xp >= 500 },
  { id: 'song', icon: '🎵', name: t('Bài hát ≥ 90%', 'Song ≥ 90%', 'Lied ≥ 90 %', 'Píseň ≥ 90 %'), test: s => Object.entries(s.lessons).some(([k, v]) => k.startsWith('song:') && v.best >= 90) },
]
export function Progress() {
  const s = useStore()
  useLang()
  const days = lastNDays(7)
  const mins = days.map(d => Math.round((s.days[d] ?? 0) / 60))
  const max = Math.max(s.goalMin, ...mins, 1)
  const totalMin = Math.round(Object.values(s.days).reduce((a, b) => a + b, 0) / 60)
  const weekDays = lastNDays(7).filter(d => (s.days[d] ?? 0) >= 60).length
  const done = BEGINNER.lessons.filter(l => s.lessons[l.id]?.completed).length
  const stars = BEGINNER.lessons.reduce((a, l) => a + (s.lessons[l.id]?.stars ?? 0), 0)
  const weak = useMemo(() => {
    const c = new Map<number, number>()
    s.recentMistakes.forEach(m => { if (m.expected >= 0) c.set(m.expected, (c.get(m.expected) ?? 0) + 1) })
    return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [s.recentMistakes])
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">{tr(UI.navProgress)}</h1>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat icon="📚" label={tr(UI.lessonsDone)} value={`${done}/${BEGINNER.lessons.length}`} />
        <Stat icon="⭐" label={tr(UI.stars)} value={`${stars}/${BEGINNER.lessons.length * 3}`} />
        <Stat icon="⏱️" label={tr(UI.practiceTime)} value={tr(UI.minutes, totalMin)} />
        <Stat icon="🔥" label={tr(UI.streak)} value={tr(UI.days, liveStreak(s))} />
      </div>
      <Card>
        <div className="font-black">{tr(UI.last7)}</div>
        <div className="mt-3 flex h-32 items-end gap-2">
          {mins.map((m, i) => (
            <div key={days[i]} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[11px] font-bold text-[#8a86a3]">{m || ''}</span>
              <div className={`w-full rounded-t-lg ${m >= s.goalMin ? 'bg-emerald-500' : 'bg-[#b9a8ff]'}`} style={{ height: `${Math.max(3, (100 * m) / max)}%` }} />
              <span className="text-[11px] font-bold text-[#8a86a3]">{days[i].slice(8)}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="font-black">🏅 {tr(t('Thử thách tuần: luyện ≥ 1 phút trong 5/7 ngày', 'Weekly challenge: practise ≥ 1 min on 5 of 7 days', 'Wochen-Challenge: an 5 von 7 Tagen ≥ 1 Min. üben', 'Týdenní výzva: cvičte ≥ 1 min v 5 ze 7 dní'))}</div>
        <div className="mt-2 h-3 rounded-full bg-[#efeaff]"><div className="h-full rounded-full bg-[#6d4aff]" style={{ width: `${Math.min(100, weekDays * 20)}%` }} /></div>
        <div className="mt-1 text-sm font-bold text-[#8a86a3]">{Math.min(weekDays, 5)}/5 {weekDays >= 5 ? '✅' : ''}</div>
      </Card>
      {weak.length > 0 && (
        <Card>
          <div className="font-black">{tr(t('Nốt bạn hay sai', 'Notes you often miss', 'Töne, die du oft verfehlst', 'Tóny, ve kterých chybujete'))}</div>
          <div className="mt-2 flex flex-wrap gap-2">{weak.map(([m, c]) => <span key={m} className="rounded-full bg-red-50 px-3 py-1 text-sm font-black text-red-700">{noteName(m, s.settings.naming, true)} ×{c}</span>)}</div>
        </Card>
      )}
      <Card>
        <div className="font-black">{tr(UI.badges)}</div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {BADGES.map(b => { const ok = b.test(s); return (
            <div key={b.id} className={`rounded-2xl p-2 text-center ${ok ? 'bg-[#efeaff]' : 'bg-[#f6f5fa] opacity-40 grayscale'}`}>
              <div className="text-2xl">{b.icon}</div><div className="text-[11px] font-bold leading-tight">{tr(b.name)}</div>
            </div>) })}
        </div>
      </Card>
    </div>
  )
}

// ---------------- Thầy AI (giai đoạn 2) ----------------
export function AiTeacher() {
  useLang()
  const s = useStore()
  return (
    <div className="space-y-3">
      <h1 className="flex items-center gap-2 text-2xl font-black">🤖 {tr(UI.aiTeacher)} <Soon>{tr(UI.comingSoon)}</Soon></h1>
      <Card><p className="font-semibold text-[#3c3857]">{tr(UI.aiTeacherSoon)}</p>
        <p className="mt-2 text-sm font-bold text-[#8a86a3]">{tr(t('Lỗi đã ghi: {0}', 'Mistakes recorded: {0}', 'Gespeicherte Fehler: {0}', 'Zaznamenané chyby: {0}'), s.recentMistakes.length)}</p></Card>
    </div>
  )
}

// ---------------- Cài đặt ----------------
export function Settings() {
  const s = useStore()
  const lang = useLang()
  const { mode, email, syncStatus } = useAuth()
  const set = (p: Partial<State['settings']>) => setState(st => ({ settings: { ...st.settings, ...p }, dirty: true }))
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navSettings)}</h1>
      <Card>
        <Row label={tr(UI.name)}><input className="field !py-2" value={s.name} maxLength={60} onChange={e => setState({ name: e.target.value, dirty: true })} /></Row>
        <Row label={tr(UI.language)}>
          <div className="flex flex-wrap gap-1">{LANGS.map(l => <button key={l.id} type="button" onClick={() => { setLang(l.id); setState({ dirty: true }) }} className={`rounded-full px-3 py-1.5 text-sm font-bold ${lang === l.id ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`}>{l.flag} {l.label}</button>)}</div>
        </Row>
        <Row label={tr(UI.noteNames)}>
          <div className="flex flex-wrap gap-1">
            {([['letter', 'C D E'], ['solfege', 'Đô Rê Mi'], ['german', 'C D E … H']] as const).map(([k, l]) => <button key={k} type="button" onClick={() => set({ naming: k })} className={`rounded-full px-3 py-1.5 text-sm font-bold ${s.settings.naming === k ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`}>{l}</button>)}
          </div>
        </Row>
        <Row label={tr(UI.showNames)}><input type="checkbox" className="h-5 w-5" checked={s.settings.showNames} onChange={e => set({ showNames: e.target.checked })} /></Row>
        <Row label={tr(UI.dailyGoal)}>
          <div className="flex flex-wrap gap-1">{[5, 10, 15, 20, 30].map(m => <button key={m} type="button" onClick={() => setState({ goalMin: m, dirty: true })} className={`rounded-full px-3 py-1.5 text-sm font-bold ${s.goalMin === m ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`}>{tr(UI.minutes, m)}</button>)}</div>
        </Row>
      </Card>
      <Card>
        <div className="font-black">{tr(UI.input)}</div>
        <Row label={`${tr(UI.sensitivity)}: ${s.settings.sensitivity}`}><input type="range" min={1} max={5} value={s.settings.sensitivity} onChange={e => { const v = Number(e.target.value); set({ sensitivity: v }); setMicSensitivity(v) }} /></Row>
        <Row label={`${tr(UI.latency)}: ${s.settings.latency}`}><input type="range" min={0} max={250} step={10} value={s.settings.latency} onChange={e => set({ latency: Number(e.target.value) })} /></Row>
        <InputBar compact />
      </Card>
      <Card>
        <div className="font-black">{tr(UI.account)}</div>
        <p className="mt-1 text-sm font-semibold text-[#5b5775]">{mode === 'user' ? `${email} · ${syncStatus === 'ok' ? '✓ ' + tr(UI.synced) : syncStatus === 'offline' ? '⚠︎ offline' : '…'}` : tr(UI.guest)}</p>
        <div className="mt-2 flex gap-2">
          {mode === 'user' ? <button type="button" className="btn-ghost" onClick={() => { void signOut() }}>🚪 {tr(UI.logout)}</button>
            : <button type="button" className="btn-primary" onClick={() => go('account')}>{tr(UI.signup)} / {tr(UI.login)}</button>}
        </div>
      </Card>
      <Card>
        <div className="font-black">{tr(UI.plansTitle)}</div>
        <p className="text-sm font-semibold">✓ {tr(UI.planFree)}</p>
        <p className="text-sm font-semibold text-[#8a86a3]">⏳ {tr(UI.planPremium)}</p>
      </Card>
      <p className="text-center text-xs font-bold text-[#8a86a3]">{APP_NAME} v{VERSION}</p>
    </div>
  )
}
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex flex-col gap-1.5 border-b border-black/5 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between"><span className="text-sm font-bold">{label}</span>{children}</div>
}

export function useComputerKeyboard() {
  const s = useStore()
  useEffect(() => bindComputerKeyboard(() => s.settings.kbShift), [s.settings.kbShift])
}
