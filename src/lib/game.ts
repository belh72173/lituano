import { LESSONS, LEVELS } from '../data/course.ts'
import type { Lesson } from '../data/types.ts'
import { dayKey } from './date.ts'
import { newCard, review, isMastered, type Grade } from './srs.ts'
import { bestStreak, currentStreak } from './streak.ts'
import type { DayStats, State } from './store.ts'

export const XP_CORRECT = 2
export const XP_REVIEW = 1
export const XP_LESSON = 10
export const XP_PERFECT = 5
export const XP_GOAL = 15
export const PASS_ACCURACY = 0.6
export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100]

export const emptyDay = (): DayStats => ({ xp: 0, seconds: 0, lessons: 0, reviews: 0, correct: 0, total: 0, bonus: false })

export const activeDays = (s: State): Set<string> =>
  new Set(Object.entries(s.days).filter(([, d]) => d.lessons + d.reviews > 0).map(([k]) => k))

// ---------- Niveles de experiencia ----------
export const xpForLevel = (level: number) => 50 * level * (level - 1)
export function xpLevel(xp: number) {
  let level = 1
  while (xp >= xpForLevel(level + 1)) level++
  const base = xpForLevel(level)
  const next = xpForLevel(level + 1)
  return { level, into: xp - base, span: next - base, toNext: next - xp }
}

export const TITLES = ['Huevo curioso', 'Polluelo', 'Cigüeña aprendiz', 'Explorador báltico', 'Caminante de Vilna', 'Narrador', 'Guardián del ámbar', 'Sabio del roble']
export const titleFor = (level: number) => TITLES[Math.min(level, TITLES.length) - 1]

export const ACCENTS = [
  { id: 'ambar', name: 'Ámbar', level: 1, color: '#e8890c' },
  { id: 'bosque', name: 'Bosque', level: 2, color: '#2f8f5b' },
  { id: 'baltico', name: 'Báltico', level: 3, color: '#2577c9' },
  { id: 'arandano', name: 'Arándano', level: 4, color: '#7a5ad6' },
  { id: 'frambuesa', name: 'Frambuesa', level: 6, color: '#d6456f' },
]

// ---------- Progreso del curso ----------
export const isPassed = (s: State, id: string) => Boolean(s.lessons[id]?.passed)
export function isUnlocked(s: State, lesson: Lesson): boolean {
  const i = LESSONS.indexOf(lesson)
  return i === 0 || isPassed(s, lesson.id) || isPassed(s, LESSONS[i - 1].id)
}
export const nextLesson = (s: State): Lesson => LESSONS.find((l) => !isPassed(s, l.id)) ?? LESSONS[LESSONS.length - 1]
export const courseProgress = (s: State) => LESSONS.filter((l) => isPassed(s, l.id)).length / LESSONS.length
export function levelProgress(s: State, index: number) {
  const lessons = LEVELS[index - 1].modules.flatMap((m) => m.lessons)
  const done = lessons.filter((l) => isPassed(s, l.id)).length
  return { done, total: lessons.length, ratio: done / lessons.length }
}

// ---------- Logros ----------
export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  goal: number
  value: (s: State) => number
}

const passedCount = (s: State) => LESSONS.filter((l) => isPassed(s, l.id)).length
const learned = (s: State) => Object.keys(s.cards).length
const firstModule = LEVELS[0].modules[0].lessons

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', name: 'Primer paso', description: 'Completa tu primera lección', icon: 'flag', goal: 1, value: passedCount },
  { id: 'module', name: 'Primer módulo', description: 'Completa un módulo entero', icon: 'cube', goal: firstModule.length, value: (s) => Math.max(...LEVELS.flatMap((l) => l.modules).map((m) => m.lessons.filter((x) => isPassed(s, x.id)).length)) },
  { id: 'words100', name: 'Cien palabras', description: 'Aprende 100 palabras', icon: 'book-alt', goal: 100, value: learned },
  { id: 'week', name: 'Semana perfecta', description: '7 días seguidos estudiando', icon: 'flame', goal: 7, value: (s) => bestStreak(activeDays(s)) },
  { id: 'days30', name: 'Constancia', description: '30 días de aprendizaje', icon: 'calendar', goal: 30, value: (s) => activeDays(s).size },
  { id: 'xp1000', name: 'Mil de experiencia', description: 'Acumula 1000 XP', icon: 'star', goal: 1000, value: (s) => s.xp },
  { id: 'perfect', name: 'Sin un fallo', description: 'Una lección con 100 % de aciertos', icon: 'bullseye', goal: 1, value: (s) => (Object.values(s.lessons).some((l) => l.best === 100) ? 1 : 0) },
  { id: 'mastered', name: 'Memoria de roble', description: 'Domina 50 palabras', icon: 'brain', goal: 50, value: (s) => Object.values(s.cards).filter(isMastered).length },
  { id: 'level1', name: 'Primer nivel', description: 'Completa el nivel 1', icon: 'trophy', goal: levelSize(1), value: (s) => levelProgress(s, 1).done },
]
function levelSize(i: number) {
  return LEVELS[i - 1].modules.reduce((n, m) => n + m.lessons.length, 0)
}

// ---------- Recompensas ----------
export interface Celebration {
  icon: string
  title: string
  text: string
}

function addXp(s: State, today: string, amount: number, extra: Partial<DayStats> = {}): State {
  const day = s.days[today] ?? emptyDay()
  return {
    ...s,
    xp: s.xp + amount,
    days: {
      ...s.days,
      [today]: {
        ...day,
        xp: day.xp + amount,
        seconds: day.seconds + (extra.seconds ?? 0),
        lessons: day.lessons + (extra.lessons ?? 0),
        reviews: day.reviews + (extra.reviews ?? 0),
        correct: day.correct + (extra.correct ?? 0),
        total: day.total + (extra.total ?? 0),
      },
    },
  }
}

/** XP inmediata por cada acierto. */
export const gainXp = (s: State, amount: number, today = dayKey()) => addXp(s, today, amount)

/** Aplica bonus de objetivo, logros, subidas de nivel e hitos de racha. */
function settle(before: State, state: State, today: string) {
  let s = state
  const celebrations: Celebration[] = []
  let goalBonus = 0

  const day = s.days[today]
  if (day && !day.bonus && day.xp >= s.dailyGoal) {
    goalBonus = XP_GOAL
    s = addXp(s, today, XP_GOAL)
    s = { ...s, days: { ...s.days, [today]: { ...s.days[today], bonus: true } } }
    celebrations.push({ icon: 'bullseye', title: '¡Objetivo diario cumplido!', text: `+${XP_GOAL} XP de bonificación.` })
  }

  const oldStreak = currentStreak(activeDays(before), today)
  const streak = currentStreak(activeDays(s), today)
  if (streak > oldStreak && STREAK_MILESTONES.includes(streak)) {
    celebrations.push({ icon: 'flame', title: `¡${streak} días de racha!`, text: 'Šaunu! La constancia es lo que hace que un idioma se quede.' })
  }

  for (const a of ACHIEVEMENTS) {
    if (!s.achievements[a.id] && a.value(s) >= a.goal) {
      s = { ...s, achievements: { ...s.achievements, [a.id]: today } }
      celebrations.push({ icon: a.icon, title: `Logro: ${a.name}`, text: a.description })
    }
  }

  const level = xpLevel(s.xp).level
  if (level > xpLevel(before.xp).level) {
    const reward = ACCENTS.find((x) => x.level === level)
    celebrations.push({ icon: 'arrow-trend-up', title: `¡Nivel ${level}!`, text: `Ahora eres «${titleFor(level)}».${reward ? ` Desbloqueas el color ${reward.name} en tu perfil.` : ''}` })
  }
  return { state: s, celebrations, goalBonus }
}

export interface LessonOutcome {
  lessonId: string
  correct: number
  total: number
  seconds: number
  failedWords: string[]
}

export function completeLesson(state: State, o: LessonOutcome, today = dayKey()) {
  const lesson = LESSONS.find((l) => l.id === o.lessonId)!
  const accuracy = o.total ? o.correct / o.total : 1
  const passed = accuracy >= PASS_ACCURACY
  const bonus = passed ? XP_LESSON + (accuracy === 1 ? XP_PERFECT : 0) : 0

  let s = addXp(state, today, bonus, { seconds: o.seconds, lessons: 1, correct: o.correct, total: o.total })

  const prev = s.lessons[lesson.id]
  s = {
    ...s,
    lessons: {
      ...s.lessons,
      [lesson.id]: {
        best: Math.max(prev?.best ?? 0, Math.round(accuracy * 100)),
        count: (prev?.count ?? 0) + 1,
        passed: passed || Boolean(prev?.passed),
      },
    },
  }

  const cards = { ...s.cards }
  const newWords: string[] = []
  for (const w of lesson.words) {
    const failed = o.failedWords.includes(w.id)
    if (!cards[w.id]) {
      cards[w.id] = newCard(today, failed)
      newWords.push(w.id)
    } else if (failed) cards[w.id] = review(cards[w.id], 0, today)
  }
  s = { ...s, cards }

  const settled = settle(state, s, today)
  return { ...settled, passed, bonus, newWords }
}

export function rateCard(state: State, wordId: string, grade: Grade, today = dayKey()): State {
  const card = state.cards[wordId] ?? newCard(today)
  // Una palabra nueva se programa como primer repaso aunque su fecha sea mañana.
  const base = state.cards[wordId] ? card : { ...card, due: today }
  return { ...state, cards: { ...state.cards, [wordId]: review(base, grade, today) } }
}

export function completeReview(state: State, o: { correct: number; total: number; seconds: number }, today = dayKey()) {
  const counts = o.total >= 1
  const s = addXp(state, today, o.correct * XP_REVIEW, { seconds: o.seconds, reviews: counts ? 1 : 0, correct: o.correct, total: o.total })
  return settle(state, s, today)
}
