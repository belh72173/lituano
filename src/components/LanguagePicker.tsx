import { LANGUAGES } from '../data/languages.ts'

export function LanguagePicker({ value, onPick }: { value: string; onPick: (code: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {LANGUAGES.map((l) => (
        <button key={l.code} type="button" aria-pressed={value === l.code} onClick={() => onPick(l.code)} className={`rounded-2xl border-2 bg-card p-4 text-left active:scale-[0.98] ${value === l.code ? 'border-accent bg-accent-soft' : 'border-line'}`}>
          <span className="block font-bold">{l.name}</span>
          <span className="block text-sm text-mute">{l.native}</span>
          <span className="mt-1 block text-xs text-mute">{l.code === 'lt' ? 'Curso completo' : 'Curso básico'}</span>
        </button>
      ))}
    </div>
  )
}
