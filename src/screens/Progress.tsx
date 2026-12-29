import { useState } from 'react'
import { BarChart } from '../components/Activity.tsx'
import { Bar, Card, Header, Icon, SectionTitle } from '../components/ui.tsx'
import { LESSONS, LEVELS } from '../data/course.ts'
import { dayKey, lastDays, parseDay } from '../lib/date.ts'
import { ACHIEVEMENTS, activeDays, isPassed, levelProgress, STREAK_MILESTONES } from '../lib/game.ts'
import { useStore } from '../lib/store.ts'
import { bestStreak, currentStreak } from '../lib/streak.ts'

export function Progress() {
  const s = useStore()
  const today = dayKey()
  const active = activeDays(s)
  const best = bestStreak(active)
  const [month, setMonth] = useState(today.slice(0, 7))

  const days = Object.values(s.days)
  const seconds = days.reduce((n, d) => n + d.seconds, 0)
  const answered = days.reduce((n, d) => n + d.total, 0)
  const right = days.reduce((n, d) => n + d.correct, 0)
  const stats = [
    ['calendar', active.size, 'Días estudiados'],
    ['clock', seconds < 3600 ? `${Math.round(seconds / 60)} min` : `${(seconds / 3600).toFixed(1)} h`, 'Tiempo total'],
    ['book-alt', Object.keys(s.cards).length, 'Palabras aprendidas'],
    ['check-circle', LESSONS.filter((l) => isPassed(s, l.id)).length, 'Lecciones completadas'],
    ['star', s.xp, 'XP acumulados'],
    ['bullseye', answered ? `${Math.round((right / answered) * 100)}%` : '—', 'Aciertos'],
    ['flame', currentStreak(active, today), 'Racha actual'],
    ['trophy', best, 'Récord de racha'],
  ] as const

  const series = (n: number, label: (d: Date, i: number) => string) =>
    lastDays(today, n).map((k, i) => ({ value: s.days[k]?.xp ?? 0, label: label(parseDay(k), i), title: parseDay(k).toLocaleDateString('es', { day: 'numeric', month: 'short' }) }))

  const monthDays = Object.entries(s.days).filter(([k]) => k.startsWith(today.slice(0, 7)))
  const monthXp = monthDays.reduce((n, [, d]) => n + d.xp, 0)

  const [y, m] = month.split('-').map(Number)
  const first = new Date(y, m - 1, 1)
  const offset = (first.getDay() + 6) % 7
  const count = new Date(y, m, 0).getDate()
  const shift = (n: number) => setMonth(dayKey(new Date(y, m - 1 + n, 1)).slice(0, 7))

  return (
    <div className="rise">
      <Header title="Progreso" subtitle="Cada día suma." />
      <div className="grid grid-cols-2 gap-3">
        {stats.map(([icon, value, label]) => (
          <Card key={label} className="!p-4">
            <Icon name={icon} className="text-xl text-accent" />
            <p className="mt-1 font-display text-2xl font-extrabold">{value}</p>
            <p className="text-sm text-mute">{label}</p>
          </Card>
        ))}
      </div>

      <SectionTitle aside="XP por día">Últimos 7 días</SectionTitle>
      <Card><BarChart unit="XP" goal={s.dailyGoal} data={series(7, (d) => d.toLocaleDateString('es', { weekday: 'narrow' }))} /></Card>

      <SectionTitle aside="XP por día">Últimos 30 días</SectionTitle>
      <Card><BarChart unit="XP" data={series(30, (d, i) => (i % 7 === 1 ? String(d.getDate()) : ''))} /></Card>

      <SectionTitle aside={`${monthXp} / ${s.monthlyGoal} XP`}>Objetivo mensual</SectionTitle>
      <Card><Bar value={monthXp / s.monthlyGoal} /><p className="mt-2 text-sm text-mute">{monthXp >= s.monthlyGoal ? '¡Objetivo del mes cumplido!' : `Faltan ${s.monthlyGoal - monthXp} XP este mes.`}</p></Card>

      <SectionTitle>Calendario</SectionTitle>
      <Card>
        <div className="flex items-center justify-between">
          <button type="button" aria-label="Mes anterior" className="grid size-10 place-items-center" onClick={() => shift(-1)}><Icon name="angle-left" /></button>
          <p className="font-bold capitalize">{first.toLocaleDateString('es', { month: 'long', year: 'numeric' })}</p>
          <button type="button" aria-label="Mes siguiente" className="grid size-10 place-items-center disabled:opacity-30" disabled={month >= today.slice(0, 7)} onClick={() => shift(1)}><Icon name="angle-right" /></button>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1.5 text-center text-sm">
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => <span key={d} className="text-xs font-bold text-mute">{d}</span>)}
          {Array.from({ length: offset }, (_, i) => <span key={`x${i}`} />)}
          {Array.from({ length: count }, (_, i) => {
            const key = `${month}-${String(i + 1).padStart(2, '0')}`
            return (
              <span key={key} className={`grid aspect-square place-items-center rounded-full font-semibold ${active.has(key) ? 'bg-accent text-white' : key === today ? 'border-2 border-accent' : 'text-mute'}`} title={active.has(key) ? 'Estudiado' : undefined}>
                {i + 1}
              </span>
            )
          })}
        </div>
      </Card>

      <SectionTitle>Hitos de racha</SectionTitle>
      <div className="grid grid-cols-6 gap-2">
        {STREAK_MILESTONES.map((n) => (
          <div key={n} className={`rounded-2xl py-3 text-center ${best >= n ? 'bg-accent text-white' : 'border border-line bg-card text-mute'}`}>
            <Icon name={best >= n ? 'flame' : 'lock'} />
            <p className="text-sm font-bold">{n}</p>
          </div>
        ))}
      </div>

      <SectionTitle>Avance por nivel</SectionTitle>
      <Card className="space-y-4">
        {LEVELS.map((l) => {
          const p = levelProgress(s, l.index)
          return (
            <div key={l.index}>
              <div className="flex justify-between gap-2 text-sm font-bold"><span>{l.index}. {l.title}</span><span>{Math.round(p.ratio * 100)}%</span></div>
              <Bar value={p.ratio} className="mt-1" />
            </div>
          )
        })}
      </Card>

      <SectionTitle aside={`${Object.keys(s.achievements).length}/${ACHIEVEMENTS.length}`}>Logros</SectionTitle>
      <div className="space-y-2">
        {ACHIEVEMENTS.map((a) => {
          const got = s.achievements[a.id]
          const value = got ? a.goal : Math.min(a.goal, a.value(s))
          return (
            <Card key={a.id} className="flex items-center gap-4 !p-4">
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-xl ${got ? 'bg-accent text-white' : 'bg-line text-mute'}`}><Icon name={a.icon} /></span>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{a.name}</p>
                <p className="text-sm text-mute">{got ? `Conseguido el ${parseDay(got).toLocaleDateString('es')}` : a.description}</p>
                {!got && <Bar value={value / a.goal} className="mt-1.5 !h-2" />}
              </div>
              {!got && <span className="text-xs font-bold text-mute">{value}/{a.goal}</span>}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
