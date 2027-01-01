/* =========================================================================
   Junta lo que han hecho los agentes (simulados y con IA) en un solo informe.
   node scripts/agentes/informe.js [carpeta=pruebas/agentes/<hoy>]
   Escribe en la carpeta:
     resumen.json  acciones por agente y tipo, tasa de éxito, contenido creado y hallazgos
                   agrupados (los mismos datos que usa el panel)
     resumen.md    lo mismo, para leer
   ========================================================================= */
const fs = require('fs');
const path = require('path');
const RAIZ = path.join(__dirname, '..', '..');
const DIR = process.argv[2] || path.join(RAIZ, 'pruebas', 'agentes', new Date().toISOString().slice(0, 10));

const jsonl = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean) : [];
const json = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };

// Cada subcarpeta con actividad.jsonl es una tanda (simulados, ia/nerea, ia/tomas...).
const tandas = [];
(function buscar(d){ for (const e of fs.readdirSync(d, { withFileTypes: true })){ const p = path.join(d, e.name);
  if (e.isDirectory() && e.name !== 'capturas') buscar(p); else if (e.name === 'actividad.jsonl') tandas.push(d); } })(DIR);

const acciones = [], auto = [], ia = [], contenido = {};
for (const t of tandas){
  const rel = path.relative(DIR, t), origen = rel.startsWith('ia') ? 'ia' : 'simulado';
  jsonl(path.join(t, 'actividad.jsonl')).forEach(a => acciones.push({ ...a, origen, tanda: rel }));
  jsonl(path.join(t, 'hallazgos.jsonl')).forEach(h => auto.push({ ...h, origen, tanda: rel, captura: h.captura ? path.join(rel, 'capturas', h.captura) : '' }));
  (json(path.join(t, 'hallazgos-ia.json')) || []).forEach(h => ia.push({ ...h, tanda: rel, captura: h.captura ? (h.captura.includes('/') ? path.relative(DIR, path.resolve(t, h.captura)) : path.join(rel, 'capturas', h.captura)) : '' }));
  fs.readdirSync(t).filter(f => /^contenido-.*\.json$/.test(f)).forEach(f => { contenido[f.slice(10, -5)] = { ...json(path.join(t, f)), origen, tanda: rel }; });
}

// Acciones: por tipo y por agente, con la tasa de éxito.
const porTipo = {}, porAgente = {};
for (const a of acciones){
  const k = a.accion.startsWith('ver ') ? 'ver pantalla' : a.accion;
  (porTipo[k] = porTipo[k] || { total: 0, bien: 0 }).total++; if (a.ok) porTipo[k].bien++;
  (porAgente[a.agente] = porAgente[a.agente] || { total: 0, bien: 0, origen: a.origen }).total++; if (a.ok) porAgente[a.agente].bien++;
}
// Fallos de acciones: qué no se pudo hacer y por qué (agrupado).
const fallos = {};
acciones.filter(a => !a.ok && !a.previsto).forEach(a => { const k = a.accion + ' · ' + (a.detalle || 'sin detalle').replace(/\d+/g, 'N'); (fallos[k] = fallos[k] || { n: 0, agentes: new Set(), ruta: a.ruta }).n++; fallos[k].agentes.add(a.agente); });
// Hallazgos automáticos agrupados por tipo y sitio.
const grupos = {};
auto.filter(h => h.tipo !== 'accion-fallida').forEach(h => {
  const pant = (h.ruta || '').split('/').slice(0, 2).join('/') || '#/';
  const k = h.tipo + '|' + pant + '|' + (h.el || '');
  (grupos[k] = grupos[k] || { tipo: h.tipo, grave: h.grave, pantalla: pant, el: h.el, ejemplos: [], captura: h.captura, veces: 0 }).veces++;
  if (grupos[k].ejemplos.length < 3 && !grupos[k].ejemplos.includes(h.que)) grupos[k].ejemplos.push(h.que);
});
const autoAgr = Object.values(grupos).sort((a, b) => b.grave - a.grave || b.veces - a.veces);
const previstos = {};
acciones.filter(a => a.previsto).forEach(a => { const k = a.accion + ' · ' + a.detalle; (previstos[k] = previstos[k] || { n: 0, agentes: new Set() }).n++; previstos[k].agentes.add(a.agente); });
const previstosAgr = Object.entries(previstos).map(([k, v]) => ({ que: k, veces: v.n, agentes: [...v.agentes] })).sort((a, b) => b.veces - a.veces);
const fallosAgr = Object.entries(fallos).map(([k, v]) => ({ que: k, veces: v.n, agentes: [...v.agentes], ruta: v.ruta })).sort((a, b) => b.veces - a.veces);

// Contenido creado entre todos.
const tot = { publicaciones: 0, comentarios: 0, me_gusta: 0, chispas: 0, mensajes: 0, sigue: 0, planes_apuntado: 0, planes_creados: 0 };
Object.values(contenido).forEach(c => Object.keys(tot).forEach(k => tot[k] += (c[k] || []).length));

const resumen = {
  fecha: path.basename(DIR), agentes: Object.keys(porAgente).length, acciones: acciones.length, bien: acciones.filter(a => a.ok).length, previstos: acciones.filter(a => a.previsto).length, fallidas: acciones.filter(a => !a.ok && !a.previsto).length,
  porTipo, porAgente, contenidoTotal: tot, contenido, fallos: fallosAgr, hallazgosAuto: autoAgr, hallazgosIA: ia.sort((a, b) => (b.gravedad || 0) - (a.gravedad || 0)),
  erroresJS: auto.filter(h => h.tipo === 'error-js').length,
};
fs.writeFileSync(path.join(DIR, 'resumen.json'), JSON.stringify(resumen, null, 2));

const pct = (b, t) => t ? Math.round(100 * b / t) + ' %' : '-';
const md = [
  `# Prueba con agentes · ${resumen.fecha}`, '',
  `${resumen.agentes} agentes · ${resumen.acciones} acciones · ${pct(resumen.bien, resumen.acciones)} salieron bien · ${resumen.previstos} bloqueos previstos · ${resumen.fallidas} fallidas · ${resumen.erroresJS} errores de JavaScript`, '',
  '## Contenido creado', '', Object.entries(tot).map(([k, v]) => `- ${k.replace(/_/g, ' ')}: ${v}`).join('\n'), '',
  '## Acciones por tipo', '', '| Acción | Veces | Bien |', '|---|---:|---:|', ...Object.entries(porTipo).sort((a, b) => b[1].total - a[1].total).map(([k, v]) => `| ${k} | ${v.total} | ${pct(v.bien, v.total)} |`), '',
  '## Bloqueos previstos (la app no lo permite a propósito y lo explica)', '', ...(previstosAgr.length ? previstosAgr.map(f => `- **${f.que}** · ${f.veces} veces (${f.agentes.join(', ')})`) : ['- Ninguno']), '',
  '## Lo que no se pudo hacer', '', ...(fallosAgr.length ? fallosAgr.map(f => `- **${f.que}** · ${f.veces} veces (${f.agentes.join(', ')}) · ${f.ruta}`) : ['- Nada']), '',
  '## Hallazgos de los agentes con IA', '', ...(ia.length ? ia.map(h => `- **[${h.gravedad || '?'}] ${h.pantalla} · ${h.tipo}**: ${h.que}${h.sugerencia ? ` *Propuesta:* ${h.sugerencia}` : ''}${h.captura ? ` (\`${h.captura}\`)` : ''}`) : ['- Aún no hay']), '',
  '## Hallazgos automáticos (agrupados)', '', '| Gravedad | Tipo | Pantalla | Dónde | Ejemplo | Veces |', '|---:|---|---|---|---|---:|',
  ...autoAgr.map(h => `| ${h.grave} | ${h.tipo} | ${h.pantalla} | \`${h.el}\` | ${h.ejemplos[0].replace(/\|/g, '/')} | ${h.veces} |`), '',
];
fs.writeFileSync(path.join(DIR, 'resumen.md'), md.join('\n'));
console.log(`${tandas.length} tandas · ${acciones.length} acciones · ${autoAgr.length} hallazgos automáticos agrupados · ${ia.length} de IA → ${path.relative(RAIZ, DIR)}/resumen.md`);
