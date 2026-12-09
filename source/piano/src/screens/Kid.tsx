// Các màn hình của bé.
import { useEffect, useMemo, useState } from 'react'
import { BEGINNER, seq } from '../content/beginner'
import { COURSES, lessonById } from '../content/courses'
import { SONG_CATS, SONGS } from '../content/songs'
import type { Course, PlayStep } from '../content/types'
import { LANGS, tr, UI, useLang, V } from '../i18n'
import { completeLesson, dayKey, lastNDays, levelOf, liveStreak, setState, useProfiles, useStore, xpForLevel, type State } from '../store/progress'
import { aiAsk, aiCoach, openProfile, setProfileLang, useAuth, type AiError } from '../store/cloud'
import { Card, go, Soon, Stars } from '../components/ui'
import { Piano } from '../components/Piano'
import { Staff } from '../components/Staff'
import { Player } from '../components/Player'
import { Quiz } from '../components/Quiz'
import { InputBar } from '../components/InputBar'
import { BiText, Confetti, Mascot, STICKERS } from '../components/kid'
import { bindComputerKeyboard, onNote, playTone, setMicSensitivity } from '../audio/engine'
import { HIGHEST, LOWEST, noteName } from '../audio/notes'
import { setDevice, useDevice } from '../store/device'
import { toggleMic, useInputs } from '../components/InputBar'

// ---------- quy tắc mở khóa (giống bản đồ Simply Piano: học lần lượt) ----------
const beginnerDone = (s: State) => BEGINNER.lessons.filter(l => s.lessons[l.id]?.completed).length
export function courseOpen(s: State, c: Course) {
  if (c.id === 'beginner' || s.settings.unlockAll) return true
  if (c.id === 'classical') return beginnerDone(s) >= 9
  return beginnerDone(s) >= 6
}
export function lessonOpen(s: State, c: Course, i: number) {
  if (!courseOpen(s, c)) return false
  return s.settings.unlockAll || i === 0 || !!s.lessons[c.lessons[i - 1].id]?.completed
}
const nextLesson = (s: State) => {
  for (const c of COURSES) { if (!courseOpen(s, c)) continue; const l = c.lessons.find((x, i) => lessonOpen(s, c, i) && !s.lessons[x.id]?.completed); if (l) return { c, l } }
  return null
}
export const ORDER = COURSES.flatMap(c => c.lessons.map(l => l.id))
const stickerOf = (lessonId: string) => STICKERS[ORDER.indexOf(lessonId) % STICKERS.length]
const todayMin = (s: State) => Math.floor((s.days[dayKey()] ?? 0) / 60)

export function itemTitle(item: string): string {
  const base = item.split('@')[0]
  if (base.startsWith('song:')) { const s = SONGS.find(x => x.id === base.split(':')[1]); return s ? tr(s.title) : base }
  if (base === 'weak') return tr(V('Ôn nốt yếu', 'Slabé tóny'))
  if (base === 'ai-drill') return tr(V('Bài thầy AI giao', 'Cvičení od AI'))
  const hit = lessonById(base.split('#')[0])
  return hit ? tr(hit.lesson.title) : base
}

// ---------------- thanh trên ----------------
export function KidTopBar() {
  const s = useStore()
  const { profiles, pid } = useProfiles()
  const p = profiles.find(x => x.id === pid)
  const dev = useDevice()
  const { mic } = useInputs()
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => { void openProfile(null) }} className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 ring-1 ring-black/5" aria-label={tr(V('Đổi bé', 'Změnit profil'))}>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffe7b3] text-xl">{p?.avatar}</span>
        <span className="max-w-24 truncate text-sm font-black">{p?.name}</span>
      </button>
      {dev.input === 'mic' && <button type="button" onClick={() => { void toggleMic() }} className={`ml-auto rounded-full px-3 py-1.5 text-sm font-black ring-1 ring-black/5 ${mic === 'on' ? 'bg-emerald-500 text-white' : 'bg-white text-[#8a86a3]'}`} aria-label="mic">🎤{mic === 'on' ? '' : ' ✕'}</button>}
      <span className={`${dev.input === 'mic' ? '' : 'ml-auto '}rounded-full bg-white px-3 py-1.5 text-sm font-black ring-1 ring-black/5`}>🔥 {liveStreak(s)}</span>
      <span className="rounded-full bg-white px-3 py-1.5 text-sm font-black ring-1 ring-black/5">⭐ {s.xp}</span>
    </div>
  )
}

// ---------------- Trang chủ ----------------
export function Home() {
  const s = useStore()
  useLang()
  const next = nextLesson(s)
  const mins = todayMin(s)
  const lvl = levelOf(s.xp)
  const quests = [
    { icon: '🎹', text: tr(V('Hoàn thành 3 bài luyện', 'Dokonči 3 cvičení')), cur: s.quest.steps, max: 3 },
    { icon: '⏱️', text: tr(V('1 lần Theo nhịp được ≥ 2 sao', '1× v tempu aspoň 2 hvězdy')), cur: s.quest.tempoGood, max: 1 },
    { icon: '🕒', text: tr(V('Luyện {0} phút', 'Cvič {0} minut'), s.goalMin), cur: mins, max: s.goalMin },
  ]
  const allDone = quests.every(q => q.cur >= q.max)
  return (
    <div className="space-y-4">
      <Mascot />
      {next ? (
        <Card onClick={() => go('lesson/' + next.l.id)} className="!p-0 overflow-hidden">
          <div className="p-4 text-white" style={{ background: next.c.color }}>
            <div className="text-xs font-extrabold uppercase tracking-wider text-white/75">{tr(UI.continueLearning)} · {tr(next.c.title)}</div>
            <div className="mt-1 flex items-center gap-3">
              <span className="text-5xl">{next.l.icon}</span>
              <div className="min-w-0"><div className="text-xl font-black leading-tight">{tr(next.l.title)}</div><div className="text-sm font-semibold text-white/85">{tr(next.l.summary)}</div></div>
              <span className="ml-auto grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-xl" style={{ color: next.c.color }}>▶</span>
            </div>
          </div>
        </Card>
      ) : <Card className="!bg-emerald-500 text-white"><div className="text-lg font-black">🏆 {tr(V('Bạn đã học hết các bài hiện có!', 'Prošel jsi všechny lekce!'))}</div></Card>}

      <Card>
        <div className="flex items-center justify-between"><div className="font-black">🎯 {tr(V('Nhiệm vụ hôm nay', 'Dnešní úkoly'))}</div>{allDone && <span className="text-2xl">🏆</span>}</div>
        <div className="mt-2 space-y-2">
          {quests.map(q => (
            <div key={q.icon} className="flex items-center gap-2">
              <span className="text-xl">{q.cur >= q.max ? '✅' : q.icon}</span>
              <div className="flex-1">
                <div className="text-sm font-bold">{q.text}</div>
                <div className="mt-1 h-2 rounded-full bg-[#efeaff]"><div className="h-full rounded-full bg-[#6d4aff]" style={{ width: `${Math.min(100, (100 * q.cur) / q.max)}%` }} /></div>
              </div>
              <span className="text-xs font-black text-[#8a86a3]">{Math.min(q.cur, q.max)}/{q.max}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-2 text-center">
        <Mini icon="🔥" v={tr(UI.days, liveStreak(s))} l={tr(UI.streak)} />
        <Mini icon="🏅" v={tr(UI.level, lvl)} l={`${s.xp - xpForLevel(lvl)}/${xpForLevel(lvl + 1) - xpForLevel(lvl)} XP`} />
        <Mini icon="🦄" v={`${ORDER.filter(id => s.lessons[id]?.completed).length}`} l={tr(V('Sticker', 'Samolepky'))} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Tile icon="🤖" title={tr(UI.aiTeacher)} onClick={() => go('ai')} />
        <Tile icon="🩹" title={tr(V('Ôn nốt yếu', 'Slabé tóny'))} onClick={() => go('weak')} />
        <Tile icon="🎹" title={tr(UI.navPiano)} onClick={() => go('piano')} />
        <Tile icon="⚙️" title={tr(UI.navSettings)} onClick={() => go('settings')} />
      </div>
    </div>
  )
}
const Mini = ({ icon, v, l }: { icon: string; v: string; l: string }) => (
  <div className="rounded-2xl bg-white p-2 ring-1 ring-black/5"><div className="text-2xl">{icon}</div><div className="truncate text-sm font-black">{v}</div><div className="truncate text-[11px] font-bold text-[#8a86a3]">{l}</div></div>
)
const Tile = ({ icon, title, onClick, soon }: { icon: string; title: string; onClick: () => void; soon?: boolean }) => (
  <Card onClick={onClick}><div className="flex items-start justify-between"><span className="text-3xl">{icon}</span>{soon && <Soon>{tr(UI.comingSoon)}</Soon>}</div><div className="mt-2 font-black">{title}</div></Card>
)

// ---------------- Các khóa học ----------------
export function Courses() {
  const s = useStore()
  useLang()
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navLearn)}</h1>
      {COURSES.map(c => {
        const open = courseOpen(s, c)
        const done = c.lessons.filter(l => s.lessons[l.id]?.completed).length
        return (
          <Card key={c.id} onClick={open ? () => go('course/' + c.id) : undefined} className={open ? '' : 'opacity-60'}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl" style={{ background: c.color + '22' }}>{open ? c.icon : '🔒'}</span>
              <div className="min-w-0 flex-1">
                <div className="font-black">{tr(c.title)}</div>
                <div className="text-sm font-semibold text-[#5b5775]">{open ? tr(c.summary) : tr(c.id === 'classical' ? V('Mở khi xong 9 bài khóa đầu', 'Otevře se po 9 lekcích prvního kurzu') : V('Mở khi xong 6 bài khóa đầu', 'Otevře se po 6 lekcích prvního kurzu'))}</div>
                <div className="mt-1.5 h-2 rounded-full bg-[#efeaff]"><div className="h-full rounded-full" style={{ width: `${(100 * done) / c.lessons.length}%`, background: c.color }} /></div>
              </div>
              <span className="text-sm font-black text-[#8a86a3]">{done}/{c.lessons.length}</span>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

// ---------------- Bản đồ phiêu lưu 1 khóa ----------------
export function CourseMap({ id }: { id: string }) {
  const s = useStore()
  useLang()
  const c = COURSES.find(x => x.id === id)
  if (!c || !courseOpen(s, c)) return <p>🔒</p>
  const offsets = [0, 60, 90, 60, 0, -60, -90, -60]
  return (
    <div className="space-y-2">
      <button type="button" onClick={() => go('learn')} className="text-sm font-bold text-[#6d4aff]">← {tr(UI.navLearn)}</button>
      <div className="rounded-3xl p-4 text-white" style={{ background: c.color }}>
        <div className="text-3xl">{c.icon}</div>
        <h1 className="text-2xl font-black">{tr(c.title)}</h1>
        <p className="text-sm font-semibold text-white/85">{tr(c.summary)}</p>
      </div>
      <div className="relative flex flex-col items-center gap-5 py-4">
        {c.lessons.map((l, i) => {
          const p = s.lessons[l.id]
          const open = lessonOpen(s, c, i)
          const current = open && !p?.completed
          return (
            <div key={l.id} className="flex flex-col items-center" style={{ transform: `translateX(${offsets[i % offsets.length]}px)` }}>
              <button type="button" disabled={!open} onClick={() => go('lesson/' + l.id)} aria-label={tr(l.title)}
                className={`relative grid h-20 w-20 place-items-center rounded-full text-4xl shadow-[0_6px_0_rgba(0,0,0,.15)] transition active:translate-y-1 ${current ? 'animate-[bob_1.6s_ease-in-out_infinite]' : ''}`}
                style={{ background: p?.completed ? c.color : open ? '#fff' : '#e5e2f0', outline: current ? `4px solid ${c.color}` : undefined, outlineOffset: 4 }}>
                {open ? (p?.completed ? stickerOf(l.id) : l.icon) : '🔒'}
              </button>
              <div className="mt-1 max-w-40 text-center text-xs font-black leading-tight">{tr(l.title)}</div>
              {p?.completed && <Stars n={p.stars} size={14} />}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ---------------- Bài học ----------------
export function LessonScreen({ id }: { id: string }) {
  const s = useStore()
  useLang()
  const hit = lessonById(id)
  const [stepI, setStepI] = useState(0)
  const [done, setDone] = useState<{ stars: number; bonus: number; first: boolean } | null>(null)
  useEffect(() => { setStepI(0); setDone(null) }, [id])
  if (!hit) return <p>404</p>
  const { course, lesson, index } = hit
  if (!lessonOpen(s, course, index)) return <Card><p className="font-bold">🔒 {tr(UI.locked)}</p></Card>
  const step = lesson.steps[stepI]
  const playIdx = lesson.steps.map((st, i) => (st.kind !== 'info' ? i : -1)).filter(i => i >= 0)
  const next = () => {
    if (stepI + 1 < lesson.steps.length) { setStepI(stepI + 1); window.scrollTo({ top: 0 }) }
    else { setDone(completeLesson(lesson.id, playIdx)); playTone(72, 0.3); window.setTimeout(() => playTone(76, 0.3), 120); window.setTimeout(() => playTone(79, 0.6), 240) }
  }
  const nextL = course.lessons[index + 1]
  const itemId = `${lesson.id}#${stepI}`

  if (done) return (
    <div className="space-y-4 pt-6 text-center">
      <Confetti />
      <div className="mx-auto grid h-32 w-32 place-items-center rounded-full text-7xl shadow-lg" style={{ background: course.color }}>{stickerOf(lesson.id)}</div>
      <h1 className="text-2xl font-black">{tr(UI.lessonDone)}</h1>
      <div className="text-lg font-bold">{tr(lesson.title)}</div>
      <Stars n={done.stars} size={44} />
      {done.first && <div className="font-black text-[#6d4aff]">{tr(V('Bạn nhận được sticker mới!', 'Získal jsi novou samolepku!'))} {tr(UI.xpEarned, done.bonus)}</div>}
      <div className="flex justify-center"><Mascot mood="done" /></div>
      <div className="flex justify-center gap-2">
        <button type="button" className="btn-ghost" onClick={() => go('course/' + course.id)}>🗺️</button>
        {nextL && lessonOpen(s, course, index + 1) && <button type="button" className="btn-primary" onClick={() => go('lesson/' + nextL.id)}>{tr(nextL.title)} →</button>}
      </div>
    </div>
  )

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go('course/' + course.id)} className="text-2xl" aria-label={tr(UI.back)}>✕</button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#e9e5f7]"><div className="h-full rounded-full transition-all" style={{ width: `${(100 * (stepI + 0.3)) / lesson.steps.length}%`, background: course.color }} /></div>
        <span className="text-sm font-black text-[#8a86a3]">{stepI + 1}/{lesson.steps.length}</span>
      </div>
      {step.kind === 'info' ? (
        <div className="space-y-3">
          <div className="animate-[pop_.25s_ease-out] rounded-3xl bg-white p-5 ring-1 ring-black/5" key={stepI}>
            <div className="text-4xl">{lesson.icon}</div>
            <h2 className="mt-1 text-xl font-black"><BiText text={tr(step.title)} /></h2>
            <p className="mt-2 text-[1.05rem] font-semibold leading-relaxed text-[#3c3857]"><BiText text={tr(step.body)} /></p>
            {step.demo && (
              <button type="button" className="chip mt-3" onClick={() => {
                let tt = 0
                step.demo!.forEach(n => { window.setTimeout(() => (n.chord ?? [n.midi]).forEach(m => playTone(m, Math.min(1.4, n.beats * 0.6))), tt); tt += n.beats * 520 })
              }}>🔊 {tr(UI.listen)}</button>
            )}
          </div>
          {step.staff && <Staff notes={step.staff} clef={step.clef} />}
          <Piano focus={step.highlight?.length ? [Math.min(...step.highlight), Math.max(...step.highlight)] : step.staff ? [step.staff[0].midi, step.staff[step.staff.length - 1].midi] : [48, 72]}
            marks={new Map((step.highlight ?? []).map(m => [m, 'target' as const]))} showNames={s.settings.showNames} naming={s.settings.naming} colorize={s.settings.colors} />
          <button type="button" className="btn-primary w-full" onClick={next}>{tr(UI.next)} →</button>
        </div>
      ) : step.kind === 'quiz' ? (
        <Quiz key={stepI} step={step} itemId={itemId} lessonId={lesson.id} stepIndex={stepI} onNext={next} nextLabel={stepI + 1 < lesson.steps.length ? tr(UI.next) : tr(UI.done)} />
      ) : (
        <Player key={stepI} step={step} itemId={itemId} lessonId={lesson.id} stepIndex={stepI} onNext={next} nextLabel={stepI + 1 < lesson.steps.length ? tr(UI.next) : tr(UI.done)} />
      )}
    </div>
  )
}

// ---------------- Bài hát ----------------
export function Songs() {
  useLang()
  const s = useStore()
  const [cat, setCat] = useState<string>('all')
  const [lvl, setLvl] = useState<'all' | 'easy' | 'mid' | 'hard'>('all')
  const [q, setQ] = useState('')
  const fav = s.favorites ?? []
  const toggleFav = (id: string) => setState(st => ({ favorites: (st.favorites ?? []).includes(id) ? st.favorites.filter(x => x !== id) : [...(st.favorites ?? []), id], dirty: true }))
  const list = SONGS
    .filter(x => cat === 'all' || (cat === 'fav' ? fav.includes(x.id) : x.category === cat || (x.tags ?? []).includes(cat as never)))
    .filter(x => lvl === 'all' || (lvl === 'easy' ? x.difficulty <= 1 : lvl === 'mid' ? x.difficulty === 2 : x.difficulty >= 3))
    .filter(x => !q || (x.title.vi + ' ' + x.title.cs + ' ' + x.composer.vi + ' ' + x.composer.cs).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.difficulty - b.difficulty)
  const pill = (on: boolean) => `shrink-0 rounded-full px-3 py-1.5 text-sm font-extrabold ${on ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navSongs)} <span className="text-base text-[#8a86a3]">({SONGS.length})</span></h1>
      <input className="field" placeholder={'🔍 ' + tr(V('Tìm bài hát, tác giả', 'Hledat píseň, autora'))} value={q} onChange={e => setQ(e.target.value)} />
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        <button type="button" onClick={() => setCat('all')} className={pill(cat === 'all')}>{tr(V('Tất cả', 'Vše'))}</button>
        <button type="button" onClick={() => setCat('fav')} className={pill(cat === 'fav')}>❤️ {tr(V('Yêu thích', 'Oblíbené'))}</button>
        {SONG_CATS.map(c => <button key={c.id} type="button" onClick={() => setCat(c.id)} className={pill(cat === c.id)}>{c.icon} {tr(c.title)}</button>)}
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {([['all', V('Mọi mức', 'Vše')], ['easy', V('★ Dễ', '★ Snadné')], ['mid', V('★★ Vừa', '★★ Střední')], ['hard', V('★★★ Khó', '★★★ Těžší')]] as const).map(([k, l]) => <button key={k} type="button" onClick={() => setLvl(k)} className={pill(lvl === k)}>{tr(l)}</button>)}
      </div>
      {list.length === 0 && <Mascot text={cat === 'fav' ? tr(V('Chưa có bài yêu thích. Bấm ❤️ ở bài bạn thích nhé!', 'Zatím nic oblíbeného. Klepni na ❤️ u písničky!')) : tr(V('Không tìm thấy bài nào.', 'Nic nenalezeno.'))} />}
      {list.map(song => {
        const p = s.lessons['song:' + song.id]
        const isFav = fav.includes(song.id)
        return (
          <div key={song.id} className="flex items-center gap-2">
            <Card onClick={() => go('song/' + song.id)} className="flex-1">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#efeaff] text-2xl">{SONG_CATS.find(c => c.id === song.category)?.icon ?? '🎵'}</span>
                <div className="min-w-0">
                  <div className="truncate font-black">{tr(song.title)}</div>
                  <div className="truncate text-sm font-semibold text-[#8a86a3]">{tr(song.composer)} · {tr(UI.estTime, song.minutes)}</div>
                  <div className="text-xs font-bold text-[#6d4aff]">{'★'.repeat(song.difficulty)}{'☆'.repeat(5 - song.difficulty)}{song.right.backing ? ' · 🎸' : ''}{song.left ? ` · ${tr(UI.leftHand)}` : ''}{song.right.sections ? ` · ${song.right.sections.length + 1} ${tr(V('đoạn', 'části'))}` : ''}</div>
                </div>
                <div className="ml-auto text-right">
                  {p ? <><Stars n={p.best >= 90 ? 3 : p.best >= 75 ? 2 : p.best >= 50 ? 1 : 0} size={14} /><div className="text-xs font-black text-emerald-600">{p.best}%</div></> : <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase text-amber-700">{tr(V('Mới', 'Nové'))}</span>}
                </div>
              </div>
            </Card>
            <button type="button" onClick={() => toggleFav(song.id)} className="text-2xl" aria-label="favorite">{isFav ? '❤️' : '🤍'}</button>
          </div>
        )
      })}
      <p className="px-2 text-center text-xs font-semibold text-[#8a86a3]">{tr(V('Chỉ dùng giai điệu dân ca, cổ điển và Giáng sinh thuộc phạm vi công cộng (không vi phạm bản quyền).', 'Jen melodie lidových, klasických a vánočních písní, které jsou volným dílem.'))}</p>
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

// ---------------- Sticker ----------------
export function StickerBook() {
  const s = useStore()
  useLang()
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">🦄 {tr(V('Bộ sưu tập sticker', 'Album samolepek'))}</h1>
      <p className="text-sm font-semibold text-[#5b5775]">{tr(V('Mỗi bài học xong = 1 sticker. Bài 3 sao có viền vàng!', 'Každá hotová lekce = 1 samolepka. Lekce se 3 hvězdami má zlatý rámeček!'))}</p>
      {COURSES.map(c => (
        <Card key={c.id}>
          <div className="font-black">{c.icon} {tr(c.title)}</div>
          <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
            {c.lessons.map(l => {
              const p = s.lessons[l.id]
              return (
                <div key={l.id} title={tr(l.title)} className={`grid aspect-square place-items-center rounded-2xl text-4xl ${p?.completed ? 'bg-[#fff7e0]' : 'bg-[#f1eff7]'}`} style={{ boxShadow: p?.completed && p.stars === 3 ? 'inset 0 0 0 3px #ffb800' : undefined }}>
                  {p?.completed ? stickerOf(l.id) : <span className="text-2xl text-[#cfcbe0]">?</span>}
                </div>
              )
            })}
          </div>
        </Card>
      ))}
    </div>
  )
}

// ---------------- Ôn nốt yếu ----------------
export function weakStep(s: State): PlayStep | null {
  const c = new Map<number, number>()
  s.recentMistakes.slice(0, 120).forEach(m => { if (m.expected >= 48 && m.expected <= 84) c.set(m.expected, (c.get(m.expected) ?? 0) + 1) })
  const weak = [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(e => e[0])
  if (!weak.length) return null
  const notes = weak.flatMap(w => [w, w + (w % 12 === 4 || w % 12 === 11 ? 1 : 2), w, w - (w % 12 === 0 || w % 12 === 5 ? 1 : 2), w])
  return { kind: 'play', title: V('Ôn nốt yếu', 'Slabé tóny'), hint: V('App tự tạo bài này từ những nốt bạn hay sai gần đây.', 'Toto cvičení vzniklo z tónů, ve kterých se často pleteš.'), notes: notes.map(m => ({ midi: m, beats: 1 })), bpm: 70, showStaff: true }
}
export function WeakPractice() {
  const s = useStore()
  useLang()
  const step = useMemo(() => weakStep(s), []) // eslint-disable-line react-hooks/exhaustive-deps
  if (!step) return <div className="space-y-3"><h1 className="text-2xl font-black">🩹 {tr(V('Ôn nốt yếu', 'Slabé tóny'))}</h1><Mascot text={tr(V('Chưa có nốt nào bạn hay sai. Học thêm vài bài rồi quay lại nhé!', 'Zatím nemáš žádné slabé tóny. Zahraj si pár lekcí a vrať se!'))} /></div>
  return <Player step={step} itemId="weak" lessonId={null} stepIndex={0} />
}

// ---------------- Thầy AI ----------------
const aiErr = (e: AiError) => tr({
  need_account: V('Thầy AI cần tài khoản bố mẹ (để giới hạn chi phí). Nhờ bố mẹ tạo tài khoản trong khu Bố mẹ nhé.', 'AI učitel potřebuje účet rodiče. Požádej rodiče, ať ho založí v sekci Rodiče.'),
  ai_limit: V('Hôm nay đã hỏi thầy đủ 20 lần rồi. Mai hỏi tiếp nhé!', 'Dnes už jsi se zeptal 20×. Zítra zase!'),
  ai_busy: V('Thầy đang bận, thử lại sau nhé.', 'Učitel je zaneprázdněný, zkus to později.'),
  no_key: V('Chủ app chưa bật thầy AI.', 'AI učitel zatím není zapnutý.'),
  key_problem: V('Tài khoản AI của chủ app đang có vấn đề (hết tiền hoặc khóa sai).', 'Problém s AI účtem (kredit nebo klíč).'),
  ai_error: V('Thầy AI gặp lỗi, thử lại nhé.', 'Chyba AI, zkus to znovu.'),
  offline: V('Không có mạng.', 'Bez připojení.'),
}[e])
export function AiTeacher() {
  const s = useStore()
  useLang()
  const { mode } = useAuth()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [chat, setChat] = useState<{ r: 'me' | 'ai'; t: string }[]>([])
  const [q, setQ] = useState('')
  const [drill, setDrill] = useState(false)
  const coach = s.coach?.result

  const ask = async () => {
    setBusy(true); setErr(null)
    const agg: Record<string, Record<string, number>> = {}
    s.recentMistakes.slice(0, 150).forEach(m => { if (m.expected < 0) return; const k = noteName(m.expected, 'letter', true); agg[k] = agg[k] ?? {}; agg[k][m.kind] = (agg[k][m.kind] ?? 0) + 1; if (m.played >= 0 && m.kind === 'wrong') { const pk = 'played_' + noteName(m.played, 'letter', true); agg[k][pk] = (agg[k][pk] ?? 0) + 1 } })
    const data = {
      lessons_done: ORDER.filter(id => s.lessons[id]?.completed).map(id => lessonById(id)?.lesson.title.cs ?? id),
      recent: s.history.slice(0, 25).map(h => ({ item: itemTitle(h.item), accuracy: h.acc, stars: h.stars, mode: h.mode, at: h.at.slice(0, 10) })),
      mistakes_by_expected_note: agg,
      streak_days: liveStreak(s),
      minutes_last_7_days: lastNDays(7).map(d => Math.round((s.days[d] ?? 0) / 60)),
    }
    const r = await aiCoach(data)
    setBusy(false)
    if (r.ok) setState({ coach: { at: new Date().toISOString(), result: r.result } })
    else setErr(aiErr(r.error))
  }
  const send = async () => {
    const text = q.trim()
    if (!text) return
    setQ(''); setBusy(true); setErr(null)
    const hist = [...chat, { r: 'me' as const, t: text }]
    setChat(hist)
    const r = await aiAsk(text, chat)
    setBusy(false)
    if (r.ok) setChat([...hist, { r: 'ai', t: r.reply }])
    else setErr(aiErr(r.error))
  }
  const drillStep: PlayStep | null = useMemo(() => {
    if (!coach?.drill) return null
    try {
      const notes = seq(coach.drill.replace(/[,;]/g, ' ')).filter(n => n.midi >= LOWEST && n.midi <= HIGHEST && n.midi >= 48 && n.midi <= 84).slice(0, 24)
      return notes.length ? { kind: 'play', title: V('Bài thầy AI giao', 'Cvičení od AI'), notes, bpm: 70, showStaff: true } : null
    } catch { return null }
  }, [coach])

  if (drill && drillStep) return <div className="space-y-2"><button type="button" className="text-sm font-bold text-[#6d4aff]" onClick={() => setDrill(false)}>← {tr(UI.aiTeacher)}</button><Player step={drillStep} itemId="ai-drill" lessonId={null} stepIndex={0} /></div>

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">🤖 {tr(UI.aiTeacher)}</h1>
      <Mascot text={tr(V('Thầy xem các lần bạn chơi gần đây, chỉ ra lỗi hay gặp và giao bài luyện riêng.', 'Podívám se, jak jsi hrál, najdu časté chyby a dám ti cvičení na míru.'))} />
      {mode !== 'user' && <div className="rounded-2xl bg-amber-50 p-3 text-sm font-bold text-amber-800 ring-1 ring-amber-200">{aiErr('need_account')}</div>}
      <button type="button" className="btn-primary w-full" disabled={busy || mode !== 'user'} onClick={() => { void ask() }}>{busy ? '…' : '🔍 ' + tr(V('Thầy ơi, nhận xét giúp con', 'Učiteli, ohodnoť mě'))}</button>
      {err && <p className="text-sm font-bold text-red-600">{err}</p>}
      {coach && (
        <Card>
          <p className="font-black text-emerald-700">👏 <BiText text={coach.praise} /></p>
          {coach.problems?.map((p, i) => (
            <div key={i} className="mt-3 rounded-2xl bg-[#faf8ff] p-3">
              <div className="font-black">⚠️ <BiText text={p.issue} /></div>
              <div className="text-sm font-semibold text-[#5b5775]"><BiText text={p.why} /></div>
              <div className="text-sm font-bold text-[#4b2fd6]">💡 <BiText text={p.fix} /></div>
            </div>
          ))}
          {coach.plan?.length > 0 && <div className="mt-3"><div className="font-black">📋 {tr(V('Kế hoạch luyện', 'Plán cvičení'))}</div>{coach.plan.map((p, i) => <div key={i} className="text-sm font-semibold">• <BiText text={p.task} /> ({p.minutes}′)</div>)}</div>}
          {drillStep && <button type="button" className="btn-primary mt-3 w-full" onClick={() => setDrill(true)}>🎹 {tr(V('Luyện bài thầy giao', 'Zahrát cvičení od učitele'))}</button>}
          <p className="mt-2 text-sm font-black text-[#6d4aff]"><BiText text={coach.cheer} /></p>
          <p className="mt-1 text-[11px] font-bold text-[#8a86a3]">{new Date(s.coach!.at).toLocaleString()}</p>
        </Card>
      )}
      <Card>
        <div className="font-black">💬 {tr(V('Hỏi thầy về nhạc', 'Zeptej se na hudbu'))}</div>
        <div className="mt-2 space-y-2">
          {chat.map((m, i) => <div key={i} className={`rounded-2xl px-3 py-2 text-sm font-semibold ${m.r === 'me' ? 'ml-8 bg-[#6d4aff] text-white' : 'mr-8 bg-[#f4f2fb]'}`}>{m.r === 'ai' ? <BiText text={m.t} /> : m.t}</div>)}
        </div>
        <div className="mt-2 flex gap-2">
          <input className="field" maxLength={300} disabled={mode !== 'user'} placeholder={tr(V('Ví dụ: Nốt đen dài bao lâu?', 'Např.: Jak dlouho trvá čtvrťová nota?'))} value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') void send() }} />
          <button type="button" className="btn-primary !px-4" disabled={busy || mode !== 'user'} onClick={() => { void send() }}>➤</button>
        </div>
      </Card>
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
      <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
        {tr(UI.octaveShift)}:
        {[-24, -12, 0, 12, 24].map(v => <button key={v} type="button" onClick={() => setState(st => ({ settings: { ...st.settings, kbShift: v } }))} className={`rounded-full px-3 py-1 ${shift === v ? 'bg-[#1d1b3a] text-white' : 'bg-white ring-1 ring-black/10'}`}>{noteName(60 + v, 'letter', true)}</button>)}
      </div>
      <InputBar />
    </div>
  )
}

// ---------------- Cài đặt của bé ----------------
export function KidSettings() {
  const s = useStore()
  const lang = useLang()
  const set = (p: Partial<State['settings']>) => setState(st => ({ settings: { ...st.settings, ...p }, dirty: true }))
  const pill = (on: boolean) => `rounded-full px-3 py-1.5 text-sm font-bold ${on ? 'bg-[#1d1b3a] text-white' : 'bg-[#f4f2fb]'}`
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-black">{tr(UI.navSettings)}</h1>
      <Card>
        <Row label={tr(V('Song ngữ (Séc + Việt) – để bố mẹ dạy cùng', 'Dvojjazyčně (čeština + vietnamština)'))}><input type="checkbox" className="h-6 w-6" checked={s.settings.bilingual} onChange={e => set({ bilingual: e.target.checked })} /></Row>
        <Row label={tr(UI.language)}><div className="flex gap-1">{LANGS.map(l => <button key={l.id} type="button" onClick={() => setProfileLang(l.id)} className={pill(lang === l.id)}>{l.flag} {l.label}</button>)}</div></Row>
        <Row label={tr(UI.noteNames)}>
          <div className="flex flex-wrap gap-1">{([['german', 'C D E … H'], ['solfege', 'Đô Rê Mi'], ['letter', 'C D E … B']] as const).map(([k, l]) => <button key={k} type="button" onClick={() => set({ naming: k })} className={pill(s.settings.naming === k)}>{l}</button>)}</div>
        </Row>
        <Row label={tr(UI.showNames)}><input type="checkbox" className="h-6 w-6" checked={s.settings.showNames} onChange={e => set({ showNames: e.target.checked })} /></Row>
        <Row label={tr(V('Nốt có màu', 'Barevné noty'))}><input type="checkbox" className="h-6 w-6" checked={s.settings.colors} onChange={e => set({ colors: e.target.checked })} /></Row>
        <Row label={tr(V('Kiểu hiển thị', 'Zobrazení'))}><div className="flex gap-1"><button type="button" className={pill(s.settings.view === 'falling')} onClick={() => set({ view: 'falling' })}>🌈 {tr(V('Nốt chạy', 'Barevné noty'))}</button><button type="button" className={pill(s.settings.view === 'sheet')} onClick={() => set({ view: 'sheet' })}>🎼 {tr(V('Khuông nhạc', 'Noty'))}</button></div></Row>
        <Row label={tr(V('Nhạc đệm khi chơi theo nhịp', 'Doprovod při hře v tempu'))}><input type="checkbox" className="h-6 w-6" checked={s.settings.accompaniment} onChange={e => set({ accompaniment: e.target.checked })} /></Row>
      </Card>
      <Card>
        <div className="font-black">{tr(UI.input)}</div>
        <Row label={`${tr(UI.sensitivity)}: ${s.settings.sensitivity}`}><input type="range" min={1} max={5} value={s.settings.sensitivity} onChange={e => { const v = Number(e.target.value); set({ sensitivity: v }); setMicSensitivity(v); setDevice({ threshold: [0.04, 0.025, 0.012, 0.007, 0.004][v - 1] }) }} /></Row>
        <Row label={`${tr(UI.latency)}: ${s.settings.latency}`}><input type="range" min={0} max={250} step={10} value={s.settings.latency} onChange={e => set({ latency: Number(e.target.value) })} /></Row>
        <InputBar compact />
      </Card>
      <button type="button" className="btn-ghost w-full" onClick={() => go('setup')}>🎹 {tr(V('Cài đặt đàn lại (loại đàn, độ ồn, lệch tông)', 'Znovu nastavit klavír'))}</button>
      <button type="button" className="btn-ghost w-full" onClick={() => go('parent')}>👨‍👩‍👧 {tr(V('Khu bố mẹ', 'Pro rodiče'))}</button>
    </div>
  )
}
export function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex flex-col gap-1.5 border-b border-black/5 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between"><span className="text-sm font-bold">{label}</span>{children}</div>
}

export function useComputerKeyboard() {
  const s = useStore()
  useEffect(() => bindComputerKeyboard(() => s.settings.kbShift), [s.settings.kbShift])
}
