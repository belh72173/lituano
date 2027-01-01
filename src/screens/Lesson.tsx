import { useEffect, useRef, useState } from 'react'
import { Bar, Button, Card, Confetti, Icon, Ring, SpeakButton, Stork } from '../components/ui.tsx'
import { LESSON_BY_ID, LESSONS, WORD_BY_ID } from '../data/course.ts'
import { LANG } from '../data/languages.ts'
import type { Lesson as LessonData } from '../data/types.ts'
import type { Celebration } from '../lib/game.ts'
import { completeLesson, gainXp, isUnlocked, XP_CORRECT } from '../lib/game.ts'
import { buildLesson, type Exercise } from '../lib/exercises.ts'
import { pronounce } from '../lib/pronounce.ts'
import { go } from '../lib/router.ts'
import { useVoice } from '../lib/speech.ts'
import { getState, setState, useStore } from '../lib/store.ts'
import { ExerciseView, type Result } from './exercises.tsx'

interface Item {
  key: number
  ex: Exercise
  retry: boolean
}
interface Summary {
  correct: number
  total: number
  seconds: number
  xp: number
  passed: boolean
  newWords: string[]
  celebrations: Celebration[]
}

export function Lesson({ id }: { id: string }) {
  const state = useStore()
  const lesson = LESSON_BY_ID.get(id)
  if (!lesson || !isUnlocked(state, lesson)) {
    return (
      <div className="mx-auto max-w-md p-6 text-center">
        <Stork className="mx-auto size-24" />
        <p className="mt-4 font-display text-xl font-bold">{lesson ? 'Esta lección aún está bloqueada' : 'Lección no encontrada'}</p>
        <Button className="mt-6" onClick={() => go('aprender', true)}>Ir al itinerario</Button>
      </div>
    )
  }
  return <Player key={id} lesson={lesson} />
}

function Player({ lesson }: { lesson: LessonData }) {
  const hasVoice = useVoice()
  const [queue, setQueue] = useState<Item[]>()
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState<Result>()
  const [summary, setSummary] = useState<Summary>()
  const [leaving, setLeaving] = useState(false)
  const tally = useRef({ correct: 0, total: 0, failed: new Set<string>(), started: 0, active: 0, last: 0, xp: 0 })

  /** Suma tiempo activo, ignorando pausas largas (móvil en el bolsillo). */
  function tick() {
    const now = Date.now()
    tally.current.active += Math.min(90, (now - tally.current.last) / 1000)
    tally.current.last = now
  }

  function start() {
    tally.current.last = Date.now()
    tally.current.xp = getState().xp
    setQueue(buildLesson(lesson, hasVoice).map((ex, key) => ({ key, ex, retry: false })))
  }

  function answer(r: Result) {
    if (!queue || result) return
    tick()
    const item = queue[index]
    setResult(r)
    navigator.vibrate?.(r.ok ? 20 : [40, 40, 40])
    if (r.skipped) return
    if (!item.retry) {
      tally.current.total++
      if (r.ok) tally.current.correct++
    }
    if (r.ok) setState((s) => gainXp(s, item.retry ? 1 : XP_CORRECT))
    else {
      if (item.ex.wordId) tally.current.failed.add(item.ex.wordId)
      // Los fallos vuelven una vez al final.
      if (!item.retry) setQueue([...queue, { key: queue.length, ex: item.ex, retry: true }])
    }
  }

  function next() {
    if (!queue) return
    tick()
    setResult(undefined)
    if (index + 1 < queue.length) return setIndex(index + 1)
    const t = tally.current
    const seconds = Math.round(t.active)
    const done = completeLesson(getState(), { lessonId: lesson.id, correct: t.correct, total: t.total, seconds, failedWords: [...t.failed] })
    setState(done.state)
    setSummary({ correct: t.correct, total: t.total, seconds, xp: done.state.xp - t.xp, passed: done.passed, newWords: done.newWords, celebrations: done.celebrations })
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index, summary, queue === undefined])

  if (summary) return <Done lesson={lesson} summary={summary} />
  if (!queue) return <Intro lesson={lesson} onStart={start} />

  const item = queue[index]
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[calc(env(safe-area-inset-top)+1rem)]">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Salir de la lección" className="grid size-10 place-items-center text-mute" onClick={() => setLeaving(true)}>
          <Icon name="cross" />
        </button>
        <Bar value={(index + (result ? 1 : 0)) / queue.length} className="flex-1" />
        <span className="w-12 text-right text-sm font-bold text-mute">{index + 1}/{queue.length}</span>
      </div>

      <div key={item.key} className="rise flex-1 pt-7 pb-72">
        <p className="mb-4 text-sm font-bold tracking-wide text-accent-ink uppercase">{item.retry ? 'Otra oportunidad · ' : ''}{item.ex.label}</p>
        <ExerciseView ex={item.ex} done={Boolean(result)} onAnswer={answer} />
      </div>

      {result && (
        <div role="status" className="rise fixed inset-x-0 bottom-0 z-20 border-t-2 border-line bg-card">
          <div className="mx-auto max-w-md px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
            <div className="max-h-[38dvh] overflow-y-auto">
              <p className={`flex items-center gap-2 font-display text-xl font-extrabold ${result.skipped ? 'text-mute' : result.ok ? 'text-good' : 'text-bad'}`}>
                <Icon name={result.skipped ? 'forward' : result.ok ? 'check-circle' : 'cross-circle'} />
                {result.skipped ? 'Saltado' : result.ok ? `${LANG.praise}! ¡Correcto!` : 'No es correcto'}
              </p>
              {result.hint && <p className="mt-1 font-semibold">{result.hint}</p>}
              <p className="mt-2 text-sm"><span className="font-bold">Solución: </span>{result.solution}</p>
              <p className="mt-1 text-sm text-mute">{item.ex.explain}</p>
            </div>
            <Button variant={result.ok ? 'good' : 'bad'} className="mt-3" onClick={next} autoFocus>Continuar</Button>
          </div>
        </div>
      )}

      {leaving && (
        <div className="fixed inset-0 z-30 flex items-end bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Salir de la lección">
          <Card className="pop mx-auto w-full max-w-md">
            <p className="font-display text-xl font-bold">¿Salir de la lección?</p>
            <p className="mt-1 text-mute">Conservas la XP ganada, pero la lección no contará como completada.</p>
            <Button className="mt-4" onClick={() => setLeaving(false)}>Seguir aprendiendo</Button>
            <Button variant="ghost" className="mt-3" onClick={() => go('aprender', true)}>Salir</Button>
          </Card>
        </div>
      )}
    </div>
  )
}

function Intro({ lesson, onStart }: { lesson: LessonData; onStart: () => void }) {
  return (
    <div className="rise mx-auto max-w-md px-5 pt-[calc(env(safe-area-inset-top)+1rem)] pb-32">
      <button type="button" className="flex items-center gap-2 py-2 font-bold text-mute" onClick={() => go('aprender')}>
        <Icon name="angle-left" /> Volver
      </button>
      <p className="mt-3 text-sm font-bold text-accent-ink">{lesson.moduleTitle}</p>
      <h1 className="font-display text-3xl font-extrabold">{lesson.title}</h1>

      {lesson.text && (
        <Card className="mt-5">
          <div className="flex items-start justify-between gap-3">
            <p className="leading-relaxed" lang="lt">{lesson.text.lt}</p>
            <SpeakButton text={lesson.text.lt} />
          </div>
          <details className="mt-3 text-mute">
            <summary className="cursor-pointer font-bold">Ver traducción</summary>
            <p className="mt-2">{lesson.text.es}</p>
          </details>
        </Card>
      )}

      {lesson.notes.map(([title, body]) => (
        <Card key={title} className="mt-4 !bg-accent-soft">
          <p className="flex items-center gap-2 font-bold"><Icon name="bulb" className="text-accent-ink" />{title}</p>
          <p className="mt-1">{body}</p>
        </Card>
      ))}

      <h2 className="mt-7 mb-2 font-display text-xl font-bold">Palabras nuevas</h2>
      <Card className="divide-y divide-line !py-1">
        {lesson.words.map((w) => (
          <div key={w.lt} className="flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold" lang="lt">{w.lt} <span className="text-sm font-normal text-mute">«{pronounce(w.lt)}»</span></p>
              <p className="text-mute">{w.es}</p>
            </div>
            <SpeakButton text={w.lt} />
          </div>
        ))}
      </Card>

      <h2 className="mt-7 mb-2 font-display text-xl font-bold">Frases útiles</h2>
      <Card className="divide-y divide-line !py-1">
        {lesson.phrases.map((p) => (
          <div key={p.lt} className="flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-bold" lang="lt">{p.lt}</p>
              <p className="text-mute">{p.es}</p>
              {p.note && <p className="text-sm text-accent-ink">{p.note}</p>}
            </div>
            <SpeakButton text={p.lt} />
          </div>
        ))}
      </Card>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg to-transparent">
        <div className="mx-auto max-w-md px-5 pt-6 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <Button onClick={onStart}>Empezar ejercicios</Button>
        </div>
      </div>
    </div>
  )
}

function Done({ lesson, summary }: { lesson: LessonData; summary: Summary }) {
  const accuracy = summary.total ? Math.round((summary.correct / summary.total) * 100) : 100
  const following = LESSONS[LESSONS.indexOf(lesson) + 1]
  return (
    <div className="rise mx-auto max-w-md px-5 pt-10 pb-10 text-center">
      {summary.passed && <Confetti />}
      <Stork className="pop mx-auto size-28" />
      <h1 className="mt-4 font-display text-3xl font-extrabold">{summary.passed ? `${LANG.praise}! ¡Lección superada!` : 'Casi lo tienes'}</h1>
      {!summary.passed && <p className="mt-2 text-mute">Necesitas un 60 % de aciertos para superarla. La segunda vuelta siempre sale mejor.</p>}

      <Card className="mt-6 flex items-center justify-center gap-6">
        <Ring value={accuracy / 100} size={104}><span className="text-2xl">{accuracy}%</span></Ring>
        <div className="text-left">
          <p className="font-display text-3xl font-extrabold">{summary.correct}/{summary.total}</p>
          <p className="text-mute">puntuación (al primer intento)</p>
        </div>
      </Card>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ['star', `+${summary.xp}`, 'XP'],
          ['clock', `${Math.floor(summary.seconds / 60)}:${String(summary.seconds % 60).padStart(2, '0')}`, 'Tiempo'],
          ['book-alt', String(summary.newWords.length), 'Nuevas'],
        ].map(([icon, value, label]) => (
          <Card key={label} className="!rounded-2xl !p-3">
            <Icon name={icon} className="text-accent" />
            <p className="font-display text-xl font-extrabold">{value}</p>
            <p className="text-xs text-mute">{label}</p>
          </Card>
        ))}
      </div>

      {summary.celebrations.map((c) => (
        <Card key={c.title} className="pop mt-3 flex items-center gap-4 !bg-accent-soft text-left">
          <Icon name={c.icon} className="text-3xl text-accent-ink" />
          <div>
            <p className="font-bold">{c.title}</p>
            <p className="text-sm text-mute">{c.text}</p>
          </div>
        </Card>
      ))}

      <Card className="mt-3 text-left">
        <p className="font-bold">{summary.newWords.length ? 'Palabras aprendidas' : 'Palabras practicadas'}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(summary.newWords.length ? summary.newWords : lesson.words.map((w) => w.id)).map((w) => (
            <span key={w} className="rounded-xl bg-line/60 px-3 py-1 text-sm font-semibold" title={WORD_BY_ID.get(w)?.es}>{WORD_BY_ID.get(w)?.lt} · {WORD_BY_ID.get(w)?.es}</span>
          ))}
        </div>
      </Card>

      <div className="mt-6 space-y-3">
        {summary.passed && following && <Button onClick={() => go(`leccion/${following.id}`, true)}>Siguiente lección</Button>}
        {!summary.passed && <Button onClick={() => { go('aprender', true); setTimeout(() => go(`leccion/${lesson.id}`)) }}>Repetir lección</Button>}
        <Button variant="ghost" onClick={() => go('inicio', true)}>Volver al inicio</Button>
      </div>
    </div>
  )
}
