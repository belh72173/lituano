import { level1 } from './level1.ts'
import { level2 } from './level2.ts'
import { level3 } from './level3.ts'
import { level4 } from './level4.ts'
import { level5 } from './level5.ts'
import type { Lesson, Level, LevelSource, Question, Word } from './types.ts'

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

export const LEVELS: Level[] = [level1, level2, level3, level4, level5].map((l, i) => build(l, i + 1))
export const LESSONS: Lesson[] = LEVELS.flatMap((l) => l.modules.flatMap((m) => m.lessons))
export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]))

/** Vocabulario sin duplicados: gana la primera lección en la que aparece cada palabra. */
export const WORD_BY_ID = new Map<string, Word>()
for (const lesson of LESSONS) for (const w of lesson.words) if (!WORD_BY_ID.has(w.id)) WORD_BY_ID.set(w.id, w)
export const WORDS: Word[] = [...WORD_BY_ID.values()]
export const CATEGORIES: string[] = [...new Set(WORDS.map((w) => w.category))]
