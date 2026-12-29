import type { LevelSource } from './types.ts'

export const level3: LevelSource = {
  title: 'Elemental',
  code: 'A2',
  description: 'Desenvuélvete en el día a día.',
  modules: [
    {
      id: 'rutinas',
      title: 'Rutinas diarias',
      icon: 'alarm-clock',
      lessons: [
        {
          title: 'Por la mañana',
          w: `
keliuosi|me levanto|Keliuosi anksti.|Me levanto temprano.
prausiuosi|me lavo|Prausiuosi šaltu vandeniu.|Me lavo con agua fría.
rengiuosi|me visto|Greitai rengiuosi.|Me visto rápido.
pusryčiauju|desayuno|Pusryčiauju namie.|Desayuno en casa.
pusryčiai|desayuno (comida)|Skanūs pusryčiai.|Desayuno rico.
anksti|temprano|Dar anksti.|Todavía es temprano.
skubu|tengo prisa|Labai skubu.|Tengo mucha prisa.`,
          p: `
Aš keliuosi septintą valandą.|Me levanto a las siete.
Paskui pusryčiauju.|Luego desayuno.
Į darbą važiuoju autobusu.|Voy al trabajo en autobús.|El medio de transporte va en instrumental.
Ryte visada skubu.|Por la mañana siempre tengo prisa.`,
          n: [
            ['Verbos reflexivos', 'keltis: keliuosi, keliesi, keliasi, keliamės, keliatės, keliasi. El «-s(i)» equivale a nuestro «me, te, se».'],
          ],
          q: `
«Él se levanta»|jis keliasi|jis keliuosi|jis kelia|3.ª persona reflexiva: -si.`,
        },
        {
          title: 'Tarde y noche',
          w: `
pietūs|comida de mediodía|Pietūs skanūs.|La comida está rica.
pietauju|como al mediodía|Pietauju darbe.|Como en el trabajo.
grįžtu|vuelvo|Grįžtu vėlai.|Vuelvo tarde.
ilsiuosi|descanso|Vakare ilsiuosi.|Por la noche descanso.
vakarienė|cena|Lengva vakarienė.|Cena ligera.
vėlai|tarde (adverbio)|Jau vėlai.|Ya es tarde.
sportuoju|hago deporte|Sportuoju vakarais.|Hago deporte por las tardes.`,
          p: `
Aš pietauju darbe.|Como en el trabajo.
Grįžtu namo šeštą valandą.|Vuelvo a casa a las seis.
Vakare gaminu vakarienę.|Por la noche preparo la cena.
Einu miegoti vienuoliktą.|Me voy a dormir a las once.`,
          n: [
            ['Vakare / vakarais', '«vakare» = por la tarde-noche (una vez); «vakarais» = por las tardes (habitualmente).'],
          ],
          q: `
«Me voy a dormir»|Einu miegoti.|Einu miegu.|Važiuoju miego.|eiti + infinitivo.`,
        },
      ],
    },
    {
      id: 'tiempo',
      title: 'Horarios y tiempo',
      icon: 'clock',
      lessons: [
        {
          title: 'La hora',
          w: `
valanda|hora|Viena valanda.|Una hora.
minutė|minuto|Penkios minutės.|Cinco minutos.
pusė|media, mitad|Pusė valandos.|Media hora.
pirma|primera (la una)|Pirma valanda.|La una.
antra|segunda (las dos)|Jau antra valanda.|Ya son las dos.
trečia|tercera (las tres)|Trečia valanda.|Las tres.
penkta|quinta (las cinco)|Susitinkame penktą.|Quedamos a las cinco.`,
          p: `
Kelinta valanda?|¿Qué hora es?
Dabar antra valanda.|Son las dos.|La hora usa números ordinales.
Dabar pusė trijų.|Son las dos y media.|Literalmente «la mitad de las tres».
Susitikime penktą valandą.|Quedemos a las cinco.|«A las…» → acusativo.`,
          n: [
            ['Ordinales para la hora', 'pirma, antra, trečia, ketvirta, penkta, šešta, septinta, aštunta, devinta, dešimta, vienuolikta, dvylikta.'],
            ['Ojo con la media', '«pusė trijų» son las 2:30, no las 3:30.'],
          ],
          q: `
¿Qué hora es «pusė penkių»?|4:30|5:30|5:00|Mitad de camino hacia las cinco.
«A las tres»|trečią valandą|trečia valanda|į tris valanda|Acusativo para «a las».`,
        },
        {
          title: 'El tiempo que hace',
          w: `
oras|tiempo atmosférico, aire|Geras oras.|Buen tiempo.
šalta|hace frío|Lauke šalta.|Fuera hace frío.
šilta|hace calor, templado|Čia šilta.|Aquí se está calentito.
lyja|llueve|Šiandien lyja.|Hoy llueve.
sninga|nieva|Žiemą sninga.|En invierno nieva.
žiema|invierno|Šalta žiema.|Invierno frío.
vasara|verano|Trumpa vasara.|Verano corto.
pavasaris|primavera|Gražus pavasaris.|Bonita primavera.
ruduo|otoño|Lietingas ruduo.|Otoño lluvioso.`,
          p: `
Koks šiandien oras?|¿Qué tiempo hace hoy?
Šiandien labai šalta.|Hoy hace mucho frío.
Lauke lyja.|Fuera está lloviendo.
Vasarą Lietuvoje šilta.|En verano en Lituania hace calor.
Man šalta.|Tengo frío.`,
          n: [
            ['El neutro', 'šalta, šilta, gražu son formas neutras: describen el ambiente, sin sujeto.'],
            ['Estaciones', '«En verano» = vasarą; «en invierno» = žiemą (acusativo).'],
          ],
          q: `
«Tengo frío»|Man šalta.|Aš turiu šalta.|Aš esu šalta.|Estados físicos con dativo.`,
        },
      ],
    },
    {
      id: 'compras',
      title: 'Compras',
      icon: 'shopping-bag',
      lessons: [
        {
          title: 'En la tienda',
          w: `
parduotuvė|tienda|Maisto parduotuvė.|Tienda de alimentación.
turgus|mercado|Turguje pigiau.|En el mercado es más barato.
kaina|precio|Gera kaina.|Buen precio.
brangus|caro|Brangus butas.|Piso caro.
pigus|barato|Pigus bilietas.|Billete barato.
kortelė|tarjeta|Banko kortelė.|Tarjeta bancaria.
grynieji|efectivo|Moku grynaisiais.|Pago en efectivo.
maišelis|bolsa|Ar reikia maišelio?|¿Necesita bolsa?`,
          p: `
Kiek tai kainuoja?|¿Cuánto cuesta esto?
Tai per brangu.|Es demasiado caro.
Ar galiu mokėti kortele?|¿Puedo pagar con tarjeta?|kortelė → kortele (instrumental).
Ar reikia maišelio?|¿Necesita bolsa?
Aš tik žiūriu, ačiū.|Solo estoy mirando, gracias.`,
          n: [
            ['Pagar con…', 'El instrumento va en instrumental: moku kortele, moku grynaisiais.'],
          ],
          q: `
«Pagar con tarjeta»|mokėti kortele|mokėti su kortelė|mokėti kortelę|Instrumental, sin preposición.`,
        },
        {
          title: 'Ropa y tallas',
          w: `
drabužiai|ropa|Šilti drabužiai.|Ropa de abrigo.
batai|zapatos|Nauji batai.|Zapatos nuevos.
marškiniai|camisa|Balti marškiniai.|Camisa blanca.
kelnės|pantalones|Juodos kelnės.|Pantalones negros.
striukė|chaqueta, cazadora|Šilta striukė.|Chaqueta abrigada.
dydis|talla|Koks dydis?|¿Qué talla?
matuotis|probarse|Noriu pasimatuoti.|Quiero probármelo.`,
          p: `
Kiek kainuoja šie batai?|¿Cuánto cuestan estos zapatos?
Ar turite didesnį dydį?|¿Tiene una talla más grande?
Ar galiu pasimatuoti?|¿Puedo probármelo?
Šie marškiniai man patinka.|Me gusta esta camisa.|«marškiniai» siempre es plural.`,
          n: [
            ['Este / estos', 'šis (masc.), ši (fem.), šie (masc. pl.), šios (fem. pl.).'],
          ],
          q: `
«Estos pantalones» (kelnės es femenino plural)|šios kelnės|šie kelnės|ši kelnės|Femenino plural: šios.`,
        },
      ],
    },
    {
      id: 'restaurantes',
      title: 'Restaurantes',
      icon: 'restaurant',
      lessons: [
        {
          title: 'Pedir mesa y comida',
          w: `
restoranas|restaurante|Geras restoranas.|Buen restaurante.
kavinė|cafetería|Jauki kavinė.|Cafetería acogedora.
staliukas|mesita, mesa de local|Staliukas dviem.|Mesa para dos.
meniu|menú|Prašom meniu.|El menú, por favor.
padavėjas|camarero|Padavėjas malonus.|El camarero es amable.
užsisakyti|pedir (comida)|Norime užsisakyti.|Queremos pedir.
desertas|postre|Saldus desertas.|Postre dulce.
ledai|helado|Vanilės ledai.|Helado de vainilla.`,
          p: `
Ar turite laisvą staliuką?|¿Tiene una mesa libre?
Norėčiau užsisakyti.|Querría pedir.
Man, prašom, sriubos.|Para mí sopa, por favor.
Ką rekomenduojate?|¿Qué recomienda?
Staliuką dviem, prašom.|Una mesa para dos, por favor.`,
          n: [
            ['Cortesía', '«norėčiau» (querría) suena mucho más amable que «noriu» (quiero).'],
          ],
          q: `
La forma cortés de «quiero» es…|norėčiau|norėjau|norėsiu|El condicional suaviza la petición.`,
        },
        {
          title: 'La cuenta, por favor',
          w: `
sąskaita|cuenta|Prašom sąskaitą.|La cuenta, por favor.
arbatpinigiai|propina|Palikau arbatpinigių.|Dejé propina.
šakutė|tenedor|Švari šakutė.|Tenedor limpio.
peilis|cuchillo|Aštrus peilis.|Cuchillo afilado.
šaukštas|cuchara|Didelis šaukštas.|Cuchara grande.
lėkštė|plato|Balta lėkštė.|Plato blanco.
skanus|sabroso|Skanus maistas.|Comida sabrosa.
maistas|comida|Lietuviškas maistas.|Comida lituana.`,
          p: `
Sąskaitą, prašom.|La cuenta, por favor.|Acusativo: se sobreentiende «duokite».
Buvo labai skanu.|Estaba muy rico.
Atneškite dar vieną šakutę, prašom.|Traiga otro tenedor, por favor.
Ar galima mokėti atskirai?|¿Se puede pagar por separado?`,
          n: [
            ['Pedir sin verbo', 'Se pide con el objeto en acusativo o genitivo: Kavą, prašom. Vandens, prašom.'],
          ],
          q: `
Pides la cuenta:|Sąskaitą, prašom.|Sąskaita skani.|Sąskaitos nėra.|Acusativo + prašom.`,
        },
      ],
    },
    {
      id: 'transporte',
      title: 'Transporte',
      icon: 'bus',
      lessons: [
        {
          title: 'Autobús y tren',
          w: `
autobusas|autobús|Autobusas vėluoja.|El autobús llega tarde.
traukinys|tren|Greitas traukinys.|Tren rápido.
stotis|estación|Geležinkelio stotis.|Estación de tren.
stotelė|parada|Autobusų stotelė.|Parada de autobús.
bilietas|billete|Vienas bilietas.|Un billete.
vairuotojas|conductor|Autobuso vairuotojas.|El conductor del autobús.
išvyksta|sale (parte)|Traukinys išvyksta.|El tren sale.
atvyksta|llega|Autobusas atvyksta.|El autobús llega.`,
          p: `
Kada išvyksta traukinys į Kauną?|¿Cuándo sale el tren a Kaunas?|«į» + acusativo = hacia.
Vieną bilietą į Klaipėdą, prašom.|Un billete a Klaipėda, por favor.
Kur yra autobusų stotelė?|¿Dónde está la parada de autobús?
Ar šis autobusas važiuoja į centrą?|¿Este autobús va al centro?`,
          n: [
            ['A dónde / de dónde', 'į Kauną (a Kaunas, acusativo), iš Kauno (desde Kaunas, genitivo), Kaune (en Kaunas, locativo).'],
          ],
          q: `
«A Klaipėda»|į Klaipėdą|iš Klaipėdos|Klaipėdoje|«į» + acusativo.
«Desde Kaunas»|iš Kauno|į Kauną|Kaune|«iš» + genitivo.`,
        },
        {
          title: 'Aeropuerto y ciudad',
          w: `
lėktuvas|avión|Lėktuvas kyla.|El avión despega.
oro uostas|aeropuerto|Vilniaus oro uostas.|El aeropuerto de Vilna.
taksi|taxi|Kviečiu taksi.|Llamo un taxi.
dviratis|bicicleta|Naujas dviratis.|Bicicleta nueva.
troleibusas|trolebús|Vilniuje važiuoja troleibusai.|En Vilna circulan trolebuses.
pėsčiomis|a pie|Einu pėsčiomis.|Voy a pie.
bagažas|equipaje|Mano bagažas sunkus.|Mi equipaje pesa.
kelionė|viaje|Gera kelionė.|Buen viaje.`,
          p: `
Kaip nuvažiuoti į oro uostą?|¿Cómo llego al aeropuerto (en transporte)?
Aš važiuoju dviračiu.|Voy en bicicleta.|Instrumental: dviratis → dviračiu.
Iškvieskite taksi, prašom.|Llame un taxi, por favor.
Geros kelionės!|¡Buen viaje!|Los deseos van en genitivo.`,
          n: [
            ['Deseos en genitivo', 'Geros dienos! (buen día), Geros kelionės!, Gero vakaro!, Sėkmės! Se sobreentiende «te deseo».'],
          ],
          q: `
«¡Buen viaje!»|Geros kelionės!|Gera kelionė!|Gerą kelionę!|Los buenos deseos van en genitivo.
«Voy en tren»|Važiuoju traukiniu.|Einu traukinys.|Važiuoju traukinį.|Instrumental: traukiniu.`,
        },
      ],
    },
    {
      id: 'direcciones',
      title: 'Direcciones',
      icon: 'map-marker',
      lessons: [
        {
          title: 'Izquierda y derecha',
          w: `
kairė|izquierda|Sukite į kairę.|Gire a la izquierda.
dešinė|derecha|Po dešinei parkas.|A la derecha hay un parque.
tiesiai|recto|Eikite tiesiai.|Siga recto.
arti|cerca|Tai visai arti.|Está muy cerca.
toli|lejos|Ar toli?|¿Está lejos?
šalia|al lado de|Šalia banko.|Junto al banco.
kampas|esquina|Už kampo.|A la vuelta de la esquina.
sankryža|cruce|Prie sankryžos.|En el cruce.`,
          p: `
Kaip nueiti į senamiestį?|¿Cómo se va al casco antiguo?
Eikite tiesiai.|Siga recto.
Pasukite į kairę.|Gire a la izquierda.
Tai netoli.|No está lejos.
Vaistinė yra už kampo.|La farmacia está a la vuelta de la esquina.`,
          n: [
            ['Imperativo de usted', 'Se forma con -kite: eikite (vaya), pasukite (gire), sakykite (dígame).'],
          ],
          q: `
«Gire a la derecha»|Pasukite į dešinę.|Pasukite į kairę.|Eikite tiesiai.|dešinė = derecha.`,
        },
        {
          title: 'Lugares de la ciudad',
          w: `
centras|centro|Miesto centras.|Centro de la ciudad.
senamiestis|casco antiguo|Gražus senamiestis.|Bonito casco antiguo.
aikštė|plaza|Katedros aikštė.|Plaza de la Catedral.
tiltas|puente|Senas tiltas.|Puente antiguo.
vaistinė|farmacia|Kur vaistinė?|¿Dónde hay una farmacia?
bankas|banco|Bankas uždarytas.|El banco está cerrado.
paštas|correos|Paštas yra netoli.|Correos está cerca.
ligoninė|hospital|Vaikų ligoninė.|Hospital infantil.`,
          p: `
Atsiprašau, kur yra vaistinė?|Perdone, ¿dónde hay una farmacia?
Vaistinė yra šalia banko.|La farmacia está junto al banco.
Ligoninė yra už tilto.|El hospital está detrás del puente.
Katedros aikštė yra senamiestyje.|La plaza de la Catedral está en el casco antiguo.`,
          n: [
            ['Posición + genitivo', 'šalia banko, už tilto, prie stoties: estas preposiciones piden genitivo.'],
          ],
          q: `
«Junto a la escuela»|šalia mokyklos|šalia mokyklą|šalia mokykla|šalia + genitivo.`,
        },
      ],
    },
    {
      id: 'conversaciones',
      title: 'Conversaciones sencillas',
      icon: 'comment-alt',
      lessons: [
        {
          title: 'Aficiones',
          w: `
laisvalaikis|tiempo libre|Ką veiki laisvalaikiu?|¿Qué haces en tu tiempo libre?
muzika|música|Klausausi muzikos.|Escucho música.
filmas|película|Įdomus filmas.|Película interesante.
sportas|deporte|Mėgstu sportą.|Me gusta el deporte.
krepšinis|baloncesto|Lietuviai mėgsta krepšinį.|A los lituanos les encanta el baloncesto.
gaminti|cocinar|Mėgstu gaminti.|Me gusta cocinar.
keliauti|viajar|Noriu keliauti.|Quiero viajar.
įdomus|interesante|Įdomus žmogus.|Persona interesante.`,
          p: `
Ką tu veiki laisvalaikiu?|¿Qué haces en tu tiempo libre?
Aš mėgstu skaityti.|Me gusta leer.
Man patinka muzika.|Me gusta la música.
Krepšinis Lietuvoje labai populiarus.|El baloncesto es muy popular en Lituania.`,
          n: [
            ['mėgti vs. patikti', '«Aš mėgstu kavą» (yo disfruto el café, acusativo) ≈ «Man patinka kava» (me gusta el café, nominativo).'],
          ],
          q: `
«Me gustan las películas» con patinka|Man patinka filmai.|Aš patinka filmus.|Man patinka filmus.|Con patinka, lo que gusta va en nominativo.`,
        },
        {
          title: 'Hacer planes',
          w: `
savaitgalis|fin de semana|Gero savaitgalio!|¡Buen fin de semana!
susitikti|quedar, verse|Norėčiau susitikti.|Me gustaría quedar.
kviesti|invitar|Noriu tave pakviesti.|Quiero invitarte.
užimtas|ocupado|Rytoj esu užimtas.|Mañana estoy ocupado.
laisvas|libre|Ar esi laisvas?|¿Estás libre?
smagu|qué divertido, qué bien|Buvo labai smagu.|Fue muy divertido.
gal|quizá, ¿y si…?|Gal rytoj?|¿Quizá mañana?`,
          p: `
Ką veiksi savaitgalį?|¿Qué harás el fin de semana?
Gal einam išgerti kavos?|¿Vamos a tomar un café?|«einam»: forma coloquial de «einame».
Gerai, eime!|¡Vale, vamos!
Deja, rytoj negaliu.|Lo siento, mañana no puedo.
Iki šeštadienio!|¡Hasta el sábado!`,
          n: [
            ['Proponer', '«Gal…?» suaviza una propuesta. «Eime!» significa «¡vamos!».'],
          ],
          q: `
Aceptas un plan:|Gerai, eime!|Deja, negaliu.|Nieko naujo.|«eime» = vamos.`,
        },
      ],
    },
  ],
}
