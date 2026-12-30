import { useState, type ReactNode } from 'react'
import { Field, FormError, RecoveryCode, useSubmit } from '../components/form.tsx'
import { Button, Icon, Stork } from '../components/ui.tsx'
import { hasLegacyProgress, login, MIN_PASSWORD, register, resetPassword, signIn, useAccounts, type Account } from '../lib/accounts.ts'
import { go } from '../lib/router.ts'

type View =
  | { name: 'list' }
  | { name: 'register' }
  | { name: 'login'; id: string }
  | { name: 'recover'; id: string }
  | { name: 'code'; id: string; code: string }

function enter(id: string) {
  go('inicio', true)
  signIn(id)
}

function Shell({ title, text, back, children }: { title: string; text?: string; back?: () => void; children: ReactNode }) {
  return (
    <main className="rise mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6 py-10">
      {back && (
        <button type="button" onClick={back} className="mb-4 flex items-center gap-2 self-start py-2 font-bold text-mute">
          <Icon name="angle-left" /> Volver
        </button>
      )}
      <Stork className="mx-auto size-28" />
      <h1 className="mt-6 text-center font-display text-3xl font-extrabold">{title}</h1>
      {text && <p className="mt-2 text-center text-mute">{text}</p>}
      <div className="mt-8">{children}</div>
    </main>
  )
}

function Register({ back, done }: { back?: () => void; done: (v: View) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [legacy] = useState(hasLegacyProgress)
  const { busy, error, onSubmit } = useSubmit(async () => {
    if (password !== repeat) throw new Error('Las contraseñas no coinciden.')
    done({ name: 'code', ...(await register(username, password)) })
  })
  return (
    <Shell title="Crea tu perfil" back={back} text={legacy ? 'El progreso que ya tienes se guardará en este perfil.' : 'Cada perfil tiene su propio progreso.'}>
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <Field label="Nombre de usuario" value={username} onChange={(e) => setUsername(e.target.value)} maxLength={20} autoComplete="username" autoCapitalize="none" />
        <Field label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" hint={`Mínimo ${MIN_PASSWORD} caracteres.`} />
        <Field label="Repite la contraseña" type="password" value={repeat} onChange={(e) => setRepeat(e.target.value)} autoComplete="new-password" />
        <FormError text={error} />
        <Button type="submit" disabled={busy}>{busy ? 'Creando…' : 'Crear perfil'}</Button>
        <p className="text-center text-sm text-mute">El perfil se guarda solo en este dispositivo. La contraseña separa perfiles; no cifra los datos.</p>
      </form>
    </Shell>
  )
}

function Login({ account, go: show }: { account: Account; go: (v: View) => void }) {
  const [password, setPassword] = useState('')
  const { busy, error, onSubmit } = useSubmit(async () => {
    go('inicio', true)
    await login(account.id, password)
  })
  return (
    <Shell title={`Hola, ${account.username}`} back={() => show({ name: 'list' })}>
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <input type="text" name="username" autoComplete="username" value={account.username} readOnly hidden />
        <Field label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus />
        <FormError text={error} />
        <Button type="submit" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</Button>
        <button type="button" className="py-2 font-bold text-accent-ink" onClick={() => show({ name: 'recover', id: account.id })}>He olvidado mi contraseña</button>
      </form>
    </Shell>
  )
}

function Recover({ account, go: show }: { account: Account; go: (v: View) => void }) {
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const { busy, error, onSubmit } = useSubmit(async () => {
    show({ name: 'code', id: account.id, code: await resetPassword(account.id, code, password) })
  })
  return (
    <Shell title="Recuperar acceso" text={`Perfil «${account.username}». Usa el código que guardaste al crearlo.`} back={() => show({ name: 'login', id: account.id })}>
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <Field label="Código de recuperación" value={code} onChange={(e) => setCode(e.target.value)} placeholder="XXXX-XXXX-XXXX" autoCapitalize="characters" autoComplete="off" />
        <Field label="Contraseña nueva" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" hint={`Mínimo ${MIN_PASSWORD} caracteres.`} />
        <FormError text={error} />
        <Button type="submit" disabled={busy}>{busy ? 'Comprobando…' : 'Cambiar contraseña'}</Button>
      </form>
    </Shell>
  )
}

export function Auth() {
  const { accounts } = useAccounts()
  const [view, setView] = useState<View>({ name: 'list' })

  if (view.name === 'code') {
    return (
      <Shell title="Tu código de recuperación">
        <RecoveryCode code={view.code} />
        <Button className="mt-6" onClick={() => enter(view.id)}>Lo he guardado, entrar</Button>
      </Shell>
    )
  }
  const account = 'id' in view ? accounts.find((a) => a.id === view.id) : undefined
  if (view.name === 'login' && account) return <Login account={account} go={setView} />
  if (view.name === 'recover' && account) return <Recover account={account} go={setView} />
  if (view.name === 'register' || !accounts.length) {
    return <Register back={accounts.length ? () => setView({ name: 'list' }) : undefined} done={setView} />
  }
  return (
    <Shell title="¿Quién aprende hoy?">
      <ul className="flex flex-col gap-3">
        {accounts.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => setView({ name: 'login', id: a.id })} className="flex w-full items-center gap-4 rounded-3xl border border-line bg-card p-4 text-left active:scale-[0.98]">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-xl text-accent-ink"><Icon name={a.avatar} /></span>
              <span className="min-w-0 flex-1 truncate text-lg font-bold">{a.username}</span>
              <Icon name="lock" className="text-mute" />
            </button>
          </li>
        ))}
      </ul>
      <Button variant="ghost" className="mt-5" onClick={() => setView({ name: 'register' })}><Icon name="plus" /> Nuevo perfil</Button>
    </Shell>
  )
}
