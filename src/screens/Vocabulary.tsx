import { useMemo, useState } from 'react'
import { Button, Card, Empty, Header, Icon, SectionTitle, SpeakButton } from '../components/ui.tsx'
import { CATEGORIES, WORD_BY_ID, WORDS } from '../data/course.ts'
import { LANG } from '../data/languages.ts'
import type { Word } from '../data/types.ts'
import { dayKey, parseDay } from '../lib/date.ts'
import { pronounce, pronunciationKey } from '../lib/pronounce.ts'
import { go } from '../lib/router.ts'
import { useVoice } from '../lib/speech.ts'
import { isDue, isMastered } from '../lib/srs.ts'
import { setState, useStore, type State } from '../lib/store.ts'
import { stripMarks } from '../lib/text.ts'

export const toggleFavorite = (id: string) =>
  setState((s) => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id] }))

export type DeckId = 'pendientes' | 'falladas' | 'favoritas' | 'aprendidas' | `cat-${number}`

export function deckWords(s: State, deck: string, today = dayKey()): Word[] {
  const known = (ids: string[]) => ids.map((id) => WORD_BY_ID.get(id)).filter((w): w is Word => Boolean(w))
  if (deck === 'pendientes') return known(Object.keys(s.cards).filter((id) => isDue(s.cards[id], today)).sort((a, b) => s.cards[a].due.localeCompare(s.cards[b].due)))
  if (deck === 'falladas') return known(Object.keys(s.cards).filter((id) => s.cards[id].weak))
  if (deck === 'favoritas') return known(s.favorites)
  if (deck === 'aprendidas') return known(Object.keys(s.cards))
  const category = CATEGORIES[Number(deck.replace('cat-', ''))]
  return WORDS.filter((w) => w.category === category)
}

const FILTERS = ['Todas', 'Favoritas', 'Aprendidas', 'Dominadas', 'Por aprender'] as const

export function Vocabulary() {
  const s = useStore()
  const hasVoice = useVoice()
  const today = dayKey()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Todas')
  const [category, setCategory] = useState(-1)
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(30)
  const [open, setOpen] = useState<Word>()

  const cards = Object.entries(s.cards).filter(([id]) => WORD_BY_ID.has(id)).map(([, c]) => c)
  const mastered = cards.filter(isMastered).length
  const counts = { due: deckWords(s, 'pendientes').length, weak: deckWords(s, 'falladas').length, fav: deckWords(s, 'favoritas').length, all: cards.length }

  const list = useMemo(() => {
    const q = stripMarks(query.trim().toLowerCase())
    return WORDS.filter((w) => {
      const card = s.cards[w.id]
      if (category >= 0 && w.category !== CATEGORIES[category]) return false
      if (filter === 'Favoritas' && !s.favorites.includes(w.id)) return false
      if (filter === 'Aprendidas' && !card) return false
      if (filter === 'Dominadas' && !(card && isMastered(card))) return false
      if (filter === 'Por aprender' && card) return false
      return !q || stripMarks(`${w.lt} ${w.es}`.toLowerCase()).includes(q)
    })
  }, [s.cards, s.favorites, filter, category, query])

  const decks = [
    { id: 'falladas', icon: 'exclamation', label: 'Falladas', n: counts.weak },
    { id: 'favoritas', icon: 'heart', label: 'Favoritas', n: counts.fav },
    { id: 'aprendidas', icon: 'book-alt', label: 'Aprendidas', n: counts.all },
  ]

  return (
    <div className="rise">
      <Header title="Vocabulario" subtitle="Repetición espaciada: lo difícil vuelve antes." />

      <section className="overflow-hidden rounded-3xl bg-pine text-white">
        <div className="juosta" />
        <div className="p-5">
          <p className="font-display text-4xl font-extrabold">{counts.due}</p>
          <p className="text-white/80">{counts.due === 1 ? 'tarjeta pendiente hoy' : 'tarjetas pendientes hoy'}</p>
          <Button className="mt-4" disabled={!counts.due} onClick={() => go('repaso/pendientes')}>{counts.due ? 'Repasar ahora' : cards.length ? '¡Al día!' : 'Completa una lección'}</Button>
        </div>
      </section>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {decks.map((d) => (
          <button key={d.id} type="button" disabled={!d.n} onClick={() => go(`repaso/${d.id}`)} className="rounded-2xl border border-line bg-card p-3 text-center active:scale-95 disabled:opacity-50">
            <Icon name={d.icon} className="text-xl text-accent" />
            <p className="mt-1 text-sm font-bold">{d.label}</p>
            <p className="text-xs text-mute">{d.n}</p>
          </button>
        ))}
      </div>

      <Card className="mt-3 grid grid-cols-3 text-center">
        {[
          [mastered, 'Dominadas'],
          [cards.length - mastered, 'En progreso'],
          [WORDS.length - cards.length, 'Pendientes'],
        ].map(([n, label]) => (
          <div key={label}>
            <p className="font-display text-2xl font-extrabold">{n}</p>
            <p className="text-xs text-mute">{label}</p>
          </div>
        ))}
      </Card>

      {!hasVoice && (
        <p className="mt-4 rounded-2xl bg-accent-soft p-4 text-sm">Este dispositivo no tiene voz en {LANG.name.toLowerCase()} instalada, así que no hay botones de audio. En Perfil → Audio tienes cómo activarla.</p>
      )}

      <SectionTitle aside={`${list.length} palabras`}>Diccionario</SectionTitle>
      <input value={query} onChange={(e) => { setQuery(e.target.value); setLimit(30) }} type="search" placeholder={`Buscar en ${LANG.name.toLowerCase()} o español`} aria-label="Buscar palabra" className="w-full rounded-2xl border-2 border-line bg-card px-4 py-3 outline-none focus:border-accent" />
      <select value={category} onChange={(e) => { setCategory(Number(e.target.value)); setLimit(30) }} aria-label="Categoría temática" className="mt-2 w-full rounded-2xl border-2 border-line bg-card px-4 py-3 font-semibold">
        <option value={-1}>Todas las categorías</option>
        {CATEGORIES.map((c, i) => (
          <option key={c} value={i}>{c}</option>
        ))}
      </select>
      {category >= 0 && (
        <Button variant="soft" className="mt-2" onClick={() => go(`repaso/cat-${category}`)}>Tarjetas de esta categoría</Button>
      )}
      <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => { setFilter(f); setLimit(30) }} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filter === f ? 'bg-accent text-white' : 'border border-line bg-card'}`}>{f}</button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {list.slice(0, limit).map((w) => (
          <div key={w.id} className="flex items-center gap-2 rounded-2xl border border-line bg-card py-2 pr-2 pl-4">
            <button type="button" className="min-w-0 flex-1 py-1 text-left" onClick={() => setOpen(w)}>
              <span className="block font-bold" lang="lt">{w.lt}</span>
              <span className="block truncate text-sm text-mute">{w.es}</span>
            </button>
            <SpeakButton text={w.lt} />
            <button type="button" aria-label={`Favorita: ${w.lt}`} aria-pressed={s.favorites.includes(w.id)} onClick={() => toggleFavorite(w.id)} className={`grid size-11 place-items-center text-xl ${s.favorites.includes(w.id) ? 'text-bad' : 'text-line'}`}>
              <Icon name="heart" />
            </button>
          </div>
        ))}
      </div>
      {!list.length && <Empty title="Nada por aquí" text="Prueba con otro filtro o búsqueda." />}
      {list.length > limit && <Button variant="ghost" className="mt-3" onClick={() => setLimit(limit + 40)}>Ver más</Button>}

      {open && (
        <div className="fixed inset-0 z-30 flex items-end bg-black/50" onClick={() => setOpen(undefined)} role="dialog" aria-modal="true" aria-label={open.lt}>
          <div className="rise mx-auto max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-4xl bg-card p-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-accent-ink">{open.category}</p>
                <p className="font-display text-3xl font-extrabold" lang="lt">{open.lt}</p>
                <p className="text-lg">{open.es}</p>
              </div>
              <SpeakButton text={open.lt} />
            </div>
            <p className="mt-4 rounded-2xl bg-accent-soft p-4"><span className="text-sm text-mute">Pronunciación aproximada</span><br /><b>«{pronounce(open.lt)}»</b></p>
            <p className="mt-3 font-bold" lang="lt">{open.exLt}</p>
            <p className="text-mute">{open.exEs}</p>
            {s.cards[open.id] && <p className="mt-3 text-sm text-mute">{isMastered(s.cards[open.id]) ? 'Dominada' : 'En progreso'} · próximo repaso: {parseDay(s.cards[open.id].due <= today ? today : s.cards[open.id].due).toLocaleDateString('es')}</p>}
            <details className="mt-3 text-sm text-mute">
              <summary className="cursor-pointer font-bold">Cómo leer la pronunciación</summary>
              <ul className="mt-2">{pronunciationKey().map(([k, v]) => <li key={k}><b>{k}</b>: {v}</li>)}</ul>
            </details>
            <Button variant="soft" className="mt-5" onClick={() => toggleFavorite(open.id)}><Icon name="heart" /> {s.favorites.includes(open.id) ? 'Quitar de favoritas' : 'Guardar en favoritas'}</Button>
            <Button variant="ghost" className="mt-3" onClick={() => setOpen(undefined)}>Cerrar</Button>
          </div>
        </div>
      )}
    </div>
  )
}
