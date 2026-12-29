import { addDays } from './date.ts'

/** La racha se deriva siempre del conjunto de días activos: un día nunca cuenta dos veces. */
export function currentStreak(active: Set<string>, today: string): number {
  // Si hoy aún no se ha estudiado, la racha de ayer sigue viva.
  let day = active.has(today) ? today : addDays(today, -1)
  let n = 0
  while (active.has(day)) {
    n++
    day = addDays(day, -1)
  }
  return n
}

export function bestStreak(active: Set<string>): number {
  let best = 0
  let run = 0
  let prev = ''
  for (const day of [...active].sort()) {
    run = prev && addDays(prev, 1) === day ? run + 1 : 1
    best = Math.max(best, run)
    prev = day
  }
  return best
}
