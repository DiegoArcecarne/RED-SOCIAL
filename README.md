# RED-SOCIAL · Plannet, la app de planes

Una red social donde descubres un plan y la gente para hacerlo, estés donde estés.
Une la capa social de conocer gente haciendo algo real con un marketplace de
experiencias. Foco inicial: Madrid.

**Estado:** producto definido y prototipo navegable. Siguiente paso: validar el
bucle con un piloto low-code en Madrid antes de construir la app.

## Qué hay en el repositorio

| Ruta | Qué es |
|---|---|
| [`PRODUCTO.md`](PRODUCTO.md) | Definición de producto completa: posicionamiento, flujos, modelo económico, confianza y seguridad, alcance del MVP, métricas, competencia y decisiones abiertas |
| [`docs/estado.md`](docs/estado.md) | Estado del proyecto: qué está hecho (PR por bloque), qué falta y cómo retomarlo. Las normas de trabajo, en [`CLAUDE.md`](CLAUDE.md) |
| [`docs/modelo-datos.md`](docs/modelo-datos.md) | Diagrama de entidades y relaciones (Mermaid) |
| [`docs/cuentas-y-acceso.md`](docs/cuentas-y-acceso.md) | Especificación del servidor: registro, acceso, 2FA, 18+, onboarding y verificación |
| [`docs/bucle-de-planes.md`](docs/bucle-de-planes.md) | Especificación del servidor: apuntarse, lista de espera, reconfirmación, QR de llegada, chat y notificaciones |
| [`docs/social.md`](docs/social.md) | Especificación del servidor: fotos y vídeos, muro, perfiles privados, búsqueda y menciones |
| [`docs/pagos.md`](docs/pagos.md) | Especificación: Stripe Connect con dinero retenido hasta el plan, 15 % de comisión, reembolsos, alta de anfitriones y facturas |
| [`docs/compartir.md`](docs/compartir.md) | Especificación: web pública con vista previa, enlaces que abren la app y menú de compartir nativo |
| [`docs/lanzamiento.md`](docs/lanzamiento.md) | Planes exclusivos de la app como medio de lanzamiento y promoción: venta solo en la app, con cuenta verificada |
| [`docs/publicidad.md`](docs/publicidad.md) | Especificación: publicidad sin rastreo (anuncios en la agenda y planes promocionados) |
| [`docs/recomendacion-y-anuncios.md`](docs/recomendacion-y-anuncios.md) | Especificación: orden de Descubrir por intereses con señales propias, "Por qué ves esto", Tus intereses y anuncios en Vividas y en la búsqueda |
| [`docs/videollamadas.md`](docs/videollamadas.md) | Especificación: planes por videollamada (públicos o privados, comentarios, unirse libre o con aprobación), sala y proveedor de vídeo |
| [`docs/novedades.md`](docs/novedades.md) | Especificación: novedades de cada plan (cambios y avisos) y a quién se notifican |
| [`docs/agenda.md`](docs/agenda.md) | Especificación: agenda de tus planes (día, semana, mes y año) y suscripción desde el calendario del móvil |
| [`docs/herramientas-internas.md`](docs/herramientas-internas.md) | Especificación: panel de administración (usuarios, planes, verificación de negocios, categorías y métricas del piloto), roles y registro |
| [`docs/confianza-y-seguridad.md`](docs/confianza-y-seguridad.md) | Especificación del servidor: bloqueos, reportes, filtros, moderación y apelaciones, SOS y RGPD |
| [`docs/plan-validacion-madrid.md`](docs/plan-validacion-madrid.md) | Piloto de 6 semanas: hipótesis, herramientas, calendario y criterios para continuar o parar |
| [`docs/borrador-propuesta-fever.md`](docs/borrador-propuesta-fever.md) | Borrador de propuesta a Fever, a completar con los datos del piloto |
| [`docs/revision-experiencia.md`](docs/revision-experiencia.md) | Revisión de experiencia: 33 fallos y mejoras validados, por bloques y con su estado |
| [`docs/revision-experiencia-2.md`](docs/revision-experiencia-2.md) | Revisión de experiencia 2: selectores, filtros, tarjetas, crear plan por pasos, lugar con buscador, menús y chispas; se quedan las opciones recomendadas |
| [`docs/sistema-diseno.md`](docs/sistema-diseno.md) | Sistema de diseño: jerarquía visual, cuadrícula de 8 puntos, escala tipográfica, imagen completa, vidrio en capas y luz ambiental |
| [`docs/pruebas-agentes.md`](docs/pruebas-agentes.md) | Pruebas con agentes: usuarios simulados y agentes con IA usan la app, guardan lo que hacen y detectan fallos de diseño y usabilidad (datos en `pruebas/agentes/`) |
| [`prototipo/`](prototipo/) | Prototipo visual navegable (ver su [README](prototipo/README.md)) |
| [`scripts/`](scripts/) | Generación de `standalone.html` y prueba de humo del prototipo |

## Ver el prototipo

Abre `prototipo/standalone.html` en el navegador, en vista móvil. Si GitHub Pages
está activado sobre `main`, la raíz del sitio redirige al prototipo.

## Comprobaciones

```bash
node scripts/build-standalone.js --check   # standalone.html al día con las fuentes
node scripts/smoke-test.js                 # todas las vistas y flujos
```

Se ejecutan automáticamente en cada pull request que toca el prototipo.
