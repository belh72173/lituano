import { parseDay, weekOf } from '../lib/date.ts'
import type { State } from '../lib/store.ts'
import { Icon } from './ui.tsx'

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

export function WeekStrip({ state, today }: { state: State; today: string }) {
  return (
    <ol className="flex justify-between">
      {weekOf(today).map((day, i) => {
        const d = state.days[day]
        const studied = d && d.lessons + d.reviews > 0
        const isToday = day === today
        return (
          <li key={day} className="flex flex-col items-center gap-1.5" aria-label={`${parseDay(day).toLocaleDateString('es', { weekday: 'long', day: 'numeric' })}: ${studied ? 'estudiado' : 'sin estudiar'}`}>
            <span className={`text-xs font-bold ${isToday ? 'text-accent-ink' : 'text-mute'}`}>{LETTERS[i]}</span>
            <span className={`grid size-9 place-items-center rounded-full text-sm font-bold ${studied ? 'bg-accent text-white' : isToday ? 'border-2 border-dashed border-accent' : 'bg-line/60 text-mute'}`}>
              {studied ? <Icon name="check" /> : parseDay(day).getDate()}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export function BarChart({ data, unit, goal }: { data: { label: string; value: number; title: string }[]; unit: string; goal?: number }) {
  const max = Math.max(goal ?? 0, ...data.map((d) => d.value), 1)
  return (
    <figure className="m-0">
      <div className="relative flex h-32 items-end gap-[3px]">
        {goal ? <div className="absolute inset-x-0 border-t-2 border-dashed border-mute/40" style={{ bottom: `${(goal / max) * 100}%` }} /> : null}
        {data.map((d, i) => (
          <div key={i} className="flex h-full flex-1 items-end" title={`${d.title}: ${d.value} ${unit}`}>
            <div className={`w-full rounded-t-md transition-[height] duration-500 ${d.value ? 'bg-accent' : 'bg-line'}`} style={{ height: d.value ? `${Math.max(4, (d.value / max) * 100)}%` : 4 }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-[3px] text-center text-[10px] font-semibold text-mute">
        {data.map((d, i) => (
          <span key={i} className="flex-1">{d.label}</span>
        ))}
      </div>
      <figcaption className="sr-only">{data.map((d) => `${d.title}: ${d.value} ${unit}`).join('; ')}</figcaption>
    </figure>
  )
}
