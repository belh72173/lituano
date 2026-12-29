import type { LevelSource } from './types.ts'

export const level2: LevelSource = {
  title: 'Principiante',
  code: 'A1',
  description: 'Verbos, sustantivos y los primeros casos.',
  modules: [
    {
      id: 'pronombres',
      title: 'Pronombres',
      icon: 'users',
      lessons: [
        {
          title: 'Yo, tú, nosotros',
          w: `
jis|él|Jis dirba.|Él trabaja.
ji|ella|Ji skaito.|Ella lee.
mes|nosotros|Mes namie.|Estamos en casa.
jūs|vosotros, usted|Ar jūs iš Ispanijos?|¿Es usted de España?
jie|ellos|Jie studentai.|Ellos son estudiantes.
jos|ellas|Jos gydytojos.|Ellas son médicas.
esame|somos, estamos|Mes esame draugai.|Somos amigos.
esate|sois, es usted|Kur jūs esate?|¿Dónde está usted?`,
          p: `
Mes esame draugai.|Somos amigos.
Jie yra iš Lietuvos.|Ellos son de Lituania.
Ar jūs esate gydytojas?|¿Es usted médico?
Ji mano sesuo.|Ella es mi hermana.`,
          n: [
            ['Būti completo', 'aš esu · tu esi · jis/ji yra · mes esame · jūs esate · jie/jos yra.'],
            ['El pronombre se puede omitir', 'Como en español: «Esu iš Ispanijos» es correcto, porque el verbo ya indica la persona.'],
          ],
          q: `
«Nosotros somos»|mes esame|mes esate|mes yra|1.ª plural: -me.
¿Cómo tratas de usted?|jūs|tu|jis|«jūs» sirve para «vosotros» y «usted».`,
        },
        {
          title: 'Posesivos y «a mí»',
          w: `
mūsų|nuestro|Mūsų namai.|Nuestro hogar.
jūsų|vuestro, su (de usted)|Koks jūsų vardas?|¿Cuál es su nombre?
jų|su (de ellos)|Jų šuo didelis.|Su perro es grande.
man|a mí, me|Man patinka kava.|Me gusta el café.
tau|a ti, te|Tau skambina.|Te llaman.
jam|a él, le|Jam šalta.|Él tiene frío.
jai|a ella, le|Jai patinka muzika.|A ella le gusta la música.
patinka|gusta|Man patinka Vilnius.|Me gusta Vilna.`,
          p: `
Man patinka kava.|Me gusta el café.|Igual que en español: lo que gusta es el sujeto.
Ar tau patinka Lietuva?|¿Te gusta Lituania?
Jai šalta.|Ella tiene frío.
Koks jūsų vardas?|¿Cómo se llama usted?`,
          n: [
            ['Posesivos invariables', 'mano, tavo, jo, jos, mūsų, jūsų, jų no cambian nunca. Además existe «savo» (el suyo propio): Jis myli savo šeimą.'],
            ['Dativo', 'man, tau, jam, jai, mums, jums, jiems, joms = «a mí, a ti, a él…».'],
          ],
          q: `
«Me gusta Lituania»|Man patinka Lietuva.|Aš patinku Lietuva.|Mano patinka Lietuvą.|Dativo + patinka + nominativo.
«Nuestro perro»|mūsų šuo|mes šuo|mums šuo|El posesivo es «mūsų».`,
        },
      ],
    },
    {
      id: 'verbos',
      title: 'Verbos básicos',
      icon: 'running',
      lessons: [
        {
          title: 'Acciones diarias',
          w: `
valgau|como (comer)|Aš valgau sriubą.|Como sopa.
geriu|bebo|Aš geriu vandenį.|Bebo agua.
dirbu|trabajo|Aš dirbu namie.|Trabajo en casa.
skaitau|leo|Aš skaitau knygą.|Leo un libro.
rašau|escribo|Aš rašau laišką.|Escribo una carta.
miegu|duermo|Aš gerai miegu.|Duermo bien.
einu|voy (a pie)|Aš einu namo.|Voy a casa.
važiuoju|voy (en vehículo)|Aš važiuoju į darbą.|Voy al trabajo.`,
          p: `
Ką tu darai?|¿Qué haces?
Aš skaitau knygą.|Leo un libro.
Ji geria arbatą.|Ella bebe té.
Mes einame namo.|Vamos a casa.
Jie dirba mieste.|Ellos trabajan en la ciudad.`,
          n: [
            ['Terminaciones del presente', 'yo -u, tú -i, él -a/-i/-o, nosotros -me, vosotros -te. La 3.ª persona es igual en singular y plural.'],
            ['Dos verbos para «ir»', '«eiti» es ir a pie; «važiuoti», ir en vehículo. ¡No son intercambiables!'],
          ],
          q: `
Vas a Kaunas en autobús. ¿Qué dices?|Važiuoju į Kauną.|Einu į Kauną.|Miegu į Kauną.|En vehículo: važiuoti.
«Él lee»|jis skaito|jis skaitau|jis skaitai|3.ª persona de skaityti: skaito.`,
        },
        {
          title: 'Querer, poder y saber',
          w: `
noriu|quiero|Noriu miego.|Tengo ganas de dormir.
galiu|puedo|Ar galiu įeiti?|¿Puedo entrar?
žinau|sé|Aš nežinau.|No sé.
turiu|tengo|Turiu klausimą.|Tengo una pregunta.
mėgstu|me gusta (soy aficionado)|Mėgstu skaityti.|Me gusta leer.
myliu|amo, quiero|Aš tave myliu.|Te quiero.
matau|veo|Matau jūrą.|Veo el mar.
mokausi|aprendo|Mokausi kiekvieną dieną.|Aprendo cada día.`,
          p: `
Aš noriu mokytis.|Quiero aprender.
Ar galite man padėti?|¿Puede ayudarme?
Aš nežinau.|No lo sé.
Aš tave myliu.|Te quiero.
Turiu klausimą.|Tengo una pregunta.`,
          n: [
            ['Infinitivo en -ti', 'El infinitivo termina en -ti (skaityti, eiti). Tras noriu, galiu o mėgstu va en infinitivo: noriu valgyti.'],
            ['Reflexivos', 'El «-si» marca reflexividad: mokytis (aprender), aš mokausi, tu mokaisi, jis mokosi.'],
          ],
          q: `
«Quiero comer»|Noriu valgyti.|Noriu valgau.|Noriu valgo.|Tras «noriu», infinitivo.
«¿Puedo entrar?»|Ar galiu įeiti?|Ar žinau įeiti?|Ar turiu įeiti?|«galiu» = puedo.`,
        },
      ],
    },
    {
      id: 'sustantivos',
      title: 'Sustantivos',
      icon: 'cube',
      lessons: [
        {
          title: 'En casa',
          w: `
namas|casa (edificio)|Senas namas.|Casa antigua.
kambarys|habitación|Šviesus kambarys.|Habitación luminosa.
stalas|mesa|Knyga ant stalo.|El libro está sobre la mesa.
kėdė|silla|Patogi kėdė.|Silla cómoda.
langas|ventana|Atidaryk langą.|Abre la ventana.
durys|puerta|Durys atidarytos.|La puerta está abierta.
lova|cama|Minkšta lova.|Cama blanda.
virtuvė|cocina|Mama virtuvėje.|Mamá está en la cocina.`,
          p: `
Knyga yra ant stalo.|El libro está sobre la mesa.|«ant» + genitivo.
Mama virtuvėje.|Mamá está en la cocina.
Atidaryk langą, prašau.|Abre la ventana, por favor.
Mano kambarys mažas.|Mi habitación es pequeña.`,
          n: [
            ['Plurales', '-as → -ai (namas → namai), -a → -os (lova → lovos), -ė → -ės (kėdė → kėdės).'],
            ['Solo plural', '«durys» (puerta) siempre va en plural, como «gafas» en español.'],
          ],
          q: `
Plural de «stalas»|stalai|stalos|stalės|-as → -ai.
Plural de «kėdė»|kėdės|kėdai|kėdos|-ė → -ės.`,
        },
        {
          title: 'En la ciudad',
          w: `
miestas|ciudad|Didelis miestas.|Ciudad grande.
gatvė|calle|Siaura gatvė.|Calle estrecha.
mokykla|escuela|Nauja mokykla.|Escuela nueva.
darbas|trabajo|Įdomus darbas.|Trabajo interesante.
draugas|amigo|Geras draugas.|Buen amigo.
draugė|amiga|Mano draugė Rasa.|Mi amiga Rasa.
katė|gato|Katė miega.|El gato duerme.
telefonas|teléfono|Kur mano telefonas?|¿Dónde está mi teléfono?`,
          p: `
Vilnius yra gražus miestas.|Vilna es una ciudad bonita.
Mano draugas dirba mokykloje.|Mi amigo trabaja en una escuela.
Kur mano telefonas?|¿Dónde está mi teléfono?
Šioje gatvėje yra kavinė.|En esta calle hay un café.`,
          n: [
            ['Locativo: «en»', 'Sin preposición: miestas → mieste, gatvė → gatvėje, mokykla → mokykloje, Vilnius → Vilniuje.'],
          ],
          q: `
«En la escuela»|mokykloje|į mokykla|mokyklos|Locativo femenino en -oje.
«En la ciudad»|mieste|miestas|miestui|miestas → mieste.`,
        },
      ],
    },
    {
      id: 'generos',
      title: 'Géneros',
      icon: 'transgender',
      lessons: [
        {
          title: 'Masculino o femenino',
          w: `
mokytojas|profesor|Jis mokytojas.|Él es profesor.
mokytoja|profesora|Ji mokytoja.|Ella es profesora.
gydytojas|médico|Geras gydytojas.|Buen médico.
gydytoja|médica|Jauna gydytoja.|Médica joven.
akis|ojo|Mėlyna akis.|Ojo azul.
pilis|castillo|Sena pilis.|Castillo antiguo.
dantis|diente|Baltas dantis.|Diente blanco.
upė|río|Plati upė.|Río ancho.`,
          p: `
Mano mama yra gydytoja.|Mi madre es médica.
Trakų pilis labai graži.|El castillo de Trakai es muy bonito.
Neris yra upė.|El Neris es un río.
Jo akys mėlynos.|Sus ojos son azules.`,
          n: [
            ['La pista está en el final', 'Masculino: -as, -is, -ys, -us. Femenino: -a, -ė.'],
            ['Las excepciones', 'Algunas en -is son femeninas (akis, pilis, naktis, stotis) y otras masculinas (dantis, brolis). Apréndelas con un adjetivo: sena pilis, baltas dantis.'],
          ],
          q: `
¿Qué género tiene «pilis»?|femenino|masculino|neutro|Se dice «sena pilis».
¿Cuál es femenino?|gėlė|namas|sūnus|-ė es terminación femenina.`,
        },
        {
          title: 'Adjetivos que concuerdan',
          w: `
geras|bueno|Geras filmas.|Buena película.
gražus|bonito|Graži diena.|Bonito día.
didelis|grande|Didelis namas.|Casa grande.
mažas|pequeño|Maža katė.|Gato pequeño.
naujas|nuevo|Naujas telefonas.|Teléfono nuevo.
senas|viejo|Senas miestas.|Ciudad antigua.
jaunas|joven|Jaunas vyras.|Hombre joven.
linksmas|alegre|Linksma daina.|Canción alegre.`,
          p: `
Tai graži diena.|Es un día bonito.
Mūsų namas didelis.|Nuestra casa es grande.
Jos suknelė nauja.|Su vestido es nuevo.
Vilniaus senamiestis labai gražus.|El casco antiguo de Vilna es muy bonito.`,
          n: [
            ['Tres modelos', 'geras/gera · gražus/graži · didelis/didelė.'],
          ],
          q: `
Femenino de «gražus»|graži|graža|gražė|-us → -i.
Femenino de «didelis»|didelė|didelia|didela|-is → -ė.`,
        },
      ],
    },
    {
      id: 'casos-basicos',
      title: 'Casos gramaticales básicos',
      icon: 'layers',
      lessons: [
        {
          title: 'Nominativo y acusativo',
          w: `
knyga|libro|Įdomi knyga.|Libro interesante.
laiškas|carta|Ilgas laiškas.|Carta larga.
laikraštis|periódico|Šiandienos laikraštis.|El periódico de hoy.
obelis|manzano|Sena obelis.|Manzano viejo.
perku|compro|Perku duoną.|Compro pan.
ieškau|busco|Ieškau darbo.|Busco trabajo.
laukiu|espero|Laukiu autobuso.|Espero el autobús.`,
          p: `
Knyga įdomi.|El libro es interesante.|Sujeto → nominativo.
Aš skaitau knygą.|Leo el libro.|Objeto directo → acusativo.
Ji rašo laišką.|Ella escribe una carta.
Aš matau šunį.|Veo un perro.|šuo → šunį.
Mes perkame duoną.|Compramos pan.`,
          n: [
            ['Qué es un caso', 'La terminación indica la función en la frase. Por eso el orden de palabras es muy libre: «Šunį matau» y «Matau šunį» dicen lo mismo.'],
            ['Acusativo singular', '-as → -ą, -is → -į, -us → -ų, -a → -ą, -ė → -ę.'],
            ['Cuidado', 'Algunos verbos piden genitivo, no acusativo: laukti (esperar) e ieškoti (buscar).'],
          ],
          q: `
«Veo a la gata» (katė)|Matau katę.|Matau katė.|Matau katės.|-ė → -ę.
«Espero el autobús»|Laukiu autobuso.|Laukiu autobusą.|Laukiu autobusas.|«laukti» rige genitivo.`,
        },
        {
          title: 'Genitivo: posesión y ausencia',
          w: `
automobilis|coche|Tomo automobilis.|El coche de Tomas.
raktas|llave|Namo raktas.|La llave de casa.
butas|piso, apartamento|Draugo butas.|El piso del amigo.
cukrus|azúcar|Kava be cukraus.|Café sin azúcar.
pinigai|dinero|Neturiu pinigų.|No tengo dinero.
be|sin|Arbata be cukraus.|Té sin azúcar.
nėra|no hay|Nėra duonos.|No hay pan.`,
          p: `
Tai Jono namas.|Es la casa de Jonas.|El poseedor va delante, en genitivo.
Aš neturiu brolio.|No tengo hermano.
Šaldytuve nėra pieno.|No hay leche en la nevera.
Kavą be cukraus, prašom.|Un café sin azúcar, por favor.`,
          n: [
            ['Genitivo singular', '-as → -o, -is → -io, -us → -aus, -a → -os, -ė → -ės, sesuo → sesers.'],
            ['Cuándo se usa', 'Posesión («de»), tras negación, con «be», «iš», «nuo», «iki», «prie», «ant», y para «no hay».'],
          ],
          q: `
«El perro de Rasa»|Rasos šuo|šuo Rasa|Rasą šuo|Genitivo de Rasa: Rasos, delante.
«No hay café»|Nėra kavos.|Nėra kava.|Ne yra kavą.|«nėra» + genitivo.`,
        },
      ],
    },
    {
      id: 'construccion',
      title: 'Construcción de frases',
      icon: 'puzzle-alt',
      lessons: [
        {
          title: 'Cuándo y dónde',
          w: `
ryte|por la mañana|Ryte geriu kavą.|Por la mañana bebo café.
vakare|por la noche|Vakare skaitau.|Por la noche leo.
namie|en casa|Šiandien esu namie.|Hoy estoy en casa.
namo|a casa|Einu namo.|Voy a casa.
kartu|juntos|Valgome kartu.|Comemos juntos.
dažnai|a menudo|Dažnai vaikštau.|Paseo a menudo.
kartais|a veces|Kartais gaminu.|A veces cocino.
visada|siempre|Visada laiku.|Siempre a tiempo.`,
          p: `
Ryte aš geriu kavą.|Por la mañana bebo café.
Vakare mes skaitome knygas.|Por la noche leemos libros.
Ji dirba mokykloje.|Ella trabaja en una escuela.
Mano draugas gyvena dideliame name.|Mi amigo vive en una casa grande.|El adjetivo también va en locativo.
Aš visada einu namo pėsčiomis.|Siempre vuelvo a casa a pie.`,
          n: [
            ['Orden flexible', 'El orden neutro es sujeto-verbo-objeto, pero puedes mover palabras para enfatizar; lo nuevo o importante suele ir al final.'],
          ],
          q: `
«Voy a casa»|Einu namo.|Einu namie.|Einu namas.|«namo» indica dirección; «namie», ubicación.`,
        },
        {
          title: 'Unir ideas',
          w: `
ir|y|Aš ir tu.|Tú y yo.
bet|pero|Noriu, bet negaliu.|Quiero, pero no puedo.
arba|o|Kava arba arbata?|¿Café o té?
nes|porque|Einu, nes vėlu.|Me voy porque es tarde.
todėl|por eso|Lyja, todėl lieku.|Llueve, por eso me quedo.
kad|que|Žinau, kad tu čia.|Sé que estás aquí.
taip pat|también|Aš taip pat.|Yo también.`,
          p: `
Noriu, bet negaliu.|Quiero, pero no puedo.
Kava ar arbata?|¿Café o té?|En preguntas, «o» se dice «ar».
Aš mokausi, nes man įdomu.|Estudio porque me interesa.
Manau, kad taip.|Creo que sí.`,
          n: [
            ['La coma', 'Antes de «bet», «nes», «kad» y «todėl» se escribe coma.'],
          ],
          q: `
«porque»|nes|bet|todėl|«nes» = porque; «todėl» = por eso.`,
        },
      ],
    },
    {
      id: 'preguntas',
      title: 'Preguntas y respuestas',
      icon: 'interrogation',
      lessons: [
        {
          title: 'Palabras para preguntar',
          w: `
kas|quién, qué|Kas čia?|¿Quién es?
kada|cuándo|Kada grįši?|¿Cuándo volverás?
kodėl|por qué|Kodėl verki?|¿Por qué lloras?
kaip|cómo|Kaip gyveni?|¿Qué tal te va la vida?
koks|qué clase de, cómo (masc.)|Koks oras?|¿Qué tiempo hace?
kuris|cuál|Kuris autobusas?|¿Qué autobús?
ar|¿acaso? (preguntas sí/no)|Ar tu namie?|¿Estás en casa?`,
          p: `
Kas tai yra?|¿Qué es esto?
Kada tu grįši?|¿Cuándo volverás?
Kodėl tu mokaisi lietuvių kalbos?|¿Por qué estudias lituano?
Kur tu gyveni?|¿Dónde vives?
Kaip tai pasakyti lietuviškai?|¿Cómo se dice esto en lituano?`,
          n: [
            ['Kas → ką, ko, kam', 'El interrogativo también se declina: ką (acusativo: Ką darai?), ko (genitivo: Ko nori?), kam (dativo: Kam skambini?).'],
          ],
          q: `
«¿Qué haces?»|Ką darai?|Kas darai?|Ko darai?|El objeto va en acusativo: ką.
«¿Cuándo?»|Kada?|Kodėl?|Kaip?|kada = cuándo, kodėl = por qué.`,
        },
        {
          title: 'Responder con naturalidad',
          w: `
tikrai|de verdad, seguro|Tikrai gerai.|De verdad bueno.
nieko|nada|Nieko naujo.|Nada nuevo.
niekada|nunca|Niekada nebuvau.|Nunca he estado.
kažkas|alguien|Kažkas skambina.|Alguien llama.
viskas|todo|Viskas aišku.|Todo claro.
aišku|claro, está claro|Man aišku.|Lo tengo claro.
deja|por desgracia|Deja, negaliu.|Por desgracia, no puedo.`,
          p: `
Kas naujo?|¿Qué hay de nuevo?
Nieko naujo.|Nada nuevo.
Aš niekada nebuvau Lietuvoje.|Nunca he estado en Lituania.|Doble negación, como en español.
Ar tikrai?|¿En serio?
Deja, šiandien negaliu.|Lo siento, hoy no puedo.`,
          n: [
            ['Responder sí/no', 'A menudo se repite el verbo: Ar turi laiko? — Turiu. / Neturiu.'],
          ],
          q: `
Responde «sí» a «Ar turi laiko?»|Turiu.|Esu.|Žinau.|Se repite el verbo de la pregunta.`,
        },
      ],
    },
  ],
}
