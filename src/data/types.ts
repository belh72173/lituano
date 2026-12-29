/** Formato compacto de autor. Cada línea de un bloque es un registro separado por "|". */
export interface LessonSource {
  title: string
  /** lt|es|ejemplo en lituano|ejemplo en español */
  w: string
  /** frase lt|es|nota opcional */
  p: string
  /** notas de gramática: [título, texto] */
  n?: [string, string][]
  /** pregunta|correcta|incorrecta|incorrecta|explicación */
  q?: string
  /** audio lt|pregunta|correcta|incorrecta|incorrecta|explicación */
  l?: string
  /** texto de lectura */
  t?: { lt: string; es: string }
}

export interface ModuleSource {
  id: string
  title: string
  icon: string
  lessons: LessonSource[]
}

export interface LevelSource {
  title: string
  code: string
  description: string
  modules: ModuleSource[]
}

export interface Word {
  id: string
  lt: string
  es: string
  exLt: string
  exEs: string
  category: string
  lessonId: string
}

export interface Phrase {
  lt: string
  es: string
  note?: string
}

export interface Question {
  prompt: string
  correct: string
  wrong: string[]
  explanation: string
  audio?: string
}

export interface Lesson {
  id: string
  title: string
  moduleId: string
  moduleTitle: string
  level: number
  icon: string
  words: Word[]
  phrases: Phrase[]
  notes: [string, string][]
  questions: Question[]
  text?: { lt: string; es: string }
}

export interface Module {
  id: string
  title: string
  icon: string
  level: number
  lessons: Lesson[]
}

export interface Level {
  index: number
  title: string
  code: string
  description: string
  modules: Module[]
}
