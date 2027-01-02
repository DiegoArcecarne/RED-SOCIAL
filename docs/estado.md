# Estado del proyecto

Resumen para retomar el trabajo (por ejemplo, desde otra cuenta). Actualízalo al cerrar cada
bloque.

## Dónde está todo

- **Código y documentos**: este repositorio. Nada importante vive fuera.
- **`main` tiene todo lo hecho hasta el PR #52** (fusionados en orden: #42, #44 a #48; el #43
  iba dentro del #44; después #50, #51 y #52). Las tres filas de diseño sin número de la
  tabla (cristal, Aqua Splash y perfil agrupado) llegaron con el #52.
- **PR abierto, esperando a Diego**: #53 (un solo margen; mapa, buscador y Notificaciones
  rediseñados; pruebas con agentes y arreglo de sus fallos graves y medios). Sale de `main`
  y se puede fusionar sin conflictos.
  Las ramas nuevas salen de `main`; si hay PR abiertos sin fusionar, de la última rama.

## Qué está hecho (prototipo y especificación)

| Bloque | PR | Documento |
|---|---|---|
| Producto, mapa y lugares, modelo de datos | #1–#2 | `PRODUCTO.md`, `docs/modelo-datos.md` |
| Prototipo visual: feed en cuadrícula, ficha, mapa, modo oscuro | #3–#8 | `prototipo/README.md` |
| Revisión, pruebas automáticas y plan de validación del piloto | #9 | `docs/plan-validacion-madrid.md` |
| Muro, stories, directos, música, publicaciones de planes y de vida | #10–#12 | `docs/social.md` |
| Perfil, editar perfil, valoraciones, seguidores y amigos | #13–#15 | `PRODUCTO.md` |
| Compartir dentro y fuera, mensajes, solicitudes y reportes | #16–#20 | `docs/compartir.md` |
| Cuentas: registro, 2FA, 18+, onboarding, web instalable | #21 | `docs/cuentas-y-acceso.md` |
| Bucle de planes: lista de espera, reconfirmación, QR de llegada | #22 | `docs/bucle-de-planes.md` |
| Social: fotos y vídeos reales, privados, búsqueda, menciones | #23 | `docs/social.md` |
| Confianza y seguridad: filtros, moderación, apelaciones, SOS, RGPD | #24 | `docs/confianza-y-seguridad.md` |
| Web pública de los enlaces, universal links, menú nativo | #25 | `docs/compartir.md` |
| Pagos: dinero retenido, 15 %, reembolsos, cobros y facturas | #26 | `docs/pagos.md` |
| Interfaz compacta | #27 | — |
| Quién está en el plan (chinchetas y saludos) | #29 | `docs/bucle-de-planes.md` |
| Chispas (posibles planes) | #30–#31 | `docs/bucle-de-planes.md` |
| Panel de administración | #32 | `docs/herramientas-internas.md` |
| Agenda (día, semana, mes, año; .ics) | #34 | `docs/agenda.md` |
| Novedades del plan y recordatorios | #35 | `docs/novedades.md` |
| Planes por videollamada; portadas; arreglos del móvil y del carrusel | #36 | `docs/videollamadas.md` |
| Publicidad en la agenda sin rastreo; lupa de búsqueda | #37 | `docs/publicidad.md` |
| Traspaso: `CLAUDE.md`, este documento y la vista previa | #38 | `CLAUDE.md` |
| Entradas especiales (zona VIP) y planes freemium | #39 | `docs/pagos.md` |
| Planes exclusivos de la app (lanzamiento y promoción) | #40 | `docs/lanzamiento.md` |
| Nombre: Plannet (plan + net) en la app, la web y los documentos | #41 | `PRODUCTO.md` |
| Recomendación por intereses y anuncios en Vividas y en la búsqueda (issue #28) | #42 | `docs/recomendacion-y-anuncios.md` |
| Revisión de experiencia, bloque 1: errores | #44 | `docs/revision-experiencia.md` |
| Revisión de experiencia, bloque 2: navegación | #45 | `docs/revision-experiencia.md` |
| Revisión de experiencia, bloque 3: Descubrir y ficha | #46 | `docs/revision-experiencia.md` |
| Revisión de experiencia, bloque 4: crear y cuenta (mirar sin cuenta, alta corta) | #47 | `docs/revision-experiencia.md` |
| Videollamadas: con cuenta basta, sin verificar la identidad | #48 | `docs/videollamadas.md` |
| A quién seguir, arriba de Publicaciones | #50 | `docs/social.md` |
| Revisión de experiencia 2: selectores, filtros, tarjetas, crear plan por pasos, lugar con buscador, menús y chispas (se quedan las recomendadas) | #51 | `docs/revision-experiencia-2.md` |
| Interfaz de cristal: cabecera, filtros y barra inferior flotantes | — | `prototipo/README.md` |
| Color Aqua Splash (Pantone 14-4812) y botones grandes de cristal | — | `prototipo/README.md` |
| Perfil agrupado: insignias, amigos recientes, tarjeta para publicar y pestañas fijas | — | `prototipo/README.md` |
| Un solo margen (16 px) en toda la app; mapa, buscador y Notificaciones rediseñados | — | `prototipo/README.md` |
| Pruebas con agentes: 13 agentes, 420 acciones y 18 fallos priorizados | — | `docs/pruebas-agentes.md` |
| Arreglados los fallos graves y medios de las pruebas con agentes (1 a 12) | — | `docs/pruebas-agentes.md` |
| Arreglados los fallos leves de las pruebas con agentes (13 a 18) | — | `docs/pruebas-agentes.md` |
| Segunda ronda de agentes: 356 acciones, ninguna fallida ni hallazgo automático | — | `docs/pruebas-agentes.md` |
| Sistema de diseño: jerarquía, 8 puntos, escala tipográfica, imagen completa, vidrio en capas y luz ambiental | — | `docs/sistema-diseno.md` |

## Pendiente

- **Revisión de experiencia**: hecha (bloques 1 a 4, PR #44 a #47, y las sugerencias de a
  quién seguir en Publicaciones, PR #50). Lista y estado en [`revision-experiencia.md`](revision-experiencia.md).

- **Fallos de la prueba con cuenta nueva (24 de diciembre)**, siguen en `main` y en el #53:
  - Alta: tocar al anfitrión de un plan abre siempre `u/azotea` (negocios) o `u/me` (personas,
    pantalla en negro). El enlace está fijo en `prototipo/app.js` (tarjeta *Anfitrión*).
  - Media: después de publicar un plan, la flecha atrás vuelve al paso 1 de *Crear plan*
    vacío.
  - Baja: al reservar, la ficha dice "16 de 24" pero sigue en "15 van"; el botón "Tienes
    plaza" se parte en dos líneas; en un plan libre sin aforo, *Tu asistencia* habla de dejar
    la plaza; el texto de "Yoga al sol en el Retiro" no cuadra con su fecha.
- **Pruebas con agentes**: quedan los 6 fallos de gravedad baja de `docs/pruebas-agentes.md`
  (cuando se fusione el #53).

- **Issue #28**: hecha la fase 1 (reglas a mano) y los anuncios en la agenda, Vividas y la
  búsqueda (`docs/recomendacion-y-anuncios.md`). Falta: revisión legal de la base para
  anuncios con temas propios, panel del anunciante para cuentas de negocio, atribución de
  reservas y llegadas en el servidor, y la fase 2 (modelo aprendido) cuando haya datos.
- **Bonos de descuento de marcas** como estrategia de captación: solo apuntado en
  `docs/lanzamiento.md` (§6).
- **Marca Plannet**: comprobar dominio (`plannet.app` es provisional) y registro de la marca.
- **Issue #33**: ponerla en los móviles (cuentas de Apple y Google, TestFlight y prueba
  interna, política de privacidad, pruebas en dispositivos y de accesibilidad) y la Fase 2.
- Decisiones abiertas: al final de `PRODUCTO.md`.

## Cómo probarlo

- Abrir `prototipo/index.html` en el navegador (o `prototipo/standalone.html`, un solo
  archivo) y pulsar *Entrar con la cuenta de demostración* (Marina).
- Pruebas: `node scripts/smoke-test.js`.
- Vista previa publicable: `node scripts/build-artifact.js` (ver `CLAUDE.md`).
