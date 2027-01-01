# Amberlingo

PWA en español para aprender idiomas del este de Europa. Lituano con curso completo (5 niveles, 71 lecciones) y curso básico (12 lecciones) de: letón, estonio, polaco, checo, eslovaco, húngaro, rumano, búlgaro, ucraniano, ruso, bielorruso, serbio, croata, bosnio, esloveno, macedonio y albanés.

Los cursos básicos viven en `src/data/langs/`. Las traducciones no han sido revisadas por hablantes nativos.

## Comandos
| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Desarrollo en http://localhost:5173 |
| `npm run build` | Comprueba tipos y genera `dist/` |
| `npm run preview` | Sirve `dist/` en http://localhost:4173 (con modo offline) |
| `npm run phone` | Sirve `dist/` en la red local (HTTP: sin modo offline) |
| `npm test` | Tests de fechas, rachas, SRS, corrección y ejercicios |
| `npm run content` | Revisa estructura y ortografía del curso |

## Instalar en el móvil
La instalación completa necesita HTTPS. Publica `dist/` en un hosting estático (Netlify, GitHub Pages, Cloudflare Pages...).
- Android (Chrome): menú ⋮ → Instalar aplicación.
- iPhone (Safari): Compartir → Añadir a pantalla de inicio.

El progreso vive en el dispositivo (localStorage). Exporta copias desde Perfil.

## Perfiles

Varios perfiles por dispositivo, cada uno con contraseña, avatar y progreso propios. Al crear uno se muestra un código de recuperación. No hay servidor: los perfiles no se sincronizan entre dispositivos (usa Exportar/Importar) y la contraseña no cifra los datos guardados.

## Estructura
- `src/data/` contenido del curso (una línea por palabra/frase)
- `src/lib/` reglas: rachas, XP, SRS, generador de ejercicios, audio, PWA
- `src/screens/`, `src/components/` interfaz

## Contenido y audio
La ortografía se valida con un diccionario Hunspell lituano; la gramática no ha sido revisada por un hablante nativo.
El audio usa la voz lituana del sistema (Web Speech). Sin ella se muestra la pronunciación aproximada.

Iconos: UIcons by Flaticon.
