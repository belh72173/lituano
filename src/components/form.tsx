import { useState, type FormEvent, type InputHTMLAttributes } from 'react'

export function Field({ label, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block font-bold">{label}</span>
      <input required className="w-full rounded-2xl border-2 border-line bg-card px-4 py-3.5 text-lg outline-none focus:border-accent" {...props} />
      {hint && <span className="mt-1.5 block text-sm text-mute">{hint}</span>}
    </label>
  )
}

/** Envío asíncrono con estado «ocupado» y mensaje de error. */
export function useSubmit(action: () => Promise<void> | void) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo ha fallado.')
    }
    setBusy(false)
  }
  return { busy, error, onSubmit }
}

export const FormError = ({ text }: { text: string }) => (text ? <p role="alert" className="font-semibold text-bad">{text}</p> : null)

export const RecoveryCode = ({ code }: { code: string }) => (
  <div className="rounded-2xl border-2 border-dashed border-accent bg-accent-soft p-5 text-center">
    <p className="font-mono text-2xl font-bold tracking-wider select-all">{code}</p>
    <p className="mt-2 text-sm">Apúntalo. Es la única forma de entrar si olvidas la contraseña y no se volverá a mostrar.</p>
  </div>
)
