# Revisión de experiencia 2: selectores, filtros y formularios (diciembre de 2026)

La primera revisión (`revision-experiencia.md`, PR #44 a #47) arregló errores y navegación.
La app seguía sin sentirse fácil. Este recorrido mira, pantalla por pantalla (iPhone simulado,
390 × 844), los controles que se tocan: selectores, chips, pestañas, filtros, formularios y
menús. Para cada zona con problema hay opciones montadas **dentro de la app**, para elegir
probándolas: Ajustes ▸ Prototipo ▸ Opciones de diseño (`#/opciones`), o el botón flotante
"Opciones" en Descubrir, Mapa, Grupos y Perfil.

Cuando Diego elija, la opción elegida se queda como única, se borran las demás y el selector
de opciones sale de la app.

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

## Opciones para elegir

La recomendada va marcada. Sin tocar nada, la app arranca con las recomendadas; "Todo como
ahora" vuelve a la versión anterior para comparar.

| Zona | Como ahora | Opción A | Opción B | Recomendada |
|---|---|---|---|---|
| Selectores, chips y textos | Gris sobre gris, 10 px | **Contraste**: lo elegido en blanco con texto negro; 13 px con el icono al lado; etiquetas y títulos sin mayúsculas | **Azul con marca**: lo elegido en el azul de la app y con un check | A (el azul se reserva para el botón principal de cada pantalla) |
| Pestañas de Descubrir | Icono y texto de 10 px | **Texto** de 15 px con línea debajo | **Pastilla** | A |
| Filtros | Panel dentro de la lista | **Hoja de filtros** desde abajo, con cada grupo titulado y "Ver 12 planes" | **Atajos y hoja**: Hoy, Mañana, Este finde, Gratis y Videollamada a un toque; el resto, en la hoja | B |
| Tarjetas de planes | 3 por fila, texto sobre la foto | **Dos columnas**: foto y, debajo, cuándo, título, lugar y precio | **Lista**: foto a un lado y los datos al otro | A |
| Crear plan | Formulario largo | **Por pasos**: Qué, Cuándo y dónde, Cómo es, Revisa (con "Cambiar" en cada dato) | **Lo esencial**: título, tema, cuándo y dónde; el resto en "Más opciones" con lo que lleva puesto | A |
| Menús de acciones | Cajas con flecha | **Lista limpia**: filas a todo el ancho, sin flechas, "Reportar" separada al final | — | A |

Arreglos que van con las opciones A y B (no con "Como ahora"):

- **Fecha con botones** al crear un plan (A y B): Hoy, Mañana y los cinco días siguientes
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

## Pendiente para después de elegir

Lo que no tiene opciones aquí porque depende de lo elegido o es otro bloque:

- **Ficha del plan**: "Por qué ves este plan" con tres enlaces subrayados en medio de la
  ficha, y "Reportar este plan" entre el lugar y las reseñas. Mejor dentro del menú "···".
- **Ajustes**: una sola lista muy larga que mezcla cuenta, privacidad con selectores dentro y
  herramientas del equipo (administración, moderación). Agrupar en subpantallas con un
  resumen de lo puesto y sacar lo interno de la vista de usuario.
- **Mapa**: sin filtros (los de Descubrir no se aplican) y sin leyenda táctil.
- **Notificaciones**: los botones de agenda y ajustes de la cabecera solo tienen icono.

## Para el servidor y las apps

Nada cambia en los datos ni en el servidor: son decisiones de interfaz. El selector de
opciones (`opciones.js`) es solo del prototipo y no pasa a las apps.
