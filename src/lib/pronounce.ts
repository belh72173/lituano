import { LANG } from '../data/languages.ts'
// Pronunciación aproximada para hispanohablantes, derivada de la ortografía (no marca el acento tónico).
const MAP: Record<string, string> = {
  ą: 'aa', č: 'ch', ę: 'ee', ė: 'é', į: 'ii', y: 'ii', š: 'sh', ų: 'uu', ū: 'uu', ž: 'zh', c: 'ts', j: 'y', h: 'j',
}

/** Reglas «grafía:lectura»; gana la grafía más larga y la última definición. */
function respell(text: string, say: string): string {
  const rules = new Map(say.split(' ').filter(Boolean).map((r) => r.split(':') as [string, string]))
  const s = text.toLowerCase()
  let out = ''
  for (let i = 0; i < s.length; ) {
    const size = [3, 2, 1].find((n) => i + n <= s.length && rules.has(s.slice(i, i + n)))
    out += size ? rules.get(s.slice(i, i + size)) : s[i]
    i += size ?? 1
  }
  return out
}

export function pronounce(text: string): string {
  if (LANG.code !== 'lt') return respell(text, LANG.say)
  const s = text.toLowerCase()
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2)
    if (two === 'dž') { out += 'dzh'; i++; continue }
    if (two === 'ch') { out += 'j'; i++; continue }
    const c = s[i]
    const next = s[i + 1] ?? ''
    // «i» tras č, š, ž, j y ante a/o/u solo suaviza: no suena.
    if (c === 'i' && 'čšžj'.includes(s[i - 1] || '-') && 'aąouųū'.includes(next || '-')) continue
    if (c === 'g' && 'eęėiįy'.includes(next || '-')) { out += 'gu'; continue }
    out += MAP[c] ?? c
  }
  return out
}

const KEY: [string, string][] = [
  ['sh', 'como en «show»'],
  ['zh', 'como la «ll» de Buenos Aires'],
  ['ch', 'como en «chico»'],
  ['ts', 'como en «tsunami»'],
  ['z', 'una «s» que zumba'],
  ['j', 'como en «jota»'],
  ['y', 'como en «yo»'],
]
export const pronunciationKey = (): [string, string][] => (LANG.code === 'lt' ? [...KEY.slice(0, 5), ['aa, ee, ii, uu', 'vocal larga'], ['é', '«e» cerrada y larga']] : KEY)
