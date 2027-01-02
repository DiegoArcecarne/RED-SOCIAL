#!/usr/bin/env node
/*
 * Genera prototipo/standalone.html a partir de las fuentes del prototipo
 * (index.html + styles.css + data.js + cuentas.js + planes.js + social.js + confianza.js + pagos.js + chispas.js + admin.js + agenda.js + videollamadas.js + publicidad.js + entradas.js + lanzamiento.js + recomendacion.js + interfaz.js + app.js), todo en línea en un único archivo.
 *
 * Uso:
 *   node scripts/build-standalone.js           # regenera standalone.html
 *   node scripts/build-standalone.js --check   # falla si standalone.html está desactualizado
 *
 * Regla: no edites standalone.html a mano; edita las fuentes y vuelve a ejecutar esto.
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'prototipo');
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');

function build() {
  let html = read('index.html');
  const css = read('styles.css');
  const data = read('data.js');
  const cuentas = read('cuentas.js');
  const planes = read('planes.js');
  const social = read('social.js');
  const confianza = read('confianza.js');
  const pagos = read('pagos.js');
  const chispas = read('chispas.js');
  const admin = read('admin.js');
  const agenda = read('agenda.js');
  const videollamadas = read('videollamadas.js');
  const publicidad = read('publicidad.js');
  const entradas = read('entradas.js');
  const lanzamiento = read('lanzamiento.js');
  const recomendacion = read('recomendacion.js');
  const interfaz = read('interfaz.js');
  const app = read('app.js');

  const link = '<link rel="stylesheet" href="styles.css" />';
  const scripts = /  <script src="data.js"><\/script>\n  <script src="cuentas.js"><\/script>\n  <script src="planes.js"><\/script>\n  <script src="social.js"><\/script>\n  <script src="confianza.js"><\/script>\n  <script src="pagos.js"><\/script>\n  <script src="chispas.js"><\/script>\n  <script src="admin.js"><\/script>\n  <script src="agenda.js"><\/script>\n  <script src="videollamadas.js"><\/script>\n  <script src="publicidad.js"><\/script>\n  <script src="entradas.js"><\/script>\n  <script src="lanzamiento.js"><\/script>\n  <script src="recomendacion.js"><\/script>\n  <script src="interfaz.js"><\/script>\n  <script src="app.js"><\/script>/;
  if (!html.includes(link)) throw new Error('index.html: no se encuentra el <link> a styles.css');
  if (!scripts.test(html)) throw new Error('index.html: no se encuentran los <script> de data.js, cuentas.js, planes.js, social.js, confianza.js, pagos.js, chispas.js, admin.js, agenda.js, videollamadas.js, publicidad.js, entradas.js, lanzamiento.js, recomendacion.js, interfaz.js y app.js');

  // Funciones de reemplazo: evitan que "$&", "$1"… del CSS/JS se interpreten como patrones.
  // Las letras (prototipo/fuentes/) van incrustadas: standalone.html es un solo archivo.
  const cssFonts = css.replace(/url\("fuentes\/([\w-]+\.woff2)"\)/g, (m, f) => `url("data:font/woff2;base64,${fs.readFileSync(path.join(dir, 'fuentes', f)).toString('base64')}")`);
  html = html.replace(link, () => '<style>\n' + cssFonts + '\n  </style>');
  html = html.replace(scripts, () => '  <script>\n' + data + '\n\n' + cuentas + '\n\n' + planes + '\n\n' + social + '\n\n' + confianza + '\n\n' + pagos + '\n\n' + chispas + '\n\n' + admin + '\n\n' + agenda + '\n\n' + videollamadas + '\n\n' + publicidad + '\n\n' + entradas + '\n\n' + lanzamiento + '\n\n' + recomendacion + '\n\n' + interfaz + '\n\n' + app + '\n  </script>');
  html = html.replace('<title>Prototipo · Plannet</title>', '<title>Prototipo (standalone) · Plannet</title>');
  return html;
}

const out = path.join(dir, 'standalone.html');
const html = build();

if (process.argv.includes('--check')) {
  const current = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (current !== html) {
    console.error('standalone.html está desactualizado. Ejecuta: node scripts/build-standalone.js');
    process.exit(1);
  }
  console.log('standalone.html al día');
} else {
  fs.writeFileSync(out, html);
  console.log(`standalone.html generado (${html.length} bytes)`);
}
