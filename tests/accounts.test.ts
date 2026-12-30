import assert from 'node:assert/strict'
import { test } from 'node:test'

const data = new Map<string, string>()
globalThis.localStorage = {
  getItem: (k: string) => data.get(k) ?? null,
  setItem: (k: string, v: string) => void data.set(k, v),
  removeItem: (k: string) => void data.delete(k),
} as Storage

const { initialState, getState, setState, stateKey, LEGACY_KEY } = await import('../src/lib/store.ts')
data.set(LEGACY_KEY, JSON.stringify({ ...initialState(), onboarded: true, xp: 120 }))
const acc = await import('../src/lib/accounts.ts')

test('perfiles: registro, sesión, aislamiento, recuperación y borrado', async () => {
  assert.equal(acc.getAccounts().current, null)
  const ana = await acc.register('Ana', 'secreto1')
  assert.equal(data.has(LEGACY_KEY), false)
  await assert.rejects(acc.register(' ana ', 'secreto1'), /Ya existe/)
  await assert.rejects(acc.register('Bo', '123'), /al menos/)
  assert.ok(![...data.values()].some((v) => v.includes('secreto1') || v.includes(ana.code)))

  await assert.rejects(acc.login(ana.id, 'mal-mal'), /incorrecta/)
  await acc.login(ana.id, 'secreto1')
  assert.equal(getState().xp, 120, 'hereda el progreso anterior')

  acc.logout()
  setState((s) => ({ ...s, xp: 999 }))
  assert.equal(getState().xp, 0, 'sin sesión no se escribe')

  const bo = await acc.register('Bo', 'otraclave')
  acc.signIn(bo.id)
  assert.equal(getState().xp, 0)
  setState((s) => ({ ...s, xp: 7 }))
  await acc.login(ana.id, 'secreto1')
  assert.equal(getState().xp, 120)

  await assert.rejects(acc.resetPassword(ana.id, 'AAAA-AAAA-AAAA', 'nuevaclave'), /no coincide/)
  const next = await acc.resetPassword(ana.id, ana.code.toLowerCase().replaceAll('-', ' '), 'nuevaclave')
  assert.notEqual(next, ana.code)
  await assert.rejects(acc.login(ana.id, 'secreto1'), /incorrecta/)
  await acc.login(ana.id, 'nuevaclave')

  assert.throws(() => acc.rename('BO'), /Ya existe/)
  acc.rename('Ana María')
  await acc.changePassword('nuevaclave', 'tercera1')
  const code = await acc.renewRecoveryCode('tercera1')
  await assert.rejects(acc.resetPassword(ana.id, next, 'cuarta12'), /no coincide/)
  await acc.resetPassword(ana.id, code, 'cuarta12')

  await assert.rejects(acc.deleteAccount('mal-mal'), /incorrecta/)
  await acc.deleteAccount('cuarta12')
  assert.equal(data.has(stateKey(ana.id)), false)
  assert.equal(acc.getAccounts().current, null)
  assert.equal(acc.getAccounts().accounts.length, 1)
  assert.equal(JSON.parse(data.get(stateKey(bo.id))!).xp, 7)
})
