import { useRef, useState, type ReactNode } from 'react'
import { AccountSettings } from '../components/AccountSettings.tsx'
import { Button, Card, Header, Icon, SectionTitle } from '../components/ui.tsx'
import { LANG } from '../data/languages.ts'
import { go } from '../lib/router.ts'
import { dayKey } from '../lib/date.ts'
import { ACCENTS, titleFor, xpLevel } from '../lib/game.ts'
import { isIOS, isStandalone, promptInstall, usePwa } from '../lib/pwa.ts'
import { speak, useVoice } from '../lib/speech.ts'
import { initialState, parseState, setState, useStore, type State } from '../lib/store.ts'

const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }))

function Options<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <fieldset className="border-0 p-0">
      <legend className="mb-2 font-bold">{label}</legend>
      <div className="flex gap-2">
        {options.map(([v, text]) => (
          <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={`flex-1 rounded-xl px-1 py-2.5 text-sm font-bold ${value === v ? 'bg-accent text-white' : 'bg-line/60'}`}>{text}</button>
        ))}
      </div>
    </fieldset>
  )
}

export function InstallHelp(): ReactNode {
  const { canInstall } = usePwa()
  if (isStandalone()) return <p className="flex items-center gap-2 font-semibold text-good"><Icon name="check-circle" /> Ya estás usando la app instalada.</p>
  if (canInstall) return <Button onClick={promptInstall}><Icon name="download" /> Instalar en este dispositivo</Button>
  return isIOS() ? (
    <ol className="list-decimal space-y-1 pl-5">
      <li>Abre esta página en <b>Safari</b>.</li>
      <li>Toca el botón <b>Compartir</b> (cuadrado con flecha).</li>
      <li>Elige <b>Añadir a pantalla de inicio</b>.</li>
    </ol>
  ) : (
    <ol className="list-decimal space-y-1 pl-5">
      <li>Abre esta página en <b>Chrome</b>.</li>
      <li>Toca el menú <b>⋮</b>.</li>
      <li>Elige <b>Instalar aplicación</b> o <b>Añadir a pantalla de inicio</b>.</li>
    </ol>
  )
}

export function Profile() {
  const s = useStore()
  const hasVoice = useVoice()
  const { offlineReady } = usePwa()
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const level = xpLevel(s.xp).level

  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `amberlingo-${dayKey()}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage('Copia descargada.')
  }

  async function importData(f?: File) {
    if (!f) return
    try {
      setState(parseState(await f.text()))
      setMessage('Progreso restaurado.')
    } catch {
      setMessage('No se pudo importar: el archivo no es una copia válida de Amberlingo.')
    }
  }

  return (
    <div className="rise">
      <Header title="Perfil" subtitle={`Nivel ${level} · ${titleFor(level)}`} />

      <Card className="flex flex-col gap-6">
        <label className="block">
          <span className="mb-2 block font-bold">Cómo te llamamos</span>
          <input value={s.name} maxLength={24} onChange={(e) => set({ name: e.target.value })} placeholder="¿Cómo te llamas?" className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 outline-none focus:border-accent" />
        </label>
      </Card>

      <SectionTitle>Idioma</SectionTitle>
      <Card>
        <Button variant="soft" onClick={() => go('idiomas')}><Icon name="globe" /> {LANG.name} · Cambiar</Button>
      </Card>

      <AccountSettings />

      <SectionTitle>Metas</SectionTitle>
      <Card className="flex flex-col gap-6">
        <Options label="Objetivo diario (XP)" value={s.dailyGoal} onChange={(dailyGoal) => set({ dailyGoal })} options={[[30, '30'], [50, '50'], [80, '80'], [120, '120']]} />
        <Options label="Objetivo semanal (días)" value={s.weeklyGoal} onChange={(weeklyGoal) => set({ weeklyGoal })} options={[[3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']]} />
        <Options label="Objetivo mensual (XP)" value={s.monthlyGoal} onChange={(monthlyGoal) => set({ monthlyGoal })} options={[[500, '500'], [1000, '1000'], [2000, '2000'], [3000, '3000']]} />
      </Card>

      <SectionTitle>Apariencia</SectionTitle>
      <Card className="flex flex-col gap-6">
        <Options label="Tema" value={s.theme} onChange={(theme) => set({ theme })} options={[['system', 'Sistema'], ['light', 'Claro'], ['dark', 'Oscuro']]} />
        <div>
          <p className="mb-2 font-bold">Color (se desbloquea al subir de nivel)</p>
          <div className="flex justify-between gap-2">
            {ACCENTS.map((a) => {
              const locked = level < a.level
              return (
                <button key={a.id} type="button" disabled={locked} aria-pressed={s.accent === a.id} aria-label={locked ? `${a.name}: nivel ${a.level}` : a.name} onClick={() => set({ accent: a.id })} className="flex flex-col items-center gap-1">
                  <span className={`grid size-11 place-items-center rounded-full text-white ${s.accent === a.id ? 'ring-4 ring-ink/30' : ''} ${locked ? 'opacity-35' : ''}`} style={{ background: a.color }}>
                    {locked ? <Icon name="lock" /> : s.accent === a.id ? <Icon name="check" /> : null}
                  </span>
                  <span className="text-[11px] text-mute">{locked ? `Nv. ${a.level}` : a.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Card>

      <SectionTitle>Audio</SectionTitle>
      <Card>
        {hasVoice ? (
          <>
            <label className="flex items-center justify-between gap-3 font-bold">
              Reproducir audio automáticamente
              <input type="checkbox" checked={s.autoAudio} onChange={(e) => set({ autoAudio: e.target.checked })} className="size-6 accent-[var(--accent)]" />
            </label>
            <Button variant="soft" className="mt-4" onClick={() => speak(LANG.sample)}><Icon name="volume" /> Probar la voz</Button>
          </>
        ) : (
          <>
            <p className="font-bold">No hay voz en {LANG.name.toLowerCase()} en este dispositivo</p>
            <p className="mt-1 text-sm text-mute">Mientras tanto verás la pronunciación escrita. En Android: Ajustes → Síntesis de voz → Servicios de voz de Google → Instalar datos de voz → {LANG.name}. Después reinicia la app. No todos los sistemas ofrecen voz en todos los idiomas.</p>
          </>
        )}
      </Card>

      <SectionTitle>Instalar la app</SectionTitle>
      <Card>
        <InstallHelp />
        <p className="mt-3 text-sm text-mute">{offlineReady ? 'Contenido descargado: funciona sin conexión.' : 'El modo sin conexión se activa al abrir la versión publicada por HTTPS.'}</p>
      </Card>

      <SectionTitle>Tus datos</SectionTitle>
      <Card>
        <p className="text-sm text-mute">El progreso de este perfil se guarda solo en este dispositivo. Haz una copia de vez en cuando.</p>
        <Button variant="soft" className="mt-4" onClick={exportData}><Icon name="download" /> Exportar progreso</Button>
        <Button variant="ghost" className="mt-3" onClick={() => file.current?.click()}><Icon name="upload" /> Importar copia</Button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => { importData(e.target.files?.[0]); e.target.value = '' }} />
        {message && <p className="mt-3 text-center text-sm font-semibold" role="status">{message}</p>}
        <Button variant="ghost" className="mt-3 !text-bad" onClick={() => setConfirming(true)}><Icon name="trash" /> Reiniciar progreso</Button>
      </Card>

      <p className="mt-6 text-center text-xs text-mute">Amberlingo · Iconos: <a className="underline" href="https://www.flaticon.com/uicons" target="_blank" rel="noreferrer">UIcons by Flaticon</a></p>

      {confirming && (
        <div className="fixed inset-0 z-30 flex items-end bg-black/50 p-4" role="alertdialog" aria-modal="true" aria-label="Reiniciar progreso">
          <Card className="pop mx-auto w-full max-w-md">
            <p className="font-display text-xl font-bold">¿Borrar todo tu progreso?</p>
            <p className="mt-1 text-mute">Se eliminan XP, rachas, lecciones, tarjetas y logros. No se puede deshacer.</p>
            <Button className="mt-4" variant="ghost" onClick={() => setConfirming(false)}>Cancelar</Button>
            <Button className="mt-3" variant="bad" onClick={() => {
              setState({ ...initialState(), onboarded: true, language: s.language, name: s.name, theme: s.theme })
              setConfirming(false)
              setMessage('Progreso reiniciado.')
            }}>Sí, borrar todo</Button>
          </Card>
        </div>
      )}
    </div>
  )
}
