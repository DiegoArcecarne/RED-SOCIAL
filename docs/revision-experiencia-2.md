# Revisión de experiencia 2: selectores, filtros y formularios (diciembre de 2026)

La primera revisión (`revision-experiencia.md`, PR #44 a #47) arregló errores y navegación.
La app seguía sin sentirse fácil. Este recorrido mira, pantalla por pantalla (iPhone simulado,
390 × 844), los controles que se tocan: selectores, chips, pestañas, filtros, formularios y
menús. Para cada zona con problema se montaron opciones dentro de la app para elegir
probándolas.

**Decidido: se quedan las recomendadas en todas las zonas.** Son la única versión de la app;
las alternativas y el selector de opciones (la pantalla `#/opciones` y el botón flotante) se
han quitado. El código está en `prototipo/interfaz.js`.

## Lo que hacía la app difícil

| # | Dónde | Qué pasa | Por qué molesta |
|---|---|---|---|
| 1 | Todos los selectores (`.iseg`) | La opción elegida es gris `#212124` sobre gris `#161618`. | No se ve qué está elegido. Es el fallo que más se repite: filtros, crear plan, agenda, mensajes, ajustes. |
| 2 | Selectores y chips | Texto de 10 px con el icono encima. | Por debajo de 12 px no se lee bien en un móvil; el icono encima hace los botones altos y estrechos. |
| 3 | Etiquetas y títulos de sección | Mayúsculas de 12 px en gris (TÍTULO, VALORACIONES DE PLANES). | Las mayúsculas pequeñas se leen peor y todo parece igual de importante. |
| 4 | Pestañas Planes / Publicaciones | Icono de cuadrícula y de "play" encima de un texto de 10 px. | Los iconos no dicen qué hay detrás. |
| 5 | Filtros de Descubrir | El panel se abre dentro de la lista y la empuja; cinco filas de botones sin título; "Todos" y "Todo" repetidos tres veces. | No se sabe qué fila es cada cosa ni cuántos planes quedarán hasta cerrar. |
| 6 | Filtros de Descubrir | Para ver "qué hay hoy" hacen falta tres toques. | Es la pregunta más común en una app de planes. |
| 7 | Tarjetas de Descubrir | Tres por fila, título y hora de 11–12 px encima de la foto. | Sobre fotos con luces no se lee; no se ve dónde es el plan sin entrar. |
| 8 | Crear plan | Doce campos seguidos; la portada antes que el tema (y la portada depende del tema). | Abruma y el orden no ayuda. |
| 9 | Crear plan | Fecha con el selector del sistema (`mm/dd/yyyy, --:--` en un navegador en inglés). | Para elegir "el sábado a las 21:00" hay que abrir un calendario y una rueda. |
| 10 | Crear plan | "Selecciona en el mapa" no hace nada; debajo hay un desplegable que sí. | Un control que no responde. |
| 11 | Temas y días en fila | Fila con desplazamiento lateral: parte de las opciones no se ve. | Lo que no se ve no se elige. |
| 12 | Menú "···" | Cada acción en una caja con una flecha. | La flecha hace pensar que se abre otra pantalla; "Reportar" va mezclado con el resto. |
| 13 | Ajustes ▸ Mensajes | "Como solicitud" se sale de su botón. | Texto montado sobre el botón de al lado. |
| 14 | Ficha del plan | "Por qué ves este plan" con tres enlaces subrayados y "Reportar este plan" en medio. | Distrae de lo que importa: qué, cuándo, dónde y quién va. |
| 15 | Ficha del plan | El botón principal dice "Me interesa · a mi agenda". | Dos ideas en un botón; no queda claro qué pasa al tocarlo. |
| 16 | Ajustes | Una lista de más de 30 filas: cuenta, privacidad, mensajes, seguridad, pagos y herramientas de prueba. | Cuesta encontrar un ajuste. |
| 17 | Mapa | Sin filtros; abajo, cuatro planes cualquiera. | Enseña lugares, no los planes que buscas. |
| 18 | Notificaciones | Calendario y engranaje sin texto arriba. | El engranaje puede ser ajustes generales o de avisos. |
| 19 | Pestañas del perfil | Icono y texto de 11 px (Publicado, Vividos, Reseñas...). | Igual que las de Descubrir (punto 4). |
| 20 | Registro ▸ Antes de empezar | Fecha de nacimiento con el calendario del sistema (`mm/dd/yyyy`). | Para una fecha de hace 30 años hay que retroceder mes a mes. |
| 21 | Registro y entrar | Las contraseñas no se pueden ver. | Un error al escribirla se descubre al fallar. |
| 22 | Alta | El avance son dos rayas sin texto. | No se sabe cuánto queda. |
| 23 | Videollamada | "Salir" es una X roja; Micro, Cámara y Mano no dicen si están encendidos. | Una X suele cerrar sin consecuencias; aquí te saca de la llamada. |
| 24 | Lanzar una chispa | Temas y "Cuándo" en filas con desplazamiento lateral. | Igual que el punto 11. |

## Lo que se quedó en cada zona

Se eligió la recomendada en todas. La tabla deja las alternativas que se probaron, para saber
por qué se descartaron.

| Zona | Antes | Opción A | Opción B | Elegida |
|---|---|---|---|---|
| Selectores, chips y textos | Gris sobre gris, 10 px | **Contraste**: lo elegido en blanco con texto negro; 13 px con el icono al lado; etiquetas y títulos sin mayúsculas | **Azul con marca**: lo elegido en el azul de la app y con un check | A (el azul se reserva para el botón principal de cada pantalla) |
| Pestañas de Descubrir | Icono y texto de 10 px | **Texto** de 15 px con línea debajo | **Pastilla** | A |
| Filtros | Panel dentro de la lista | **Hoja de filtros** desde abajo, con cada grupo titulado y "Ver 12 planes" | **Atajos y hoja**: Hoy, Mañana, Este finde, Gratis y Videollamada a un toque; el resto, en la hoja | B |
| Tarjetas de planes | 3 por fila, texto sobre la foto | **Dos columnas**: foto y, debajo, cuándo, título, lugar y precio | **Lista**: foto a un lado y los datos al otro | A |
| Crear plan | Formulario largo | **Por pasos**: Qué, Cuándo y dónde, Cómo es, Revisa (con "Cambiar" en cada dato) | **Lo esencial**: título, tema, cuándo y dónde; el resto en "Más opciones" con lo que lleva puesto | A |
| Menús de acciones | Cajas con flecha | **Lista limpia**: filas a todo el ancho, sin flechas, "Reportar" separada al final | — | A |
| Ficha del plan | Recomendación y reporte en medio | **Ficha limpia**: eso va en un botón "···" arriba; el botón principal dice "Guardar en mi agenda" | — | A |
| Ajustes | Una lista larga | **Por secciones**: Cuenta, Privacidad, Seguridad, General y Prototipo, cada una con lo que contiene | — | A |
| Mapa | Sin filtros | **Con filtros**: los atajos de Descubrir y el botón Filtros; lugares sin planes que encajen, atenuados; abajo, todos los que encajan y cuántos son | — | A |
| Notificaciones | Iconos sueltos | **Con texto**: "Agenda" y "Avisos" | — | A |
| Registro y acceso | Calendario, contraseñas ocultas, rayas | **Más claro**: día, mes y año en desplegables; "Mostrar" en cada contraseña; "Paso 1 de 2" | — | A |
| Videollamada | X roja y botones sin estado | **Botones que dicen qué hacen**: Salir con su icono; Silenciar / Activar micro, Apagar / Encender cámara, Pedir turno / Bajar la mano; el aviso de "Estás mirando", en un recuadro legible | — | A |

Las pestañas del perfil son como las de Descubrir. Los filtros son los
mismos en Descubrir y en el Mapa: lo que se pone en uno vale para el otro.

Arreglos que van con lo elegido:

- **Fecha con botones** al crear un plan: Hoy, Mañana y los cinco días siguientes
  ("sáb 13"), "Otro día" abre el calendario, y la hora aparte (20:00 si no se toca). Debajo se
  lee la fecha completa ("sábado 12 de diciembre · 20:00").
- Sin "Selecciona en el mapa", que no hacía nada (punto 10).
- Temas y días en varias filas, todos a la vista (punto 11).
- La hoja de filtros dice cuántos planes quedan mientras se elige; si no queda ninguno, el
  botón lo dice ("Ningún plan con estos filtros") y no se puede pulsar.
- En los atajos, el elegido lleva un check; un filtro puesto desde la hoja que no es atajo
  (un tema, un tamaño) sale primero como chip con su aspa.
- Texto que no cabe en un selector pasa a dos líneas en vez de salirse (punto 13).
- `--ink-dim` sube de `#6c6c73` a `#8d8d95` para que el texto secundario se lea sobre negro.

## Crear plan: filas en vez de paredes de botones

Los ocho días y los ocho temas en botones ocupaban media pantalla y empujaban hacia abajo
lo importante (título, descripción, lugar). Ahora:

- **Tema** y **Cuándo** son una fila cada uno, del alto de un campo, que dice lo elegido
  ("Cultura", "domingo 13 de diciembre · 20:00") o lo que falta ("Elige día y hora").
- Al tocarla se abre una hoja desde abajo. Tema: la lista con el elegido marcado; un toque
  elige y cierra. Cuándo: los días en botones, "Otro día", la hora y "Listo".
- Es el mismo patrón que el lugar: un campo cerrado que se abre al tocarlo. Así cada paso
  cabe en una pantalla.
- La portada, más baja (3:1 en vez de 16:9).
- **Paso 3 (Cómo es)**, igual: Tamaño del grupo ("Mediano · de 6 a 20 personas"), Precio,
  Quién puede ir y Grupo organizador son filas. Cada hoja explica las opciones (cuánta gente
  es cada tamaño, qué significa "Con aprobación"). Si eliges "De pago", aparecen debajo el
  precio por plaza y la política de cancelación, también en fila, con lo que significa cada
  política. "Grupo organizador" solo sale si eres admin de algún grupo.

## Chispas en Descubrir

Las chispas salían encima de todos los planes con un título suelto y una fila de tarjetas:
ocupaban la primera pantalla y no se entendía qué eran. Se probaron tres versiones:

- **Antes**: la tira de siempre.
- **Una fila (elegida)**: "3 chispas buscando gente" con sus títulos; al tocarla se
  abren todas. Los planes empiezan justo debajo.
- **Entre los planes** (descartada): un bloque enmarcado con una frase que explica qué es una chispa,
  después de los cuatro primeros planes.

## Lugar del plan: buscador en vez de desplegable

Al crear un plan, el lugar se elegía en un desplegable con todos los sitios. Con ocho sitios
funciona; con miles es imposible, y si el sitio no estaba no había forma de seguir.

Ahora:

- El campo *Lugar* es un botón "Busca un sitio o una dirección" que abre una hoja con un
  buscador. Busca por nombre, calle, ciudad o hashtag, sin importar tildes ni mayúsculas, y
  enseña como mucho 8 resultados.
- Sin escribir nada salen primero los sitios que ya usaste (donde organizaste o te apuntaste
  y los que añadiste) y después otros.
- Si lo que escribes no coincide con ningún sitio, la última fila es "Añadir «lo escrito»":
  pide nombre (ya relleno), dirección y ciudad (la tuya), y el sitio queda elegido en el plan
  y guardado para los siguientes. Sin dirección no se guarda.
- El sitio elegido se ve con nombre, dirección y ciudad, y un "Cambiar".

**Para el servidor:** la búsqueda no puede ir en el móvil. Hace falta
`GET /lugares?q=&cerca=lat,lng` que busque por texto (sin tildes) y ordene por cercanía, con
un límite de resultados, y `POST /lugares` para un sitio nuevo con nombre, dirección y
ciudad. El servidor geocodifica la dirección para ponerlo en el mapa, comprueba si ya existe
uno igual a pocos metros (y propone ese en vez de duplicarlo) y le pasa los filtros de
contenido al nombre. Un sitio creado por alguien queda `creado_por` esa persona y puede
reclamarlo después su negocio. Lugar nuevo en `docs/modelo-datos.md`: dirección, ciudad,
`creado_por` y `estado`.

## Pantallas revisadas sin opciones propias

Recorridas una a una con las opciones elegidas. Sus problemas eran los generales
(selectores, pestañas, títulos en mayúsculas, chips en fila lateral) y quedan resueltos con
esas opciones; no tienen otro fallo que justifique una alternativa:

| Pantalla | Veredicto |
|---|---|
| Perfil propio y ajeno | Pestañas con texto (como las pestañas de Descubrir); filtro Todo / De planes / Tu vida, legible. |
| Mensajes | Chats, Planes y Solicitudes con lo elegido visible (selectores con contraste). |
| Chat | Burbujas, plan compartido y caja de mensaje como en cualquier app de mensajería. |
| Grupos y grupo | Lista y ficha del grupo claras; roles con su etiqueta. |
| Chispas y chispa | "Me apunto", "Quizás" y "Escribir" con texto; condiciones de la chispa explicadas abajo. |
| Lanzar una chispa | Temas y cuándo, ya en varias filas (punto 24). |
| Nueva publicación | Selectores con lo elegido visible y vista previa grande. |
| Buscar | Pestañas Todo, Personas, Planes y Temas con su número. |
| Agenda | Día, Semana, Mes y Año legibles; leyenda de colores con texto. |
| Bienvenida y código | Botones grandes, una acción principal por pantalla. |
| Crear grupo | Antes, tres botones diminutos (No, Miembro, Admin) por cada persona. Ahora se toca la fila para añadir o quitar, sale cuántas van y solo quien está dentro muestra "Hacer admin". |
| Pagos y reembolsos | Estados de cada pago (retenido, pagado, reembolsado) y fecha a 12,5 px; acciones "Recibo" y "Tengo un problema" con texto. |
| Configura tus cobros | La nota de Stripe del final salía como texto grande pegado al botón: ahora es nota pequeña y gris, separada. Hueco entre el aviso del 85 % y "Cobras como". |
| Administración | Cifras del resumen, tablas y documentos con sus etiquetas a 12,5 px; pestañas que se deslizan. Herramienta interna, sin otra opción. |
| Moderación | Gravedad y tiempo de cada caso a 12,5 px; acciones con texto (Desestimar, Retirar, Más acciones). |
| Seguridad | Estado de cada ajuste (Sin teléfono, Desactivada, Verificada) a 12,5 px; "Eliminar cuenta" en rojo y al final. |
| Editar perfil, Nuevo perfil | Formulario corto con contador en cada campo y explicación del nombre de usuario. |
| Emitir en directo | Plan desde el que se emite, título y aviso de permisos antes del botón. |
| Stories | Número de stories, nombre y hora a 12,5 px (antes 11 px). |
| Menciones | Aceptar y Quitar en cada mención, con el texto a la vista. |
| Tus intereses, Tus datos | Interruptores con su explicación y temas como chips; descarga de datos con un botón. |
| Contactos de confianza, Cuentas bloqueadas, Tus reportes, Estado de tu cuenta | La explicación del pie o de arriba salía a 16 px en blanco: ahora es nota gris de 12,5 px. |
| Solicitudes | Abierta sin plan daba un error de JavaScript y la pantalla quedaba vacía; ahora explica que se abren desde la ficha del plan. |
| Seguidores, temas (#rooftopmadrid), Editar plan | Sin fallos: lista con acción por persona, planes y publicaciones del tema, aviso si no eres el anfitrión. |

Comprobado a 390 px con las opciones elegidas: sin scroll horizontal ni errores en
ninguna, y sin textos de menos de 12 px salvo los contadores dentro de los círculos de las pestañas
de Administración.

## Cómo se dejó solo lo elegido

- Las ramas de "Como ahora" y de las opciones descartadas se borraron del código, y el CSS de
  las opciones elegidas se aplica siempre.
- Las pruebas automáticas ya describen la app elegida (antes fijaban "Como ahora").
- Comparación píxel a píxel de 29 pantallas entre la app con las recomendadas y la app final:
  idénticas, salvo la descripción de Ajustes ▸ Prototipo, que ya no habla de opciones.

## Para el servidor y las apps

Salvo el lugar del plan (búsqueda y alta de lugares, arriba), nada cambia en los datos ni en
el servidor: son decisiones de interfaz que las apps tienen que copiar.
