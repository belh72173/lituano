// Ortografía de los cursos básicos. Requiere: npm i --no-save dictionary-<código> ...
import { existsSync } from 'node:fs'
import { LANGUAGES } from '../src/data/languages.ts'
import { makeSpeller } from './speller.ts'

for (const { code } of LANGUAGES.slice(1)) {
  if (!existsSync(new URL(`../node_modules/dictionary-${code}/index.dic`, import.meta.url))) {
    console.log(`${code}: SIN DICCIONARIO`)
    continue
  }
  const correct = makeSpeller(code)
  const file = await import(`../src/data/langs/${code}.ts`)
  const words = new Set<string>(`${file.words} ${file.phrases}`.match(/[\p{L}\p{M}'-]+/gu))
  const unknown = [...words].filter((w) => !correct(w) && !w.split('-').every(correct))
  console.log(`${code}: ${words.size} formas, sin reconocer: ${unknown.join(' ') || '—'}`)
}
