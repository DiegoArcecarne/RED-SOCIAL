/* =========================================================================
   Agentes de prueba: un usuario que usa Plannet en un navegador de verdad (Chromium,
   390x844) tocando la interfaz como lo haría una persona. Cada acción queda en un registro
   (actividad.jsonl) y, tras cada una, se revisa la pantalla en busca de fallos de diseño y
   usabilidad que se pueden medir (hallazgos.jsonl).

   Lo usan scripts/agentes/simular.js (usuarios simulados, sin IA) y los agentes con IA.
   Uso:  const { abrir } = require('./lib');  const u = await abrir({ nombre:'Ana', ... }, dir);
   ========================================================================= */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.join(__dirname, '..', '..');
const APP = 'file://' + path.join(RAIZ, 'prototipo', 'index.html');
const GUTTER = 16;
// Una acción devuelve true o un texto si sale bien, y F('motivo') si no se puede hacer.
const F = motivo => ({ fallo: motivo });
// Bloqueo previsto: la app no deja hacerlo a propósito y lo explica en pantalla (no es un fallo).
const B = motivo => ({ previsto: motivo });

let navegador = null;
async function navegadorCompartido(){ if (!navegador) navegador = await chromium.launch(); return navegador; }
async function cerrarTodo(){ if (navegador) await navegador.close(); navegador = null; }

/* ---------- revisión automática de la pantalla ----------
   Lo que una persona notaría sin medir: algo se sale por un lado, un texto cortado sin
   puntos suspensivos, botones demasiado pequeños para el dedo, cosas pegadas al borde o
   fuera del margen común, textos que se pisan, o una pantalla vacía sin explicación. */
const REVISAR = () => {
  const out = [], ph = document.getElementById('phone'); if (!ph) return out;
  const P = ph.getBoundingClientRect(), L = P.left + 1, R = P.right - 1;
  const ruta = location.hash || '#/';
  const visible = el => { const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false;
    if (r.bottom < 0 || r.top > innerHeight) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const nombre = el => (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') || el.tagName.toLowerCase();
  const texto = el => (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  // 1. Scroll horizontal
  const vista = [...document.querySelectorAll('.view, #overlay, #auth')].filter(v => !v.hidden && visible(v));
  if (document.documentElement.scrollWidth > innerWidth + 1 || vista.some(v => v.scrollWidth > v.clientWidth + 1))
    out.push({ tipo:'scroll-horizontal', grave:2, que:'La pantalla se puede mover de lado', el: vista.map(nombre).join(',') });
  const capaArriba = document.querySelector('#overlay:not([hidden]) .sheet, #overlay:not([hidden]) .ov-post');
  const raiz = capaArriba || document.querySelector('#auth:not([hidden])') || ph;
  raiz.querySelectorAll('button, a, input, select, textarea, [onclick]').forEach(el => {
    if (!visible(el)) return; const r = el.getBoundingClientRect();
    // 2. Fuera de la pantalla por la derecha (y no está dentro de una fila que se desliza)
    let p = el.parentElement, desliza = false; while (p && p !== ph){ const cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowX)) { desliza = true; break; } p = p.parentElement; }
    if (!desliza && (r.right > R + 1 || r.left < L - 1)) out.push({ tipo:'fuera-de-pantalla', grave:2, que:`"${texto(el)}" se sale de la pantalla`, el:nombre(el) });
    // 3. Zona de toque pequeña (menos de 32 px en algún lado, y es un control con texto o icono)
    // La zona de toque cuenta la capa invisible ::after cuando la hay (agranda el toque sin mover el diseño).
    const af = getComputedStyle(el, '::after'), px = (v) => parseFloat(v) || 0;
    const extra = af.content !== 'none' && af.position === 'absolute' ? { w: -px(af.left) - px(af.right), h: -px(af.top) - px(af.bottom) } : { w:0, h:0 };
    if ((r.width + Math.max(0, extra.w) < 32 || r.height + Math.max(0, extra.h) < 32) && !el.matches('input[type=checkbox], input[type=radio], .link-btn, .vchk *'))
      out.push({ tipo:'toque-pequeno', grave:1, que:`"${texto(el) || nombre(el)}" mide ${Math.round(r.width)}x${Math.round(r.height)} px`, el:nombre(el) });
  });
  // 4. Texto cortado sin puntos suspensivos
  raiz.querySelectorAll('b, span, p, h1, h2, h3, h4, label, button').forEach(el => {
    if (!visible(el) || !el.childNodes.length || el.children.length > 2) return; const cs = getComputedStyle(el);
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible' && cs.textOverflow !== 'ellipsis' && !cs.webkitLineClamp && cs.whiteSpace === 'nowrap')
      out.push({ tipo:'texto-cortado', grave:1, que:`"${texto(el)}" se corta sin "…"`, el:nombre(el) });
  });
  // 5. Bloques de texto fuera del margen común (empiezan a menos de 16 px del borde sin ir a sangre)
  raiz.querySelectorAll('h2, h3, h4, p, .hint, .notif-h, .pb-title, label').forEach(el => {
    if (!visible(el) || !texto(el)) return; const r = el.getBoundingClientRect(), l = Math.round(r.left - L);
    if (l >= 0 && l < GUTTER - 2) out.push({ tipo:'margen', grave:1, que:`"${texto(el)}" empieza a ${l} px del borde (el margen es 16)`, el:nombre(el) });
  });
  // 6. Lo tapa la barra de abajo o una barra fija (botón principal debajo de otra cosa)
  raiz.querySelectorAll('.btn-primary, .btn-join').forEach(el => {
    if (!visible(el)) return; const r = el.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (y < 0 || y > innerHeight) return; const top = document.elementFromPoint(x, y);
    if (top && top !== el && !el.contains(top) && !top.contains(el)) out.push({ tipo:'tapado', grave:2, que:`"${texto(el)}" queda debajo de ${nombre(top)}`, el:nombre(el) });
  });
  // 7. Pantalla vacía
  const v = vista[0]; if (v && v.innerText.trim().length < 3) out.push({ tipo:'vacia', grave:2, que:'Pantalla sin contenido', el:nombre(v) });
  return out.map(h => ({ ...h, ruta }));
};

/* ---------- un usuario ---------- */
async function abrir(persona, dir, opts = {}){
  fs.mkdirSync(path.join(dir, 'capturas'), { recursive: true });
  const b = await navegadorCompartido();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.setDefaultTimeout(4000);
  const errores = [];
  page.on('pageerror', e => errores.push(e.message.slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text().slice(0, 200)); });
  const yaVistos = opts.vistos || new Set();
  const log = (obj) => fs.appendFileSync(path.join(dir, 'actividad.jsonl'), JSON.stringify({ t: new Date().toISOString(), agente: persona.id, ...obj }) + '\n');
  const hallazgo = (h) => fs.appendFileSync(path.join(dir, 'hallazgos.jsonl'), JSON.stringify({ t: new Date().toISOString(), agente: persona.id, ...h }) + '\n');
  let nCap = 0;

  const u = {
    persona, page, errores,
    async esperar(ms = 350){ await page.waitForTimeout(ms); },
    async ir(ruta){ await page.evaluate(r => { if (window.closeOverlay) try { closeOverlay(); } catch (e) {} location.hash = '#/' + r; }, ruta); await u.esperar(450); },
    async toca(texto, { exacto = false, dentro = null } = {}){
      const base = dentro ? page.locator(dentro) : page;
      const loc = base.getByText(texto, { exact: exacto }).filter({ visible: true }).first();
      if (!(await loc.count())) { u.ultimoError = 'no está en pantalla'; return false; }
      try { await loc.click({ timeout: 2500 }); await u.esperar(); u.ultimoError = ''; return true; } catch (e) { u.ultimoError = (e.message.match(/<[^>]+> (?:from <[^>]+> subtree )?intercepts pointer events/) || e.message.match(/element is (not [a-z ]+)/) || [e.message.split('\n')[0]])[0].slice(0, 140); return false; }
    },
    async tocaSel(sel){ const l = page.locator(sel).filter({ visible: true }).first(); if (!(await l.count())) return false; try { await l.click({ timeout: 2500 }); await u.esperar(); return true; } catch (e) { return false; } },
    async escribe(sel, txt){ const l = page.locator(sel).filter({ visible: true }).first(); if (!(await l.count())) return false; await l.fill(''); await l.type(txt, { delay: 2 }); return true; },
    async js(fn, ...a){ return page.evaluate(fn, ...a); },
    async toast(){ return page.evaluate(() => { const t = document.getElementById('toast'); return t && t.classList.contains('show') ? t.textContent : ''; }); },
    async ruta(){ return page.evaluate(() => location.hash); },
    // Revisa la pantalla actual; guarda cada fallo nuevo (una vez por tipo y sitio) con su captura.
    async revisar(contexto){
      const hs = await page.evaluate(REVISAR);
      const nuevos = [];
      for (const h of hs){
        const clave = h.tipo + '|' + h.ruta.split('/').slice(0, 2).join('/') + '|' + h.el + '|' + (h.tipo === 'toque-pequeno' || h.tipo === 'margen' ? '' : h.que);
        if (yaVistos.has(clave)) continue; yaVistos.add(clave); nuevos.push(h);
      }
      if (nuevos.length){
        const cap = `${persona.id}-${String(++nCap).padStart(3, '0')}.png`;
        await page.screenshot({ path: path.join(dir, 'capturas', cap) });
        nuevos.forEach(h => hallazgo({ ...h, contexto, captura: cap }));
      }
      return nuevos;
    },
    // Ejecuta una acción con nombre, la registra con su resultado y revisa la pantalla.
    async accion(nombre, datos, fn){
      const antes = errores.length; let ok = false, detalle = '', previsto = false;
      try { const r = await fn(); previsto = !!(r && r.previsto); ok = r !== false && !(r && r.fallo) && !previsto; detalle = r && (r.fallo || r.previsto) ? (r.fallo || r.previsto) : (typeof r === 'string' ? r : ''); } catch (e) { detalle = 'excepción: ' + e.message.split('\n')[0].slice(0, 160); }
      const toast = await u.toast().catch(() => '');
      const errs = errores.slice(antes);
      const ruta = await u.ruta().catch(() => '');
      log({ accion: nombre, datos, ok, previsto, detalle, toast, ruta, errores: errs });
      if (errs.length) errs.forEach(e => hallazgo({ tipo:'error-js', grave:3, que:e, ruta, contexto:nombre }));
      if (!ok && !previsto) hallazgo({ tipo:'accion-fallida', grave:2, que:`No se pudo: ${nombre}${detalle ? ' (' + detalle + ')' : ''}`, ruta, contexto:nombre });
      await u.revisar(nombre).catch(() => {});
      return ok;
    },
    async captura(nombre){ const f = `${persona.id}-${nombre}.png`; await page.screenshot({ path: path.join(dir, 'capturas', f) }); return path.join(dir, 'capturas', f); },
    // Todo lo que esta cuenta ha creado, para analizarlo después.
    async exportar(){
      const snap = await page.evaluate(() => {
        const s = {}; for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); s[k] = localStorage.getItem(k); } return s; });
      fs.writeFileSync(path.join(dir, `estado-${persona.id}.json`), JSON.stringify(snap, null, 1));
      const mio = await page.evaluate(() => ({
        yo: { nombre: ME.name, usuario: ME.handle, intereses: ME.interests, verificado: ME.verified, bio: ME.bio },
        publicaciones: POSTS.filter(p => p.authorId === 'me').map(p => ({ id: p.id, texto: p.caption, plan: p.planId || null, me_gusta: p.likes, comentarios: (p.comments || []).length })),
        comentarios: POSTS.flatMap(p => (p.comments || []).filter(c => c.userId === 'me').map(c => ({ en: p.id, texto: c.text }))),
        me_gusta: POSTS.filter(p => p.likedByMe).map(p => p.id),
        guardadas: POSTS.filter(p => p.savedByMe).map(p => p.id),
        planes_creados: PLANS.filter(p => p.hostId === 'me' || (p.host && p.host.id === 'me')).map(p => ({ id: p.id, titulo: p.title, cuando: p.when })),
        planes_apuntado: [...(state.joined || [])],
        chispas: IDEAS.filter(i => i.authorId === 'me').map(i => ({ id: i.id, titulo: i.title, texto: i.text })),
        sigue: FOLLOWS.filter(([a]) => a === 'me').map(([, b]) => b),
        mensajes: CONVERSATIONS.flatMap(c => (c.messages || []).filter(m => m.from === 'me').map(m => ({ conv: c.id, texto: m.text }))),
        busquedas: ME.recentSearches || [],
      }));
      fs.writeFileSync(path.join(dir, `contenido-${persona.id}.json`), JSON.stringify(mio, null, 2));
      return mio;
    },
    async cerrar(){ await ctx.close(); },
  };

  await page.goto(APP); await u.esperar(500);
  return u;
}

/* ---------- acciones de una persona (tocando la interfaz) ---------- */
const A = {
  // Alta completa: email y contraseña, código, edad y condiciones, perfil e intereses.
  async registrarse(u){
    const p = u.persona;
    return u.accion('registrarse', { email: p.email }, async () => {
      if (!(await u.toca('Crear cuenta', { exacto: true }))) return F('no aparece "Crear cuenta"');
      await u.escribe('#f-id', p.email); await u.escribe('#f-pass', 'Planes2026x');
      await u.toca('Continuar', { exacto: true });
      const code = await u.js(() => state.otp && state.otp.code);
      if (!code) return F('no llega el código');
      if (!(await u.tocaSel('#sim-note .sim-in'))) await u.escribe('#f-otp', code);
      await u.toca('Confirmar', { exacto: true });
      // fecha de nacimiento (desplegables o campo)
      if (!(await u.page.locator('#f-bd').count())) return F('no aparece la fecha de nacimiento');
      await u.page.selectOption('#f-bd', '14'); await u.page.selectOption('#f-bm', '06'); await u.page.selectOption('#f-by', String(p.nacido || 1994));
      await u.tocaSel('#f-legal');
      await u.toca('Crear cuenta', { exacto: true });
      await u.escribe('#f-pname', p.nombre); await u.escribe('#f-puser', p.usuario);
      await u.toca('Continuar', { exacto: true });
      for (const c of p.intereses) await u.tocaSel(`.au-cat[onclick*="'${c}'"]`);
      if (!(await u.toca('Empezar'))) return F('no se puede pulsar "Empezar"');
      return (await u.ruta()).startsWith('#/feed') ? true : 'no llega a Descubrir';
    });
  },
  async verificarse(u){
    return u.accion('verificar identidad', {}, async () => {
      await u.ir('ajustes'); await u.toca('Seguridad');
      if (!(await u.toca('Verificación de identidad'))) await u.js(() => startVerifyFlow());
      for (let i = 0; i < 8; i++){
        if (await u.js(() => ME.verified)) return true;
        const docs = await u.page.locator('#overlay [onclick*="vflow.doc"]').count();
        if (docs) await u.tocaSel('#overlay [onclick*="vflow.doc"]');
        if (!(await u.tocaSel('#overlay [onclick*="verifyNext"]'))) break;
      }
      for (let k = 0; k < 10 && !(await u.js(() => ME.verified)); k++) await u.esperar(400);   // la comprobación tarda un poco
      return (await u.js(() => ME.verified)) || F('no termina la verificación');
    });
  },
  async mirarDescubrir(u){ return u.accion('mirar Descubrir', {}, async () => { await u.ir('feed'); await u.page.mouse.wheel(0, 900); await u.esperar(300); await u.page.mouse.wheel(0, -900); return true; }); },
  // La pestaña Planes está en la cabecera; si está escondida por el desplazamiento, se sube arriba antes de tocarla.
  async aPlanes(u){ await u.js(() => { const v = document.getElementById('view-feed'); if (v) v.scrollTop = 0; if (window.setChromeHidden) setChromeHidden(false); }); await u.esperar(250); return u.tocaSel('.content-tabs [data-tab="disponibles"]'); },
  async filtrar(u, atajo){ return u.accion('filtrar', { atajo }, async () => { await u.ir('feed'); await A.aPlanes(u); const ok = await u.toca(atajo, { exacto: true, dentro: '#view-feed' }); const n = await u.page.locator('.pcard').count(); return ok ? `${n} planes` : F(`no se pudo tocar "${atajo}": ${u.ultimoError}`); }); },
  async abrirPlan(u, i = 0){
    return u.accion('abrir plan', { i }, async () => { await u.ir('feed'); await A.aPlanes(u); await u.js(() => window.clearFilters && clearFilters()); const c = u.page.locator('.pcard'); const n = await c.count(); if (!n) return F('no hay planes'); await c.nth(i % n).click(); await u.esperar(500); return (await u.ruta()).startsWith('#/plan/') || F('no abre la ficha'); });
  },
  async apuntarse(u, i = 0){
    return u.accion('apuntarse a un plan', { i }, async () => {
      await A.abrirPlan(u, i); const ruta = await u.ruta();
      const b = u.page.locator('.btn-join').filter({ visible: true }).first(); if (!(await b.count())) return F('no hay botón para apuntarse');
      const antes = (await b.innerText()).trim();
      if (/^Verifícate/.test(antes)) return B('hace falta verificarse para ir a un plan (la ficha lo explica)');
      if (/Avísame|Ver en directo/.test(antes)) return B(`el plan no admite apuntarse ahora ("${antes}")`);
      await b.click(); await u.esperar(600);
      // hojas de confirmación o pago: tocar el botón principal de la hoja si aparece
      // hoja de pago: con la cartera del móvil (Apple Pay o Google Pay simulados); otras hojas: su botón principal
      if (await u.page.locator('#overlay:not([hidden]) [onclick="payWithWallet()"]').count()){ await u.tocaSel('#overlay:not([hidden]) [onclick="payWithWallet()"]'); await u.esperar(900); }
      for (let k = 0; k < 3; k++){ if (await u.page.locator('#overlay:not([hidden]) .btn-primary').count()) await u.tocaSel('#overlay:not([hidden]) .btn-primary'); }
      const id = ruta.split('/')[2]; const dentro = await u.js(id => state.joined && state.joined.has ? state.joined.has(id) || (state.requested && state.requested.has(id)) || ((getPlan(id) || {}).waitlist || []).includes('me') : false, id);
      return dentro ? `${antes}: apuntado` : F(`pulsado "${antes}" pero no queda apuntado`);
    });
  },
  async meGusta(u, i = 0){
    return u.accion('me gusta', { i }, async () => {
      await u.ir('feed'); await u.toca('Publicaciones', { exacto: true });
      const b = u.page.locator('.post [onclick*="likePost"]').filter({ visible: true }); const n = await b.count(); if (!n) return F('no hay publicaciones');
      await b.nth(i % n).click(); return true;
    });
  },
  async comentar(u, texto, i = 0){
    return u.accion('comentar', { texto, i }, async () => {
      await u.ir('feed'); await u.toca('Publicaciones', { exacto: true });
      const b = u.page.locator('.post [onclick*="openComments"]').filter({ visible: true }); const n = await b.count(); if (!n) return F('no hay publicaciones');
      await b.nth(i % n).click(); await u.esperar(400);
      const inp = u.page.locator('#overlay input, #overlay textarea').filter({ visible: true }).first(); if (!(await inp.count())) return F('no hay campo de comentario');
      await inp.fill(texto); await inp.press('Enter'); await u.esperar(400);
      const visto = await u.page.locator('#overlay').innerText(); return visto.includes(texto.slice(0, 20)) ? true : 'el comentario no aparece';
    });
  },
  async publicar(u, texto, origen = 'vida'){
    return u.accion('publicar', { texto, origen }, async () => {
      await u.ir('perfil'); if (!(await u.tocaSel('.ph-compose'))) await u.ir('crear-post');
      if (origen === 'plan') await u.toca('Un plan', { exacto: true }); else await u.toca('Tu vida', { exacto: true });
      const cap = u.page.locator('#view-page textarea').filter({ visible: true }).first(); if (await cap.count()) await cap.fill(texto);
      const pub = u.page.locator('#view-page .btn-primary, #view-page button:has-text("Publicar")').filter({ visible: true }).last();
      if (!(await pub.count())) return F('no hay botón Publicar'); await pub.click(); await u.esperar(600);
      for (let k = 0; k < 2; k++) if (await u.page.locator('#overlay:not([hidden]) .btn-primary').count()) await u.tocaSel('#overlay:not([hidden]) .btn-primary');
      const ok = await u.js(t => POSTS.some(p => p.authorId === 'me' && (p.caption || '').includes(t.slice(0, 15))), texto);
      return ok || F('la publicación no se guarda');
    });
  },
  async seguir(u, uid){
    return u.accion('seguir', { uid }, async () => { await u.ir('u/' + uid); if (await u.page.getByText('Siguiendo', { exact: true }).filter({ visible: true }).count()) return 'ya lo seguía'; const ok = (await u.toca('Seguir', { exacto: true })) || (await u.toca('Solicitar', { exacto: true })); return ok || F('no hay botón Seguir'); });
  },
  async buscar(u, q){
    return u.accion('buscar', { q }, async () => { await u.ir('buscar'); await u.escribe('#sr-q', q); await u.esperar(300); const n = await u.page.locator('#sr-res .conv').count(); return `${n} resultados`; });
  },
  async lanzarChispa(u, titulo, texto){
    return u.accion('lanzar chispa', { titulo, texto }, async () => {
      await u.ir('crear-chispa'); await u.escribe('#view-page input[type=text], #view-page input:not([type])', titulo);
      const ta = u.page.locator('#view-page textarea').first(); if (await ta.count()) await ta.fill(texto);
      await u.tocaSel('#view-page .chips button'); const pub = u.page.locator('#view-page .btn-primary').filter({ visible: true }).last(); await pub.click(); await u.esperar(500);
      return (await u.js(t => IDEAS.some(i => i.authorId === 'me' && i.title === t), titulo)) || F('la chispa no se guarda');
    });
  },
  async animarseChispa(u, i = 0){
    return u.accion('animarse a una chispa', { i }, async () => { await u.ir('chispas'); const c = u.page.locator('.idea-card').filter({ hasNotText: 'Tú' }).filter({ hasNotText: u.persona.nombre || '~' }); const n = await c.count(); if (!n) return F('no hay chispas'); await c.nth(i % n).click(); await u.esperar(400); if (await u.page.locator('.idea-btns .btn-join.done').filter({ visible: true }).count()) return B('ya te apuntaste a esta chispa');
    const lleno = await u.page.locator('.idea-btns .btn-join[disabled]').filter({ visible: true }).count(); if (lleno) return B('la chispa está completa');
    return (await u.toca('Quiero ir', { exacto: true })) || (await u.toca('Me apunto')) || F('no hay "Quiero ir"'); });
  },
  async mensaje(u, uid, texto){
    return u.accion('mensaje', { uid, texto }, async () => {
      await u.ir('u/' + uid); if (!(await u.toca('Mensaje', { exacto: true }))) return F('no hay botón Mensaje');
      const inp = u.page.locator('#msg-input, .chat-in input, .chat-in textarea').filter({ visible: true }).first(); if (!(await inp.count())){
        if (await u.page.locator('#overlay:not([hidden]) .vg').count()) return B('hace falta verificarse para escribir a quien no te conoce (se explica)');
        if (await u.page.locator('.chat-wait').filter({ visible: true }).count()) return B('solicitud enviada: hay que esperar a que la acepte (se explica)');
        return F(`no se abre el chat (${await u.toast()})`);
      }
      await inp.fill(texto); await inp.press('Enter'); await u.esperar(300); return true;
    });
  },
  async mapa(u){
    return u.accion('mapa', {}, async () => { await u.ir('mapa'); const pins = u.page.locator('.pin'); const n = await pins.count(); if (!n) return F('sin chinchetas'); await pins.nth(Math.floor(Math.random() * n)).click(); await u.esperar(300); return `${await u.page.locator('.mini-plan').count()} planes en el lugar`; });
  },
  async editarBio(u, bio){
    return u.accion('editar perfil', { bio }, async () => { await u.ir('editar-perfil'); const ta = u.page.locator('#view-page textarea').first(); if (!(await ta.count())) return F('no hay descripción'); await ta.fill(bio); await u.toca('Guardar'); return (await u.js(() => ME.bio)) === bio || F('no se guarda la descripción'); });
  },
  async recorrer(u, rutas){ for (const r of rutas) await u.accion('ver ' + r, {}, async () => { await u.ir(r); return true; }); },
};

module.exports = { abrir, A, F, cerrarTodo, REVISAR, RAIZ };
