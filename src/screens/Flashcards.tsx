import { useRef, useState } from 'react'
import { Bar, Button, Card, Confetti, Icon, SpeakButton, Stork } from '../components/ui.tsx'
import { LANG } from '../data/languages.ts'
import { completeReview, rateCard, type Celebration } from '../lib/game.ts'
import { pronounce } from '../lib/pronounce.ts'
import { go } from '../lib/router.ts'
import { speak } from '../lib/speech.ts'
import type { Grade } from '../lib/srs.ts'
import { getState, setState, useStore } from '../lib/store.ts'
import { shuffle } from '../lib/text.ts'
import { deckWords, toggleFavorite } from './Vocabulary.tsx'

const SESSION = 20

export function Flashcards({ deck }: { deck: string }) {
  const favorites = useStore().favorites
  // La baraja se fija al entrar: calificar cambia el estado pero no la sesión.
  const [queue, setQueue] = useState(() => {
    const all = deckWords(getState(), deck)
    return (deck === 'pendientes' ? all : shuffle(all)).slice(0, SESSION)
  })
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [reverse, setReverse] = useState(false)
  const [done, setDone] = useState<{ correct: number; total: number; xp: number; celebrations: Celebration[] }>()
  const tally = useRef({ correct: 0, total: 0, seconds: 0, last: Date.now(), retried: new Set<string>() })

  const exit = () => go('vocabulario', true)

  function finish() {
    const t = tally.current
    if (!t.total) return exit()
    const before = getState().xp
    const out = completeReview(getState(), { correct: t.correct, total: t.total, seconds: Math.round(t.seconds) })
    setState(out.state)
    setDone({ correct: t.correct, total: t.total, xp: out.state.xp - before, celebrations: out.celebrations })
  }

  function grade(g: Grade) {
    const word = queue[index]
    const t = tally.current
    const now = Date.now()
    t.seconds += Math.min(60, (now - t.last) / 1000)
    t.last = now
    const again = t.retried.has(word.id)
    if (!again) {
      t.total++
      if (g >= 2) t.correct++
    }
    setState((s) => rateCard(s, word.id, g))
    let length = queue.length
    if (g === 0 && !again) {
      t.retried.add(word.id)
      setQueue([...queue, word])
      length++
    }
    setFlipped(false)
    if (index + 1 < length) setIndex(index + 1)
    else finish()
  }

  if (done || !queue.length) {
    return (
      <div className="mx-auto max-w-md px-5 pt-16 text-center">
        {done && <Confetti />}
        <Stork className="pop mx-auto size-28" />
        <h1 className="mt-4 font-display text-3xl font-extrabold">{done ? 'Repaso terminado' : 'No hay tarjetas'}</h1>
        <p className="mt-2 text-mute">{done ? `${done.correct} de ${done.total} recordadas · +${done.xp} XP` : 'Completa lecciones o marca favoritas para llenar esta baraja.'}</p>
        {done?.celebrations.map((c) => (
          <Card key={c.title} className="pop mt-3 !bg-accent-soft"><p className="font-bold">{c.title}</p><p className="text-sm">{c.text}</p></Card>
        ))}
        <Button className="mt-6" onClick={exit}>Volver al vocabulario</Button>
      </div>
    )
  }

  const word = queue[index]
  const front = reverse ? word.es : word.lt
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)]">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Terminar repaso" className="grid size-10 place-items-center text-mute" onClick={finish}><Icon name="cross" /></button>
        <Bar value={index / queue.length} className="flex-1" />
        <span className="text-sm font-bold text-mute">{index + 1}/{queue.length}</span>
      </div>
      <button type="button" className="mt-4 self-center rounded-full border border-line px-4 py-2 text-sm font-bold" onClick={() => { setReverse(!reverse); setFlipped(false) }}>
        <Icon name="refresh" /> {reverse ? `Español → ${LANG.name}` : `${LANG.name} → Español`}
      </button>

      <div className="flip flex flex-1 items-center py-5">
        <div key={`${index}-${reverse}`} className={`flip-inner w-full ${flipped ? 'is-flipped' : ''}`} onClick={() => { if (!flipped && !reverse) speak(word.lt); setFlipped(!flipped) }}>
          <div className="face flex min-h-80 flex-col items-center justify-center rounded-4xl border-2 border-line bg-card p-6 text-center">
            <p className="text-sm font-bold text-accent-ink">{word.category}</p>
            <p className="mt-3 font-display text-4xl font-extrabold break-words">{front}</p>
            <button type="button" className="mt-6 rounded-full bg-accent-soft px-5 py-2.5 font-bold text-accent-ink">Ver respuesta</button>
          </div>
          <div className="face face-back flex flex-col items-center justify-center overflow-y-auto rounded-4xl border-2 border-accent bg-card p-6 text-center">
            <p className="font-display text-3xl font-extrabold" lang="lt">{word.lt}</p>
            <p className="text-mute">«{pronounce(word.lt)}»</p>
            <p className="mt-2 text-2xl font-semibold">{word.es}</p>
            <p className="mt-4 font-semibold" lang="lt">{word.exLt}</p>
            <p className="text-sm text-mute">{word.exEs}</p>
            <div className="mt-4 flex gap-3">
              <SpeakButton text={word.lt} />
              <button type="button" aria-label="Favorita" aria-pressed={favorites.includes(word.id)} className={`grid size-11 place-items-center rounded-full bg-line/60 text-xl ${favorites.includes(word.id) ? 'text-bad' : 'text-mute'}`} onClick={(e) => { e.stopPropagation(); toggleFavorite(word.id) }}><Icon name="heart" /></button>
            </div>
          </div>
        </div>
      </div>

      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="bad" onClick={() => grade(0)}>No la sabía</Button>
          <Button variant="ghost" onClick={() => grade(1)}>Difícil</Button>
          <Button variant="good" onClick={() => grade(2)}>Bien</Button>
          <Button variant="soft" onClick={() => grade(3)}>Fácil</Button>
        </div>
      ) : (
        <p className="py-10 text-center text-mute">Piensa la respuesta y toca la tarjeta.</p>
      )}
    </div>
  )
}
