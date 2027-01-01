import { ES_PHRASES, ES_WORDS, LESSON_TITLES } from './langs/core.ts'
import { LANG, setLanguage } from './languages.ts'
import { level1 } from './level1.ts'
import { level2 } from './level2.ts'
import { level3 } from './level3.ts'
import { level4 } from './level4.ts'
import { level5 } from './level5.ts'
import type { Lesson, Level, LevelSource, Module, Question, Word } from './types.ts'

const rows = (block = ''): string[][] =>
  block
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('|').map((part) => part.trim()))

function build(source: LevelSource, levelIndex: number): Level {
  return {
    index: levelIndex,
    title: source.title,
    code: source.code,
    description: source.description,
    modules: source.modules.map((mod) => ({
      id: mod.id,
      title: mod.title,
      icon: mod.icon,
      level: levelIndex,
      lessons: mod.lessons.map((src, i): Lesson => {
        const id = `${mod.id}-${i + 1}`
        const words = rows(src.w).map(
          ([lt, es, exLt, exEs]): Word => ({ id: lt, lt, es, exLt, exEs, category: mod.title, lessonId: id }),
        )
        const written = rows(src.q).map(([prompt, correct, a, b, explanation]): Question => ({
          prompt,
          correct,
          wrong: [a, b],
          explanation,
        }))
        const listening = rows(src.l).map(([audio, prompt, correct, a, b, explanation]): Question => ({
          audio,
          prompt,
          correct,
          wrong: [a, b],
          explanation,
        }))
        return {
          id,
          title: src.title,
          moduleId: mod.id,
          moduleTitle: mod.title,
          level: levelIndex,
          icon: mod.icon,
          words,
          phrases: rows(src.p).map(([lt, es, note]) => ({ lt, es, note })),
          notes: src.n ?? [],
          questions: [...written, ...listening],
          text: src.t,
        }
      }),
    })),
  }
}

const LITHUANIAN: Level[] = [level1, level2, level3, level4, level5].map((l, i) => build(l, i + 1))

// Vite sustituye esta llamada al compilar; en Node no existe.
let FILES: Record<string, { words: string; phrases: string }> = {}
try {
  FILES = import.meta.glob<{ words: string; phrases: string }>('./langs/??.ts', { eager: true })
} catch {
  /* Node */
}

const MODULES = [
  { id: 'primeros', title: 'Primeros pasos', icon: 'comment' },
  { id: 'personas', title: 'Cifras y familia', icon: 'users' },
  { id: 'hogar', title: 'Comida y casa', icon: 'home' },
  { id: 'calle', title: 'Ciudad y tiempo', icon: 'map-marker' },
  { id: 'mundo', title: 'El mundo', icon: 'leaf' },
  { id: 'viaje', title: 'Viajar y pedir ayuda', icon: 'plane' },
]
const CORE_LEVELS = [
  { title: 'Primeros pasos', code: 'A0', description: 'Saludos, presentaciones, números y familia.' },
  { title: 'Vida diaria', code: 'A1', description: 'Comida, casa, ciudad y tiempo.' },
  { title: 'Por el mundo', code: 'A1+', description: 'Colores, naturaleza, viajes y urgencias.' },
]

/** Curso básico común: 3 niveles, 6 módulos, 12 lecciones. */
function buildCore(code: string): Level[] {
  const file = FILES[`./langs/${code}.ts`] ?? loaded[code]
  const target = { words: rows(file.words), phrases: rows(file.phrases) }
  const es = { words: rows(ES_WORDS), phrases: rows(ES_PHRASES) }
  return CORE_LEVELS.map((level, l) => ({
    index: l + 1,
    ...level,
    modules: MODULES.slice(l * 2, l * 2 + 2).map((mod, m): Module => {
      const first = (l * 2 + m) * 2
      return {
        ...mod,
        id: `${code}-${mod.id}`,
        level: l + 1,
        lessons: [first, first + 1].map((n, i): Lesson => {
          const id = `${code}-${mod.id}-${i + 1}`
          return {
            id,
            title: LESSON_TITLES[n],
            moduleId: `${code}-${mod.id}`,
            moduleTitle: mod.title,
            level: l + 1,
            icon: mod.icon,
            words: target.words[n].map((lt, j): Word => ({ id: `${code}:${es.words[n][j]}`, lt, es: es.words[n][j], exLt: '', exEs: '', category: LESSON_TITLES[n], lessonId: id })),
            phrases: target.phrases[n].map((lt, j) => ({ lt, es: es.phrases[n][j] })),
            notes: [],
            questions: [],
          }
        }),
      }
    }),
  }))
}
/** Node (pruebas y revisión de contenido) no tiene `import.meta.glob`: allí se registran a mano. */
const loaded: Record<string, { words: string; phrases: string }> = {}

export let LEVELS: Level[] = []
export let LESSONS: Lesson[] = []
export let LESSON_BY_ID = new Map<string, Lesson>()
/** Vocabulario sin duplicados: gana la primera lección en la que aparece cada palabra. */
export let WORD_BY_ID = new Map<string, Word>()
export let WORDS: Word[] = []
export let CATEGORIES: string[] = []

let openCode = ''
export function setCourse(code: string) {
  setLanguage(code)
  if (LANG.code === openCode) return
  openCode = LANG.code
  LEVELS = openCode === 'lt' ? LITHUANIAN : buildCore(openCode)
  LESSONS = LEVELS.flatMap((l) => l.modules.flatMap((m) => m.lessons))
  LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]))
  WORD_BY_ID = new Map()
  for (const lesson of LESSONS) for (const w of lesson.words) if (!WORD_BY_ID.has(w.id)) WORD_BY_ID.set(w.id, w)
  WORDS = [...WORD_BY_ID.values()]
  CATEGORIES = [...new Set(WORDS.map((w) => w.category))]
}
export function registerLanguage(code: string, file: { words: string; phrases: string }) {
  loaded[code] = file
}
setCourse('lt')
