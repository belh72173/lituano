import type { LevelSource } from './types.ts'

export const level5: LevelSource = {
  title: 'Intermedio',
  code: 'B1',
  description: 'Lee, escribe, escucha y conversa de verdad.',
  modules: [
    {
      id: 'lectura',
      title: 'Comprensión de textos',
      icon: 'book-alt',
      lessons: [
        {
          title: 'Un día en la vida de Rasa',
          t: {
            lt: 'Mano vardas Rasa. Aš gyvenu Kaune su savo šeima. Ryte keliuosi septintą valandą ir geriu kavą. Paskui važiuoju į darbą troleibusu. Aš dirbu mokykloje, esu mokytoja. Man labai patinka mano darbas. Vakare grįžtu namo, gaminu vakarienę ir skaitau knygą.',
            es: 'Me llamo Rasa. Vivo en Kaunas con mi familia. Por la mañana me levanto a las siete y bebo café. Luego voy al trabajo en trolebús. Trabajo en una escuela, soy profesora. Me gusta mucho mi trabajo. Por la noche vuelvo a casa, preparo la cena y leo un libro.',
          },
          w: `
gyvenimas|vida|Ramus gyvenimas.|Vida tranquila.
kiekvienas|cada|Kiekvienas rytas.|Cada mañana.
paskui|después, luego|Paskui eisiu.|Luego iré.
ramus|tranquilo|Ramus vakaras.|Noche tranquila.
pamoka|clase, lección|Įdomi pamoka.|Clase interesante.
mokinys|alumno|Geras mokinys.|Buen alumno.`,
          p: `
Aš gyvenu su savo šeima.|Vivo con mi familia.
Man labai patinka mano darbas.|Me gusta mucho mi trabajo.
Kiekvieną rytą geriu kavą.|Cada mañana bebo café.`,
          q: `
Kur gyvena Rasa?|Kaune|Vilniuje|Klaipėdoje|El texto dice «Aš gyvenu Kaune».
Kuo Rasa dirba?|mokytoja|gydytoja|padavėja|«esu mokytoja»: soy profesora.
Kaip ji važiuoja į darbą?|troleibusu|dviračiu|pėsčiomis|«važiuoju į darbą troleibusu».`,
        },
        {
          title: 'Vilna, la capital',
          t: {
            lt: 'Vilnius yra Lietuvos sostinė. Tai didžiausias šalies miestas. Per Vilnių teka dvi upės: Neris ir Vilnia. Senamiestis labai gražus, ten daug bažnyčių ir mažų gatvelių. Ant kalno stovi Gedimino pilies bokštas. Turistai mėgsta vaikščioti po senamiestį.',
            es: 'Vilna es la capital de Lituania. Es la ciudad más grande del país. Por Vilna pasan dos ríos: el Neris y el Vilnia. El casco antiguo es muy bonito, allí hay muchas iglesias y callejuelas. Sobre la colina está la torre del castillo de Gediminas. A los turistas les gusta pasear por el casco antiguo.',
          },
          w: `
sostinė|capital|Lietuvos sostinė.|La capital de Lituania.
šalis|país|Maža šalis.|País pequeño.
bažnyčia|iglesia|Sena bažnyčia.|Iglesia antigua.
kalnas|monte, colina|Aukštas kalnas.|Monte alto.
bokštas|torre|Televizijos bokštas.|Torre de televisión.
turistas|turista|Daug turistų.|Muchos turistas.`,
          p: `
Vilnius yra Lietuvos sostinė.|Vilna es la capital de Lituania.
Per Vilnių teka Neris.|Por Vilna pasa el Neris.
Senamiestyje daug bažnyčių.|En el casco antiguo hay muchas iglesias.`,
          q: `
Kokios upės teka per Vilnių?|Neris ir Vilnia|Nemunas ir Dubysa|Venta ir Šventoji|«dvi upės: Neris ir Vilnia».
Kas stovi ant kalno?|Gedimino pilies bokštas|oro uostas|mokykla|«Ant kalno stovi Gedimino pilies bokštas».`,
        },
      ],
    },
    {
      id: 'escritura',
      title: 'Expresión escrita',
      icon: 'pencil',
      lessons: [
        {
          title: 'Un mensaje a un amigo',
          w: `
mielas|querido|Mielas drauge!|¡Querido amigo!
žinutė|mensaje|Gavau tavo žinutę.|Recibí tu mensaje.
rašyti|escribir|Noriu tau parašyti.|Quiero escribirte.
atsakyti|responder|Atsakyk greitai.|Responde pronto.
linkėjimai|saludos, recuerdos|Linkėjimai šeimai!|¡Recuerdos a la familia!
pasiilgau|echo de menos|Labai pasiilgau.|Lo echo mucho de menos.
apkabinu|un abrazo|Apkabinu, Rasa.|Un abrazo, Rasa.`,
          p: `
Mielas Tomai, kaip tu gyveni?|Querido Tomas, ¿cómo estás?|A una mujer: «Miela Rasa».
Rašau tau iš Lietuvos.|Te escribo desde Lituania.
Aš labai tavęs pasiilgau.|Te echo mucho de menos.
Parašyk man, kai galėsi.|Escríbeme cuando puedas.
Perduok linkėjimus mamai.|Dale recuerdos a tu madre.`,
          n: [
            ['Estructura', 'Saludo en vocativo (Mielas Tomai!), cuerpo y despedida (Linkėjimai / Apkabinu) con tu nombre.'],
          ],
          q: `
Empiezas un mensaje a tu amiga Rasa:|Miela Rasa!|Mielas Rasa!|Miela Rasą!|Femenino: miela.`,
        },
        {
          title: 'Un correo formal',
          w: `
gerbiamas|estimado|Gerbiamas pone Kazlauskai.|Estimado señor Kazlauskas.
laiškas|carta, correo|Siunčiu laišką.|Envío una carta.
klausimas|pregunta, asunto|Turiu klausimą.|Tengo una pregunta.
atsakymas|respuesta|Laukiu atsakymo.|Espero respuesta.
susidomėjęs|interesado|Esu susidomėjęs darbu.|Estoy interesado en el trabajo.
pridedu|adjunto|Pridedu failą.|Adjunto un archivo.
pagarba|respeto|Su pagarba.|Atentamente.`,
          p: `
Gerbiama ponia, rašau jums dėl darbo.|Estimada señora, le escribo por el trabajo.
Norėčiau paklausti apie butą.|Querría preguntar por el piso.
Pridedu savo gyvenimo aprašymą.|Adjunto mi currículum.
Laukiu jūsų atsakymo.|Espero su respuesta.
Su pagarba|Atentamente`,
          n: [
            ['Registro formal', 'Usa jūs, «Gerbiamas / Gerbiama» para abrir y «Su pagarba» para cerrar.'],
          ],
          q: `
Despedida formal:|Su pagarba|Iki!|Apkabinu|«Su pagarba» = atentamente.`,
        },
      ],
    },
    {
      id: 'reales',
      title: 'Conversaciones reales',
      icon: 'phone-call',
      lessons: [
        {
          title: 'En el médico',
          w: `
galva|cabeza|Skauda galvą.|Duele la cabeza.
gerklė|garganta|Skauda gerklę.|Duele la garganta.
pilvas|barriga|Skauda pilvą.|Duele la barriga.
temperatūra|fiebre, temperatura|Turiu temperatūros.|Tengo algo de fiebre.
vaistai|medicamentos|Gerkite vaistus.|Tome las medicinas.
receptas|receta|Išrašysiu receptą.|Le haré una receta.
sveikata|salud|Sveikata svarbiausia.|La salud es lo más importante.`,
          p: `
Man skauda galvą.|Me duele la cabeza.|Dativo de quien sufre + acusativo de lo que duele.
Nuo kada skauda?|¿Desde cuándo le duele?
Aš sergu.|Estoy enfermo.
Gerkite daug skysčių.|Beba muchos líquidos.
Greito pasveikimo!|¡Que se recupere pronto!`,
          n: [
            ['Me duele', 'Man skauda + acusativo: man skauda nugarą (la espalda), man skauda dantį (un diente).'],
          ],
          q: `
«Me duele la garganta»|Man skauda gerklę.|Aš skaudu gerklė.|Man skauda gerklės.|man skauda + acusativo.`,
        },
        {
          title: 'Al teléfono y en el trabajo',
          w: `
alio|¿diga?|Alio, klausau.|¿Sí? Dígame.
klausau|escucho, dígame|Klausau jūsų.|Le escucho.
minutėlė|momentito|Vieną minutėlę.|Un momentito.
paskambinti|llamar (por teléfono)|Galiu paskambinti vėliau.|Puedo llamar después.
programuotojas|programador|Dirbu programuotoju.|Trabajo de programador.
susirinkimas|reunión|Turiu susirinkimą.|Tengo una reunión.
atlyginimas|sueldo|Geras atlyginimas.|Buen sueldo.`,
          p: `
Alio! Ar galiu kalbėti su Rasa?|¿Sí? ¿Puedo hablar con Rasa?
Palaukite minutėlę.|Espere un momentito.
Jos dabar nėra.|Ahora no está.|Ausencia → genitivo: jos.
Paskambinsiu vėliau.|Llamaré más tarde.
Kuo jūs dirbate?|¿En qué trabaja?|Instrumental: «¿como qué trabaja?».`,
          n: [
            ['Profesiones en instrumental', 'Dirbu mokytoju / mokytoja, gydytoju / gydytoja: la profesión responde a «kuo?».'],
          ],
          q: `
«Trabajo de médico» (hombre)|Dirbu gydytoju.|Dirbu gydytojas.|Dirbu gydytoją.|dirbti + instrumental.`,
        },
      ],
    },
    {
      id: 'coloquial',
      title: 'Expresiones coloquiales',
      icon: 'laugh',
      lessons: [
        {
          title: 'Hablar como un local',
          w: `
labukas|holita|Labukas! Kaip tu?|¡Buenas! ¿Qué tal?
jo|sí (coloquial)|Jo, žinoma.|Sí, claro.
nesąmonė|tontería, disparate|Kokia nesąmonė!|¡Qué tontería!
šaunu|genial, guay|Labai šaunu!|¡Qué guay!
tvarka|vale, de acuerdo (orden)|Viskas, tvarka.|Vale, todo en orden.
vaje|¡vaya!|Vaje, kaip vėlu!|¡Vaya, qué tarde!
ačiukas|graciñas|Ačiukas už viską.|Gracias por todo.`,
          p: `
Kas naujo?|¿Qué hay de nuevo?
Negali būti!|¡No puede ser!
Jokių problemų.|Ningún problema.
Nieko sau!|¡Vaya tela!|Expresa sorpresa.
Viskas tvarkoje.|Todo en orden.`,
          n: [
            ['Diminutivos', 'El lituano adora los diminutivos: labas → labukas, ačiū → ačiukas, mama → mamytė. Dan cercanía.'],
          ],
          q: `
¿Cuál es el saludo más informal?|Labukas|Laba diena|Gerbiamas pone|El diminutivo es muy coloquial.`,
        },
        {
          title: 'Modismos',
          w: `
nosis|nariz|Ilga nosis.|Nariz larga.
ausis|oreja|Raudonos ausys.|Orejas rojas.
kumštis|puño|Laikau kumščius.|Cruzo los dedos.
makaronai|macarrones, pasta|Verdu makaronus.|Cuezo pasta.
medus|miel|Saldus kaip medus.|Dulce como la miel.
ledas|hielo|Šaltas kaip ledas.|Frío como el hielo.`,
          p: `
Nenukabink nosies!|¡No te desanimes!|Literalmente «no dejes caer la nariz».
Laikau už tave kumščius.|Cruzo los dedos por ti.|Literalmente «aprieto los puños por ti».
Nekabink man makaronų ant ausų!|¡No me cuentes cuentos!|Literalmente «no me cuelgues macarrones en las orejas».
Viskas aišku kaip dieną.|Está claro como el agua.|Literalmente «claro como el día».`,
          q: `
«Nekabink makaronų ant ausų» significa…|No me engañes|Cocina la pasta|Escucha con atención|Es como «no me cuentes cuentos».
Antes de un examen te dicen «Laikau kumščius»:|Te desean suerte|Quieren pelea|Tienen frío|Equivale a cruzar los dedos.`,
        },
      ],
    },
    {
      id: 'avanzado',
      title: 'Vocabulario avanzado',
      icon: 'graduation-cap',
      lessons: [
        {
          title: 'Sociedad e historia',
          w: `
visuomenė|sociedad|Moderni visuomenė.|Sociedad moderna.
istorija|historia|Lietuvos istorija.|Historia de Lituania.
laisvė|libertad|Laisvė brangi.|La libertad es valiosa.
nepriklausomybė|independencia|Nepriklausomybės diena.|Día de la Independencia.
kalba|lengua, idioma|Sena kalba.|Lengua antigua.
kultūra|cultura|Turtinga kultūra.|Cultura rica.
šventė|fiesta, celebración|Didelė šventė.|Gran fiesta.
valstybė|Estado|Nepriklausoma valstybė.|Estado independiente.`,
          p: `
Lietuvių kalba yra labai sena.|El lituano es una lengua muy antigua.
Vasario šešioliktoji yra valstybės atkūrimo diena.|El 16 de febrero es el día de la restauración del Estado.
Kovo vienuoliktąją Lietuva atkūrė nepriklausomybę.|El 11 de marzo Lituania restableció su independencia.
Joninės švenčiamos birželį.|La fiesta de San Juan se celebra en junio.`,
          n: [
            ['Dos independencias', 'Lituania restauró su Estado el 16 de febrero de 1918 y su independencia el 11 de marzo de 1990.'],
          ],
          q: `
¿Qué significa «laisvė»?|libertad|fiesta|lengua|laisvas = libre → laisvė = libertad.`,
        },
        {
          title: 'Ideas y futuro',
          w: `
aplinka|entorno, medio ambiente|Saugome aplinką.|Protegemos el medio ambiente.
gamta|naturaleza|Graži gamta.|Naturaleza bonita.
ateitis|futuro|Šviesi ateitis.|Futuro brillante.
galimybė|posibilidad|Puiki galimybė.|Gran oportunidad.
patirtis|experiencia|Turiu patirties.|Tengo experiencia.
sprendimas|decisión, solución|Geras sprendimas.|Buena decisión.
mokslas|ciencia, estudios|Mokslas svarbus.|La ciencia es importante.
tikslas|objetivo|Mano tikslas.|Mi objetivo.`,
          p: `
Turime saugoti gamtą.|Tenemos que proteger la naturaleza.
Tai puiki galimybė mokytis.|Es una gran oportunidad para aprender.
Mano tikslas — laisvai kalbėti lietuviškai.|Mi objetivo es hablar lituano con fluidez.
Reikia rasti sprendimą.|Hay que encontrar una solución.`,
          q: `
«tikslas» significa…|objetivo|experiencia|decisión|tikslas = objetivo.`,
        },
      ],
    },
    {
      id: 'auditiva',
      title: 'Comprensión auditiva',
      icon: 'headphones',
      lessons: [
        {
          title: 'Anuncios y avisos',
          w: `
dėmesio|atención|Dėmesio, keleiviai!|¡Atención, pasajeros!
keleivis|pasajero|Vienas keleivis.|Un pasajero.
vėluoja|se retrasa|Traukinys vėluoja.|El tren se retrasa.
uždaryta|cerrado|Šiandien uždaryta.|Hoy cerrado.
atidaryta|abierto|Atidaryta iki devynių.|Abierto hasta las nueve.
nuolaida|descuento|Didelė nuolaida.|Gran descuento.
kita stotelė|próxima parada|Kita stotelė — stotis.|Próxima parada: estación.`,
          p: `
Dėmesio! Traukinys į Vilnių vėluoja.|¡Atención! El tren a Vilna lleva retraso.
Kita stotelė — Katedros aikštė.|Próxima parada: plaza de la Catedral.
Parduotuvė atidaryta iki devynių.|La tienda está abierta hasta las nueve.
Šiandien nuolaidos visoms prekėms.|Hoy descuentos en todos los productos.`,
          l: `
Traukinys į Kauną vėluoja dešimt minučių.|¿Qué ocurre?|El tren a Kaunas se retrasa 10 minutos|El tren a Kaunas sale en 10 minutos|El autobús a Kaunas se ha cancelado|«vėluoja» = se retrasa.
Parduotuvė šiandien uždaryta.|¿Qué pasa con la tienda?|Hoy está cerrada|Hoy abre hasta tarde|Hoy tiene descuentos|«uždaryta» = cerrada.
Kita stotelė — oro uostas.|¿Cuál es la próxima parada?|El aeropuerto|La estación de tren|El centro|«oro uostas» = aeropuerto.`,
        },
        {
          title: 'Conversaciones al oído',
          w: `
susitarti|ponerse de acuerdo|Reikia susitarti.|Hay que ponerse de acuerdo.
pamiršti|olvidar|Nenoriu pamiršti.|No quiero olvidar.
prisiminti|recordar|Sunku prisiminti.|Cuesta recordar.
atvažiuoti|venir (en vehículo)|Rytoj atvažiuosiu.|Mañana vendré.
vėluoti|llegar tarde|Nenoriu vėluoti.|No quiero llegar tarde.
pakviesti|invitar|Noriu jus pakviesti.|Quiero invitarles.`,
          p: `
Nepamiršk nupirkti duonos.|No olvides comprar pan.
Atvažiuosiu šiek tiek vėliau.|Llegaré un poco más tarde.
Susitinkame prie katedros.|Nos vemos junto a la catedral.
Kviečiu tave į gimtadienį.|Te invito a mi cumpleaños.`,
          l: `
Susitinkame rytoj šeštą valandą prie stoties.|¿Cuándo y dónde quedan?|Mañana a las seis, junto a la estación|Hoy a las siete, en la estación|Mañana a las seis, en la plaza|«šeštą» = a las seis, «prie stoties» = junto a la estación.
Nepamiršk nupirkti pieno ir duonos.|¿Qué hay que comprar?|Leche y pan|Queso y pan|Leche y huevos|«pieno ir duonos».
Negaliu ateiti, nes sergu.|¿Por qué no puede venir?|Porque está enfermo|Porque tiene trabajo|Porque está de viaje|«nes sergu» = porque estoy enfermo.`,
        },
      ],
    },
  ],
}
