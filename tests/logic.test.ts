import assert from 'node:assert/strict'
import { test } from 'node:test'
import { LESSONS, registerLanguage, setCourse, WORDS } from '../src/data/course.ts'
import { LANGUAGES } from '../src/data/languages.ts'
import { pronounce } from '../src/lib/pronounce.ts'
import { addDays, dayKey, weekOf } from '../src/lib/date.ts'
import { buildLesson, tokens } from '../src/lib/exercises.ts'
import { newCard, review } from '../src/lib/srs.ts'
import { bestStreak, currentStreak } from '../src/lib/streak.ts'
import { checkAnswer } from '../src/lib/text.ts'

test('fechas locales y cambios de mes/año', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(addDays('2026-03-01', -1), '2026-02-28')
  assert.equal(weekOf('2026-12-29')[0], '2026-12-28')
})

test('racha: sigue viva ayer, se rompe tras un hueco, récord', () => {
  const days = new Set(['2026-05-01', '2026-05-02', '2026-05-03', '2026-05-10', '2026-05-11'])
  assert.equal(currentStreak(days, '2026-05-11'), 2)
  assert.equal(currentStreak(days, '2026-05-12'), 2)
  assert.equal(currentStreak(days, '2026-05-13'), 0)
  assert.equal(bestStreak(days), 3)
})

test('SRS: los intervalos crecen y un fallo reinicia', () => {
  let card = newCard('2026-01-01')
  card = review(card, 2, card.due)
  const first = card.interval
  card = review(card, 2, card.due)
  card = review(card, 2, card.due)
  assert.ok(card.interval > first)
  assert.equal(review(card, 3, '2026-01-02').due, card.due, 'repasar antes de tiempo no infla')
  const failed = review(card, 0, card.due)
  assert.equal(failed.interval, 0)
  assert.ok(failed.weak)
})

test('corrección de respuestas', () => {
  assert.equal(checkAnswer('labas rytas', 'Labas rytas!', 'lt').ok, true)
  assert.match(checkAnswer('aciu', 'ačiū', 'lt', true).hint!, /letras especiales/)
  assert.equal(checkAnswer('hasta luego', 'adiós, hasta luego', 'es', true).ok, true)
  assert.equal(checkAnswer('esu iš Ispanijos', 'Aš esu iš Ispanijos.', 'lt').ok, true)
  assert.equal(checkAnswer('labas', 'ačiū', 'lt', true).ok, false)
})

test('todas las lecciones generan ejercicios resolubles, con y sin voz', () => {
  for (const lesson of LESSONS) {
    for (const voice of [true, false]) {
      const list = buildLesson(lesson, voice)
      assert.ok(list.length >= 13, `${lesson.id}: ${list.length} ejercicios`)
      for (const ex of list) {
        if (ex.kind === 'choice') {
          assert.ok(ex.options.includes(ex.answer), `${lesson.id} sin respuesta`)
          assert.equal(new Set(ex.options).size, ex.options.length, `${lesson.id} opciones repetidas: ${ex.options}`)
          assert.ok(ex.options.length >= 3, `${lesson.id} pocas opciones`)
        }
        if (ex.kind === 'order') for (const t of tokens(ex.answer)) assert.ok(ex.bank.includes(t), `${lesson.id} falta ficha ${t}`)
        if (ex.kind === 'type') assert.equal(checkAnswer(ex.answer.split(ex.isWord ? /[,/]/ : /\//)[0], ex.answer, ex.lang, ex.isWord).ok, true, `${lesson.id} ${ex.answer}`)
        if (ex.kind === 'match') {
          assert.equal(new Set(ex.pairs.map((p) => p[0])).size, ex.pairs.length)
          assert.equal(new Set(ex.pairs.map((p) => p[1])).size, ex.pairs.length)
        }
      }
    }
  }
})

test('los 18 idiomas tienen su curso completo y ejercicios resolubles', async () => {
  assert.equal(LANGUAGES.length, 18)
  for (const { code, cyrillic } of LANGUAGES.slice(1)) {
    registerLanguage(code, await import(`../src/data/langs/${code}.ts`))
    setCourse(code)
    assert.equal(LESSONS.length, 12, code)
    for (const lesson of LESSONS) {
      assert.equal(lesson.words.length, 8, `${lesson.id}: palabras`)
      assert.equal(lesson.phrases.length, 3, `${lesson.id}: frases`)
      assert.ok([...lesson.words, ...lesson.phrases].every((x) => x.lt && x.es), `${lesson.id}: huecos`)
      assert.equal(new Set(lesson.words.map((w) => w.lt)).size, 8, `${lesson.id}: palabra repetida`)
      for (let round = 0; round < 20; round++) {
        for (const ex of buildLesson(lesson, round % 2 === 0)) {
          if (ex.kind === 'choice') {
            assert.ok(ex.options.includes(ex.answer) && ex.options.length >= 3, `${lesson.id} ${ex.prompt}`)
            assert.equal(new Set(ex.options).size, ex.options.length, `${lesson.id} ${ex.options}`)
          }
          if (ex.kind === 'complete') assert.ok(ex.missing && !ex.missing.includes(' '), `${lesson.id} ${ex.answer}`)
          if (ex.kind === 'type') assert.ok(checkAnswer(ex.answer, ex.answer, ex.lang, ex.isWord).ok, `${lesson.id} ${ex.answer}`)
        }
      }
    }
    // Todo se puede escribir y, en cirílico, leer en letras latinas.
    if (cyrillic) for (const w of WORDS) assert.doesNotMatch(pronounce(w.lt), /\p{Script=Cyrillic}/u, `${code} ${w.lt}`)
  }
  setCourse('lt')
})
test('todas las letras cirílicas usadas están en el teclado', async () => {
  for (const l of LANGUAGES.filter((x) => x.cyrillic)) {
    const file = await import(`../src/data/langs/${l.code}.ts`)
    for (const ch of `${file.words} ${file.phrases}`.toLowerCase().match(/\p{Script=Cyrillic}/gu)!) assert.ok(l.keys.includes(ch), `${l.code}: falta ${ch}`)
  }
})
