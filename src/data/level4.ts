import type { LevelSource } from './types.ts'

export const level4: LevelSource = {
  title: 'Preintermedio',
  code: 'B1.1',
  description: 'Los siete casos, los tiempos verbales y matices.',
  modules: [
    {
      id: 'siete-casos',
      title: 'Los siete casos',
      icon: 'apps',
      lessons: [
        {
          title: 'El mapa de los casos',
          w: `
linksnis|caso gramatical|Septyni linksniai.|Siete casos.
vardininkas|nominativo|Vardininkas: kas?|Nominativo: ¿quién?, ¿qué?
kilmininkas|genitivo|Kilmininkas: ko?|Genitivo: ¿de quién?, ¿de qué?
naudininkas|dativo|Naudininkas: kam?|Dativo: ¿a quién?
galininkas|acusativo|Galininkas: ką?|Acusativo: ¿a qué?, ¿a quién?
įnagininkas|instrumental|Įnagininkas: kuo?|Instrumental: ¿con qué?
vietininkas|locativo|Vietininkas: kame?|Locativo: ¿en qué?, ¿dónde?
šauksmininkas|vocativo|Šauksmininkas kviečia.|El vocativo llama.`,
          p: `
Tai mano vyras.|Este es mi marido.|Nominativo: vyras.
Tai vyro paltas.|Es el abrigo del hombre.|Genitivo: vyro.
Duodu knygą vyrui.|Doy el libro al hombre.|Dativo: vyrui.
Matau vyrą.|Veo al hombre.|Acusativo: vyrą.
Einu su vyru.|Voy con el hombre.|Instrumental: vyru.`,
          n: [
            ['vyras declinado', 'N vyras · G vyro · D vyrui · Ac vyrą · I vyru · L vyre · V vyre.'],
            ['knyga declinado', 'N knyga · G knygos · D knygai · Ac knygą · I knyga · L knygoje · V knyga.'],
            ['Frente al español', 'El español usa preposiciones («del», «al», «con el»); el lituano cambia la terminación.'],
          ],
          q: `
¿Qué caso responde a «kam?» (¿a quién?)|dativo|genitivo|locativo|naudininkas = dativo.
Dativo de «knyga»|knygai|knygos|knygoje|Femeninos en -a: dativo -ai.`,
        },
        {
          title: 'Dativo e instrumental',
          w: `
duodu|doy|Duodu tau obuolį.|Te doy una manzana.
skambinu|llamo, telefoneo|Skambinu mamai.|Llamo a mamá.
padedu|ayudo|Padedu draugui.|Ayudo a un amigo.
dovana|regalo|Dovana broliui.|Un regalo para mi hermano.
pieštukas|lápiz|Rašau pieštuku.|Escribo con lápiz.
didžiuojuosi|estoy orgulloso|Didžiuojuosi tavimi.|Estoy orgulloso de ti.
domiuosi|me intereso|Domiuosi istorija.|Me interesa la historia.`,
          p: `
Aš skambinu mamai.|Llamo a mamá.
Tai dovana broliui.|Es un regalo para mi hermano.
Padedu draugui mokytis.|Ayudo a mi amigo a estudiar.
Rašau laišką pieštuku.|Escribo la carta a lápiz.
Aš domiuosi Lietuvos istorija.|Me interesa la historia de Lituania.`,
          n: [
            ['Dativo singular', '-as → -ui, -is → -iui, -us → -ui, -a → -ai, -ė → -ei.'],
            ['Instrumental singular', '-as → -u, -is → -iu, -us → -umi, -a → -a, -ė → -e.'],
          ],
          q: `
«Llamo a Jonas»|Skambinu Jonui.|Skambinu Joną.|Skambinu Jono.|skambinti rige dativo.
«Escribo con un lápiz»|Rašau pieštuku.|Rašau su pieštukas.|Rašau pieštuką.|Instrumento: instrumental sin preposición.`,
        },
        {
          title: 'Locativo y vocativo',
          w: `
parkas|parque|Vaikštome parke.|Paseamos por el parque.
ežeras|lago|Maudomės ežere.|Nos bañamos en el lago.
pajūris|costa, litoral|Ilsimės pajūryje.|Descansamos en la costa.
kaimas|pueblo, campo|Senelis gyvena kaime.|El abuelo vive en el pueblo.
ponas|señor|Laba diena, pone!|¡Buenos días, señor!
ponia|señora|Sveiki, ponia!|¡Hola, señora!
brangus draugas|querido amigo|Ačiū, brangus drauge!|¡Gracias, querido amigo!`,
          p: `
Vaikai žaidžia parke.|Los niños juegan en el parque.
Vasarą maudomės ežere.|En verano nos bañamos en el lago.
Labas, Tomai!|¡Hola, Tomas!|Vocativo: Tomas → Tomai.
Ačiū tau, Egle.|Gracias, Eglė.|Eglė → Egle.
Ko norėtumėte, pone?|¿Qué desea, señor?`,
          n: [
            ['Vocativo: al llamar, el nombre cambia', 'Jonas → Jonai, Tomas → Tomai, Eglė → Egle, brolis → broli, ponas → pone. Los femeninos en -a no cambian.'],
            ['Locativo', '-as → -e, -a → -oje, -ė → -ėje, -is → -yje, -us → -uje.'],
          ],
          q: `
Saludas a «Jonas»:|Labas, Jonai!|Labas, Jonas!|Labas, Joną!|Vocativo: Jonai.
«En el lago»|ežere|ežeras|į ežerą|Locativo: ežere.`,
        },
      ],
    },
    {
      id: 'conjugaciones',
      title: 'Conjugaciones verbales',
      icon: 'refresh',
      lessons: [
        {
          title: 'Las tres conjugaciones',
          w: `
dirbti|trabajar|Reikia dirbti.|Hay que trabajar.
mylėti|amar|Mylėti šeimą.|Amar a la familia.
skaityti|leer|Mėgstu skaityti.|Me gusta leer.
dainuoti|cantar|Ji moka dainuoti.|Ella sabe cantar.
tylėti|callar|Geriau tylėti.|Mejor callar.
bėgti|correr|Reikia bėgti.|Hay que correr.
moku|sé (hacer algo)|Moku plaukti.|Sé nadar.`,
          p: `
Mes dirbame kartu.|Trabajamos juntos.
Jūs labai gražiai dainuojate.|Cantáis muy bien.
Vaikai tyli.|Los niños están callados.
Aš moku plaukti.|Sé nadar.|«moku» = sé hacer; «žinau» = sé (un dato).`,
          n: [
            ['1.ª: tema en -a', 'dirbu, dirbi, dirba, dirbame, dirbate, dirba.'],
            ['2.ª: tema en -i', 'myliu, myli, myli, mylime, mylite, myli.'],
            ['3.ª: tema en -o', 'skaitau, skaitai, skaito, skaitome, skaitote, skaito.'],
          ],
          q: `
«Vosotros leéis»|skaitote|skaitate|skaitite|Tema en -o.
«Sé cocinar»|Moku gaminti.|Žinau gaminti.|Galiu gaminu.|Habilidad: mokėti.`,
        },
        {
          title: 'Verbos irregulares de cada día',
          w: `
eiti|ir (a pie)|Laikas eiti.|Es hora de irse.
duoti|dar|Prašau duoti laiko.|Pido que me den tiempo.
valgyti|comer|Noriu valgyti.|Quiero comer.
gerti|beber|Noriu gerti.|Tengo sed.
imti|coger, tomar|Imk obuolį.|Coge una manzana.
rasti|encontrar|Negaliu rasti raktų.|No encuentro las llaves.
atnešti|traer|Atnešk vandens.|Trae agua.`,
          p: `
Aš einu, tu eini, jis eina.|Yo voy, tú vas, él va.
Duok man, prašau, druskos.|Dame sal, por favor.
Imk, tai tau.|Toma, es para ti.
Niekur nerandu raktų.|No encuentro las llaves por ningún lado.
Ar gali atnešti vandens?|¿Puedes traer agua?`,
          n: [
            ['Tres formas clave', 'Aprende cada verbo con infinitivo, presente y pasado: eiti, eina, ėjo · imti, ima, ėmė · rasti, randa, rado.'],
            ['Imperativo de tú', 'Se forma con -k: imk, duok, eik, atnešk.'],
          ],
          q: `
Imperativo de «duoti» (tú)|duok|duoki man tu|duodi|-ti → -k.
Presente «él encuentra»|randa|rado|rasta|rasti, randa, rado.`,
        },
      ],
    },
    {
      id: 'tiempos',
      title: 'Pasado, presente y futuro',
      icon: 'time-past',
      lessons: [
        {
          title: 'El pasado',
          w: `
vakar|ayer|Vakar lijo.|Ayer llovió.
buvau|estuve, fui|Buvau namie.|Estuve en casa.
dirbau|trabajé|Vakar dirbau.|Ayer trabajé.
skaičiau|leí|Skaičiau knygą.|Leí un libro.
valgiau|comí|Valgiau sriubą.|Comí sopa.
ėjau|fui (a pie)|Ėjau į parką.|Fui al parque.
mačiau|vi|Mačiau filmą.|Vi una película.
pernai|el año pasado|Pernai keliavau.|El año pasado viajé.`,
          p: `
Vakar aš buvau namie.|Ayer estuve en casa.
Ką tu veikei vakar?|¿Qué hiciste ayer?
Mes žiūrėjome filmą.|Vimos una película.
Jis skaitė laikraštį.|Él leía el periódico.
Pernai buvau Lietuvoje.|El año pasado estuve en Lituania.`,
          n: [
            ['Pasado simple', 'dirbau, dirbai, dirbo, dirbome, dirbote, dirbo. Otro tipo: skaičiau, skaitei, skaitė, skaitėme, skaitėte, skaitė.'],
            ['Pasado habitual', 'El lituano tiene un tiempo para «solía»: -davo. Dirbdavau = solía trabajar.'],
          ],
          q: `
«Ella trabajó»|ji dirbo|ji dirbau|ji dirbs|3.ª persona del pasado: -o.
«Solía leer»|skaitydavau|skaičiau|skaitysiu|El sufijo -dav- marca hábito pasado.`,
        },
        {
          title: 'El futuro',
          w: `
būsiu|estaré, seré|Būsiu namie.|Estaré en casa.
dirbsiu|trabajaré|Rytoj dirbsiu.|Mañana trabajaré.
skaitysiu|leeré|Vakare skaitysiu.|Por la noche leeré.
eisiu|iré (a pie)|Eisiu pas draugą.|Iré a casa de un amigo.
važiuosiu|iré (en vehículo)|Važiuosiu į jūrą.|Iré al mar.
turėsiu|tendré|Turėsiu laiko.|Tendré tiempo.
poryt|pasado mañana|Grįšiu poryt.|Volveré pasado mañana.
kitąmet|el año que viene|Kitąmet mokysiuosi.|El año que viene estudiaré.`,
          p: `
Rytoj aš dirbsiu.|Mañana trabajaré.
Ar būsi namie?|¿Estarás en casa?
Mes važiuosime į pajūrį.|Iremos a la costa.
Viskas bus gerai.|Todo irá bien.
Paskambinsiu tau vakare.|Te llamaré por la noche.`,
          n: [
            ['Futuro: infinitivo + s', 'Quita -ti y añade -siu, -si, -s, -sime, -site, -s: dirbsiu, dirbsi, dirbs…'],
            ['Los prefijos cambian el aspecto', 'skambinti (estar llamando) → paskambinti (hacer una llamada). rašyti → parašyti (escribir y terminar).'],
          ],
          q: `
«Él leerá»|jis skaitys|jis skaito|jis skaitė|Futuro 3.ª: -s.
Futuro de «būti» en 3.ª persona|bus|būs|yra|jis bus.`,
        },
      ],
    },
    {
      id: 'adjetivos',
      title: 'Adjetivos y adverbios',
      icon: 'sparkles',
      lessons: [
        {
          title: 'Comparar',
          w: `
geresnis|mejor|Geresnis planas.|Un plan mejor.
didesnis|más grande|Didesnis butas.|Un piso más grande.
gražesnis|más bonito|Gražesnė vieta.|Un sitio más bonito.
geriausias|el mejor|Geriausias draugas.|El mejor amigo.
didžiausias|el más grande|Didžiausias ežeras.|El lago más grande.
seniausias|el más antiguo|Seniausias miestas.|La ciudad más antigua.
negu|que (comparación)|Geriau negu vakar.|Mejor que ayer.`,
          p: `
Vilnius yra didesnis už Kauną.|Vilna es más grande que Kaunas.|«už» + acusativo = que.
Šiandien šilčiau negu vakar.|Hoy hace más calor que ayer.
Tu esi mano geriausias draugas.|Eres mi mejor amigo.
Nemunas yra ilgiausia Lietuvos upė.|El Nemunas es el río más largo de Lituania.`,
          n: [
            ['Comparativo y superlativo', 'Comparativo: -esnis / -esnė. Superlativo: -iausias / -iausia.'],
          ],
          q: `
«El más bonito»|gražiausias|gražesnis|gražus|-iausias = superlativo.
«Más grande que la casa»|didesnis už namą|didesnis už namas|didesnis namo|už + acusativo.`,
        },
        {
          title: 'Adverbios',
          w: `
greitai|rápido|Jis greitai kalba.|Habla rápido.
lėtai|despacio|Eik lėtai.|Camina despacio.
gražiai|bonito, bien|Ji gražiai rašo.|Escribe bonito.
sunkiai|con dificultad|Sunkiai sekasi.|Cuesta.
lengvai|fácilmente|Lengvai išmokau.|Lo aprendí fácilmente.
daug|mucho (cantidad)|Daug darbo.|Mucho trabajo.
mažai|poco|Mažai laiko.|Poco tiempo.
beveik|casi|Beveik viskas.|Casi todo.`,
          p: `
Jis kalba labai greitai.|Habla muy rápido.
Turiu daug darbo.|Tengo mucho trabajo.|«daug» + genitivo.
Liko mažai laiko.|Queda poco tiempo.
Lietuvių kalba nėra lengva, bet įdomi.|El lituano no es fácil, pero es interesante.`,
          n: [
            ['Adjetivo → adverbio', 'geras → gerai, greitas → greitai, gražus → gražiai.'],
          ],
          q: `
Adverbio de «lėtas»|lėtai|lėtas|lėtu|-as → -ai.
«Mucho trabajo»|daug darbo|daug darbas|labai darbas|daug + genitivo.`,
        },
      ],
    },
    {
      id: 'preposiciones',
      title: 'Preposiciones',
      icon: 'arrows',
      lessons: [
        {
          title: 'Con genitivo',
          w: `
ant|sobre|Ant stalo.|Sobre la mesa.
prie|junto a|Prie lango.|Junto a la ventana.
iš|de, desde|Iš mokyklos.|De la escuela.
nuo|desde|Nuo ryto.|Desde la mañana.
iki|hasta|Iki vakaro.|Hasta la noche.
dėl|por, a causa de|Dėl lietaus.|Por la lluvia.
už|detrás de|Už namo.|Detrás de la casa.`,
          p: `
Puodelis ant stalo.|La taza está sobre la mesa.
Dirbu nuo ryto iki vakaro.|Trabajo de la mañana a la noche.
Sėdžiu prie lango.|Estoy sentado junto a la ventana.
Grįžtu iš darbo.|Vuelvo del trabajo.
Vėluoju dėl lietaus.|Llego tarde por la lluvia.`,
          n: [
            ['Regla', 'ant, prie, iš, nuo, iki, dėl, be y šalia piden siempre genitivo.'],
          ],
          q: `
«Sobre la silla»|ant kėdės|ant kėdę|ant kėdė|ant + genitivo.`,
        },
        {
          title: 'Con acusativo e instrumental',
          w: `
į|a, hacia|Į Vilnių.|A Vilna.
per|a través de, por|Per parką.|Por el parque.
apie|sobre, acerca de|Apie Lietuvą.|Sobre Lituania.
pas|a casa de|Pas draugą.|A casa de un amigo.
prieš|antes de, hace, contra|Prieš savaitę.|Hace una semana.
su|con|Su draugu.|Con un amigo.
po|debajo de; después de|Po stalu.|Debajo de la mesa.
tarp|entre|Tarp medžių.|Entre los árboles.`,
          p: `
Einu pas draugą.|Voy a casa de un amigo.
Kalbame apie orą.|Hablamos del tiempo.
Katė po stalu.|El gato está debajo de la mesa.
Prieš savaitę buvau Kaune.|Hace una semana estuve en Kaunas.
Kava su pienu.|Café con leche.`,
          n: [
            ['Cada preposición, su caso', 'į, per, apie, pas, prieš, už (que) → acusativo. su, ties, sulig → instrumental. tarp → genitivo.'],
            ['po cambia', 'po stalu (debajo, instrumental) · po pietų (después, genitivo) · po parką (por el parque, acusativo).'],
          ],
          q: `
«Con mi hermano»|su broliu|su brolį|su brolio|su + instrumental.
«Sobre Vilna»|apie Vilnių|apie Vilniaus|apie Vilnius|apie + acusativo.`,
        },
      ],
    },
    {
      id: 'conversaciones-complejas',
      title: 'Conversaciones complejas',
      icon: 'comments-question',
      lessons: [
        {
          title: 'Opinar',
          w: `
manau|creo, opino|Manau, kad tiesa.|Creo que es verdad.
sutinku|estoy de acuerdo|Visiškai sutinku.|Totalmente de acuerdo.
nesutinku|no estoy de acuerdo|Atsiprašau, nesutinku.|Perdone, no estoy de acuerdo.
tačiau|sin embargo|Tačiau yra problema.|Sin embargo hay un problema.
nors|aunque|Nors šalta, einu.|Aunque hace frío, voy.
tiesa|verdad|Tai tiesa.|Es verdad.
svarbu|es importante|Labai svarbu.|Muy importante.`,
          p: `
Man atrodo, kad tu teisus.|Me parece que tienes razón.
Visiškai sutinku.|Estoy totalmente de acuerdo.
Nors lyja, eisiu pasivaikščioti.|Aunque llueve, iré a pasear.
Ką tu apie tai manai?|¿Qué opinas de esto?
Svarbu kalbėti kiekvieną dieną.|Es importante hablar cada día.`,
          n: [
            ['Teisus / teisi', '«tener razón» es ser «teisus» (hombre) o «teisi» (mujer).'],
          ],
          q: `
«Aunque»|nors|nes|todėl|nors = aunque.`,
        },
        {
          title: 'Hipótesis y condicional',
          w: `
jeigu|si (condición)|Jeigu galėsiu.|Si puedo.
būčiau|sería, estaría|Būčiau laimingas.|Sería feliz.
norėčiau|querría|Norėčiau arbatos.|Querría té.
galėčiau|podría|Galėčiau padėti.|Podría ayudar.
turėtum|deberías|Turėtum pailsėti.|Deberías descansar.
svajonė|sueño (deseo)|Mano svajonė.|Mi sueño.
laimingas|feliz|Laimingas žmogus.|Persona feliz.`,
          p: `
Jeigu turėsiu laiko, ateisiu.|Si tengo tiempo, iré.|Condición real: futuro + futuro.
Jeigu turėčiau pinigų, keliaučiau.|Si tuviera dinero, viajaría.
Norėčiau gyventi prie jūros.|Me gustaría vivir junto al mar.
Tu turėtum pailsėti.|Deberías descansar.`,
          n: [
            ['Condicional', 'Infinitivo sin -ti + -čiau, -tum, -tų, -tume, -tumėte, -tų: būčiau, būtum, būtų…'],
            ['Frente al español', 'Donde español dice «si tengo tiempo», lituano usa futuro: jeigu turėsiu laiko.'],
          ],
          q: `
«Si tuviera tiempo, leería»|Jeigu turėčiau laiko, skaityčiau.|Jeigu turiu laiko, skaitau.|Jeigu turėjau laiko, skaičiau.|Condicional en las dos partes.`,
        },
      ],
    },
  ],
}
