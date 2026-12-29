const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[.,!?¿¡«»"'—–…;:-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const stripMarks = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '')

export interface Verdict {
  ok: boolean
  /** aviso o explicación breve del error */
  hint?: string
}

function variants(expected: string, lang: 'lt' | 'es', isWord: boolean): string[] {
  const parts = expected.split(isWord ? /[,/]/ : /\//).map(clean).filter(Boolean)
  const out = new Set(parts)
  for (const p of parts) {
    if (lang === 'es') out.add(p.replace(/^(el|la|los|las|un|una) /, ''))
    // El pronombre sujeto es opcional en los dos idiomas.
    out.add(p.replace(lang === 'lt' ? /^(aš|tu) / : /^(yo|tú) /, ''))
  }
  return [...out]
}

function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

export function checkAnswer(input: string, expected: string, lang: 'lt' | 'es', isWord = false): Verdict {
  let got = clean(input)
  const options = variants(expected, lang, isWord)
  if (lang === 'es') got = got.replace(/^(el|la|los|las|un|una) /, '')
  if (options.includes(got)) return { ok: true }

  const plain = stripMarks(got)
  if (options.some((o) => stripMarks(o) === plain)) {
    return { ok: true, hint: lang === 'lt' ? 'Correcto, pero ojo con las letras especiales (ą, č, ę, ė, į, š, ų, ū, ž).' : 'Correcto, pero revisa las tildes.' }
  }

  const best = options[0] ?? ''
  const a = got.split(' ')
  const b = best.split(' ')
  if (a.length > 1 && [...a].sort().join() === [...b].sort().join()) return { ok: false, hint: 'Usaste las palabras correctas, pero el orden esperado es otro.' }
  if (got && distance(plain, stripMarks(best)) === 1) return { ok: false, hint: 'Casi: hay una sola letra de diferencia. En lituano una letra puede cambiar el caso o la persona.' }
  if (lang === 'lt' && a.length === b.length && a.some((w, i) => w !== b[i]) && a.every((w, i) => w === b[i] || w.slice(0, 3) === b[i].slice(0, 3))) {
    return { ok: false, hint: 'La raíz es correcta pero la terminación no. La terminación indica el caso, el género o la persona.' }
  }
  return { ok: false }
}

export function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
