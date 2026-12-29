import type { LevelSource } from './types.ts'

export const level1: LevelSource = {
  title: 'Principiante absoluto',
  code: 'A0',
  description: 'Sonidos, saludos y tus primeras frases.',
  modules: [
    {
      id: 'alfabeto',
      title: 'Alfabeto y pronunciación',
      icon: 'text',
      lessons: [
        {
          title: 'Las letras especiales',
          w: `
žuvis|pez|Žuvis plaukia.|El pez nada.
šuo|perro|Šuo bėga.|El perro corre.
čia|aquí|Aš čia.|Estoy aquí.
ąžuolas|roble|Ąžuolas didelis.|El roble es grande.
eglė|abeto|Eglė žalia.|El abeto es verde.
ūkis|granja|Ūkis mažas.|La granja es pequeña.
žolė|hierba|Žolė žalia.|La hierba es verde.`,
          p: `
Čia mano šuo.|Este es mi perro.|«Čia» señala algo cercano: «aquí está», «este es».
Šuo čia.|El perro está aquí.
Žolė žalia.|La hierba es verde.|En presente, el verbo «ser» suele omitirse.`,
          n: [
            ['32 letras', 'El alfabeto lituano tiene 32 letras. No usa q, w ni x, y añade ą, č, ę, ė, į, š, ų, ū y ž.'],
            ['Las consonantes con «caron»', 'č suena como la «ch» de «chico». š es como «sh» en «show». ž es como la «ll» o «y» de Buenos Aires (un zumbido). Ojo: c sola suena «ts».'],
            ['Vocales largas', 'ą, ę, į, ų, ū, y y o se pronuncian largas. Antiguamente ą, ę, į, ų eran nasales; hoy no. ė es una «e» cerrada y larga; e es abierta, casi entre «e» y «a».'],
          ],
          q: `
¿Cómo suena la letra «š»?|Como «sh» en «show»|Como «s» en «sol»|Como «ch» en «chico»|š es la «sh» inglesa.
¿Cómo suena la letra «c» en lituano?|«ts», como en «tsunami»|Como «k» siempre|Como «z» española|La c lituana siempre suena «ts».
¿Cuál de estas letras NO existe en lituano?|w|ž|y|Lituano no usa q, w ni x.`,
        },
        {
          title: 'Sonidos y diptongos',
          w: `
duona|pan|Duona skani.|El pan está rico.
pienas|leche|Pienas baltas.|La leche es blanca.
saulė|sol|Saulė šviečia.|El sol brilla.
laikas|tiempo (horas, duración)|Aš turiu laiko.|Tengo tiempo.
lietus|lluvia|Lietus šaltas.|La lluvia es fría.
jūra|mar|Jūra graži.|El mar es bonito.
miškas|bosque|Miškas žalias.|El bosque es verde.`,
          p: `
Saulė šviečia.|El sol brilla.
Jūra graži.|El mar es bonito.|No hay artículos: «jūra» puede ser «el mar» o «un mar».
Duona ir pienas.|Pan y leche.|«ir» significa «y».`,
          n: [
            ['Diptongos', '«uo» suena como «ua/uo» seguido (duona), «ie» como «ie/ia» (pienas), «ai» y «au» como en español, «ei» como en «rey».'],
            ['Sin artículos', 'En lituano no existen «el», «la», «un» ni «una». El contexto lo aclara todo.'],
            ['El acento', 'El acento lituano es libre y móvil: cambia de sílaba según la palabra y su forma, y no se escribe. Escucha mucho y no te preocupes al principio.'],
          ],
          q: `
¿Cómo se dice «el sol» en lituano?|saulė|jis saulė|la saulė|No hay artículos: basta con «saulė».
La letra «y» lituana suena como…|una «i» larga|la «y» de «yo»|una «u» francesa|Para el sonido de «yo», el lituano usa j.`,
        },
      ],
    },
    {
      id: 'saludos',
      title: 'Saludos y despedidas',
      icon: 'hand-wave',
      lessons: [
        {
          title: 'Hola y buenos días',
          w: `
labas|hola|Labas, Jonai!|¡Hola, Jonas!
sveiki|hola (formal o a varios)|Sveiki, kaip sekasi?|Hola, ¿qué tal?
rytas|mañana (parte del día)|Labas rytas, mama!|¡Buenos días, mamá!
diena|día|Laba diena, ponia.|Buenos días, señora.
vakaras|noche (al atardecer)|Labas vakaras visiems!|¡Buenas noches a todos!
taip|sí|Taip, ačiū.|Sí, gracias.
ne|no|Ne, ačiū.|No, gracias.`,
          p: `
Labas rytas!|¡Buenos días!|Hasta mediodía aprox.
Laba diena!|¡Buenas tardes!|El saludo formal durante el día.
Labas vakaras!|¡Buenas noches! (al llegar)
Sveiki atvykę!|¡Bienvenidos!`,
          n: [
            ['Formal e informal', '«Labas» es para amigos. Con desconocidos usa «Laba diena» o «Sveiki». También oirás «Labą dieną», «Labą rytą»: es la misma fórmula en acusativo.'],
          ],
          q: `
Entras en una oficina a las 15:00. ¿Qué dices?|Laba diena!|Labos nakties!|Iki!|«Laba diena» es el saludo formal de día.`,
        },
        {
          title: 'Adiós y gracias',
          w: `
iki|adiós, hasta luego|Iki, Tomai!|¡Adiós, Tomas!
ačiū|gracias|Labai ačiū!|¡Muchas gracias!
prašom|de nada / por favor|Kavos, prašom.|Café, por favor.
atsiprašau|perdón, disculpe|Atsiprašau, kur stotis?|Perdón, ¿dónde está la estación?
naktis|noche|Naktis tyli.|La noche es silenciosa.
rytoj|mañana (día siguiente)|Iki rytoj!|¡Hasta mañana!
sėkmės|¡suerte!|Sėkmės darbe!|¡Suerte en el trabajo!`,
          p: `
Labos nakties!|¡Buenas noches! (al acostarse)
Iki pasimatymo!|¡Hasta la vista!
Iki rytojaus!|¡Hasta mañana!
Viso gero!|¡Adiós! ¡Que vaya bien!|Despedida educada.
Labai ačiū!|¡Muchas gracias!`,
          n: [
            ['Gracias y respuesta', 'A «ačiū» se responde «prašom» o «nėra už ką» (no hay de qué).'],
          ],
          q: `
¿Qué dices antes de irte a dormir?|Labos nakties|Labas vakaras|Laba diena|«Labas vakaras» es para saludar al llegar; «labos nakties» para despedirse.
Alguien te dice «ačiū». ¿Qué respondes?|Prašom|Atsiprašau|Labas|«Prašom» equivale a «de nada».`,
        },
      ],
    },
    {
      id: 'presentaciones',
      title: 'Presentaciones',
      icon: 'id-badge',
      lessons: [
        {
          title: '¿Cómo te llamas?',
          w: `
aš|yo|Aš esu Marija.|Yo soy María.
tu|tú|Tu esi Jonas.|Tú eres Jonas.
vardas|nombre|Mano vardas Ana.|Mi nombre es Ana.
esu|soy, estoy|Aš esu studentas.|Soy estudiante.
esi|eres, estás|Ar tu esi iš Vilniaus?|¿Eres de Vilna?
mano|mi|Mano namas čia.|Mi casa está aquí.
tavo|tu (posesivo)|Koks tavo vardas?|¿Cuál es tu nombre?`,
          p: `
Koks tavo vardas?|¿Cómo te llamas?|Literalmente: «¿Cuál (es) tu nombre?».
Mano vardas Ana.|Me llamo Ana.
Malonu susipažinti.|Encantado de conocerte.
O tu?|¿Y tú?
Aš esu studentas.|Soy estudiante.|Si eres mujer: «studentė».`,
          n: [
            ['El verbo «būti» (ser/estar)', 'aš esu, tu esi, jis/ji yra. Un solo verbo para «ser» y «estar». En 3.ª persona, «yra» a menudo se omite.'],
          ],
          q: `
Completa: «Aš ___ Ana.»|esu|esi|yra|Con «aš» (yo) se usa «esu».
Completa: «Tu ___ studentas.»|esi|esu|esame|Con «tu» se usa «esi».`,
        },
        {
          title: '¿De dónde eres?',
          w: `
Lietuva|Lituania|Lietuva graži.|Lituania es bonita.
Ispanija|España|Ispanija šilta.|España es cálida.
ispanas|español (hombre)|Jis ispanas.|Él es español.
ispanė|española|Ji ispanė.|Ella es española.
lietuvis|lituano (hombre)|Tomas yra lietuvis.|Tomas es lituano.
gyvenu|vivo|Aš gyvenu Vilniuje.|Vivo en Vilna.
kalbu|hablo|Aš kalbu ispaniškai.|Hablo español.`,
          p: `
Iš kur tu?|¿De dónde eres?
Aš esu iš Ispanijos.|Soy de España.|«iš» + genitivo: Ispanija → Ispanijos.
Aš gyvenu Vilniuje.|Vivo en Vilna.|«Vilniuje»: locativo, «en Vilna».
Ar tu kalbi angliškai?|¿Hablas inglés?|«Ar» abre preguntas de sí o no.
Aš mokausi lietuvių kalbos.|Estoy aprendiendo lituano.`,
          n: [
            ['Las palabras cambian de final', 'El lituano expresa «de», «en», etc. cambiando la terminación: Ispanija → iš Ispanijos (de España); Vilnius → Vilniuje (en Vilna). Son los «casos»; los verás poco a poco.'],
            ['Preguntas con «ar»', 'Para preguntar algo de sí/no, pon «ar» delante: Ar tu esi ispanas?'],
          ],
          q: `
¿Qué significa «Iš kur tu?»|¿De dónde eres?|¿Dónde vives?|¿Cómo estás?|«iš» = desde/de, «kur» = dónde.`,
        },
      ],
    },
    {
      id: 'numeros',
      title: 'Números',
      icon: 'calculator',
      lessons: [
        {
          title: 'Del 1 al 10',
          w: `
vienas|uno|Vienas namas.|Una casa.
du|dos|Du namai.|Dos casas.
trys|tres|Trys draugai.|Tres amigos.
keturi|cuatro|Keturi stalai.|Cuatro mesas.
penki|cinco|Penki eurai.|Cinco euros.
šeši|seis|Šeši vaikai.|Seis niños.
septyni|siete|Septyni langai.|Siete ventanas.
aštuoni|ocho|Aštuoni stalai.|Ocho mesas.
devyni|nueve|Devyni eurai.|Nueve euros.
dešimt|diez|Dešimt eurų.|Diez euros.`,
          p: `
Vienas, du, trys.|Uno, dos, tres.
Du eurai, prašom.|Dos euros, por favor.
Aš turiu vieną brolį.|Tengo un hermano.
Penki eurai.|Cinco euros.`,
          n: [
            ['Masculino y femenino', 'Del 1 al 9 los números concuerdan: vienas namas / viena knyga, du namai / dvi knygos, penki namai / penkios knygos.'],
            ['A partir de 10', 'Con dešimt y las decenas, el sustantivo va en genitivo plural: dešimt eurų.'],
          ],
          q: `
«Dos libros» (knyga es femenino)|dvi knygos|du knygos|dvi knyga|El femenino de «du» es «dvi».
«Diez euros» se dice…|dešimt eurų|dešimt eurai|dešimt euras|Tras «dešimt» va genitivo plural.`,
        },
        {
          title: 'Del 11 al 1000',
          w: `
vienuolika|once|Vienuolika metų.|Once años.
dvylika|doce|Dvylika mėnesių.|Doce meses.
penkiolika|quince|Penkiolika minučių.|Quince minutos.
dvidešimt|veinte|Dvidešimt eurų.|Veinte euros.
trisdešimt|treinta|Man trisdešimt metų.|Tengo treinta años.
penkiasdešimt|cincuenta|Penkiasdešimt centų.|Cincuenta céntimos.
šimtas|cien|Šimtas eurų.|Cien euros.
tūkstantis|mil|Tūkstantis kartų.|Mil veces.`,
          p: `
Kiek tau metų?|¿Cuántos años tienes?|Literalmente: «¿Cuánto a ti de años?».
Man dvidešimt penkeri metai.|Tengo veinticinco años.|Con «metai» se usan formas especiales: penkeri.
Man trisdešimt metų.|Tengo treinta años.
Kiek tai kainuoja?|¿Cuánto cuesta esto?`,
          n: [
            ['Los «-lika»', 'Del 11 al 19 terminan en -lika: vienuolika, dvylika, trylika, keturiolika, penkiolika…'],
            ['La edad', 'La edad se dice con dativo: man (a mí), tau (a ti) + número + metų.'],
          ],
          q: `
¿Qué número es «dvylika»?|12|20|2|-lika marca del 11 al 19.
¿Cómo preguntas la edad a un amigo?|Kiek tau metų?|Kaip tavo vardas?|Iš kur tu?|«Kiek» = cuánto.`,
        },
      ],
    },
    {
      id: 'calendario',
      title: 'Días y meses',
      icon: 'calendar',
      lessons: [
        {
          title: 'La semana',
          w: `
pirmadienis|lunes|Šiandien pirmadienis.|Hoy es lunes.
antradienis|martes|Rytoj antradienis.|Mañana es martes.
trečiadienis|miércoles|Trečiadienį aš dirbu.|El miércoles trabajo.
ketvirtadienis|jueves|Ketvirtadienis ilgas.|El jueves es largo.
penktadienis|viernes|Pagaliau penktadienis!|¡Por fin viernes!
šeštadienis|sábado|Šeštadienį ilsiuosi.|El sábado descanso.
sekmadienis|domingo|Vakar buvo sekmadienis.|Ayer fue domingo.`,
          p: `
Kokia šiandien diena?|¿Qué día es hoy?
Šiandien penktadienis.|Hoy es viernes.
Vakar buvo sekmadienis.|Ayer fue domingo.
Rytoj šeštadienis.|Mañana es sábado.`,
          n: [
            ['Días numerados', 'pirma-dienis = «día primero», antra-dienis = «día segundo»… La semana empieza el lunes.'],
            ['«El lunes»', 'Para decir cuándo, el día va en acusativo: pirmadienį (el lunes).'],
          ],
          q: `
«šiandien» significa…|hoy|ayer|mañana|šiandien = hoy, vakar = ayer, rytoj = mañana.
¿Qué día es «trečiadienis»?|miércoles|martes|jueves|«trečias» = tercero.`,
        },
        {
          title: 'Los meses',
          w: `
sausis|enero|Sausį šalta.|En enero hace frío.
vasaris|febrero|Vasaris trumpas.|Febrero es corto.
kovas|marzo|Kovą ateina pavasaris.|En marzo llega la primavera.
balandis|abril|Balandis lietingas.|Abril es lluvioso.
gegužė|mayo|Gegužė graži.|Mayo es bonito.
birželis|junio|Birželį šilta.|En junio hace calor.
liepa|julio|Liepą atostogauju.|En julio estoy de vacaciones.
gruodis|diciembre|Dabar gruodis.|Ahora es diciembre.`,
          p: `
Dabar gruodis.|Ahora es diciembre.
Mano gimtadienis gegužę.|Mi cumpleaños es en mayo.
Liepą labai šilta.|En julio hace mucho calor.
Su Naujaisiais metais!|¡Feliz Año Nuevo!`,
          n: [
            ['Meses con significado', 'Muchos meses vienen de la naturaleza: liepa (tilo), gegužė (de «gegutė», cuco), rugsėjis (siembra del centeno), lapkritis (caída de hojas). El resto: rugpjūtis (agosto), rugsėjis (septiembre), spalis (octubre), lapkritis (noviembre).'],
          ],
          q: `
¿Qué mes es «lapkritis»?|noviembre|septiembre|abril|«lapai krinta»: caen las hojas.
¿Qué mes es «rugpjūtis»?|agosto|octubre|julio|Es el mes de la siega del centeno.`,
        },
      ],
    },
    {
      id: 'colores',
      title: 'Colores',
      icon: 'palette',
      lessons: [
        {
          title: 'Colores básicos',
          w: `
baltas|blanco|Baltas sniegas.|Nieve blanca.
juodas|negro|Juoda katė.|Gato negro.
raudonas|rojo|Raudonas obuolys.|Manzana roja.
mėlynas|azul|Mėlynas dangus.|Cielo azul.
žalias|verde|Žalia žolė.|Hierba verde.
geltonas|amarillo|Geltona saulė.|Sol amarillo.
spalva|color|Graži spalva.|Color bonito.`,
          p: `
Dangus mėlynas.|El cielo es azul.
Katė juoda.|El gato es negro.
Kokios spalvos?|¿De qué color?
Žalia yra mano mėgstamiausia spalva.|El verde es mi color favorito.`,
          n: [
            ['Concordancia', 'El adjetivo concuerda con el sustantivo: masculino -as (baltas namas), femenino -a (balta gėlė). «žalias» → «žalia».'],
            ['La bandera', 'La bandera lituana es geltona, žalia, raudona: amarillo, verde y rojo.'],
          ],
          q: `
«Una manzana roja» (obuolys es masculino)|raudonas obuolys|raudona obuolys|raudonos obuolys|Masculino: -as.
«La hierba es verde» (žolė es femenino)|Žolė žalia.|Žolė žalias.|Žolė žalios.|Femenino: žalia.`,
        },
        {
          title: 'Más colores y objetos',
          w: `
rudas|marrón|Rudas šuo.|Perro marrón.
pilkas|gris|Pilkas dangus.|Cielo gris.
rožinis|rosa|Rožinė suknelė.|Vestido rosa.
oranžinis|naranja|Oranžinė morka.|Zanahoria naranja.
gėlė|flor|Balta gėlė.|Flor blanca.
suknelė|vestido|Nauja suknelė.|Vestido nuevo.
sniegas|nieve|Sniegas šaltas.|La nieve es fría.`,
          p: `
Mano suknelė raudona.|Mi vestido es rojo.
Sniegas baltas.|La nieve es blanca.
Aš matau rudą šunį.|Veo un perro marrón.|Objeto directo: rudas šuo → rudą šunį.
Kokios spalvos tavo namas?|¿De qué color es tu casa?`,
          n: [
            ['Colores en -inis', 'Los terminados en -inis hacen el femenino en -inė: rožinis → rožinė.'],
          ],
          q: `
Femenino de «oranžinis»|oranžinė|oranžina|oranžinia|-inis → -inė.`,
        },
      ],
    },
    {
      id: 'familia',
      title: 'Familia',
      icon: 'family',
      lessons: [
        {
          title: 'Mi familia',
          w: `
šeima|familia|Mano šeima didelė.|Mi familia es grande.
mama|mamá|Mama namie.|Mamá está en casa.
tėtis|papá|Tėtis dirba.|Papá trabaja.
brolis|hermano|Aš turiu brolį.|Tengo un hermano.
sesuo|hermana|Mano sesuo jauna.|Mi hermana es joven.
sūnus|hijo|Jų sūnus mažas.|Su hijo es pequeño.
dukra|hija|Mūsų dukra studentė.|Nuestra hija es estudiante.
tėvai|padres|Mano tėvai gyvena Kaune.|Mis padres viven en Kaunas.`,
          p: `
Tai mano šeima.|Esta es mi familia.|«Tai» = esto es.
Aš turiu brolį.|Tengo un hermano.|brolis → brolį (acusativo).
Aš turiu seserį.|Tengo una hermana.|sesuo → seserį.
Mano tėvai gyvena Kaune.|Mis padres viven en Kaunas.`,
          n: [
            ['Tengo…', 'Con «turiu» (tengo) el objeto va en acusativo: brolis → brolį, sesuo → seserį, sūnus → sūnų, dukra → dukrą.'],
          ],
          q: `
«Tengo un hijo»|Aš turiu sūnų.|Aš turiu sūnus.|Aš esu sūnų.|Acusativo de «sūnus»: «sūnų».`,
        },
        {
          title: 'La familia extendida',
          w: `
senelis|abuelo|Senelis skaito laikraštį.|El abuelo lee el periódico.
senelė|abuela|Senelė kepa pyragą.|La abuela hornea un pastel.
vaikas|niño, hijo|Vaikas miega.|El niño duerme.
vyras|hombre, marido|Jos vyras gydytojas.|Su marido es médico.
žmona|esposa|Jo žmona mokytoja.|Su esposa es profesora.
moteris|mujer|Ši moteris mano teta.|Esta mujer es mi tía.
teta|tía|Teta gyvena užmiestyje.|La tía vive en el campo.
dėdė|tío|Mano dėdė linksmas.|Mi tío es alegre.`,
          p: `
Ar tu turi vaikų?|¿Tienes hijos?|«vaikų»: genitivo plural.
Ne, neturiu.|No, no tengo.
Mano senelė labai gera.|Mi abuela es muy buena.
Ar tu vedęs?|¿Estás casado?|A una mujer: «Ar tu ištekėjusi?».`,
          n: [
            ['Negar = prefijo ne-', 'La negación se pega al verbo: turiu → neturiu, žinau → nežinau. Excepción: yra → nėra.'],
            ['Jo y jos', '«jo» = su (de él), «jos» = su (de ella). No cambian nunca.'],
          ],
          q: `
¿Cómo se niega «žinau» (sé)?|nežinau|žinau ne|ne žinau kas|«ne-» se escribe unido al verbo.
«Su esposa» (de él)|jo žmona|jos žmona|savo vyras|«jo» = de él.`,
        },
      ],
    },
    {
      id: 'comida',
      title: 'Comida y bebida',
      icon: 'utensils',
      lessons: [
        {
          title: 'Para beber',
          w: `
vanduo|agua|Šaltas vanduo.|Agua fría.
kava|café|Juoda kava.|Café solo.
arbata|té|Karšta arbata.|Té caliente.
sultys|zumo|Obuolių sultys.|Zumo de manzana.
alus|cerveza|Lietuviškas alus.|Cerveza lituana.
vynas|vino|Raudonas vynas.|Vino tinto.
stiklinė|vaso|Stiklinė vandens.|Un vaso de agua.
puodelis|taza|Puodelis kavos.|Una taza de café.`,
          p: `
Aš noriu kavos.|Quiero café.|Cantidad parcial → genitivo: kava → kavos.
Prašom stiklinę vandens.|Un vaso de agua, por favor.
Aš mėgstu arbatą.|Me gusta el té.|Con «mėgstu» → acusativo: arbatą.
Į sveikatą!|¡Salud!`,
          n: [
            ['¿Acusativo o genitivo?', 'Algo concreto y entero va en acusativo (geriu arbatą). «Un poco de» algo va en genitivo (noriu kavos, stiklinė vandens).'],
          ],
          q: `
«Una taza de té»|puodelis arbatos|puodelis arbata|puodelis arbatą|El contenido va en genitivo: arbatos.
¿Cómo brindas?|Į sveikatą!|Skanaus!|Labos nakties!|«Skanaus» es «buen provecho».`,
        },
        {
          title: 'Para comer',
          w: `
obuolys|manzana|Saldus obuolys.|Manzana dulce.
bulvė|patata|Karšta bulvė.|Patata caliente.
sūris|queso|Lietuviškas sūris.|Queso lituano.
mėsa|carne|Aš nevalgau mėsos.|No como carne.
kiaušinis|huevo|Virtas kiaušinis.|Huevo cocido.
sriuba|sopa|Karšta sriuba.|Sopa caliente.
cepelinai|cepelinai (albóndigas de patata)|Cepelinai labai sotūs.|Los cepelinai llenan mucho.
šaltibarščiai|sopa fría de remolacha|Vasarą valgome šaltibarščius.|En verano comemos šaltibarščiai.`,
          p: `
Skanaus!|¡Buen provecho!
Labai skanu.|Muy rico.
Aš nevalgau mėsos.|No como carne.|Tras un verbo negado, el objeto va en genitivo.
Aš valgau sriubą.|Como sopa.
Ar tu alkanas?|¿Tienes hambre?|A una mujer: «alkana».`,
          n: [
            ['Negación + genitivo', 'valgau mėsą → nevalgau mėsos. Esta regla vale para cualquier objeto directo negado.'],
          ],
          q: `
«No bebo cerveza»|Aš negeriu alaus.|Aš negeriu alų.|Aš ne geriu alus.|Negado → genitivo: alus → alaus.`,
        },
      ],
    },
    {
      id: 'frases',
      title: 'Frases cotidianas',
      icon: 'comments',
      lessons: [
        {
          title: '¿Qué tal?',
          w: `
gerai|bien|Man gerai.|Estoy bien.
blogai|mal|Man blogai.|Me encuentro mal.
puikiai|genial|Viskas puikiai!|¡Todo genial!
labai|muy, mucho|Labai gerai.|Muy bien.
dabar|ahora|Dabar negaliu.|Ahora no puedo.
vėliau|más tarde|Paskambinsiu vėliau.|Llamaré más tarde.
žinoma|claro, por supuesto|Žinoma, padėsiu.|Claro, ayudaré.
galbūt|quizá|Galbūt rytoj.|Quizá mañana.`,
          p: `
Kaip sekasi?|¿Qué tal te va?
Gerai, ačiū. O tau?|Bien, gracias. ¿Y a ti?
Man viskas gerai.|A mí todo bien.
Nieko tokio.|No pasa nada.
Žinoma!|¡Claro!`,
          n: [
            ['Me va / estoy', 'Para estados se usa el dativo: man gerai (a mí bien), tau šalta (tienes frío), man nuobodu (me aburro).'],
          ],
          q: `
Responde a «Kaip sekasi?»|Gerai, ačiū.|Mano vardas Ana.|Iki rytojaus.|Te preguntan cómo te va.`,
        },
        {
          title: 'Sobrevivir en Lituania',
          w: `
suprantu|entiendo|Aš suprantu.|Lo entiendo.
pakartokite|repita|Pakartokite, prašau.|Repita, por favor.
lėčiau|más despacio|Kalbėkite lėčiau.|Hable más despacio.
pagalba|ayuda|Man reikia pagalbos.|Necesito ayuda.
tualetas|baño|Kur yra tualetas?|¿Dónde está el baño?
kur|dónde|Kur tu?|¿Dónde estás?
kiek|cuánto|Kiek kainuoja?|¿Cuánto cuesta?`,
          p: `
Aš nesuprantu.|No entiendo.
Pakartokite, prašau.|Repita, por favor.
Kalbėkite lėčiau.|Hable más despacio.
Man reikia pagalbos.|Necesito ayuda.|«man reikia» + genitivo = necesito.
Ar kalbate angliškai?|¿Habla usted inglés?
Kur yra tualetas?|¿Dónde está el baño?`,
          n: [
            ['«Jūs», el usted', 'Para hablar de usted se usa «jūs» y el verbo en 2.ª persona del plural: kalbate, suprantate.'],
          ],
          q: `
No has entendido. ¿Qué dices?|Pakartokite, prašau.|Skanaus!|Malonu susipažinti.|«Pakartokite» = repita.
«Necesito agua»|Man reikia vandens.|Aš reikia vanduo.|Man reikia vanduo.|«man reikia» + genitivo.`,
        },
      ],
    },
  ],
}
