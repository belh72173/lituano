import { useState, type ReactNode } from 'react'
import { AVATARS, changePassword, deleteAccount, logout, MIN_PASSWORD, rename, renewRecoveryCode, setAvatar, useAccounts } from '../lib/accounts.ts'
import { go } from '../lib/router.ts'
import { Field, FormError, RecoveryCode, useSubmit } from './form.tsx'
import { Button, Card, Icon, SectionTitle } from './ui.tsx'

type Panel = 'name' | 'password' | 'code' | 'delete' | null

function NameForm({ current, done }: { current: string; done: (m: string) => void }) {
  const [name, setName] = useState(current)
  const { error, onSubmit } = useSubmit(() => {
    rename(name)
    done('Nombre de usuario cambiado.')
  })
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <Field label="Nombre de usuario" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} />
      <FormError text={error} />
      <Button type="submit">Guardar nombre</Button>
    </form>
  )
}

function PasswordForm({ done }: { done: (m: string) => void }) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const { busy, error, onSubmit } = useSubmit(async () => {
    await changePassword(current, next)
    done('Contraseña cambiada.')
  })
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <Field label="Contraseña actual" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
      <Field label="Contraseña nueva" type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" hint={`Mínimo ${MIN_PASSWORD} caracteres.`} />
      <FormError text={error} />
      <Button type="submit" disabled={busy}>Guardar contraseña</Button>
    </form>
  )
}

function CodeForm() {
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const { busy, error, onSubmit } = useSubmit(async () => setCode(await renewRecoveryCode(password)))
  if (code) return <RecoveryCode code={code} />
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <Field label="Contraseña actual" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" hint="El código anterior dejará de funcionar." />
      <FormError text={error} />
      <Button type="submit" disabled={busy}>Generar código nuevo</Button>
    </form>
  )
}

function DeleteForm() {
  const [password, setPassword] = useState('')
  const { busy, error, onSubmit } = useSubmit(async () => {
    await deleteAccount(password)
    go('inicio', true)
  })
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <p>Se borran el perfil y todo su progreso. No se puede deshacer.</p>
      <Field label="Contraseña actual" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
      <FormError text={error} />
      <Button type="submit" variant="bad" disabled={busy}>Eliminar perfil para siempre</Button>
    </form>
  )
}

export function AccountSettings() {
  const { accounts, current } = useAccounts()
  const [panel, setPanel] = useState<Panel>(null)
  const [message, setMessage] = useState('')
  const account = accounts.find((a) => a.id === current)
  if (!account) return null

  const done = (text: string) => {
    setPanel(null)
    setMessage(text)
  }
  const row = (id: Exclude<Panel, null>, icon: string, label: string, form: ReactNode, danger = false) => (
    <div className="border-t border-line">
      <button type="button" aria-expanded={panel === id} onClick={() => { setPanel(panel === id ? null : id); setMessage('') }} className={`flex w-full items-center gap-3 py-4 text-left font-bold ${danger ? 'text-bad' : ''}`}>
        <Icon name={icon} />
        <span className="flex-1">{label}</span>
        <Icon name={panel === id ? 'angle-small-up' : 'angle-small-down'} className="text-mute" />
      </button>
      {panel === id && <div className="pb-5">{form}</div>}
    </div>
  )

  return (
    <>
      <SectionTitle>Tu cuenta</SectionTitle>
      <Card>
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-2xl text-white"><Icon name={account.avatar} /></span>
          <div className="min-w-0">
            <p className="truncate font-display text-xl font-bold">{account.username}</p>
            <p className="text-sm text-mute">Desde el {new Date(account.created).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-3" role="group" aria-label="Avatar">
          {AVATARS.map((a, i) => (
            <button key={a} type="button" aria-label={`Avatar ${i + 1}`} aria-pressed={account.avatar === a} onClick={() => setAvatar(a)} className={`grid h-12 place-items-center rounded-2xl text-xl ${account.avatar === a ? 'bg-accent-soft text-accent-ink ring-2 ring-accent' : 'bg-line/60'}`}>
              <Icon name={a} />
            </button>
          ))}
        </div>
        <div className="mt-5">
          {row('name', 'user', 'Cambiar nombre de usuario', <NameForm current={account.username} done={done} />)}
          {row('password', 'lock', 'Cambiar contraseña', <PasswordForm done={done} />)}
          {row('code', 'key', 'Código de recuperación', <CodeForm />)}
          {row('delete', 'trash', 'Eliminar perfil', <DeleteForm />, true)}
        </div>
        {message && <p role="status" className="mb-4 text-center text-sm font-semibold text-good">{message}</p>}
        <Button variant="soft" onClick={() => { go('inicio', true); logout() }}><Icon name="sign-out-alt" /> Cerrar sesión o cambiar de perfil</Button>
      </Card>
    </>
  )
}
