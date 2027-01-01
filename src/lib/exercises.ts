import { LESSONS, WORDS } from '../data/course.ts'
import { LANG } from '../data/languages.ts'
import type { Lesson, Phrase, Word } from '../data/types.ts'
import { pronounce } from './pronounce.ts'
import { shuffle } from './text.ts'

interface Base {
  label: string
  explain: string
  wordId?: string
}
export type Exercise = Base &
  (
    | { kind: 'choice'; prompt: string; sub?: string; audio?: string; options: string[]; answer: string; speakPrompt?: string; textLt?: string }
    | { kind: 'match'; pairs: [string, string][] }
    | { kind: 'type'; prompt: string; answer: string; lang: 'lt' | 'es'; isWord: boolean; speakPrompt?: string }
    | { kind: 'complete'; prompt: string; before: string; missing: string; after: string; answer: string }
    | { kind: 'order'; prompt: string; answer: string; bank: string[]; lang: 'lt' | 'es'; speakPrompt?: string }
    | { kind: 'speak'; text: string; meaning: string }
  )

const explainWord = (w: Word) => `«${w.lt}» significa «${w.es}».${w.exLt ? ` Ejemplo: ${w.exLt} → ${w.exEs}` : ''}`
const inLang = () => LANG.name.toLowerCase()
const explainPhrase = (p: Phrase, l: Lesson) => p.note ?? (l.notes[0] ? `${l.notes[0][0]}: ${l.notes[0][1]}` : `«${p.lt}» → ${p.es}`)

/** Parte una frase en fichas, sin puntuación. */
export const tokens = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/[.,!?¿¡«»—–:;]/g, ' ').split(/\s+/).filter(Boolean)

function distractors(pool: string[], answer: string, n: number): string[] {
  return shuffle([...new Set(pool)].filter((x) => x.toLowerCase() !== answer.toLowerCase())).slice(0, n)
}

function choice(label: string, prompt: string, answer: string, pool: string[], extra: Partial<Extract<Exercise, { kind: 'choice' }>> & { explain: string }): Exercise {
  return { kind: 'choice', label, prompt, answer, options: shuffle([answer, ...distractors(pool, answer, 3)]), ...extra }
}

export function buildLesson(lesson: Lesson, hasVoice: boolean): Exercise[] {
  const words = shuffle(lesson.words)
  const pick = (i: number) => words[i % words.length]
  const ltPool = lesson.words.map((w) => w.lt)
  const esPool = lesson.words.map((w) => w.es)
  const phrases = shuffle(lesson.phrases)
  const long = phrases.filter((p) => tokens(p.lt).length >= 2 && !p.lt.includes('___'))

  const toEs = (w: Word) => choice('¿Qué significa?', w.lt, w.es, esPool, { explain: explainWord(w), wordId: w.id, speakPrompt: w.lt })
  const toLt = (w: Word) => choice(`Elige la traducción al ${inLang()}`, w.es, w.lt, ltPool, { explain: explainWord(w), wordId: w.id })

  const listen = (w: Word): Exercise =>
    hasVoice
      ? choice('Escucha y elige', '¿Qué palabra oyes?', w.lt, ltPool, { audio: w.lt, explain: explainWord(w), wordId: w.id })
      : choice('Reconoce el sonido', `Suena «${pronounce(w.lt)}»`, w.lt, ltPool, { sub: 'Sin voz de este idioma en tu dispositivo: te mostramos la pronunciación.', explain: explainWord(w), wordId: w.id })

  const sound = (w: Word): Exercise =>
    choice('Identifica la pronunciación', w.lt, pronounce(w.lt), ltPool.map(pronounce), { sub: '¿Cómo suena?', explain: `${explainWord(w)} Se pronuncia aproximadamente «${pronounce(w.lt)}».`, wordId: w.id })

  const complete = (w: Word): Exercise => {
    const special = LANG.cyrillic ? -1 : [...w.lt].findIndex((c) => LANG.keys.includes(c))
    const size = Math.max(1, Math.min(2, w.lt.length - 1))
    let start = special >= 0 ? Math.min(special, w.lt.length - size) : Math.max(0, Math.floor(w.lt.length / 2) - 1)
    // Nunca a caballo entre dos palabras: se pide el principio de la última.
    if (w.lt.slice(start, start + size).includes(' ')) start = w.lt.lastIndexOf(' ') + 1
    return {
      kind: 'complete',
      label: 'Completa la palabra',
      prompt: w.es,
      before: w.lt.slice(0, start),
      missing: w.lt.slice(start, start + size),
      after: w.lt.slice(start + size),
      answer: w.lt,
      explain: explainWord(w),
      wordId: w.id,
    }
  }

  const order = (p: Phrase, lang: 'lt' | 'es'): Exercise => {
    const target = lang === 'lt' ? p.lt : p.es
    const own = tokens(target)
    const other = LESSONS.filter((l) => l.moduleId === lesson.moduleId).flatMap((l) => l.phrases.flatMap((x) => tokens(lang === 'lt' ? x.lt : x.es)))
    const extra = distractors(other.filter((t) => !own.some((o) => o.toLowerCase() === t.toLowerCase())), '', 3)
    return {
      kind: 'order',
      label: lang === 'lt' ? `Construye la frase en ${inLang()}` : 'Traduce al español',
      prompt: lang === 'lt' ? p.es : p.lt,
      speakPrompt: lang === 'es' ? p.lt : undefined,
      answer: target,
      lang,
      bank: shuffle([...own, ...extra]),
      explain: explainPhrase(p, lesson),
    }
  }

  const exercises: Exercise[] = [
    toEs(pick(0)),
    toLt(pick(1)),
    toEs(pick(2)),
    { kind: 'match', label: 'Relaciona las parejas', pairs: shuffle(lesson.words).slice(0, 5).map((w) => [w.lt, w.es]), explain: 'Repite en voz alta cada pareja para fijarla.' },
    listen(pick(3)),
    sound(pick(4)),
    toLt(pick(5)),
  ]
  if (long[0]) exercises.push(order(long[0], 'lt'))
  exercises.push(complete(pick(6)))
  if (long[1]) exercises.push(order(long[1], 'es'))
  const typed = pick(7)
  exercises.push({ kind: 'type', label: `Escribe en ${inLang()}`, prompt: typed.es, answer: typed.lt, lang: 'lt', isWord: true, explain: explainWord(typed), wordId: typed.id })
  const read = pick(8)
  exercises.push({ kind: 'type', label: 'Escribe en español', prompt: read.lt, answer: read.es, lang: 'es', isWord: true, speakPrompt: read.lt, explain: explainWord(read), wordId: read.id })
  if (long[2]) exercises.push(order(long[2], 'lt'))
  const sentence = [...phrases].sort((a, b) => tokens(a.lt).length - tokens(b.lt).length).find((p) => tokens(p.lt).length >= 2)
  if (sentence) exercises.push({ kind: 'type', label: `Escribe la frase en ${inLang()}`, prompt: sentence.es, answer: sentence.lt, lang: 'lt', isWord: false, explain: explainPhrase(sentence, lesson) })
  const said = phrases[phrases.length - 1]
  if (said) exercises.push({ kind: 'speak', label: 'Practica la pronunciación', text: said.lt, meaning: said.es, explain: explainPhrase(said, lesson) })

  for (const q of lesson.questions) {
    const audio = q.audio
    exercises.push({
      kind: 'choice',
      label: audio ? 'Comprensión auditiva' : lesson.text ? 'Comprensión del texto' : 'Ponte a prueba',
      prompt: q.prompt,
      audio: audio && hasVoice ? audio : undefined,
      sub: audio && !hasVoice ? `«${audio}»` : undefined,
      textLt: lesson.text?.lt,
      answer: q.correct,
      options: shuffle([q.correct, ...q.wrong]),
      explain: audio ? `Se dijo: «${audio}». ${q.explanation}` : q.explanation,
    })
  }
  return exercises
}

export const allWordsPool = () => WORDS
