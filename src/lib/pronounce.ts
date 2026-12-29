// Pronunciación aproximada para hispanohablantes, derivada de la ortografía (no marca el acento tónico).
const MAP: Record<string, string> = {
  ą: 'aa', č: 'ch', ę: 'ee', ė: 'é', į: 'ii', y: 'ii', š: 'sh', ų: 'uu', ū: 'uu', ž: 'zh', c: 'ts', j: 'y', h: 'j',
}

export function pronounce(text: string): string {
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

export const PRONUNCIATION_KEY: [string, string][] = [
  ['sh', 'como en «show»'],
  ['zh', 'como la «ll» de Buenos Aires'],
  ['ch', 'como en «chico»'],
  ['ts', 'como en «tsunami»'],
  ['z', 'una «s» que zumba'],
  ['aa, ee, ii, uu', 'vocal larga'],
  ['é', '«e» cerrada y larga'],
]
