import { BarChart, WeekStrip } from '../components/Activity.tsx'
import { Bar, Button, Card, Icon, Ring, SectionTitle, Stork } from '../components/ui.tsx'
import { LEVELS, WORD_BY_ID } from '../data/course.ts'
import { LANG } from '../data/languages.ts'
import { dayKey, parseDay, weekOf } from '../lib/date.ts'
import { activeDays, courseProgress, emptyDay, nextLesson, titleFor, xpLevel } from '../lib/game.ts'
import { go } from '../lib/router.ts'
import { isDue } from '../lib/srs.ts'
import { useStore } from '../lib/store.ts'
import { bestStreak, currentStreak } from '../lib/streak.ts'

export function Home() {
  const s = useStore()
  const today = dayKey()
  const active = activeDays(s)
  const streak = currentStreak(active, today)
  const day = s.days[today] ?? emptyDay()
  const lesson = nextLesson(s)
  const level = LEVELS[lesson.level - 1]
  const lv = xpLevel(s.xp)
  const week = weekOf(today).map((k) => ({ key: k, stats: s.days[k] ?? emptyDay() }))
  const weekDays = week.filter((d) => active.has(d.key)).length
  const weekXp = week.reduce((n, d) => n + d.stats.xp, 0)
  const weekMin = Math.round(week.reduce((n, d) => n + d.stats.seconds, 0) / 60)
  const due = Object.entries(s.cards).filter(([id, c]) => WORD_BY_ID.has(id) && isDue(c, today)).length
  const hour = new Date().getHours()
  const part = hour < 12 ? 0 : hour < 19 ? 1 : 2
  const hello = [LANG.hello[part], ['Buenos días', 'Buenas tardes', 'Buenas noches'][part]]
  const studiedToday = active.has(today)

  return (
    <div className="rise">
      <header className="flex items-center gap-4">
        <Stork className="size-16 shrink-0" />
        <div className="min-w-0">
          <h1 className="font-display text-2xl leading-tight font-extrabold break-words">
            {hello[0]}{s.name ? `, ${s.name}` : ''}
          </h1>
          <p className="text-sm text-mute">{hello[1]} · {studiedToday ? 'Hoy ya has estudiado.' : streak ? 'Estudia hoy para mantener la racha.' : 'Hoy es un buen día para empezar.'}</p>
        </div>
      </header>

      <button type="button" onClick={() => go('idiomas')} className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-left font-bold active:scale-[0.99]">
        <Icon name="globe" className="text-accent" />
        <span className="flex-1">Aprendes {LANG.name.toLowerCase()}</span>
        <span className="text-sm text-accent-ink">Cambiar</span>
      </button>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { icon: 'flame', value: streak, label: 'Racha' },
          { icon: 'trophy', value: bestStreak(active), label: 'Récord' },
          { icon: 'star', value: s.xp, label: 'XP' },
        ].map((x) => (
          <Card key={x.label} className="!rounded-2xl !p-3">
            <p className="flex items-center justify-center gap-1.5 font-display text-2xl font-extrabold">
              <Icon name={x.icon} className="text-lg text-accent" />
              {x.value}
            </p>
            <p className="text-xs font-semibold text-mute">{x.label}</p>
          </Card>
        ))}
      </div>

      <section className="mt-4 overflow-hidden rounded-3xl bg-pine text-white">
        <div className="juosta" />
        <div className="p-6">
          <p className="text-sm font-semibold text-white/70">Lección recomendada · Nivel {lesson.level} ({level.code})</p>
          <h2 className="mt-1 font-display text-2xl font-extrabold">{lesson.title}</h2>
          <p className="text-white/80">{lesson.moduleTitle} · 5–10 min</p>
          <Button className="mt-5" onClick={() => go(`leccion/${lesson.id}`)}>
            <Icon name="play" /> Continuar aprendiendo
          </Button>
        </div>
      </section>

      <Card className="mt-4 flex items-center gap-5">
        <Ring value={day.xp / s.dailyGoal}>
          {day.xp >= s.dailyGoal ? <Icon name="check" className="text-2xl text-good" /> : `${Math.round((day.xp / s.dailyGoal) * 100)}%`}
        </Ring>
        <div>
          <p className="font-display text-lg font-bold">Objetivo diario</p>
          <p className="text-mute">{day.xp} de {s.dailyGoal} XP</p>
          <button type="button" className="mt-1 text-sm font-bold text-accent-ink" onClick={() => go('perfil')}>Cambiar objetivo</button>
        </div>
      </Card>

      {due > 0 && (
        <button type="button" onClick={() => go('repaso/pendientes')} className="mt-4 flex w-full items-center gap-4 rounded-3xl bg-accent-soft p-5 text-left active:scale-[0.99]">
          <Icon name="refresh" className="text-2xl text-accent-ink" />
          <span className="flex-1">
            <span className="block font-bold">Repaso pendiente</span>
            <span className="text-sm text-mute">{due} {due === 1 ? 'palabra te espera' : 'palabras te esperan'}</span>
          </span>
          <Icon name="angle-right" />
        </button>
      )}

      <SectionTitle aside={`${weekDays} de ${s.weeklyGoal} días`}>Esta semana</SectionTitle>
      <Card>
        <WeekStrip state={s} today={today} />
        <Bar value={weekDays / s.weeklyGoal} className="mt-5" />
        <div className="mt-5">
          <BarChart unit="XP" goal={s.dailyGoal} data={week.map((d) => ({ label: parseDay(d.key).toLocaleDateString('es', { weekday: 'narrow' }), value: d.stats.xp, title: parseDay(d.key).toLocaleDateString('es', { weekday: 'long' }) }))} />
        </div>
        <p className="mt-3 text-sm text-mute">{weekXp} XP · {weekMin} min de estudio esta semana</p>
      </Card>

      <SectionTitle>Tu camino</SectionTitle>
      <Card>
        <div className="flex justify-between gap-2 font-bold">
          <span>Curso completo</span>
          <span>{Math.round(courseProgress(s) * 100)}%</span>
        </div>
        <Bar value={courseProgress(s)} className="mt-2" />
        <p className="mt-1 text-sm text-mute">{level.title}</p>
        <div className="mt-5 flex justify-between gap-2 font-bold">
          <span>Nivel {lv.level} · {titleFor(lv.level)}</span>
        </div>
        <Bar value={lv.into / lv.span} className="mt-2" color="bg-good" />
        <p className="mt-1 text-sm text-mute">Faltan {lv.toNext} XP para el nivel {lv.level + 1}</p>
      </Card>
    </div>
  )
}
