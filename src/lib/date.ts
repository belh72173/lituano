// Fechas en hora LOCAL del dispositivo, como claves YYYY-MM-DD.
const pad = (n: number) => String(n).padStart(2, '0')

export const dayKey = (d: Date = new Date()): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function parseDay(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key: string, n: number): string {
  const d = parseDay(key)
  d.setDate(d.getDate() + n)
  return dayKey(d)
}

/** Semana de lunes a domingo que contiene `key`. */
export function weekOf(key: string): string[] {
  const offset = (parseDay(key).getDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => addDays(key, i - offset))
}

export const lastDays = (key: string, n: number): string[] => Array.from({ length: n }, (_, i) => addDays(key, i - n + 1))
