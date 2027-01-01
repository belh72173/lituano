export interface Language {
  code: string
  /** nombre en español */
  name: string
  native: string
  /** etiqueta para voz y reconocimiento */
  speech: string
  /** letras que no están en un teclado español (en cirílico, el alfabeto entero) */
  keys: string
  cyrillic?: boolean
  /** mañana, tarde, noche */
  hello: [string, string, string]
  praise: string
  sample: string
  /** grafía → lectura aproximada en español, separadas por espacios */
  say: string
}

const CYR = 'а:a б:b в:v г:g д:d е:e ж:zh з:z и:i й:y к:k л:l м:m н:n о:o п:p р:r с:s т:t у:u ф:f х:j ц:ts ч:ch ш:sh '
const SOUTH = 'č:ch š:sh ž:zh c:ts j:y h:j '

export const LANGUAGES: Language[] = [
  { code: 'lt', name: 'Lituano', native: 'Lietuvių', speech: 'lt-LT', keys: 'ąčęėįšųūž', hello: ['Labas rytas', 'Laba diena', 'Labas vakaras'], praise: 'Puikiai', sample: 'Labas! Aš mokausi lietuvių kalbos.', say: '' },
  { code: 'lv', name: 'Letón', native: 'Latviešu', speech: 'lv-LV', keys: 'āčēģīķļņšūž', hello: ['Labrīt', 'Labdien', 'Labvakar'], praise: 'Lieliski', sample: 'Sveiki! Kā tev klājas?', say: 'ā:aa ē:ee ī:ii ū:uu č:ch ģ:gy ķ:ky ļ:ll ņ:ñ š:sh ž:zh c:ts j:y h:j' },
  { code: 'et', name: 'Estonio', native: 'Eesti', speech: 'et-EE', keys: 'äöõüšž', hello: ['Tere hommikust', 'Tere päevast', 'Tere õhtust'], praise: 'Väga hea', sample: 'Tere! Kuidas sul läheb?', say: 'ä:a ö:e õ:o ü:iu š:sh ž:zh j:y h:j' },
  { code: 'pl', name: 'Polaco', native: 'Polski', speech: 'pl-PL', keys: 'ąćęłńóśźż', hello: ['Dzień dobry', 'Dzień dobry', 'Dobry wieczór'], praise: 'Świetnie', sample: 'Cześć! Jak się masz?', say: 'ch:j cz:ch dż:dy dź:dy rz:zh sz:sh ą:on ć:ch ę:en ł:u ń:ñ ó:u ś:sh ź:zh ż:zh c:ts j:y w:v h:j y:i' },
  { code: 'cs', name: 'Checo', native: 'Čeština', speech: 'cs-CZ', keys: 'áčďéěíňóřšťúůýž', hello: ['Dobré ráno', 'Dobrý den', 'Dobrý večer'], praise: 'Výborně', sample: 'Ahoj! Jak se máš?', say: 'ch:j á:aa é:ee í:ii ó:oo ú:uu ů:uu ý:ii č:ch ď:dy ě:ye ň:ñ ř:rzh š:sh ť:ty ž:zh c:ts j:y h:j y:i' },
  { code: 'sk', name: 'Eslovaco', native: 'Slovenčina', speech: 'sk-SK', keys: 'áäčďéíĺľňóôŕšťúýž', hello: ['Dobré ráno', 'Dobrý deň', 'Dobrý večer'], praise: 'Výborne', sample: 'Ahoj! Ako sa máš?', say: 'ch:j dž:dy á:aa é:ee í:ii ó:oo ú:uu ý:ii ä:e ô:uo č:ch ď:dy ĺ:l ľ:ll ň:ñ ŕ:r š:sh ť:ty ž:zh c:ts j:y h:j y:i' },
  { code: 'hu', name: 'Húngaro', native: 'Magyar', speech: 'hu-HU', keys: 'áéíóöőúüű', hello: ['Jó reggelt', 'Jó napot', 'Jó estét'], praise: 'Nagyszerű', sample: 'Szia! Hogy vagy?', say: 'dzs:dy cs:ch gy:dy ly:y ny:ñ sz:s ty:ty zs:zh s:sh c:ts j:y h:j a:o á:a é:e í:i ó:o ö:e ő:ee ú:u ü:iu ű:iu' },
  { code: 'ro', name: 'Rumano', native: 'Română', speech: 'ro-RO', keys: 'ăâîșț', hello: ['Bună dimineața', 'Bună ziua', 'Bună seara'], praise: 'Foarte bine', sample: 'Salut! Ce mai faci?', say: 'che:ke chi:ki ghe:gue ghi:gui ce:che ci:chi ge:dye gi:dyi ă:a â:i î:i ș:sh ț:ts j:zh h:j' },
  { code: 'bg', name: 'Búlgaro', native: 'Български', speech: 'bg-BG', keys: 'абвгдежзийклмнопрстуфхцчшщъьюя', cyrillic: true, hello: ['Добро утро', 'Добър ден', 'Добър вечер'], praise: 'Чудесно', sample: 'Здравей! Как си?', say: CYR + 'щ:sht ъ:a ь: ю:yu я:ya' },
  { code: 'uk', name: 'Ucraniano', native: 'Українська', speech: 'uk-UA', keys: "абвгґдеєжзиіїйклмнопрстуфхцчшщьюя'", cyrillic: true, hello: ['Доброго ранку', 'Добрий день', 'Добрий вечір'], praise: 'Чудово', sample: 'Привіт! Як справи?', say: CYR + "г:j ґ:g є:ye і:i ї:yi щ:shch ь: ю:yu я:ya ':" },
  { code: 'ru', name: 'Ruso', native: 'Русский', speech: 'ru-RU', keys: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', cyrillic: true, hello: ['Доброе утро', 'Добрый день', 'Добрый вечер'], praise: 'Отлично', sample: 'Привет! Как дела?', say: CYR + 'ё:yo щ:sch ъ: ы:i ь: э:e ю:yu я:ya' },
  { code: 'be', name: 'Bielorruso', native: 'Беларуская', speech: 'be-BY', keys: 'абвгдеёжзійклмнопрстуўфхцчшыьэюя', cyrillic: true, hello: ['Добрай раніцы', 'Добры дзень', 'Добры вечар'], praise: 'Выдатна', sample: 'Прывітанне! Як справы?', say: CYR + 'г:j ё:yo і:i ў:u ы:i ь: э:e ю:yu я:ya' },
  { code: 'sr', name: 'Serbio', native: 'Српски', speech: 'sr-RS', keys: 'абвгдђежзијклљмнњопрстћуфхцчџш', cyrillic: true, hello: ['Добро јутро', 'Добар дан', 'Добро вече'], praise: 'Одлично', sample: 'Здраво! Како си?', say: CYR + 'ђ:dy ј:y љ:ll њ:ñ ћ:ch џ:dy' },
  { code: 'hr', name: 'Croata', native: 'Hrvatski', speech: 'hr-HR', keys: 'čćđšž', hello: ['Dobro jutro', 'Dobar dan', 'Dobra večer'], praise: 'Odlično', sample: 'Bok! Kako si?', say: 'dž:dy lj:ll nj:ñ ć:ch đ:dy ' + SOUTH },
  { code: 'bs', name: 'Bosnio', native: 'Bosanski', speech: 'bs-BA', keys: 'čćđšž', hello: ['Dobro jutro', 'Dobar dan', 'Dobro veče'], praise: 'Odlično', sample: 'Zdravo! Kako si?', say: 'dž:dy lj:ll nj:ñ ć:ch đ:dy ' + SOUTH },
  { code: 'sl', name: 'Esloveno', native: 'Slovenščina', speech: 'sl-SI', keys: 'čšž', hello: ['Dobro jutro', 'Dober dan', 'Dober večer'], praise: 'Odlično', sample: 'Živjo! Kako si?', say: SOUTH },
  { code: 'mk', name: 'Macedonio', native: 'Македонски', speech: 'mk-MK', keys: 'абвгдѓежзѕијклљмнњопрстќуфхцчџш', cyrillic: true, hello: ['Добро утро', 'Добар ден', 'Добра вечер'], praise: 'Одлично', sample: 'Здраво! Како си?', say: CYR + 'ѓ:gy ѕ:dz ј:y љ:ll њ:ñ ќ:ky џ:dy' },
  { code: 'sq', name: 'Albanés', native: 'Shqip', speech: 'sq-AL', keys: 'çë', hello: ['Mirëmëngjes', 'Mirëdita', 'Mirëmbrëma'], praise: 'Shkëlqyeshëm', sample: 'Përshëndetje! Si je?', say: 'dh:d gj:gy ll:l nj:ñ sh:sh th:z xh:dy zh:zh ç:ch ë:e q:ky x:dz c:ts j:y h:j y:iu' },
]

/** Idioma del curso abierto. Solo lo cambia `setCourse`. */
export let LANG = LANGUAGES[0]
export function setLanguage(code: string) {
  LANG = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0]
}
