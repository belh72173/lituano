import { useSyncExternalStore } from 'react'
import type { Card } from './srs.ts'

export interface DayStats {
  xp: number
  seconds: number
  lessons: number
  reviews: number
  correct: number
  total: number
  bonus: boolean
}

export interface State {
  version: 1
  language: string
  name: string
  onboarded: boolean
  theme: 'system' | 'light' | 'dark'
  accent: string
  dailyGoal: number
  weeklyGoal: number
  monthlyGoal: number
  autoAudio: boolean
  xp: number
  days: Record<string, DayStats>
  lessons: Record<string, { best: number; count: number; passed: boolean }>
  cards: Record<string, Card>
  favorites: string[]
  achievements: Record<string, string>
}

export const initialState = (): State => ({
  version: 1,
  language: 'lt',
  name: '',
  onboarded: false,
  theme: 'system',
  accent: 'ambar',
  dailyGoal: 50,
  weeklyGoal: 5,
  monthlyGoal: 1000,
  autoAudio: true,
  xp: 0,
  days: {},
  lessons: {},
  cards: {},
  favorites: [],
  achievements: {},
})

/** Clave de la versión sin perfiles; cada perfil guarda en `stateKey(id)`. */
export const LEGACY_KEY = 'gintaras.state.v1'
export const stateKey = (id: string) => `${LEGACY_KEY}.${id}`

/** Valida y completa un estado guardado o importado. Lanza si no es reconocible. */
export function parseState(raw: string): State {
  const data = JSON.parse(raw)
  const isRecord = (v: unknown) => typeof v === 'object' && v !== null && !Array.isArray(v)
  if (!isRecord(data) || data.version !== 1 || !isRecord(data.days) || !isRecord(data.cards) || !isRecord(data.lessons)) {
    throw new Error('El archivo no es una copia de Amberlingo.')
  }
  return { ...initialState(), ...data }
}

export let storageError = ''

function load(key: string): State {
  try {
    const raw = localStorage.getItem(key)
    return raw ? parseState(raw) : initialState()
  } catch {
    storageError = 'No se pudo leer el progreso guardado. Se ha conservado una copia y empiezas de cero.'
    try {
      const raw = localStorage.getItem(key)
      if (raw) localStorage.setItem(`${key}.corrupto`, raw)
    } catch {
      /* sin almacenamiento */
    }
    return initialState()
  }
}

/** Clave del perfil abierto; null sin sesión. */
let key: string | null = null
let state = initialState()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function openState(id: string | null) {
  key = id ? stateKey(id) : null
  storageError = ''
  state = key ? load(key) : initialState()
  emit()
}

export const getState = () => state

export function setState(update: State | ((s: State) => State)) {
  if (!key) return
  state = typeof update === 'function' ? update(state) : update
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {
    storageError = 'El navegador no permite guardar (¿modo privado?). El progreso se perderá al cerrar.'
  }
  emit()
}

// Sincroniza si hay dos pestañas abiertas.
globalThis.window?.addEventListener('storage', (e) => {
  if (key && e.key === key) {
    state = load(key)
    emit()
  }
})

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useStore = () => useSyncExternalStore(subscribe, getState)
