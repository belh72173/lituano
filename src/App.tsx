import { useEffect, useState } from 'react'
import { Button, Card, Header, Icon, Stork } from './components/ui.tsx'
import { LanguagePicker } from './components/LanguagePicker.tsx'
import { setCourse } from './data/course.ts'
import { useAccounts } from './lib/accounts.ts'
import { dayKey } from './lib/date.ts'
import { refreshVoice } from './lib/speech.ts'
import { applyUpdate, usePwa } from './lib/pwa.ts'
import { go, useRoute } from './lib/router.ts'
import { getState, setState, storageError, useStore } from './lib/store.ts'
import { Auth } from './screens/Auth.tsx'
import { Flashcards } from './screens/Flashcards.tsx'
import { Home } from './screens/Home.tsx'
import { Learn } from './screens/Learn.tsx'
import { Lesson } from './screens/Lesson.tsx'
import { Profile } from './screens/Profile.tsx'
import { Progress } from './screens/Progress.tsx'
import { Vocabulary } from './screens/Vocabulary.tsx'

const TABS = [
  { path: 'inicio', label: 'Inicio', icon: 'home', Screen: Home },
  { path: 'aprender', label: 'Aprender', icon: 'graduation-cap', Screen: Learn },
  { path: 'vocabulario', label: 'Vocabulario', icon: 'book-alt', Screen: Vocabulary },
  { path: 'progreso', label: 'Progreso', icon: 'chart-histogram', Screen: Progress },
  { path: 'perfil', label: 'Perfil', icon: 'user', Screen: Profile },
]

function useTheme() {
  const { theme, accent } = useStore()
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches)
      document.documentElement.classList.toggle('dark', dark)
      document.documentElement.dataset.accent = accent
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f1613' : '#faf6ef')
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme, accent])
}

/** Vuelve a pintar cuando cambia el día local (app abierta a medianoche o recuperada del fondo). */
function useToday() {
  const [today, setToday] = useState(dayKey)
  useEffect(() => {
    const check = () => setToday(dayKey())
    const timer = setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}

function Welcome() {
  const [name, setName] = useState(() => getState().name)
  const [goal, setGoal] = useState(50)
  const { language } = useStore()
  return (
    <form
      className="rise mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6 py-10"
      onSubmit={(e) => {
        e.preventDefault()
        setState((s) => ({ ...s, name: name.trim(), dailyGoal: goal, onboarded: true }))
        go('inicio', true)
      }}
    >
      <Stork className="mx-auto size-32" />
      <h1 className="mt-6 text-center font-display text-4xl font-extrabold">Amberlingo</h1>
      <p className="mt-2 text-center text-mute">Idiomas del este de Europa, desde cero, 10–15 minutos al día.</p>
      <p className="mt-8 mb-2 font-bold">¿Qué quieres aprender?</p>
      <LanguagePicker value={language} onPick={(code) => setState((s) => ({ ...s, language: code }))} />
      <label className="mt-8 font-bold" htmlFor="name">¿Cómo te llamas?</label>
      <input id="name" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre (opcional)" className="mt-2 rounded-2xl border-2 border-line bg-card px-4 py-3.5 text-lg outline-none focus:border-accent" />
      <p className="mt-6 font-bold">Tu objetivo diario</p>
      <div className="mt-2 space-y-2">
        {([[30, 'Tranquilo', '≈ 5 min'], [50, 'Constante', '≈ 10 min'], [80, 'Intenso', '≈ 15 min']] as const).map(([xp, label, time]) => (
          <button key={xp} type="button" aria-pressed={goal === xp} onClick={() => setGoal(xp)} className={`flex w-full justify-between rounded-2xl border-2 bg-card p-4 font-bold ${goal === xp ? 'border-accent' : 'border-line'}`}>
            <span>{label}</span>
            <span className="text-mute">{xp} XP · {time}</span>
          </button>
        ))}
      </div>
      <Button type="submit" className="mt-8">Empezar</Button>
    </form>
  )
}

export default function App() {
  const route = useRoute()
  const { onboarded, language } = useStore()
  // Antes de pintar nada: todas las pantallas leen el curso abierto.
  setCourse(language)
  useEffect(refreshVoice, [language])
  const { current } = useAccounts()
  const { updateReady } = usePwa()
  const today = useToday()
  const [warning, setWarning] = useState(true)
  useTheme()

  const [section = 'inicio', arg] = route
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [section])

  if (!current) return <Auth />
  if (!onboarded) return <Welcome />
  if (section === 'leccion' && arg) return <Lesson id={arg} />
  if (section === 'repaso' && arg) return <Flashcards key={arg} deck={arg} />

  if (section === 'idiomas') {
    return (
      <main className="rise mx-auto max-w-md px-5 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-10">
        <button type="button" onClick={() => history.back()} className="mb-3 flex items-center gap-2 py-2 font-bold text-mute">
          <Icon name="angle-left" /> Volver
        </button>
        <Header title="Idiomas" subtitle="Cada idioma guarda su propio progreso. La XP y la racha se comparten." />
        <LanguagePicker
          value={language}
          onPick={(code) => {
            setState((s) => ({ ...s, language: code }))
            go('inicio', true)
          }}
        />
      </main>
    )
  }

  const tab = TABS.find((t) => t.path === section) ?? TABS[0]
  return (
    <>
      <main key={`${tab.path}-${today}-${language}`} className="mx-auto max-w-md px-5 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-[calc(env(safe-area-inset-bottom)+7rem)]">
        {storageError && warning && (
          <Card className="mb-4 !border-bad">
            <p role="alert">{storageError}</p>
            <button type="button" className="mt-2 font-bold" onClick={() => setWarning(false)}>Entendido</button>
          </Card>
        )}
        {updateReady && (
          <Card className="mb-4 flex items-center justify-between gap-3 !p-4">
            <span className="font-semibold">Hay una versión nueva.</span>
            <button type="button" className="font-bold text-accent-ink" onClick={applyUpdate}>Actualizar</button>
          </Card>
        )}
        <tab.Screen />
      </main>
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <ul className="mx-auto flex max-w-md">
          {TABS.map((t) => {
            const on = t === tab
            return (
              <li key={t.path} className="flex-1">
                <a href={`#/${t.path}`} aria-current={on ? 'page' : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold ${on ? 'text-accent-ink' : 'text-mute'}`}>
                  <span className={`grid h-8 w-12 place-items-center rounded-full text-lg transition-colors ${on ? 'bg-accent-soft' : ''}`}><Icon name={t.icon} /></span>
                  {t.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
