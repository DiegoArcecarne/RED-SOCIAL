# Revisión de experiencia (diciembre de 2026)

Recorrido completo del prototipo en un iPhone simulado (390 × 844), pantalla por pantalla.
Salieron 33 puntos: 12 errores y 21 mejoras. Diego los validó todos y se hacen en cuatro
bloques, cada uno con su PR.

| Bloque | Puntos | Estado |
|---|---|---|
| 1. Errores | 1 a 12 | Hecho |
| 2. Navegación | 13 a 17 y 29 | Hecho |
| 3. Descubrir y ficha | 18 a 23 y 30 | Hecho |
| 4. Crear y cuenta | 24 a 28 y 31 a 33 | Hecho |

## Bloque 1: errores

1. **Se podía publicar un plan vacío** ("Plan sin título", "Plan creado desde el prototipo").
   Ahora título, lugar y fecha futura son obligatorios. Si falta algo, el campo se marca en
   rojo, se dice qué falta y se lleva hasta él. El lugar empieza sin elegir y la descripción
   puede quedar vacía.
2. **La ficha no decía qué día ni a qué hora era el plan.** Ahora la cabecera lleva
   "Hoy · 22:00", "Mañana · 20:30" o "lun 7 dic · 21:30", y la cuenta atrás queda debajo.
3. **Horas imposibles en los planes de ejemplo** (cena a las 10:30, cata a las 04:30). Cada
   plan tiene ahora su hora fija; el día sigue siendo relativo a hoy. Los atardeceres usan la
   hora de la puesta de sol del mes en Madrid. Las pruebas pasan a cualquier hora del día
   (comprobado en los 25 husos de UTC−12 a UTC+12).
4. **"En marcha · empieza en".** Un plan en curso dice "En marcha" (o "En directo") y
   "termina en …"; uno terminado, "Terminado" con su fecha.
5. **"Registrar mi llegada" horas antes y desde otra ciudad.** Fuera de la ventana de llegada
   (1 h antes a 4 h después), un plan libre ofrece "Me interesa · a mi agenda" y, una vez
   guardado, "En tu agenda · día y hora"; uno con plaza, "Tienes plaza · día y hora". Para la
   demo queda el enlace "Demo: registrar la llegada ya".
6. **Restos del nombre antiguo**: Pagos ("Stripe, no planes"), la cabecera y el remitente del
   SMS del registro, y el plan "Fiesta de lanzamiento de planes". Todo dice Plannet.
7. **Notificaciones "Anteriores" desordenadas.** Nuevas y anteriores van de la más reciente a
   la más antigua.
8. **El aviso con el código tapaba los pasos del registro.** Desaparece al usar el código.
9. **El anuncio de la agenda salía antes que tu plan.** Al revisarlo no era así: el anuncio
   ocupaba un día libre y la cata era al día siguiente. El código ya pone primero lo tuyo. Lo
   que sí molesta, los días libres que ocupan media pantalla, es el punto 30.
10. **Pines y nombres del mapa se pisaban** y el del plan secreto quedaba bajo el buscador.
    Nuevas posiciones con margen y la leyenda en una sola fila.
11. **Textos**: "1 planes" pasa a "1 plan", y los nombres acabados en punto ("Marco T.") no
    llevan otro.
12. **Las caras de "Quién asiste" cortaban las iniciales.** Menos solape y un borde del color
    del bloque.

## Bloque 2: navegación

13. **Doble cabecera en pantallas interiores.** La cabecera de la app (logo, lupa, campana y
    mensajes) solo sale en las cuatro secciones; el resto de pantallas llevan solo su barra
    con flecha, título y acción.
14. **Barra inferior siempre visible.** Ya solo sale en Descubrir, Mapa, Grupos y Perfil. En
    la ficha, el botón de apuntarse queda abajo del todo, sin otra barra debajo; en el chat,
    la caja del mensaje.
15. **Barras fijas transparentes.** Todas son opacas: no se lee el texto de debajo.
16. **Botones pequeños.** Lupa, campana y mensajes tienen 44 × 44 px de zona de toque, y los
    enlaces de texto ("Ver todas", "Marcar todo como leído", "Reportar este plan", "Por qué lo
    ves") 44 px de alto sin cambiar cómo se ven.
17. **Etiqueta "prototipo".** Sale de la cabecera; en Ajustes ▸ Prototipo pone "Versión de
    prueba".
29. **Videollamada.** Ocupa la pantalla entera (sin las barras de la app), las caras son más
    bajas cuando hay muchas y los botones para pedir turno y salir quedan fijos abajo.

## Bloque 3: Descubrir y ficha

18. **Tarjetas de Descubrir.** Cada una dice cuándo ("Ahora", "Hoy 22:00", "Mañana 20:30",
    "sáb 21:30") y, debajo, el precio en texto y cuántos van ("Gratis · 41 van", "35 € · 6 van").
    Sale el icono de la esquina, que confundía.
19. **Un solo buscador.** En Descubrir ▸ Planes se queda la barra y la lupa de la cabecera se
    esconde; en Publicaciones y en el resto de secciones vuelve la lupa.
20. **Pestañas.** Descubrir tiene dos: Planes y Publicaciones. Las stories y los directos van
    en la fila "Ahora mismo" arriba de Publicaciones ("Ver todo" abre su pantalla, `#/stories`).
    Las menciones están en Notificaciones (`#/menciones`), y si hay alguna pendiente la
    campana lleva un punto.
21. **Ficha más corta y en orden.** Primero los avisos (cancelado, reconfirma, en revisión) y
    el plan; luego entradas, tu plaza u organización, novedades, quién va, anfitrión y lugar.
    "Tu presencia en el plan" solo sale si vas o lo organizas, y "Aquí ahora", a la hora del
    plan. Seguridad: si no vas, solo "Reportar este plan"; si vas, contactos de confianza; el
    botón SOS, durante el plan (o con una alerta activa).
22. **"Con aprobación"** lleva una mano levantada; "Apuntarse", una entrada.
23. **"3 visibles"** pasa a "3 van" (o "3 que se ven" en los planes pequeños).
30. **Agenda semanal.** Los días libres seguidos van en una línea ("lun 30 a jue 3 · libres")
    que abre la vista de día.

## Bloque 4: crear y cuenta

24. **Portada al crear.** Fuera los colores: se ve la foto que tendrá el plan (la del tema, con
    la etiqueta "Foto del tema", o la de videollamada) y un botón "Subir foto" o "Cambiar".
25. **Menú Crear.** Plan y Chispa, grandes arriba; Publicación y Directo, debajo. Grupo se crea
    desde Grupos y el perfil profesional, desde Ajustes o el selector de perfiles.
26. **Registro corto y mirar sin cuenta.** "Ver planes sin cuenta" en la bienvenida; la cuenta
    se pide al apuntarse, escribir, comentar, seguir o publicar, con el motivo, y sin guardar
    nada mientras tanto. El alta pasa de ocho pantallas a cinco: cuenta, código, edad, perfil
    (solo nombre y usuario) e intereses. La verificación en dos pasos, en Ajustes ▸ Seguridad.
    Las sugerencias de a quién seguir salen ahora arriba de Publicaciones (PR #50).
27. **Ajustes.** Icono de engranaje de verdad y la pantalla se llama Ajustes.
28. **Perfil.** Una sola fila de pestañas con nombre (Publicado, Vividos, Reseñas, Etiquetas,
    Guardado); el filtro Todo / De planes / Tu vida, en chips ligeros.
31. **Avisos emergentes** arriba, sin tapar el botón principal.
32. **Espaciado** entre texto y controles en Chispas y en Buscar.
33. **Reportar una chispa**, dentro del menú "···".
