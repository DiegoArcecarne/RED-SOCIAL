# Prueba con agentes · 2026-12-17

13 agentes · 420 acciones · 88 % salieron bien · 0 errores de JavaScript

## Contenido creado

- publicaciones: 24
- comentarios: 26
- me gusta: 18
- chispas: 23
- mensajes: 11
- sigue: 19
- planes apuntado: 8
- planes creados: 1

## Acciones por tipo

| Acción | Veces | Bien |
|---|---:|---:|
| ver pantalla | 56 | 100 % |
| abrir plan | 47 | 100 % |
| me gusta | 28 | 100 % |
| mensaje | 27 | 41 % |
| comentar | 26 | 100 % |
| publicar | 24 | 100 % |
| apuntarse a un plan | 23 | 39 % |
| lanzar chispa | 23 | 100 % |
| filtrar | 22 | 41 % |
| seguir | 22 | 100 % |
| animarse a una chispa | 21 | 86 % |
| buscar | 20 | 100 % |
| mirar Descubrir | 15 | 100 % |
| registrarse | 13 | 100 % |
| mapa | 13 | 100 % |
| editar perfil | 11 | 100 % |
| verificar identidad | 7 | 100 % |
| perfil privado | 2 | 50 % |
| bloquear | 2 | 50 % |
| abrir ajustes privacidad | 1 | 100 % |
| quien me menciona | 1 | 100 % |
| reportar perfil | 1 | 0 % |
| enviar reporte | 1 | 0 % |
| confirmar bloqueo | 1 | 0 % |
| stories | 1 | 100 % |
| menciones solo quien sigo | 1 | 100 % |
| abrir menu perfil | 1 | 100 % |
| reportar | 1 | 100 % |
| motivo reporte | 1 | 100 % |
| crear grupo | 1 | 100 % |
| configurar cobros | 1 | 100 % |
| crear plan | 1 | 100 % |
| ficha plan propio | 1 | 100 % |
| aviso de cambio | 1 | 100 % |
| cobros | 1 | 100 % |
| agenda | 1 | 100 % |
| notificaciones | 1 | 100 % |

## Lo que no se pudo hacer

- **filtrar · sin detalle** · 13 veces (ana_ruiz, javi_mena, pablosoto, carmenvidal, omarh, irenegil, daniortega, martaleon) · #/feed
- **apuntarse a un plan · pulsado "Verifícate para ir" pero no queda apuntado** · 11 veces (nerea, lupardo, ana_ruiz, omarh, martaleon, daniortega) · #/plan/p3
- **mensaje · no se abre el chat ()** · 9 veces (lupardo, ana_ruiz, javi_mena, omarh, daniortega, martaleon) · #/u/lucia
- **mensaje · no se abre el chat (Publicación creada)** · 3 veces (lupardo, martaleon) · #/u/marco
- **animarse a una chispa · no hay chispas** · 3 veces (javi_mena) · #/chispas
- **mensaje · no se abre el chat (Siguiendo a Marco T.)** · 2 veces (daniortega) · #/u/nora
- **apuntarse a un plan · pulsado "Reservar · N €" pero no queda apuntado** · 1 veces (nerea) · #/plan/p3
- **mensaje · no hay botón Mensaje** · 1 veces (rocio) · #/u/marina
- **perfil privado · no encuentro Perfil privado; switches=N** · 1 veces (rocio) · #/ajustes/privacidad
- **reportar perfil · no hay Reportar** · 1 veces (rocio) · #/u/marina
- **enviar reporte · no hay Enviar** · 1 veces (rocio) · #/u/marina
- **bloquear · no hay Bloquear** · 1 veces (rocio) · #/u/marina
- **confirmar bloqueo · sin confirmación** · 1 veces (rocio) · #/u/marina
- **mensaje · no se abre el chat (Confirmado: ¡te esperamos!)** · 1 veces (javi_mena) · #/chat/c1797544157709ana
- **apuntarse a un plan · pulsado "Ver en directo" pero no queda apuntado** · 1 veces (ana_ruiz) · #/sala/p13
- **apuntarse a un plan · pulsado "Avísame cuando abra" pero no queda apuntado** · 1 veces (irenegil) · #/plan/p16

## Hallazgos de los agentes con IA

- **[3] Ficha de plan / apuntarse · error**: Tras verificarme, pulsar 'Reservar · 18 €' (y antes 'Verifícate para ir') no dejó el plan en state.joined: la acción se registró como fallida dos veces. *Propuesta:* Tras verificar volver a la ficha con la acción pendiente ya hecha o con confirmación clara; mostrar estado 'Apuntada' o error explícito. Revisar si es un fallo real o el pago simulado exige pasos extra. (`ia/nerea/capturas/actividad.jsonl (acciones 'apuntarse a un plan')`)
- **[3] Reportar perfil · usabilidad**: 'Bloquear también' viene activado por defecto; envié el reporte sin tocarlo y Lucía quedó bloqueada (toast: 'has bloqueado a Lucía'). Además el botón 'Enviar reporte' queda cortado por el borde inferior. *Propuesta:* Desactivar por defecto el bloqueo, o dejar claro el resultado en el botón; que el botón de enviar quede fijo y completo sobre el borde. (`ia/rocio/capturas/rocio2-23-reportar.png`)
- **[3] Menú de perfil ajeno · usabilidad**: Con la usuaria ya bloqueada, la opción sigue diciendo 'Bloquear' y al tocarla se desbloquea al instante ('Desbloqueado'), sin confirmación ni cambio de etiqueta. *Propuesta:* Mostrar 'Desbloquear' cuando proceda y pedir confirmación en ambos sentidos, explicando qué pasa. (`ia/rocio/capturas/rocio2-22-menu.png`)
- **[3] Crear plan → Cobros · usabilidad**: Para publicar un plan de pago hay que salir a Cobros (formulario de 4 datos: nombre, DNI, dirección, IBAN) a mitad de la creación; no se avisa antes en el paso de precio, solo al publicar en el paso 4. Pide de nuevo nombre y DNI aunque la identidad ya está verificada. *Propuesta:* Avisar en el paso de precio con enlace a Cobros, precargar nombre y datos de la verificación, y volver al borrador del plan al terminar. (`ia/tomas/capturas/tomas-cobros-ok.png`)
- **[2] Descubrir · diseño**: Los toasts (Te damos la bienvenida, Te apuntas...) se quedan visibles mucho rato y tapan la cabecera y los botones de arriba; en la captura de Descubrir tapan el icono superior. *Propuesta:* Acortar duración, limpiar al cambiar de ruta y colocarlo sin cubrir la barra superior. (`ia/nerea/nerea-02-descubrir.png / nerea-11-mensaje.png / nerea-09-mapa.png`)
- **[2] Ficha de plan · usabilidad**: El botón principal 'Verifícate para ir' se superpone al texto de 'Quién asiste' y tapa contenido; además un plan gratuito y libre pide verificar antes de poder apuntarse, sin explicar el motivo antes de pulsar. *Propuesta:* Fondo sólido/degradado bajo el botón fijo y una línea explicando 'Verificar tarda 1 minuto, es para que todos sean reales'. (`ia/nerea/capturas/nerea-04-plan.png`)
- **[2] Verificación · usabilidad**: Flujo de 5 pasos con 'Hacer foto' como único botón del paso 3 ('Parte de atrás'); no se sabe cuánto falta ni se ofrece subir desde la galería; la comprobación final tarda y no hay estado de espera claro. *Propuesta:* Barra de progreso, tiempo estimado al inicio y texto de espera explícito al terminar. (`ia/nerea/capturas/nerea-05-apuntarse.png`)
- **[2] Chat con Lucía · usabilidad**: El primer mensaje a un usuario que no sigo queda como 'Solicitud enviada. Podrás escribir más cuando Lucía la acepte', texto pequeño y gris al pie; el botón Mensaje no avisaba de esa limitación antes. *Propuesta:* Avisar antes de enviar ('Solo podrás mandar 1 mensaje hasta que te acepte') y dar más peso visual a ese estado. (`ia/nerea/capturas/nerea-11-mensaje.png`)
- **[2] Perfil de ruta inexistente (#/u/marina) · usabilidad**: Pantalla casi negra con solo 'Perfil no encontrado.' sin cabecera, sin botón atrás ni acción. *Propuesta:* Mantener la cabecera con flecha atrás y un botón 'Volver a Descubrir'. (`ia/rocio/capturas/rocio-11-menu.png`)
- **[2] Ajustes > Privacidad · texto**: El ajuste se llama 'Perfil público' (activo = público); para volverlo privado hay que apagar un interruptor, y el aviso dice 'Perfil privado: quien quiera seguirte tendrá que pedirlo'. Las consecuencias solo se ven en un toast tras cambiar. *Propuesta:* Un ajuste 'Perfil privado' con texto explicativo fijo debajo (qué ve quien no te sigue, qué pasa con tus seguidores). (`ia/rocio/capturas/rocio-08-privacidad.png`)
- **[2] Ajustes > Privacidad (mensajes) · diseño**: El selector 'No recibir / Como solicitud / Directamente' queda apretado: 'Directamente' toca el borde derecho y 'Como solicitud' parte en dos líneas; los tres selectores tienen distinta altura de texto. *Propuesta:* Textos más cortos (Nadie / Solicitud / Todos) para que quepan en una línea con margen igual. (`ia/rocio/capturas/rocio-08-privacidad.png`)
- **[2] Toasts (global) · diseño**: El aviso emergente se superpone a la cabecera y corta el título ('Crea', 'Planne', 'Notificaciones'); en Cobros tapó el botón atrás con un texto cortado. *Propuesta:* Mostrar el toast bajo la cabecera o abajo sobre la barra, o con ancho máximo y sin tapar el título. (`ia/tomas/capturas/tomas-paso2.png`)
- **[2] Crear plan · paso 4 Revisa · usabilidad**: El resumen no incluye Cancelación ni el Grupo organizador elegido; y la fila 'Grupo' muestra el tamaño (Mediano), no el grupo. *Propuesta:* Añadir filas Cancelación y Organiza, y renombrar la fila de tamaño a 'Tamaño'. (`ia/tomas/capturas/tomas-revisa.png`)
- **[2] Crear plan · paso 3, precio · usabilidad**: Al elegir 'De pago' aparece un campo numérico sin etiqueta visible (solo '8', placeholder desaparece) ni símbolo €. *Propuesta:* Etiqueta 'Precio por plaza' fija y sufijo € dentro del campo. (`ia/tomas/capturas/tomas-paso3.png`)
- **[2] Ficha del plan propio · diseño**: La barra inferior fija (8 € + 'Mostrar QR de llegada') tapa la sección 'QR de llegada'/'Marcar llegadas' del contenido, y el anfitrión ve un precio como si fuera a comprar. *Propuesta:* Añadir padding inferior igual a la barra; para el anfitrión mostrar solo las acciones de gestión. (`ia/tomas/capturas/tomas-ficha.png`)
- **[1] Descubrir · diseño**: Cabecera con subtítulo 'Destacado: El himno de la Victoria' pegado bajo 'Plannet', sin clara jerarquía; el buscador y los atajos (Hoy, Mañana, Este finde, Gratis, Vi...) están cortados en el borde derecho; el placeholder del buscador se corta ('personas o ...'). *Propuesta:* Acortar el placeholder ('Buscar planes o personas') y dejar una pista de scroll en los atajos. (`ia/nerea/capturas/nerea-02-descubrir.png`)
- **[1] Mapa · diseño**: Al tocar una chincheta el panel muestra el lugar y un plan, pero la leyenda y los rótulos de los lugares (Vermutería Victoria, Parque del Retiro) tienen poco contraste y varios nodos están atenuados sin explicación; el icono del candado con '·····' no se entiende. *Propuesta:* Subir contraste de los rótulos atenuados y explicar 'Secreto' al tocarlo. (`ia/nerea/capturas/nerea-09-mapa.png`)
- **[1] Buscar · usabilidad**: Buscar 'senderismo' devolvió 0 resultados sin indicar sugerencias, aunque hay planes de trail/montaña. *Propuesta:* Búsqueda por categorías afines y mensaje de vacío con atajos. (`ia/nerea/capturas/actividad.jsonl (accion buscar)`)
- **[1] Perfil · diseño**: El detector marca toques pequeños en el perfil: '@nerea_cm' (104x20 px) y '0 seguidores' (82x17 px). *Propuesta:* Ampliar el área táctil a 44 px de alto con padding. (`ia/nerea/capturas/nerea-10-perfil.png (hallazgos.jsonl, nerea-002.png)`)
- **[1] Descubrir · diseño**: El subtítulo 'Destacado: El himno de la Victoria' es un elemento tocable de 23 px de alto. *Propuesta:* Hacerlo claramente un enlace o ampliar su área. (`ia/nerea/capturas/hallazgos.jsonl (toque-pequeno, #appbar-sub)`)
- **[1] Perfil ajeno · diseño**: El toast 'Siguiendo a Lucía R.' se queda sobre la cabecera y tapa el @usuario y parte del botón atrás; sigue visible al navegar a otras pantallas (notificaciones, ajustes). *Propuesta:* Colocar el toast sobre la barra inferior y acortar su duración al cambiar de pantalla. (`ia/rocio/capturas/rocio-05-perfil-ajeno.png`)
- **[1] Perfil propio / Descubrir · diseño**: Zonas de toque pequeñas: '@rociobel' 91x20, '0 seguidores' 82x17, 'Destacado' 356x23 px. *Propuesta:* Ampliar el área táctil a 44 px con relleno invisible. (`ia/rocio/capturas/rocio-001.png`)
- **[1] Mensajes (cuenta nueva) · usabilidad**: En la cuenta nueva no hay contactos ni contenido: mensajes y comentarios solo funcionan con perfiles de ejemplo (lucia); mensaje a marina no existe. *Propuesta:* Sugerir personas y un primer paso en la bandeja vacía. (`ia/rocio/capturas/rocio-04-mensaje.png`)
- **[1] Perfil · pestañas · diseño**: Las pestañas se cortan: 'Publica…' y 'Guarda…' (texto truncado) y el segundo filtro duplica el nivel de chips. *Propuesta:* Acortar etiquetas (Posts, Guardado) o hacer la fila deslizable con indicador. (`ia/tomas/capturas/tomas-publicar.png`)
- **[1] Aviso de cambio · usabilidad**: Dice 'Publicar y avisar' y 'avisamos a las 0 personas apuntadas' en un plan recién creado; toast 'avisamos a 0 personas'. Cambiar fecha/lugar obliga a ir a Editar plan, no desde el aviso. *Propuesta:* Si hay 0 apuntados, botón 'Publicar' y texto 'Lo verá quien abra el plan'; enlace directo 'Cambiar fecha o lugar'. (`ia/tomas/capturas/tomas-aviso.png`)
- **[1] Crear plan · lugar nuevo · usabilidad**: Al añadir un sitio nuevo el buscador de arriba y el campo 'Nombre del sitio' repiten el mismo texto; dirección vacía permite 'Usar este sitio' sin validar. *Propuesta:* Ocultar el buscador en el formulario y exigir dirección. (`ia/tomas/capturas/tomas-lugar-nuevo.png`)
- **[1] Agenda · diseño**: La agenda del anfitrión muestra una tarjeta 'Patrocinado' (bicis de alquiler) entre los días y planes. *Propuesta:* Quitar publicidad de la agenda o separarla claramente al final. (`ia/tomas/capturas/tomas-agenda.png`)
- **[1] Crear grupo · usabilidad**: La lista de miembros es larga (10+ filas con 'Hacer admin') sin buscador; el título 'Crear grupo' queda cortado por el toast. *Propuesta:* Añadir buscador y ordenar por seguidos/recientes. (`ia/tomas/capturas/tomas-grupo.png`)

## Hallazgos automáticos (agrupados)

| Gravedad | Tipo | Pantalla | Dónde | Ejemplo | Veces |
|---:|---|---|---|---|---:|
| 1 | toque-pequeno | #/feed | `#appbar-sub.ab-sub` | "Destacado: El himno de la Victoria" mide 356x23 px | 5 |
| 1 | toque-pequeno | #/perfil | `.ph-handle.ph-switch` | "@nerea_cm" mide 104x20 px | 4 |
| 1 | toque-pequeno | #/perfil | `.ph-stat` | "0 seguidores" mide 82x17 px | 4 |
| 1 | toque-pequeno | #/feed | `.strip-all` | "Ver todo" mide 52x15 px | 1 |
| 1 | toque-pequeno | #/perfil | `.vg-chip` | "Sin verificar" mide 101x22 px | 1 |
| 1 | toque-pequeno | #/perfil | `.ph-badge.warn` | "Sin verificar" mide 106x26 px | 1 |
