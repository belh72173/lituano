// Comprueba la estructura del curso y revisa la ortografía lituana con un diccionario Hunspell.
import { LESSONS, LEVELS, WORDS } from '../src/data/course.ts'
import { makeSpeller } from './speller.ts'

const correct = makeSpeller('lt')

const problems: string[] = []
const unknown = new Map<string, string>()

function checkText(text: string, where: string) {
  for (const token of text.match(/\p{L}+/gu) ?? []) {
    if (!correct(token)) unknown.set(token, where)
  }
}

for (const lesson of LESSONS) {
  if (lesson.words.length < 6) problems.push(`${lesson.id}: menos de 6 palabras`)
  if (lesson.phrases.length < 3) problems.push(`${lesson.id}: menos de 3 frases`)
  for (const w of lesson.words) {
    if (!w.lt || !w.es || !w.exLt || !w.exEs) problems.push(`${lesson.id}: palabra incompleta ${w.lt}`)
    checkText(`${w.lt} ${w.exLt}`, lesson.id)
  }
  for (const p of lesson.phrases) {
    if (!p.lt || !p.es) problems.push(`${lesson.id}: frase incompleta ${p.lt}`)
    checkText(p.lt, lesson.id)
  }
  for (const q of lesson.questions) {
    if (!q.correct || q.wrong.some((x) => !x) || !q.explanation) problems.push(`${lesson.id}: pregunta incompleta ${q.prompt}`)
    if (q.audio) checkText(q.audio, lesson.id)
  }
  if (lesson.text) checkText(lesson.text.lt, lesson.id)
}

console.log(`niveles=${LEVELS.length} módulos=${LEVELS.reduce((n, l) => n + l.modules.length, 0)} lecciones=${LESSONS.length} palabras=${WORDS.length}`)
console.log('problemas de estructura:', problems.length ? problems : 'ninguno')
console.log('no reconocidas por el diccionario:', unknown.size)
for (const [token, where] of unknown) console.log(`  ${token}  (${where})`)
if (problems.length) process.exit(1)
