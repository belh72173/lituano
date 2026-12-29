// Verificador mínimo para el diccionario Hunspell lituano (nspell es inviable con este diccionario).
import { readFileSync } from 'node:fs'

const read = (file: string) => readFileSync(new URL(`../node_modules/dictionary-lt/${file}`, import.meta.url), 'utf8').split(/\r?\n/)

interface Rule { flag: string; strip: string; add: string; cond: RegExp }
const suffixes = new Map<string, Rule[]>()
const prefixes: Rule[] = []

for (const line of read('index.aff')) {
  const [type, flag, strip, rawAdd, cond] = line.trim().split(/\s+/)
  if ((type !== 'SFX' && type !== 'PFX') || cond === undefined) continue
  const add = rawAdd.split('/')[0].replace(/^0$/, '')
  const rule = { flag, strip: strip === '0' ? '' : strip, add, cond: new RegExp(type === 'SFX' ? `${cond}$` : `^${cond}`) }
  if (type === 'PFX') prefixes.push(rule)
  else (suffixes.get(add) ?? suffixes.set(add, []).get(add)!).push(rule)
}

const words = new Map<string, string>()
for (const line of read('index.dic').slice(1)) {
  const [word, flags = ''] = line.split(/\s/)[0].split('/')
  words.set(word, (words.get(word) ?? '') + flags)
}

function stem(token: string, needFlag?: string): boolean {
  const own = words.get(token)
  if (own !== undefined && (!needFlag || own.includes(needFlag))) return true
  for (let i = 0; i <= token.length; i++) {
    for (const r of suffixes.get(token.slice(i)) ?? []) {
      const base = token.slice(0, i) + r.strip
      const flags = words.get(base)
      if (flags?.includes(r.flag) && r.cond.test(base) && (!needFlag || flags.includes(needFlag))) return true
    }
  }
  return false
}

export function correct(token: string): boolean {
  return [token, token.toLowerCase()].some(
    (t) => stem(t) || prefixes.some((p) => t.startsWith(p.add) && stem(p.strip + t.slice(p.add.length), p.flag)),
  )
}
