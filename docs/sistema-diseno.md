# Sistema de diseño

Seis reglas para toda la app. Cualquier pantalla nueva las sigue, y `scripts/smoke-test.js`
comprueba las que se pueden medir (las pruebas que empiezan por "diseño ·"). Los valores están
al final de `prototipo/styles.css`, en el bloque *Sistema*.

## 1. Jerarquía visual

Cada pantalla deja claro qué es lo importante y qué se puede hacer:

- **Una sola acción principal a la vista** (botón de acento: `.btn-primary`, `.btn-join`). El
  resto son secundarias, de cristal (`.btn-ghost`, `.ph-btn`).
- **Tres niveles de título:** pantalla (`--t-6`, 24 px), bloque (`--t-4`, 17 px) y texto
  (`--t-3`, 15 px). Sobre una portada, el título va en `--t-7` (32 px).
- **Tres niveles de texto por color:** `--ink` (lo principal), `--ink-soft` (lo que acompaña)
  y `--ink-dim` (detalles).

## 2. Cuadrícula de 8 puntos

Márgenes, rellenos y separaciones son múltiplos de 4 y, sobre todo, de 8: 4, 8, 12, 16, 24,
32 y 48 (`--s-1` a `--s-7`). Solo se permiten 1 o 2 px para filos y ajustes ópticos. El margen
lateral sigue siendo uno solo, 16 px (`--gutter`).

## 3. Escala tipográfica

Ocho tamaños y ningún otro:

| Variable | Tamaño | Para |
|---|---:|---|
| `--t-1` | 11 px | detalle: insignias, horas, contadores |
| `--t-2` | 13 px | secundario: subtítulos de fila, pistas |
| `--t-3` | 15 px | texto |
| `--t-4` | 17 px | título de fila, tarjeta y bloque |
| `--t-5` | 20 px | título destacado |
| `--t-6` | 24 px | título de pantalla |
| `--t-7` | 32 px | título sobre una portada |
| `--t-8` | 48 px | cifras grandes |

La única excepción es la cifra gigante de la portada de bienvenida (84 px).

### La letra y los pesos

La letra es Inter y va dentro de la app (`prototipo/fuentes/`, licencia OFL; en `standalone.html`
va incrustada), así se ve igual en todos los móviles y no se pide a ningún servicio de fuera.
Los títulos van en 800 y un poco apretados (-0,025 em), la marca en 900, las cabeceras de
bloque en 800 y los nombres de personas, planes y sitios en 700. El texto corrido, en 400.

### Sin viudas ni huérfanas

Ningún título ni párrafo deja una palabra sola en la última línea. Los títulos reparten las
palabras en líneas parecidas (`text-wrap: balance`), los párrafos lo evitan con
`text-wrap: pretty` y, además, `noViudas()` en `app.js` une las dos últimas palabras con un
espacio duro en todo lo que se pinta.

## 4. Imagen completa

Lo que tiene foto la enseña de borde a borde, detrás de la barra de arriba y con un degradado
hacia el fondo: la ficha del plan, el perfil, la cabecera de Descubrir, la chispa y el grupo
(`pageHero()` en `app.js`). La chispa usa su foto o la de su tema. El grupo usa la de su primer
plan con foto y, si no tiene ninguno, un bloque de color con su icono.

## 5. Vidrio en capas

Tres niveles, del más fino al más denso:

| Nivel | Variables | Dónde | Desenfoque |
|---|---|---|---|
| 1 · Tarjetas | `--g1`, `--g1-line` | bloques, filas de ajustes, tarjetas de planes y chispas | no (deja pasar la luz ambiental y pesa menos) |
| 2 · Flotantes | `--g2`, `--g2-line` | barra inferior, pestañas, barra de la ficha, filtros, buscador, botones redondos | 24 px |
| 3 · Encima de todo | `--g3`, `--g3-line` | hojas y avisos | 32 px y sombra |

Todos llevan un filo de luz arriba (`--g-hi`).

## 6. Luz ambiental

Detrás de todo hay una capa (`#ambient`) con la foto de lo que ves, muy desenfocada y con un
velo oscuro encima: tiñe el fondo del color del plan, la chispa, el grupo o el perfil, y se
transparenta en el vidrio. En las pantallas sin foto queda un brillo suave del acento. Es solo
decoración: no se lee ni se toca, y con "reducir movimiento" no se anima. `ambientFor()` y
`setAmbient()` en `app.js` eligen la foto de cada pantalla.

## Origen

Las reglas vienen de un reel de diseño de apps que proponía estas seis instrucciones. Del reel
solo se pudo leer el pie (el vídeo no se ve sin iniciar sesión en Instagram), así que la forma
de aplicarlas es nuestra.
