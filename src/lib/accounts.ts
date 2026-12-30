import { useSyncExternalStore } from 'react'
import { hashSecret, newRecoveryCode, normalizeCode, verifySecret, type Secret } from './password.ts'
import { initialState, LEGACY_KEY, openState, stateKey } from './store.ts'

export interface Account {
  id: string
  username: string
  avatar: string
  password: Secret
  recovery: Secret
  created: string
}

interface Db {
  version: 1
  current: string | null
  accounts: Account[]
}

export const AVATARS = ['user', 'cat', 'dog', 'rocket', 'star', 'crown', 'leaf', 'heart']
export const MIN_PASSWORD = 6
const KEY = 'gintaras.accounts.v1'

function read(): Db {
  const empty: Db = { version: 1, current: null, accounts: [] }
  const raw = localStorage.getItem(KEY)
  if (!raw) return empty
  try {
    const data = JSON.parse(raw)
    if (data.version !== 1 || !Array.isArray(data.accounts)) throw new Error('formato')
    return data
  } catch {
    localStorage.setItem(`${KEY}.corrupto`, raw)
    return empty
  }
}

let db = read()
const listeners = new Set<() => void>()

function write(next: Db) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    throw new Error('El navegador no permite guardar (¿modo privado?).')
  }
  const switched = next.current !== db.current
  db = next
  if (switched) openState(db.current)
  listeners.forEach((l) => l())
}

// Restaura la sesión al arrancar y sigue los cambios hechos en otra pestaña.
openState(db.current)
globalThis.window?.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  const previous = db.current
  db = read()
  if (db.current !== previous) openState(db.current)
  listeners.forEach((l) => l())
})

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
export const getAccounts = () => db
export const useAccounts = () => useSyncExternalStore(subscribe, getAccounts)

/** Hay progreso de la versión sin perfiles: pasará al primer perfil que se cree. */
export const hasLegacyProgress = () => !db.accounts.length && localStorage.getItem(LEGACY_KEY) !== null

function checkUsername(name: string, ownId?: string): string {
  const username = name.trim()
  if (username.length < 2 || username.length > 20) throw new Error('El nombre de usuario debe tener entre 2 y 20 caracteres.')
  if (db.accounts.some((a) => a.id !== ownId && a.username.toLocaleLowerCase() === username.toLocaleLowerCase())) {
    throw new Error('Ya existe un perfil con ese nombre.')
  }
  return username
}

function checkNewPassword(password: string) {
  if (password.length < MIN_PASSWORD) throw new Error(`La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`)
}

function find(id: string | null): Account {
  const account = db.accounts.find((a) => a.id === id)
  if (!account) throw new Error('Ese perfil ya no existe.')
  return account
}

const replace = (account: Account) => write({ ...db, accounts: db.accounts.map((a) => (a.id === account.id ? account : a)) })

async function authorize(id: string | null, password: string): Promise<Account> {
  if (!(await verifySecret(password, find(id).password))) throw new Error('Contraseña incorrecta.')
  return find(id)
}

/** Crea el perfil sin abrir sesión, para poder mostrar antes el código de recuperación. */
export async function register(name: string, password: string): Promise<{ id: string; code: string }> {
  checkUsername(name)
  checkNewPassword(password)
  const code = newRecoveryCode()
  const [secret, recovery] = await Promise.all([hashSecret(password), hashSecret(code)])
  const username = checkUsername(name)
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  const legacy = hasLegacyProgress() ? localStorage.getItem(LEGACY_KEY) : null
  localStorage.setItem(stateKey(id), legacy ?? JSON.stringify({ ...initialState(), name: username }))
  write({ ...db, accounts: [...db.accounts, { id, username, avatar: AVATARS[0], password: secret, recovery, created: new Date().toISOString() }] })
  if (legacy) localStorage.removeItem(LEGACY_KEY)
  return { id, code }
}

export const signIn = (id: string) => write({ ...db, current: find(id).id })

export async function login(id: string, password: string) {
  await authorize(id, password)
  signIn(id)
}

export const logout = () => write({ ...db, current: null })

export async function resetPassword(id: string, code: string, password: string): Promise<string> {
  checkNewPassword(password)
  if (!(await verifySecret(normalizeCode(code), find(id).recovery))) throw new Error('El código de recuperación no coincide.')
  const next = newRecoveryCode()
  const [secret, recovery] = await Promise.all([hashSecret(password), hashSecret(next)])
  replace({ ...find(id), password: secret, recovery })
  return next
}

export async function changePassword(current: string, password: string) {
  checkNewPassword(password)
  const account = await authorize(db.current, current)
  replace({ ...account, password: await hashSecret(password) })
}

export async function renewRecoveryCode(password: string): Promise<string> {
  const account = await authorize(db.current, password)
  const code = newRecoveryCode()
  replace({ ...account, recovery: await hashSecret(code) })
  return code
}

export const rename = (name: string) => replace({ ...find(db.current), username: checkUsername(name, db.current!) })
export const setAvatar = (avatar: string) => replace({ ...find(db.current), avatar })

export async function deleteAccount(password: string) {
  const { id } = await authorize(db.current, password)
  write({ ...db, current: null, accounts: db.accounts.filter((a) => a.id !== id) })
  localStorage.removeItem(stateKey(id))
}
