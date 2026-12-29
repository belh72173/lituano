import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { speak, useVoice } from '../lib/speech.ts'

export const Icon = ({ name, className = '' }: { name: string; className?: string }) => (
  <i className={`fi fi-br-${name} inline-flex leading-none ${className}`} aria-hidden="true" />
)

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-line bg-card p-5 ${className}`}>{children}</div>
)

const VARIANTS = {
  primary: 'bg-accent text-white shadow-[0_4px_0_color-mix(in_srgb,var(--accent)_65%,black)] active:translate-y-1 active:shadow-none',
  soft: 'bg-accent-soft text-accent-ink active:scale-[0.98]',
  ghost: 'border-2 border-line bg-card text-ink active:scale-[0.98]',
  good: 'bg-good text-white active:scale-[0.98]',
  bad: 'bg-bad text-white active:scale-[0.98]',
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS }) {
  return (
    <button
      type="button"
      className={`flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 font-bold transition disabled:pointer-events-none disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}

export const Bar = ({ value, className = '', color = 'bg-accent' }: { value: number; className?: string; color?: string }) => (
  <div className={`h-3 overflow-hidden rounded-full bg-line ${className}`} role="progressbar" aria-valuenow={Math.round(Math.min(1, value) * 100)} aria-valuemin={0} aria-valuemax={100}>
    <div className={`h-full rounded-full transition-[width] duration-500 ${color}`} style={{ width: `${Math.min(1, Math.max(0, value)) * 100}%` }} />
  </div>
)

export function Ring({ value, size = 76, children }: { value: number; size?: number; children?: ReactNode }) {
  const r = size / 2 - 6
  const c = 2 * Math.PI * r
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="8" className="stroke-line" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-accent transition-[stroke-dashoffset] duration-700" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-sm font-bold">{children}</div>
    </div>
  )
}

export function SpeakButton({ text, big = false }: { text: string; big?: boolean }) {
  const hasVoice = useVoice()
  if (!hasVoice) return null
  return (
    <button type="button" aria-label={`Escuchar «${text}»`} onClick={(e) => { e.stopPropagation(); speak(text) }} className={`grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink active:scale-90 ${big ? 'size-20 text-3xl' : 'size-11 text-lg'}`}>
      <Icon name="volume" />
    </button>
  )
}

export const SectionTitle = ({ children, aside }: { children: ReactNode; aside?: ReactNode }) => (
  <div className="mt-8 mb-3 flex items-baseline justify-between gap-3">
    <h2 className="font-display text-xl font-bold">{children}</h2>
    {aside && <span className="text-sm text-mute">{aside}</span>}
  </div>
)

export const Header = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <header className="mb-6">
    <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
    {subtitle && <p className="mt-1 text-mute">{subtitle}</p>}
  </header>
)

export const Empty = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => (
  <Card className="text-center">
    <Stork className="mx-auto mb-3 size-20" />
    <p className="font-display text-lg font-bold">{title}</p>
    <p className="mt-1 text-mute">{text}</p>
    {children && <div className="mt-4">{children}</div>}
  </Card>
)

/** Mascota propia: Gandras, una cigüeña (ave nacional de Lituania) posada en ámbar. */
export const Stork = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="48" className="fill-accent-soft" />
    <path d="M22 70c2-19 17-26 33-22l3-16c1-12 18-14 21-3 2 9-7 11-8 20-1 8 3 14-3 24-8 12-36 13-46-3z" fill="#fff" stroke="#2b2620" strokeWidth="2.5" />
    <path d="M22 70c9-9 23-12 36-8-6 11-22 17-36 8z" fill="#2b2620" />
    <path d="M77 27l19 9-20 0z" fill="#d9483b" />
    <circle cx="70" cy="26" r="2.8" fill="#2b2620" />
    <path d="M44 82v12m14-13v13" stroke="#d9483b" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
)

export function Confetti() {
  const colors = ['#f0a020', '#25824f', '#d9483b', '#2070c0', '#f5d547']
  return (
    <>
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} className="confetti z-60" style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length], animationDelay: `${(i % 9) * 0.12}s` }} />
      ))}
    </>
  )
}
