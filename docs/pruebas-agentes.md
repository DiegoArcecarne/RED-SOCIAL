# Pruebas con agentes

Personas simuladas usan Plannet en un navegador de verdad (Chromium, 390x844), tocando la
interfaz como una persona. Todo lo que hacen se guarda para analizarlo después, y cada pantalla
se revisa en busca de fallos de diseño y usabilidad.

## Cómo funciona

Hay dos tipos de agente, para repartir bien la actividad y el gasto:

- **Usuarios simulados** (`scripts/agentes/simular.js`, sin IA y sin coste de tokens). Cada uno
  se registra con su propia cuenta (email, código, edad, perfil e intereses) y hace unas 30
  acciones según su forma de usar la app: exploradora, social u organizadora. Las acciones son
  mirar, filtrar, abrir planes, apuntarse, me gusta, comentar, publicar, seguir, buscar, lanzar
  chispas y animarse a ellas, escribir mensajes, usar el mapa y editar el perfil. Una semilla
  fija hace que dos ejecuciones con los mismos parámetros sean comparables. Ponen casi toda la
  actividad.
- **Agentes con IA** (tres, con un tope de trabajo cada uno). Cada uno es un personaje con su
  propia zona de la app. Escriben el contenido con su voz y miran las capturas para juzgar lo
  que un script no puede: si algo se entiende, si sobran pasos, si falta una confirmación.
  - Nerea, recién llegada: alta y primeros pasos.
  - Tomás, organizador: crear planes, grupos y cobros.
  - Rocío, muy social: publicaciones, mensajes y privacidad.

Las dos partes usan `scripts/agentes/lib.js`. Después de cada acción, la librería revisa la
pantalla y apunta, con su captura, lo que se puede medir:

- scroll horizontal;
- controles que se salen de la pantalla;
- zonas de toque de menos de 32 px;
- texto cortado sin "…";
- texto fuera del margen de 16 px;
- botones principales tapados;
- pantallas vacías;
- errores de JavaScript.

Cada acción acaba de una de tres formas: **bien**; **bloqueo previsto**, cuando la app no la
permite a propósito y lo explica en pantalla (por ejemplo, escribir a un desconocido sin estar
verificado), o **fallida**. Solo las fallidas cuentan como problema. La zona de toque cuenta la
capa invisible (`::after`) que algunos controles usan para agrandarla sin mover el diseño.

## Cómo lanzarlo

```bash
node scripts/agentes/simular.js 9 30     # 9 usuarios, 30 acciones cada uno (unos 3 minutos)
node scripts/agentes/informe.js          # junta todo en pruebas/agentes/<fecha>/resumen.md
```

## Qué se guarda (`pruebas/agentes/<fecha>/`)

| Archivo | Qué es |
|---|---|
| `*/actividad.jsonl` | Una línea por acción: quién, qué, con qué datos, si salió bien, el aviso que dio la app y la pantalla |
| `*/hallazgos.jsonl` | Fallos detectados automáticamente, con la captura |
| `ia/*/hallazgos-ia.json` | Hallazgos de los agentes con IA: pantalla, tipo, gravedad, qué pasa, por qué importa y propuesta |
| `*/contenido-<agente>.json` | Lo que ha creado cada uno: publicaciones, comentarios, me gusta, chispas, mensajes, a quién sigue, planes |
| `*/estado-<agente>.json` | Su localStorage completo, para cargarlo en la app y ver su cuenta tal como quedó |
| `resumen.md` y `resumen.json` | Totales, tasa de éxito por acción, lo que no se pudo hacer y los hallazgos agrupados |

Sin servidor, cada cuenta vive en su propio navegador. Los agentes interactúan con las personas
de ejemplo (Lucía, Marco, David…), pero no ven lo que publican los demás agentes. Para que se
vean entre ellos hace falta el servidor.

## Primera ronda (17 de diciembre de 2026)

En total, 13 agentes y 420 acciones:

- **Agentes:** 9 usuarios simulados y 3 con IA. Rocío hizo dos sesiones, la segunda con la
  cuenta de demostración, así que el resumen cuenta 13 cuentas.
- **Contenido creado:** 24 publicaciones, 26 comentarios, 18 me gusta, 23 chispas, 11 mensajes,
  19 personas seguidas, 8 planes con plaza y 1 plan creado.
- **Errores de JavaScript:** ninguno.
- **Coste:** los tres agentes con IA gastaron unos 300.000 tokens en total. Los usuarios
  simulados no gastan tokens.

### Fallos, de más a menos grave

Están arreglados los 18 (comprobaciones "agentes 1" a "agentes 18" en `scripts/smoke-test.js`).
La segunda ronda lo confirma (abajo).

| # | Gravedad | Pantalla | Qué pasa | Fuente | Estado |
|---:|---|---|---|---|---|
| 1 | Alta | Reportar | "Bloquear también" viene activado: reportar bloquea sin querer. Además, el botón "Enviar reporte" queda cortado por abajo | Rocío | Arreglado: viene desactivado y el botón tiene sitio al pie |
| 2 | Alta | Menú del perfil | Con alguien ya bloqueado sigue poniendo "Bloquear", y al tocarlo lo desbloquea sin confirmar | Rocío | Arreglado: el menú ya cambiaba a Desbloquear (el fallo era del guion de Rocío); ahora bloquear y desbloquear piden confirmación y explican qué pasa |
| 3 | Alta | Crear plan de pago | Los datos de cobro (nombre, DNI, dirección, IBAN) se piden al publicar, no al elegir "De pago", y repiten datos que la verificación ya tiene | Tomás | Arreglado en parte: al elegir "De pago" se avisa de que hará falta el IBAN y los datos fiscales, y el nombre viene de la verificación. El DNI y la dirección se siguen pidiendo porque los exige el proveedor de pagos |
| 4 | Media | Toda la app | Los avisos (toast) duran mucho, siguen en pantalla al cambiar de pantalla y tapan el título y el botón atrás | Nerea, Tomás, Rocío | Arreglado: duran según lo largo del texto, salen debajo de la cabecera, se cierran al tocarlos y al cambiar de pantalla |
| 5 | Media | Ficha del plan | La barra fija de abajo tapa contenido ("Quién asiste", QR de llegada), y el anfitrión ve un precio como si fuera a comprar | Nerea, Tomás | Arreglado: barra opaca con borde; el anfitrión ve "Tu plan" y sus apuntados |
| 6 | Media | Ficha del plan | "Verifícate para ir" no explica por qué hace falta verificarse, ni siquiera en un plan gratis | Nerea, simulados (11 veces sin verificar) | Arreglado: debajo del precio pone que todos van con la identidad verificada; la hoja explica el resto |
| 7 | Media | Verificación | Cinco pasos sin progreso ni estado de espera; solo se puede hacer foto, no subirla | Nerea | Arreglado: barra de pasos, opción de subir una foto y aviso de no cerrar mientras comprueba |
| 8 | Media | Mensajes | El primer mensaje a quien no sigues se queda como solicitud, y solo lo dice un texto gris al pie. Después no hay campo para escribir, sin más explicación | Nerea, simulados (9 veces) | Arreglado: antes de escribir, una tarjeta lo explica; después, qué pasa y cuándo vuelve el campo |
| 9 | Media | Crear plan · Revisa | No salen la cancelación ni el grupo organizador, y la fila "Grupo" enseña el tamaño | Tomás | Arreglado: salen Cancelación, Tamaño (con cuántas personas) y Organiza |
| 10 | Media | Crear plan · precio | El campo de precio no tiene etiqueta ni "€" | Tomás | Arreglado: etiqueta "Precio por plaza" y "€" dentro del campo |
| 11 | Media | Ajustes · Privacidad | El ajuste se llama "Perfil público" (al revés de lo que se busca) y las consecuencias solo se explican después del cambio. En el selector de mensajes, "Como solicitud" se parte en dos líneas | Rocío | Arreglado: se llama "Perfil privado" y explica qué cambia antes de tocarlo; "Solicitud" cabe en una línea |
| 12 | Media | Perfil inexistente | Pantalla negra con "Perfil no encontrado", sin cabecera ni botón para volver | Rocío | Arreglado: cabecera con atrás, explicación y botón para volver a Descubrir |
| 13 | Baja | Perfil, Descubrir | Zonas de toque pequeñas: @usuario (20 px de alto), cifras del perfil (17 px), línea del plan destacado en Descubrir (23 px), "Ver todo" (15 px) | automático | Arreglado: una capa invisible agranda el toque a 32 px o más sin mover el diseño; la revisión automática ya la cuenta |
| 14 | Baja | Perfil | Las pestañas se cortan ("Publica…", "Guarda…") | Tomás | Arreglado: en tu perfil, con cinco pestañas, cada una ocupa lo que mide su nombre (en el de otros, con cuatro, ya cabían) |
| 15 | Baja | Agenda | Hay un anuncio "Patrocinado" entre los días de la agenda | Tomás | Arreglado: el anuncio se queda (es parte del producto), pero va debajo de la semana, separado y con el día para el que es |
| 16 | Baja | Buscar | "senderismo" no encuentra nada, aunque hay planes de montaña, y no propone alternativas | Nerea | Arreglado: la búsqueda entiende sinónimos (senderismo, monte, sierra…) y, si no encuentra nada, propone temas y planes populares |
| 17 | Baja | Aviso de cambio | Dice "avisamos a 0 personas" en un plan sin apuntados | Tomás | Arreglado: con nadie apuntado lo dice así, con una persona va en singular, y el botón pasa a "Publicar" |
| 18 | Baja | Crear grupo | Lista de miembros larga y sin buscador | Tomás | Arreglado: buscador por nombre o @usuario; arriba quien ya está dentro y quien conoces; sin bloqueados |

## Segunda ronda (1 de enero de 2027)

Después de arreglar los 18 fallos, se lanzaron otra vez los 9 usuarios simulados con la misma
semilla y 30 acciones cada uno (`node scripts/agentes/simular.js 9 30`). No hubo agentes con
IA, así que no se gastaron tokens.

- **356 acciones:** 326 bien, 30 bloqueos previstos, **ninguna fallida** y **ningún error de
  JavaScript**.
- **Hallazgos automáticos: ninguno.** La primera pasada de esta ronda encontró más zonas de
  toque pequeñas: "Ver todo" de la tira de Descubrir, el nombre y la música de las
  publicaciones, sus botones de opciones y música, y la insignia "Sin verificar". Se
  agrandaron con la misma capa invisible.
- **Contenido creado:** 24 publicaciones, 17 comentarios, 21 me gusta, 28 chispas, 4 mensajes,
  15 personas seguidas y 4 planes con plaza. Resultados en `pruebas/agentes/2027-01-01/`.

El atajo de filtro que quedó sin confirmar en la primera ronda era un **fallo del script**. Las
pestañas Planes / Publicaciones están en la cabecera y el robot las buscaba dentro de
Descubrir. Cuando venía de Publicaciones no volvía a Planes, y los atajos no estaban en
pantalla. Corregido en `lib.js`: de 15 fallos de filtro se pasó a ninguno.

**Para pensar:** los 30 bloqueos previstos son casi todos la verificación: 24 veces alguien
sin verificar intentó escribir a un desconocido o ir a un plan. En esta ronda, 5 de los 9
usuarios simulados no se verificaron. La app lo explica bien, pero es el paso que más frena a
quien acaba de llegar. Conviene medirlo con personas reales: cuántos empiezan la
verificación, cuántos la terminan y en qué paso lo dejan.
