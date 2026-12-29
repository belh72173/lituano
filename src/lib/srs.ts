import { addDays } from './date.ts'

export interface Card {
  interval: number
  ease: number
  due: string
  reps: number
  lapses: number
  /** true mientras la última respuesta fue un fallo */
  weak: boolean
}

/** 0 = no la sabía, 1 = difícil, 2 = bien, 3 = fácil */
export type Grade = 0 | 1 | 2 | 3

export const MASTERED_DAYS = 21

export const newCard = (today: string, failed = false): Card => ({
  interval: failed ? 0 : 1,
  ease: 2.5,
  due: failed ? today : addDays(today, 1),
  reps: 0,
  lapses: failed ? 1 : 0,
  weak: failed,
})

export function review(card: Card, grade: Grade, today: string): Card {
  if (grade === 0) {
    return { interval: 0, ease: Math.max(1.3, card.ease - 0.2), due: today, reps: 0, lapses: card.lapses + 1, weak: true }
  }
  // Repasar antes de tiempo no debe inflar el intervalo.
  if (card.due > today && grade >= 2) return { ...card, weak: false }

  let interval: number
  let ease = card.ease
  if (grade === 1) {
    interval = Math.max(1, Math.round(card.interval * 1.2))
    ease = Math.max(1.3, ease - 0.15)
  } else if (grade === 2) {
    interval = card.reps === 0 ? 1 : card.reps === 1 ? 3 : Math.round(card.interval * ease)
  } else {
    interval = card.reps === 0 ? 4 : Math.max(card.interval + 1, Math.round(card.interval * ease * 1.3))
    ease += 0.1
  }
  interval = Math.min(365, Math.max(1, interval))
  return { interval, ease, due: addDays(today, interval), reps: card.reps + 1, lapses: card.lapses, weak: false }
}

export const isMastered = (c: Card) => c.interval >= MASTERED_DAYS
export const isDue = (c: Card, today: string) => c.due <= today
