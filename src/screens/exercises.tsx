import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Icon, SpeakButton } from '../components/ui.tsx'
import { tokens, type Exercise } from '../lib/exercises.ts'
import { LANG } from '../data/languages.ts'
import { pronounce } from '../lib/pronounce.ts'
import { canRecognize, recognize, speak } from '../lib/speech.ts'
import { useStore } from '../lib/store.ts'
import { checkAnswer, shuffle, stripMarks, type Verdict } from '../lib/text.ts'

export interface Result extends Verdict {
  solution: string
  skipped?: boolean
}
type Props<K extends Exercise['kind']> = { ex: Extract<Exercise, { kind: K }>; done: boolean; onAnswer: (r: Result) => void }

function LtKeys({ onKey }: { onKey: (k: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label="Letras especiales">
      {[...LANG.keys].map((k) => (
        <button key={k} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => onKey(k)} className="h-11 min-w-9 rounded-xl border-2 border-line bg-card text-lg font-bold active:bg-accent-soft">
          {k}
        </button>
      ))}
    </div>
  )
}

const Prompt = ({ text, audio }: { text: string; audio?: string }) => (
  <div className="flex items-center gap-3">
    {audio && <SpeakButton text={audio} />}
    <p className="font-display text-2xl font-bold break-words">{text}</p>
  </div>
)

function Choice({ ex, done, onAnswer }: Props<'choice'>) {
  const auto = useStore().autoAudio
  const [picked, setPicked] = useState<string>()
  useEffect(() => {
    if (ex.audio && auto) speak(ex.audio)
  }, [ex, auto])
  return (
    <>
      {ex.textLt && <p className="mb-5 rounded-2xl border border-line bg-card p-4 leading-relaxed" lang="lt">{ex.textLt}</p>}
      {ex.audio && (
        <div className="mb-4 flex justify-center gap-3">
          <SpeakButton text={ex.audio} big />
          <button type="button" className="self-end text-sm font-bold text-accent-ink" onClick={() => speak(ex.audio!, 0.55)}>Más despacio</button>
        </div>
      )}
      <Prompt text={ex.prompt} audio={ex.speakPrompt} />
      {ex.sub && <p className="mt-1 text-mute">{ex.sub}</p>}
      <div className="mt-5 space-y-3">
        {ex.options.map((o) => {
          const tone = !done ? 'border-line' : o === ex.answer ? 'border-good bg-good/15' : o === picked ? 'border-bad bg-bad/10 shake' : 'border-line opacity-50'
          return (
            <button key={o} type="button" disabled={done} onClick={() => { setPicked(o); onAnswer({ ok: o === ex.answer, solution: ex.answer }) }} className={`w-full rounded-2xl border-2 bg-card p-4 text-left text-lg font-semibold break-words active:scale-[0.98] ${tone}`}>
              {o}
            </button>
          )
        })}
      </div>
    </>
  )
}

function Match({ ex, done, onAnswer }: Props<'match'>) {
  const left = useMemo(() => shuffle(ex.pairs.map((p) => p[0])), [ex])
  const right = useMemo(() => shuffle(ex.pairs.map((p) => p[1])), [ex])
  const [sel, setSel] = useState<{ side: 0 | 1; value: string }>()
  const [matched, setMatched] = useState<string[]>([])
  const [wrong, setWrong] = useState<string[]>([])
  const mistakes = useRef(0)

  function tap(side: 0 | 1, value: string) {
    if (side === 0) speak(value)
    if (!sel || sel.side === side) return setSel({ side, value })
    const lt = side === 0 ? value : sel.value
    const es = side === 1 ? value : sel.value
    const hit = ex.pairs.find((p) => p[0] === lt && p[1] === es)
    setSel(undefined)
    if (!hit) {
      mistakes.current++
      setWrong([lt, es])
      setTimeout(() => setWrong([]), 500)
      return
    }
    const next = [...matched, hit[0], hit[1]]
    setMatched(next)
    if (next.length === ex.pairs.length * 2) {
      onAnswer({ ok: mistakes.current <= 1, solution: ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join(' · '), hint: mistakes.current ? `Fallos al emparejar: ${mistakes.current}.` : undefined })
    }
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {[left, right].map((column, side) => (
        <div key={side} className="space-y-3">
          {column.map((v) => {
            const isMatched = matched.includes(v)
            return (
              <button key={v} type="button" disabled={done || isMatched} onClick={() => tap(side as 0 | 1, v)} className={`min-h-16 w-full rounded-2xl border-2 bg-card p-2 font-semibold break-words ${isMatched ? 'border-good bg-good/10 opacity-50' : wrong.includes(v) ? 'shake border-bad' : sel?.value === v && sel.side === side ? 'border-accent bg-accent-soft' : 'border-line'}`}>
                {v}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function Typed({ ex, done, onAnswer }: Props<'type'>) {
  const [value, setValue] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!value.trim() || done) return
        ref.current?.blur()
        onAnswer({ ...checkAnswer(value, ex.answer, ex.lang, ex.isWord), solution: ex.answer })
      }}
    >
      <Prompt text={ex.prompt} audio={ex.speakPrompt} />
      <input ref={ref} value={value} onChange={(e) => setValue(e.target.value)} disabled={done} lang={ex.lang} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done" aria-label="Tu respuesta" placeholder={ex.lang === 'lt' ? `Escribe en ${LANG.name.toLowerCase()}…` : 'Escribe en español…'} className="mt-5 w-full rounded-2xl border-2 border-line bg-card p-4 text-xl font-semibold outline-none focus:border-accent" />
      {ex.lang === 'lt' && !done && <LtKeys onKey={(k) => { setValue((v) => v + k); ref.current?.focus() }} />}
      {!done && (
        <Button type="submit" className="mt-5" disabled={!value.trim()}>Comprobar</Button>
      )}
    </form>
  )
}

function Complete({ ex, done, onAnswer }: Props<'complete'>) {
  const [value, setValue] = useState('')
  const keys = useMemo(() => {
    const need = [...ex.missing]
    const extra = shuffle([...new Set(LANG.cyrillic ? LANG.keys : `aeiousnrtlkmd${LANG.keys}`)].filter((c) => !need.includes(c))).slice(0, Math.max(4, 8 - need.length))
    // Las parejas con y sin marca son las que de verdad hay que distinguir.
    const twins = need.map(stripMarks).filter((c) => !need.includes(c))
    return shuffle([...new Set([...need, ...twins, ...extra])])
  }, [ex])
  const full = value.length === ex.missing.length
  return (
    <>
      <p className="text-mute">{ex.prompt}</p>
      <p className="mt-2 font-display text-4xl font-bold break-words" lang="lt">
        {ex.before}
        <span className="mx-0.5 border-b-4 border-accent px-1 text-accent-ink">{value.padEnd(ex.missing.length, '\u2007')}</span>
        {ex.after}
      </p>
      {!done && (
        <>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {keys.map((k) => (
              <button key={k} type="button" disabled={full} onClick={() => setValue(value + k)} className="size-13 rounded-xl border-2 border-line bg-card text-xl font-bold active:bg-accent-soft">{k}</button>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Button variant="ghost" className="!w-auto" disabled={!value} onClick={() => setValue(value.slice(0, -1))}>Borrar</Button>
            <Button disabled={!full} onClick={() => onAnswer({ ok: value === ex.missing, solution: ex.answer })}>Comprobar</Button>
          </div>
        </>
      )}
    </>
  )
}

function Order({ ex, done, onAnswer }: Props<'order'>) {
  const [picked, setPicked] = useState<number[]>([])
  const chip = 'rounded-xl border-2 border-line bg-card px-3.5 py-2.5 text-lg font-semibold active:scale-95'
  return (
    <>
      <Prompt text={ex.prompt} audio={ex.speakPrompt} />
      <div className="mt-5 flex min-h-28 flex-wrap content-start gap-2 border-y-2 border-line py-3">
        {picked.map((i) => (
          <button key={i} type="button" disabled={done} className={`${chip} pop`} onClick={() => setPicked(picked.filter((x) => x !== i))}>{ex.bank[i]}</button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {ex.bank.map((word, i) => (
          <button key={i} type="button" disabled={done || picked.includes(i)} className={`${chip} disabled:text-transparent disabled:opacity-40`} onClick={() => setPicked([...picked, i])}>{word}</button>
        ))}
      </div>
      {!done && (
        <Button
          className="mt-6"
          disabled={!picked.length}
          onClick={() => onAnswer({ ...checkAnswer(picked.map((i) => ex.bank[i]).join(' '), tokens(ex.answer).join(' '), ex.lang), solution: ex.answer })}
        >
          Comprobar
        </Button>
      )}
    </>
  )
}

function Speak({ ex, done, onAnswer }: Props<'speak'>) {
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string>()
  const [listening, setListening] = useState(false)
  const [note, setNote] = useState('')
  const recorder = useRef<MediaRecorder | null>(null)
  const stopRecognition = useRef<() => void>(undefined)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      stopRecognition.current?.()
      if (recorder.current?.state === 'recording') recorder.current.stop()
    }
  }, [])
  useEffect(() => () => { if (audioUrl) URL.revokeObjectURL(audioUrl) }, [audioUrl])

  async function toggleRecord() {
    if (recording) return recorder.current?.stop()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const rec = new MediaRecorder(stream)
      rec.ondataavailable = (e) => chunks.push(e.data)
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        if (!alive.current) return
        setRecording(false)
        setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
      }
      recorder.current = rec
      rec.start()
      setRecording(true)
      setNote('')
    } catch {
      setNote('No hay acceso al micrófono. Léelo en voz alta y valórate tú.')
    }
  }

  function auto() {
    setListening(true)
    setNote('')
    stopRecognition.current = recognize((heard) => {
      setListening(false)
      if (!heard) return setNote('No se pudo reconocer la voz (puede requerir conexión). Valórate tú.')
      const match = heard.some((h) => checkAnswer(h, ex.text, 'lt').ok)
      if (match) onAnswer({ ok: true, solution: ex.text, hint: 'El reconocimiento de voz te ha entendido.' })
      else setNote(`He entendido «${heard[0]}». Inténtalo otra vez o valórate tú.`)
    })
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <SpeakButton text={ex.text} />
        <div>
          <p className="font-display text-2xl font-bold" lang="lt">{ex.text}</p>
          <p className="text-mute">«{pronounce(ex.text)}» · {ex.meaning}</p>
        </div>
      </div>
      {!done && (
        <div className="mt-6 space-y-3">
          <Button variant={recording ? 'bad' : 'soft'} onClick={toggleRecord}>
            <Icon name={recording ? 'stop' : 'microphone'} /> {recording ? 'Parar grabación' : 'Grabar mi voz'}
          </Button>
          {audioUrl && <audio controls src={audioUrl} className="w-full" />}
          {canRecognize && (
            <Button variant="soft" disabled={listening || recording} onClick={auto}>
              <Icon name="waveform-path" /> {listening ? 'Escuchando…' : 'Comprobar automáticamente'}
            </Button>
          )}
          {note && <p className="text-center text-sm text-mute">{note}</p>}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button variant="ghost" onClick={() => onAnswer({ ok: false, solution: ex.text, hint: 'Escúchalo despacio y repítelo por sílabas.' })}>Me cuesta</Button>
            <Button onClick={() => onAnswer({ ok: true, solution: ex.text })}>Me sale bien</Button>
          </div>
          <button type="button" className="w-full py-2 text-sm font-bold text-mute" onClick={() => onAnswer({ ok: true, skipped: true, solution: ex.text })}>Ahora no puedo hablar</button>
        </div>
      )}
    </>
  )
}

export function ExerciseView(props: { ex: Exercise; done: boolean; onAnswer: (r: Result) => void }) {
  const { ex, done, onAnswer } = props
  switch (ex.kind) {
    case 'choice': return <Choice ex={ex} done={done} onAnswer={onAnswer} />
    case 'match': return <Match ex={ex} done={done} onAnswer={onAnswer} />
    case 'type': return <Typed ex={ex} done={done} onAnswer={onAnswer} />
    case 'complete': return <Complete ex={ex} done={done} onAnswer={onAnswer} />
    case 'order': return <Order ex={ex} done={done} onAnswer={onAnswer} />
    case 'speak': return <Speak ex={ex} done={done} onAnswer={onAnswer} />
  }
}
