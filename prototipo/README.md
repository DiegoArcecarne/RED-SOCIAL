# Prototipo visual — Plannet

Prototipo navegable y estático (HTML, CSS y JavaScript sin frameworks) de la app
definida en [`../PRODUCTO.md`](../PRODUCTO.md). Sirve para *ver la idea funcionando*
y para enseñarla; no es código de producción.

## Cómo verlo

- **Lo más simple:** abre `standalone.html` en el navegador (doble clic). Lleva HTML,
  CSS, datos y JavaScript en un único archivo y funciona sin servidor.
- **Multi-archivo:** `index.html` (usa `styles.css`, `data.js` y `app.js`).
- **Con servidor local:** `python3 -m http.server 8000` desde esta carpeta y abre
  `http://localhost:8000`.

El diseño es para móvil: activa la vista móvil de las DevTools (`F12` ▸ icono de móvil).

**Primero, entrar.** El prototipo arranca en la bienvenida. Puedes:

- Crear una cuenta: registro con email o teléfono, código, verificación en dos pasos opcional, 18+ y consentimientos, perfil, intereses, ubicación y a quién seguir. Las cuentas nuevas empiezan vacías.
- Entrar con la cuenta de demostración (Marina, con todo el contenido de ejemplo): `marina@plannet.app` · `planes123`, o el botón "Entrar con la cuenta de demostración".

Los códigos llegan como una notificación dentro de la pantalla: tócala para rellenarlo. Todo es simulado y se guarda en tu navegador; lo que hará el servidor de verdad está en [`../docs/cuentas-y-acceso.md`](../docs/cuentas-y-acceso.md).

**Instalarlo en el móvil (web instalable).** Hay que abrirlo desde una dirección web (https), no como archivo:

1. Activa GitHub Pages en el repositorio: *Settings ▸ Pages ▸ Deploy from a branch ▸ main / (root)*.
2. Abre en el móvil `https://<usuario>.github.io/<repositorio>/prototipo/standalone.html`.
3. En iPhone (Safari): Compartir ▸ *Añadir a pantalla de inicio*. En Android (Chrome): menú ⋮ ▸ *Instalar aplicación*.

Se abre a pantalla completa, con su icono, y funciona sin conexión una vez cargado (`manifest.webmanifest`, `sw.js` e iconos en esta carpeta).

**Compartir con vista previa.** Con el prototipo publicado así, los enlaces que compartes desde la app llevan a la web pública (`…/prototipo/web/plan/p2.html`, etc.): al pegarlos en WhatsApp o Telegram sale la vista previa con la foto, y *Abrir en la app* te lleva a esa pantalla. Lo que crees en la demo se comparte con una página genérica (`web/abrir.html`).

**Las fotos necesitan internet.** Se cargan desde Unsplash; sin conexión se ven los
degradados de respaldo y el prototipo sigue funcionando. Fotos de
[Unsplash](https://unsplash.com) bajo la licencia de Unsplash.

**Lo que crees se guarda en tu navegador.** Planes, publicaciones, grupos,
solicitudes y asistencias sobreviven a recargar la página. Cada cuenta guarda lo suyo por separado. Para volver al estado inicial (borra también las
cuentas creadas): *Perfil ▸ Ajustes ▸ Restablecer demo*.

## Qué incluye

Estética en modo oscuro tipo Instagram, minimalista, sin emojis (iconos SVG de trazo fino).

1. **Descubrir** — cuadrícula de 3 columnas con 12 planes, cada uno con foto
   temática y un icono discreto de gratis o de pago. Filtros por tema, tamaño de
   grupo, precio y fecha, **plegados** tras el botón *Filtros* (con el número de filtros
   puestos, que se quitan con un toque). En todas las pantallas, la cabecera y la barra de
   abajo **se esconden al bajar** y vuelven al subir, para dejar sitio al contenido.
2. **Vividas (el muro)** — lo que la gente publica, tanto de los planes como de su
   vida, con un filtro Todo / Planes / Vida: fotos, carruseles
   que se deslizan y vídeos (simulados con la portada en movimiento). Me gusta
   (también con doble toque), comentarios, guardar y enlace al plan. **Compartir**:
   enviar a quien sigues, añadir a tu story o compartir fuera (WhatsApp, Telegram,
   copiar enlace, descargar la imagen o la hoja del móvil), con la vista previa del
   enlace con la imagen de la publicación (Open Graph, como la imagen destacada de
   WordPress). Solo las publicaciones públicas se comparten fuera. Los **planes** se
   comparten igual desde su ficha (botón arriba a la derecha), con fecha, lugar y
   precio en la vista previa. Cada 5
   publicaciones aparece un plan que puedes hacer tú, y una tira "Ahora mismo" con
   directos y stories.
3. **Stories y directos** — pestaña propia con los directos en emisión y las
   stories del día. Visor de stories a pantalla completa (avanza solo; toca a los
   lados para navegar) y vista de directo con espectadores y chat en vivo. Desde
   *Crear ▸ Directo* puedes emitir el tuyo.
4. **Música** — fotos, carruseles, vídeos y stories con canción, como en Instagram.
   Toca la canción bajo el nombre o el altavoz sobre la imagen para escucharla; las stories
   suenan solas y se pueden silenciar. Al crear una publicación, *Música* abre un
   selector con buscador, filtros por ambiente y escucha previa. Las pistas son
   originales y ficticias: se generan en el navegador (sin archivos ni canciones
   reales), así que suenan también sin conexión. Sube el volumen del dispositivo.
5. **Mapa** — lugares (negocio verificado, público, secreto) con sus planes.
6. **Ficha de plan** — portada, cuenta atrás, anfitrión y señales de confianza,
   lugar, seguridad, reseñas y reserva (escrow en los de pago). Distingue plan
   **libre**, **apuntado** y **con aprobación**; muestra los asistentes reales y el
   control de **presencia pública o privada**.
7. **Perfil y Ajustes** — publicaciones (filtrables en Todo / Planes / Su vida) y
   Vividas en cuadrícula, **Valoraciones** de los planes a los que fue (públicas o
   privadas, en general o por plan, y quién ve cada tipo: todos, seguidores o amigos;
   amigos = os seguís los dos), botón Seguir / Seguir también / Siguiendo / Amigos,
   **Editar perfil** (nombre, usuario y descripción con
   límite de caracteres y contador; el usuario se valida al escribir), insignia de cuenta
   **profesional** y ajustes de privacidad.
8. **Crear** (botón central) — **plan** (con tipo de asistencia y grupo
   organizador), **publicación** (de un plan o de tu vida; foto, vídeo o carrusel, con música, ubicación, etiquetas,
   plan vinculado, texto alternativo, audiencia y opción de compartirla en stories),
   **grupo** (miembros con rol de admin o miembro) y **directo**.
9. **Grupos** — miembros y roles; los admins aprueban las solicitudes de los
   planes del grupo.
10. **Solicitudes** — el organizador acepta o rechaza cada una. Aceptar inscribe a
   la persona; su asistencia real se cuenta cuando llega.
11. **Mensajes** (icono de la barra superior, con los no leídos) — Chats, chats de
   cada plan (con punto de encuentro y "Confirmo que voy") y Solicitudes de gente que
   no conoces (aceptar, rechazar, bloquear o reportar con motivo; si hay peligro, el 112
   y cómo denunciar; sus fotos llegan difuminadas). Un solo
   mensaje de presentación a quien no te conoce; "Quién puede escribirte" en Ajustes;
   lo que compartes "en planes" llega como mensaje.
12. **Verificación y varios perfiles** — sin verificar se usa como red social (mirar,
   seguir, publicar); para ir a planes, organizarlos, su chat, ver quién va o escribir a
   desconocidos se pide verificar, con una explicación breve. Un perfil personal y
   perfiles profesionales vinculados (Crear ▸ Perfil profesional; cambia de perfil
   tocando tu @usuario). Pruébalo en *Ajustes ▸ Simular cuenta sin verificar*.
13. **Bucle de planes** — filtro *Cuándo* (hoy, mañana, finde, 7 días); crear un plan
   con **foto real** de la cámara o la galería; lista de espera en planes completos;
   **reconfirmación del día**; cancelar con su política de reembolso (con menos de
   24 h es tardía); **llegada con el QR del anfitrión** (escanear o escribir su código; se
   puede probar con dos móviles); llegadas a mano; editar o cancelar tu plan con aviso
   al grupo; fiabilidad en tu perfil; chat del plan al apuntarte; y **campana de
   notificaciones** con preferencias (y avisos del sistema si das permiso). Pruébalo con
   *Cata de vinos naturales* (mañana: reconfirma) o *Jazz íntimo en Clamores* (completo).
   Especificación del servidor: [`../docs/bucle-de-planes.md`](../docs/bucle-de-planes.md).
14. **Social** — publicar **fotos, carruseles (hasta 10) y vídeos (hasta 60 s) de verdad**
   desde la cámara o la galería (se guardan en tu navegador y siguen al recargar; se
   quita la ubicación GPS de las fotos); menú ⋯ para editar el pie o eliminar; borrar tus
   comentarios; Guardados y Etiquetadas en el perfil; listas de seguidores y seguidos;
   **perfiles privados** con solicitudes (prueba con *Irene C.*, o pon tu perfil privado
   en Ajustes); **buscador** de personas, planes y #temas (en Descubrir); página de cada
   tema; y la pestaña **Menciones** para aceptar o quitar menciones y etiquetas.
   Especificación del servidor: [`../docs/social.md`](../docs/social.md).
15. **Confianza y seguridad** — **filtros automáticos**: un insulto pregunta "¿Seguro que
   quieres publicarlo?", tu teléfono a un desconocido avisa, y una amenaza o spam se
   retiene (solo lo ves tú, "En revisión"). **Reportar** publicaciones, comentarios,
   perfiles (⋯), conversaciones y planes; *Tus reportes* con su estado; *Cuentas
   bloqueadas*. **Panel de moderación** (Ajustes ▸ Prototipo): cola por gravedad,
   acciones (retirar, aviso, suspender, cerrar, quitar organizar…), alertas SOS,
   apelaciones e historial. *Estado de tu cuenta* con los motivos de cada decisión y
   **Apelar** (prueba con el comentario retirado de Marina). **Contactos de confianza** y
   **botón SOS** en la ficha y el chat de cada plan. **Tus datos**: descargar una copia
   (JSON), consentimientos y eliminar la cuenta.
   Especificación del servidor: [`../docs/confianza-y-seguridad.md`](../docs/confianza-y-seguridad.md).
16. **Compartir** — **web pública** en [`web/`](web/) (una página por plan, publicación
   pública y perfil, con las etiquetas que generan la vista previa con imagen en WhatsApp o
   Telegram); con el prototipo publicado, los enlaces que compartes llevan a esas páginas, y
   su botón *Abrir en la app* va a la misma pantalla. **Compartir perfiles**, **código QR**,
   **Compartir en otras apps** (el menú del móvil) e *Imagen* para stories. Un enlace abierto
   sin sesión te lleva a él al entrar. Con la web instalada en Android, *planes* sale en el
   menú de compartir de la galería (crea una publicación) y captura los enlaces.
   Especificación: [`../docs/compartir.md`](../docs/compartir.md).
17. **Pagos** (simulados, sin cobros reales) — *Reservar · 12 €* abre el pago: política de
   cancelación, dinero retenido hasta el plan, Apple Pay o Google Pay, tarjeta guardada o
   nueva (prueba 4242 4242 4242 4242; 4000 0027 6000 3184 pide confirmar en el banco;
   4000 0000 0000 0002 es rechazada). Reembolsos según la política (100 % si cancela el
   anfitrión); en planes con aprobación o lista de espera, 24 h para pagar. *Ajustes ▸ Pagos
   y reembolsos*: tarjetas, pagos con su estado, recibos y "Tengo un problema" (va al panel
   de moderación). *Ajustes ▸ Cobros*: alta del anfitrión (DNI/NIE e IBAN), lo retenido, en
   camino y pagado, y la factura mensual de la comisión del 15 %.
   Especificación: [`../docs/pagos.md`](../docs/pagos.md).
18. **Quién está en el plan** — al registrar tu llegada eliges quién te ve (todos los del
   plan, amigos o nadie) y si vas solo o en grupo. En la ficha, *Aquí ahora*: chinchetas en
   el punto del plan con enlace a cada perfil, *Yo también* (un saludo con una chincheta
   animada) y *Mensaje*; en el mapa, tu chincheta y cuántos estáis. Nunca la ubicación
   exacta y solo entre quienes están en el plan. Pruébalo en *Atardecer en el Templo de
   Debod*: *Registrar mi llegada* (el código está en "¿Pruebas con un solo móvil?").
19. **Chispas** (posibles planes) — "Estoy pensando ir a pescar, ¿alguien se anima?". Arriba
   de Disponibles y en *Crear ▸ Chispa*: plazas sin límite o con máximo, mínimo para
   hacerlo, cuándo, zona aproximada, quién puede apuntarse (y "decido yo quién va") y
   gastos; cada tema propone su configuración. "Me apunto" (o "Quiero ir", solicitud por
   defecto si está abierta a cualquiera) o "Quizás". Al llegar al mínimo, *Confirmar el
   plan* pide solo día, hora y punto de encuentro, y eliges quién pasa; o se hace solo, si
   lo activas. Los apuntados confirman en 24 h ("Sí, voy"); si no, su plaza queda libre.
20. **Panel de administración** (equipo interno) — en *Ajustes ▸ Prototipo*. *Resumen*:
   asistencias verificadas de la semana, su evolución en columnas (y como tabla) y el
   semáforo de las hipótesis H1-H6 del piloto (datos simulados), más la demo en vivo.
   *Usuarios* (buscar, nota interna, revocar o dar por buena la verificación, suspender),
   *Planes* (destacar en Descubrir, retirar, cancelar con reembolso), *Negocios* (verificar,
   pedir documentos o rechazar; verificar a Sala Clamores le da su lugar del mapa),
   *Categorías* (crear, renombrar, fusionar y jubilar: cambia lo que sale al crear y al
   filtrar), *Moderación* y *Registro* de cada acción. Ver
   [`docs/herramientas-internas.md`](../docs/herramientas-internas.md).
21. **Agenda** — desde *Notificaciones* (tarjeta *Tu agenda* o el icono de calendario) y
   desde la ficha de un plan al que vas: vistas de día, semana, mes y año con los planes a
   los que vas, los que organizas, lo que está a medias (solicitud, pago, lista de espera,
   chispas con día) y tu historial. *Añadir al calendario del móvil* descarga un .ics; el
   botón de arriba da también la dirección para suscribirse (revocable). Ver
   [`docs/agenda.md`](../docs/agenda.md).
22. **Novedades del plan** — en la ficha, debajo de la descripción: cambios de fecha, hora y
   lugar (con el antes y el después), cancelaciones y avisos del anfitrión, con *Nuevo* en
   lo que no habías visto. Cada novedad avisa a los apuntados y sale en el chat del plan;
   los cambios importantes llegan aunque desactives las novedades. Pruébalo en *Cata de
   vinos naturales* (*Demo: el anfitrión cambia la hora*) o en un plan tuyo (*Publicar una
   novedad*, o *Editar* con "Explica el cambio"). Ver [`docs/novedades.md`](../docs/novedades.md).
   **Recordatorios** de los planes a los que vas y de los tuyos: el día antes (con la
   reconfirmación), 2 h antes (lugar y QR) y 15 min antes; se eligen en *Notificaciones ▸
   preferencias* y se reprograman si cambia la hora (*Demo: recordatorio de 2 h antes*).
23. **Planes por videollamada** — en *Crear plan ▸ Dónde ▸ Videollamada*: pública o privada,
   con o sin comentarios, unirse libre hasta un límite o con tu aprobación, y duración. En
   Descubrir salen con *Online* (o *En directo*) y hay filtro *Dónde*. Prueba *Debate: ¿se
   hacen amigos después de los 30?* (en directo): *Ver en directo*, comenta, *Pedir unirme* y
   ya dentro micro, cámara (la tuya, si el navegador lo permite) y mano. Las privadas solo
   las ve quien está apuntado y no tienen página pública. Ver
   [`docs/videollamadas.md`](../docs/videollamadas.md).
24. **Publicidad en la agenda** — como mucho un anuncio por vista, con *Patrocinado*, quién
   paga y *Por qué lo ves* (tus temas, tu día libre y tu ciudad; sin rastreo). Desde ahí,
   *No me interesa*, *No ver anuncios de…* o dejar de usar tus temas. Si organizas un plan:
   *Promocionar este plan* (presupuesto, días, estimación, pago y resultados). Y la **lupa**
   de arriba abre el buscador de planes, personas y #temas desde cualquier pestaña. Ver
   [`docs/publicidad.md`](../docs/publicidad.md).
25. **Entradas especiales (zona VIP)** — un plan gratis puede tener una zona VIP de pago
   (freemium) y uno de pago, general y VIP. En la ficha, *Entradas*: qué incluye cada una,
   plazas que quedan y *Comprar*; si ya tienes la general, *Pasar a VIP* por la diferencia.
   Tu entrada lleva un código para entrar a la zona. Pruébalo en *El himno de la Victoria*
   (gratis con Barra VIP) o *Rooftop Sunset Sessions* (18 € y Zona VIP 45 €). Al crear un
   plan: *Precio ▸ Entrada especial (zona VIP)*. Ver [`docs/pagos.md`](../docs/pagos.md).
26. **Planes exclusivos de la app (lanzamiento)** — *Fiesta de lanzamiento de Plannet*: las
   entradas solo se venden en la app, con cuenta verificada, a tu nombre y una por persona.
   Antes de la venta, cuenta atrás y *Avísame* (acceso anticipado si estás verificada);
   *Demo: abre la venta* para comprar. La web pública del plan dice "Entradas solo en la app"
   y el registro que llega por su enlace queda contado. Ver
   [`docs/lanzamiento.md`](../docs/lanzamiento.md).
27. **Recomendación por intereses y anuncios en Descubrir** — Disponibles y Vividas se
   ordenan por lo que haces en la app (temas elegidos, planes a los que fuiste, lo que
   guardas, buscas y miras, a quién sigues y quién va), sin más de 2 planes seguidos del
   mismo tema. En la ficha, *Por qué ves este plan*, *No me interesa* y *Ver menos planes
   de X*; en el menú de cada publicación, *Por qué veo esto*. *Ajustes ▸ Tus intereses*:
   activar o no las recomendaciones (sin ellas, orden por fecha), tus temas, lo descartado,
   qué se tiene en cuenta y borrar el historial. Anuncios con "Patrocinado" en Vividas (uno
   cada 10 publicaciones) y en la búsqueda (busca *cine*). Ver
   [`docs/recomendacion-y-anuncios.md`](../docs/recomendacion-y-anuncios.md).
28. **Revisión de experiencia, bloque 1: errores** — Crear plan exige título, lugar y fecha
   futura (marca el campo y lleva a él). La ficha dice el día y la hora; un plan en curso,
   "termina en". Un plan libre antes de la hora se guarda con *Me interesa · a mi agenda*
   (la llegada se registra en su ventana; para probar, *Demo: registrar la llegada ya*).
   Horas creíbles en los planes de ejemplo, nombre Plannet en todo, notificaciones en orden,
   el aviso del código ya no tapa el registro, mapa sin pines solapados y plurales bien. Ver
   [`docs/revision-experiencia.md`](../docs/revision-experiencia.md).
29. **Revisión de experiencia, bloque 2: navegación** — Las pantallas interiores (ficha, chat,
   crear, notificaciones, ajustes, videollamada…) van sin la cabecera de la app ni la barra
   inferior, solo con su barra con flecha; las cuatro secciones las conservan. Barras fijas
   opacas, zonas de toque de 44 px, sin la etiqueta "prototipo" en la cabecera y la
   videollamada a pantalla completa con los botones fijos abajo.
30. **Revisión de experiencia, bloque 3: Descubrir y ficha** — Descubrir con dos pestañas,
   *Planes* y *Publicaciones* (stories y directos en la fila de arriba; menciones en
   Notificaciones). Tarjetas con día y hora, precio en texto y cuántos van; un solo buscador.
   Ficha en orden, con presencia y seguridad solo si vas (el SOS, durante el plan). "Con
   aprobación" con una mano, "van" en vez de "visibles" y la agenda junta los días libres.
31. **Revisión de experiencia, bloque 4: crear y cuenta** — *Ver planes sin cuenta* desde la
   bienvenida (la cuenta se pide al apuntarse, escribir, seguir o publicar). Alta corta:
   cuenta, código, edad, nombre y usuario, e intereses; la verificación en dos pasos, en
   Ajustes. Crear con Plan y Chispa arriba, portada a la vista al crear un plan, Ajustes con
   engranaje, perfil con una fila de pestañas, avisos arriba y reportar chispas desde "···".
32. **Videollamadas sin verificar la identidad** — Para apuntarse, entrar con cámara y micro,
   ver quién va y usar el chat de un plan por videollamada basta con tener cuenta; organizarlo
   sí pide verificarse. Prueba con *Ajustes ▸ Prototipo ▸ Simular cuenta sin verificar* y
   el plan de ajedrez.
33. **A quién seguir** — Arriba de Descubrir ▸ Publicaciones, mientras sigues a menos de cinco
   cuentas: locales verificados primero, después quien comparte planes de tus temas. Seguir de
   un toque o a varios a la vez, y ocultarlo (vuelve desde Ajustes). Es un carrusel horizontal
   de tarjetas, como en Instagram: manda el perfil (foto, avatar grande, nombre, motivo) y el
   botón Seguir es pequeño; cada tarjeta se puede descartar.

41. **Tipografía con peso** — Inter va dentro de la app (`fuentes/`), así que se ve igual en
   todos los móviles: antes, sin Inter instalada, salía una letra de repuesto y los títulos
   quedaban finos. Títulos en 800, marca en 900, nombres en 700, y ninguna palabra queda sola
   en la última línea de un título o un párrafo. Prueba con una cuenta
   nueva o con *Ver planes sin cuenta*.
34. **Revisión de experiencia 2** (`interfaz.js`) — lo elegido es fijo: selectores con lo
   elegido en blanco y textos de 13 px; pestañas solo con la palabra; filtros con atajos de un
   toque (Hoy, Mañana, Este finde, Gratis, Videollamada) y el resto en una hoja que dice
   cuántos planes quedan; tarjetas en dos columnas; las chispas en una sola fila; crear plan
   por pasos (Qué, Cuándo y dónde, Cómo es, Revisa) con tema, cuándo, tamaño, precio,
   cancelación, quién puede ir y grupo en filas que se abren en una hoja; el lugar se busca y,
   si no está, se añade con su dirección; ficha con lo secundario en "···"; Ajustes por
   secciones; mapa con filtros; Notificaciones con texto; registro con la fecha en
   desplegables y "Mostrar" contraseña; videollamada con botones que dicen qué hacen; y crear
   grupo tocando a cada persona. Ver
   [`docs/revision-experiencia-2.md`](../docs/revision-experiencia-2.md).
35. **Diseño de referencia (interfaz de cristal)** — capa de estilo flotante de aire iOS en toda la app: título
   grande, botones redondos de cristal, buscador y filtros en píldora (el activo, en el acento),
   más aire entre filas, lo no leído (mensajes y avisos) en su propia tarjeta y la barra de
   abajo como un menú flotante con la pestaña activa en píldora. Respeta
   *reducir transparencia* del sistema. En Descubrir, la cabecera lleva de fondo la portada
   de tu próximo plan (o la del destacado) con el título fino encima y una línea que lleva al
   plan. La barra de abajo es de solo iconos y la pestaña activa va en una píldora clara con
   su nombre. Lo no leído es una franja de lado a lado. El mismo sistema en todas las
   pantallas: cada pantalla interior lleva su propia cabecera (sin la barra de Plannet
   encima), títulos de sección normales en vez de mayúsculas, tarjetas rellenas sin borde,
   menús y hojas como tarjetas grandes con asa, y la ficha del plan con la portada a todo el
   ancho fundida con el negro y el título fino. El acento es Aqua Splash (Pantone 14-4812,
   `#85CED1`, color del año 2027) con el texto oscuro encima; los botones son grandes
   píldoras de cristal (el principal, en el acento) y los de volver o cerrar, círculos de
   cristal. Los planes de Descubrir van en dos columnas: la foto sola, con las esquinas
   redondeadas y como mucho una etiqueta, y el título, el día y el precio debajo. Las rejillas del perfil
   (publicaciones, vividos, etiquetadas y guardadas) usan las mismas tarjetas, con el plan o
   el texto y los me gusta debajo. Está al
   final de `styles.css`.
36. **Perfil agrupado** — foto, nombre y cifras en una sola tarjeta; los datos personales en
   tres insignias (identidad, fiabilidad o cuenta profesional o amistad, y perfil público o
   privado); la presentación junto a *Editar* y *Compartir*; **amigos recientes** (os seguís
   los dos); en el tuyo, una tarjeta para contar un plan vivido; y las pestañas se quedan
   fijas al bajar. Arriba, una portada con la foto de la última publicación (degradado si el
   perfil es privado para quien mira) y la foto de perfil grande y centrada encima.
37. **Márgenes y pantallas que faltaban** — un solo margen lateral de 16 px (`--gutter`) en
   todas las pantallas, y 16 px también por dentro de tarjetas, filas y campos, para que el
   texto quede alineado de una pieza a otra. El mapa es una tarjeta redondeada con calles, río
   y parques suaves, chinchetas claras de cristal (el negocio verificado, en el acento) y la
   lista de planes en filas limpias. El buscador vacío enseña los planes con más gente
   apuntada en una fila que se desliza y los temas populares. En Notificaciones, *Agenda* y
   *Avisos* van en su propia línea.

38. **Arreglos de las pruebas con agentes** — reportar ya no bloquea si no lo eliges; bloquear
   y desbloquear piden confirmación y dicen qué pasa. Al elegir un plan de pago se avisa de
   que hará falta el IBAN. Los avisos salen debajo de la cabecera, se cierran al tocarlos y
   al cambiar de pantalla. En la ficha, la barra de abajo es opaca, el anfitrión ve "Tu plan"
   y, sin verificar, se explica por qué hace falta. La verificación tiene barra de pasos y
   deja subir una foto. El primer mensaje a quien no te sigue se explica antes y después de
   enviarlo. *Revisa* enseña cancelación, tamaño y quién organiza; el precio tiene etiqueta y
   "€"; el ajuste se llama *Perfil privado*; un perfil que no existe tiene cabecera y salida.
   Lista completa en [`docs/pruebas-agentes.md`](../docs/pruebas-agentes.md).

39. **Fallos leves de las pruebas con agentes** — las zonas de toque pequeñas (@usuario, cifras
   del perfil, "Ver todo") crecen con una capa invisible que no mueve el diseño. En tu perfil,
   las cinco pestañas caben enteras. El anuncio de la agenda va debajo de la semana, aparte y
   con el día para el que es. La búsqueda entiende sinónimos ("senderismo" encuentra las rutas
   por la sierra) y, si no hay nada, propone temas y planes populares. Con nadie apuntado ya
   no dice "avisamos a 0 personas". Al crear un grupo hay buscador de personas.

40. **Sistema de diseño** — seis reglas en toda la app
   ([`docs/sistema-diseno.md`](../docs/sistema-diseno.md)). Las letras usan solo ocho tamaños
   (antes había 33) y los espacios siguen la cuadrícula de 8 puntos. Hay una sola acción
   principal por pantalla. La chispa y el grupo tienen portada a todo el ancho, como la ficha y
   el perfil. El vidrio va en tres capas: tarjetas, piezas flotantes y hojas. Detrás, la luz
   ambiental: la foto de lo que ves, desenfocada, tiñe el fondo y se transparenta en el vidrio.

**Privacidad en planes pequeños:** por debajo de 10 asistentes solo se cuentan los
visibles, para que nadie pueda deducir quién fue en privado.

Los datos son de ejemplo (`data.js`). La marca es Plannet (plan + net); el dominio está por comprobar y las
condiciones de las cuentas profesionales están pendientes de decidir.

## Para desarrollar

Edita **solo las fuentes** (`index.html`, `styles.css`, `data.js`, `cuentas.js`, `planes.js`, `social.js`, `confianza.js`, `pagos.js`, `chispas.js`, `admin.js`, `agenda.js`, `videollamadas.js`, `publicidad.js`, `entradas.js`, `lanzamiento.js`, `recomendacion.js`, `interfaz.js`, `app.js`).
`standalone.html` y `web/` se generan; no los edites a mano. Desde la raíz del repositorio:

```bash
node scripts/build-standalone.js           # regenera standalone.html
node scripts/build-standalone.js --check   # comprueba que está al día
node scripts/build-web.js                  # regenera la web pública (web/) a partir de data.js
node scripts/smoke-test.js                 # prueba todas las vistas y flujos
```

La integración continua (`.github/workflows/prototipo.yml`) comprueba en cada pull request la sintaxis,
que `standalone.html` y `web/` están al día, y la prueba de humo.
