import { useEffect, useState } from 'react'
import { Bar, Header, Icon } from '../components/ui.tsx'
import { LEVELS } from '../data/course.ts'
import { isPassed, isUnlocked, levelProgress, nextLesson } from '../lib/game.ts'
import { go } from '../lib/router.ts'
import { useStore } from '../lib/store.ts'

export function Learn() {
  const s = useStore()
  const next = nextLesson(s)
  const [open, setOpen] = useState(next.level)
  const level = LEVELS[open - 1]

  // Lleva al módulo actual (tras el reinicio de scroll al cambiar de sección).
  useEffect(() => {
    if (next.moduleId === LEVELS[next.level - 1].modules[0].id) return
    const timer = setTimeout(() => document.getElementById(`mod-${next.moduleId}`)?.scrollIntoView({ block: 'center' }), 50)
    return () => clearTimeout(timer)
  }, [next.moduleId, next.level])

  return (
    <div className="rise">
      <Header title="Aprender" subtitle="Supera cada lección para abrir la siguiente." />
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist">
        {LEVELS.map((l) => (
          <button key={l.index} type="button" role="tab" aria-selected={open === l.index} onClick={() => setOpen(l.index)} className={`shrink-0 rounded-2xl px-4 py-2.5 text-sm font-bold ${open === l.index ? 'bg-accent text-white' : 'border border-line bg-card'}`}>
            Nivel {l.index}
          </button>
        ))}
      </div>

      <section className="mt-4 overflow-hidden rounded-3xl bg-pine text-white">
        <div className="juosta" />
        <div className="p-5">
          <p className="text-sm font-bold text-white/70">{level.code}</p>
          <h2 className="font-display text-2xl font-extrabold">{level.title}</h2>
          <p className="text-white/80">{level.description}</p>
          <Bar value={levelProgress(s, open).ratio} className="mt-4 !bg-white/20" />
          <p className="mt-1 text-sm text-white/70">{levelProgress(s, open).done} de {levelProgress(s, open).total} lecciones</p>
        </div>
      </section>

      {level.modules.map((mod) => {
        const done = mod.lessons.filter((l) => isPassed(s, l.id)).length
        const locked = !isUnlocked(s, mod.lessons[0])
        return (
          <section key={mod.id} id={`mod-${mod.id}`} className="mt-7">
            <div className="flex items-center gap-3">
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-xl ${locked ? 'bg-line text-mute' : 'bg-accent-soft text-accent-ink'}`}>
                <Icon name={locked ? 'lock' : mod.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg leading-tight font-bold">{mod.title}</h3>
                <p className="text-sm text-mute">{done}/{mod.lessons.length} completadas</p>
              </div>
            </div>
            <ul className="mt-3 space-y-2">
              {mod.lessons.map((lesson) => {
                const unlocked = isUnlocked(s, lesson)
                const passed = isPassed(s, lesson.id)
                const current = lesson.id === next.id && !passed
                return (
                  <li key={lesson.id}>
                    <button type="button" disabled={!unlocked} onClick={() => go(`leccion/${lesson.id}`)} className={`flex w-full items-center gap-3 rounded-2xl border-2 bg-card p-4 text-left active:scale-[0.99] disabled:opacity-50 ${current ? 'border-accent' : 'border-line'}`}>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full ${passed ? 'bg-good text-white' : current ? 'bg-accent text-white' : 'bg-line text-mute'}`}>
                        <Icon name={passed ? 'check' : unlocked ? 'play' : 'lock'} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{lesson.title}</span>
                        <span className="text-sm text-mute">
                          {passed ? `Mejor: ${s.lessons[lesson.id].best}% · Repasar` : unlocked ? `${lesson.words.length} palabras · 5–10 min` : 'Completa la lección anterior'}
                        </span>
                      </span>
                      {unlocked && <Icon name="angle-right" className="text-mute" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
