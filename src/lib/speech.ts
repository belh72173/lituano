import { useSyncExternalStore } from 'react'

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
let voice: SpeechSynthesisVoice | undefined
const listeners = new Set<() => void>()

function refresh() {
  voice = synth?.getVoices().find((v) => v.lang.toLowerCase().replace('_', '-').startsWith('lt'))
  listeners.forEach((l) => l())
}
refresh()
synth?.addEventListener?.('voiceschanged', refresh)

/** true si el dispositivo tiene una voz lituana instalada. */
export const useVoice = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l)
      refresh()
      return () => listeners.delete(l)
    },
    () => Boolean(voice),
  )

export function speak(text: string, rate = 0.85) {
  if (!synth || !voice) return
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = rate
  synth.speak(u)
}

// Reconocimiento de voz (Chrome/Android y Safari; requiere conexión en muchos equipos).
type Recognizer = {
  lang: string
  maxAlternatives: number
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start: () => void
  abort: () => void
}
const Ctor = (window as unknown as Record<string, new () => Recognizer>).SpeechRecognition ?? (window as unknown as Record<string, new () => Recognizer>).webkitSpeechRecognition

export const canRecognize = Boolean(Ctor)

export function recognize(done: (heard: string[] | null, error?: string) => void) {
  const r = new Ctor()
  r.lang = 'lt-LT'
  r.maxAlternatives = 4
  let settled = false
  const finish = (heard: string[] | null, error?: string) => {
    if (!settled) done(heard, error)
    settled = true
  }
  r.onresult = (e) => finish(Array.from(e.results[0]).map((a) => a.transcript))
  r.onerror = (e) => finish(null, e.error)
  r.onend = () => finish(null, 'no-speech')
  try {
    r.start()
  } catch {
    finish(null, 'start')
  }
  return () => {
    settled = true
    r.abort()
  }
}
