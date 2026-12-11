/* =========================================================================
   Opciones de diseño (revisión de experiencia 2).
   Para cada zona de la app hay la versión de ahora y una o dos alternativas. Se cambian en
   Ajustes ▸ Opciones de diseño (#/opciones) o con el botón flotante "Opciones", y se prueban
   en la app real. Cuando Diego elija, la elegida se queda y las demás se borran.
   ========================================================================= */

const UX_AREAS = [
  { k:'sel', t:'Selectores, chips y textos', go:'crear-plan', where:'Todos los selectores de la app: filtros, crear plan, ajustes, agenda',
    opts:[
      ['ahora','Como ahora','Lo elegido en gris oscuro sobre gris; textos de 10 px con el icono encima.'],
      ['a','Contraste','Lo elegido en blanco con texto negro; textos de 13 px con el icono al lado. Etiquetas de los campos sin mayúsculas.'],
      ['b','Azul con marca','Lo elegido en el azul de la app y con una marca de check; mismos tamaños que la opción A.'],
    ], rec:'a', why:'Ahora no se distingue qué está elegido (dos grises casi iguales) y los textos de 10 px no se leen en un móvil. Es lo que más hace que la app parezca difícil.' },
  { k:'tabs', t:'Pestañas', go:'feed', where:'Planes y Publicaciones en Descubrir; Publicado, Vividos, Reseñas... en los perfiles',
    opts:[
      ['ahora','Como ahora','Icono encima y texto de 10 px en gris (también en las pestañas del perfil).'],
      ['a','Texto','Solo la palabra, a 15 px, con la línea debajo de la elegida. Como Instagram o X. En el perfil, igual.'],
      ['b','Pastilla','Dos botones juntos; el elegido, relleno.'],
    ], rec:'a', why:'El icono de cuadrícula y el de "play" no dicen qué hay detrás. La palabra sí.' },
  { k:'filtros', t:'Filtros de Descubrir', go:'feed', where:'El botón Filtros y lo que abre',
    opts:[
      ['ahora','Como ahora','El panel se abre dentro de la lista y la empuja hacia abajo; cinco filas de botones sin título.'],
      ['a','Hoja de filtros','Se abre una hoja desde abajo, con cada grupo titulado (Cuándo, Tema, Precio...). El botón dice cuántos planes vas a ver: "Ver 12 planes".'],
      ['b','Atajos y hoja','Debajo del buscador, los filtros más usados a un toque (Hoy, Mañana, Este finde, Gratis). El resto, en la misma hoja de la opción A.'],
    ], rec:'b', why:'Filtrar es lo que más se repite en una app de planes. Con atajos, lo normal ("¿qué hay hoy?") se hace con un toque, y nunca se filtra a ciegas: siempre se ve cuántos planes quedan.' },
  { k:'tarjetas', t:'Tarjetas de planes', go:'feed', where:'La lista de planes de Descubrir',
    opts:[
      ['ahora','Como ahora','Tres por fila; título, hora y precio encima de la foto, en letra pequeña.'],
      ['a','Dos columnas','Foto grande y, debajo, cuándo, título, lugar y precio con letra legible.'],
      ['b','Lista','Una por fila: foto a la izquierda y los datos a la derecha. Se compara de un vistazo.'],
    ], rec:'a', why:'Sobre una foto con luces y colores el texto de 11 px no se lee. Para decidir si vas, hace falta ver cuándo, dónde y cuánto cuesta sin entrar.' },
  { k:'crear', t:'Crear plan', go:'crear-plan', where:'El formulario para publicar un plan',
    opts:[
      ['ahora','Como ahora','Un formulario largo de 12 campos; la fecha, con el selector del sistema.'],
      ['a','Por pasos','Cuatro pasos (Qué, Cuándo y dónde, Cómo es, Revisa) con una barra de avance. Tema, cuándo y lugar son una fila cada uno que dice lo elegido y, al tocarla, abre las opciones desde abajo.'],
      ['b','Lo esencial','Una sola pantalla con lo que hace falta (título, tema, cuándo, dónde), con las mismas filas que se abren al tocarlas. Precio, tamaño, asistencia, grupo y portada, plegados en "Más opciones", con lo que llevan puesto.'],
    ], rec:'a', why:'Doce campos seguidos asustan y el orden no ayuda (la portada depende del tema, que va después). Por pasos, cada pantalla pide poco y al final se revisa todo antes de publicar.' },
  { k:'chispas', t:'Chispas en Descubrir', go:'feed', where:'Las chispas (ideas de plan que buscan gente) encima de los planes',
    opts:[
      ['ahora','Como ahora','Un título suelto y una fila de tarjetas que se desliza, encima de todos los planes.'],
      ['a','Una fila','Una sola fila con el número de chispas y sus títulos; al tocarla se abren todas. Los planes empiezan justo debajo.'],
      ['b','Entre los planes','Un bloque enmarcado, con una frase que explica qué es una chispa, después de los cuatro primeros planes.'],
    ], rec:'a', why:'Las chispas ocupaban la primera pantalla y un título sin marco no dice qué son ni que se pueden tocar. Lo primero que se busca en Descubrir son planes.' },
  { k:'menus', t:'Menús de acciones', go:'feed', where:'El menú "···" de publicaciones, perfiles y planes',
    opts:[
      ['ahora','Como ahora','Cada acción en una caja con una flecha, como si llevara a otra pantalla.'],
      ['a','Lista limpia','Filas a todo el ancho, sin flechas (son acciones, no pantallas), y la de reportar separada al final, en rojo.'],
    ], rec:'a', why:'La flecha hace pensar que se abre otra pantalla. En los menús de iOS y Android las acciones son filas simples y lo peligroso va aparte.' },
  { k:'ficha', t:'Ficha del plan', go:'plan/p1', where:'La pantalla de cada plan',
    opts:[
      ['ahora','Como ahora','"Por qué ves este plan" con tres enlaces subrayados y "Reportar este plan" en medio de la ficha.'],
      ['a','Ficha limpia','La ficha solo cuenta el plan. "Por qué lo ves", "No me interesa", "Ver menos de..." y "Reportar" van en el botón "···" de arriba. El botón principal de un plan libre dice "Guardar en mi agenda".'],
    ], rec:'a', why:'Quien mira un plan quiere saber qué es, cuándo, dónde y quién va. Los enlaces de recomendación y de reporte en medio distraen; en Instagram o Airbnb están en "···".' },
  { k:'ajustes', t:'Ajustes', go:'ajustes', where:'Ajustes, desde tu perfil',
    opts:[
      ['ahora','Como ahora','Una lista de más de 30 filas: cuenta, privacidad, mensajes, seguridad, pagos y herramientas de prueba seguidas.'],
      ['a','Por secciones','Cinco secciones (Cuenta, Privacidad, Seguridad, General, Prototipo), cada una con lo que contiene. Al tocar una, solo sus ajustes.'],
    ], rec:'a', why:'En una lista tan larga cuesta encontrar un ajuste. Con pocas secciones con nombre claro se llega en dos toques, como en los ajustes del móvil.' },
  { k:'mapa', t:'Mapa', go:'mapa', where:'La sección Mapa',
    opts:[
      ['ahora','Como ahora','Sin filtros; abajo, cuatro planes cualquiera.'],
      ['a','Mapa con filtros','Los mismos atajos que Descubrir (Hoy, Este finde, Gratis...) y el botón Filtros. Los lugares sin planes que encajen se atenúan y abajo salen todos los que encajan, con cuántos son.'],
    ], rec:'a', why:'En el mapa se busca lo mismo que en Descubrir ("¿qué hay hoy cerca?"). Sin filtros, el mapa enseña lugares, no planes.' },
  { k:'notif', t:'Notificaciones', go:'notificaciones', where:'Los botones de arriba de Notificaciones',
    opts:[
      ['ahora','Como ahora','Un calendario y un engranaje, sin texto.'],
      ['a','Con texto','"Agenda" y "Avisos", con su icono.'],
    ], rec:'a', why:'Un engranaje en Notificaciones puede ser Ajustes generales o de avisos. Con la palabra no hay que adivinar.' },
  { k:'registro', t:'Registro y acceso', go:'opciones', where:'Crear cuenta, entrar y los dos pasos del alta (pruébalo cerrando sesión en Ajustes)',
    opts:[
      ['ahora','Como ahora','Fecha de nacimiento con el calendario del sistema; contraseñas sin poder verlas; el avance del alta, dos rayas.'],
      ['a','Más claro','Fecha de nacimiento con tres desplegables (día, mes, año); botón "Mostrar" en cada contraseña; "Paso 1 de 2" escrito.'],
    ], rec:'a', why:'Para una fecha de hace 30 años, el calendario obliga a retroceder mes a mes. Y sin ver la contraseña, un error al escribirla se descubre tarde.' },
  { k:'sala', t:'Videollamada', go:'opciones', where:'La sala de un plan por videollamada (el debate o el ajedrez, desde Descubrir)',
    opts:[
      ['ahora','Como ahora','Salir es una X roja; los botones dicen Micro, Cámara y Mano, estén como estén.'],
      ['a','Botones que dicen qué hacen','Salir con el icono de salir; cada botón dice lo que pasa al tocarlo: Silenciar o Activar micro, Apagar o Encender cámara, Pedir turno o Bajar la mano.'],
    ], rec:'a', why:'Una X suele cerrar algo sin consecuencias; aquí te saca de la llamada. Y "Micro" no dice si está encendido o apagado: las apps de llamadas ponen el verbo.' },
];

const UX_KEY = 'planes-ux';
function uxPrefs(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(UX_KEY) || '{}') || {}; } catch (e) { saved = {}; }
  const out = {};
  UX_AREAS.forEach(a => { out[a.k] = a.opts.some(o => o[0] === saved[a.k]) ? saved[a.k] : a.rec; });
  out.fab = saved.fab !== false;
  return out;
}
function uxOpt(k){ return uxPrefs()[k]; }
function setUxOpt(k, v){
  const p = uxPrefs(); p[k] = v;
  try { localStorage.setItem(UX_KEY, JSON.stringify(p)); } catch (e) {}
  applyUx();
}
function setAllUx(which){
  const p = uxPrefs();
  UX_AREAS.forEach(a => { p[a.k] = which === 'rec' ? a.rec : 'ahora'; });
  try { localStorage.setItem(UX_KEY, JSON.stringify(p)); } catch (e) {}
  applyUx(); renderUxLab();
  toast(which === 'rec' ? 'Puestas las recomendadas' : 'Todo como ahora');
}
// Las opciones que son solo de aspecto van como clases en el body; las de estructura, en el render.
function applyUx(){
  const b = document.body, p = uxPrefs();
  if (b && b.classList) UX_AREAS.forEach(a => a.opts.forEach(o => b.classList.toggle(`ux-${a.k}-${o[0]}`, p[a.k] === o[0])));
  if (document.getElementById('feed-filters')) buildFilters();
}

/* ---------- pantalla de opciones (#/opciones) ---------- */
function renderUxLab(){
  const view = document.getElementById('view-page'); const p = uxPrefs();
  view.innerHTML = pageHead('Opciones de diseño') + `<div class="page-body ux-lab">
    <p class="ux-intro">Elige una opción en cada zona y pruébala en la app con "Probar". Para volver aquí, usa el botón <b>Opciones</b> de abajo a la izquierda en Descubrir, Mapa, Grupos o Perfil, o Ajustes ▸ Opciones de diseño.</p>
    <div class="ux-all"><button class="ph-btn" onclick="setAllUx('rec')">Poner las recomendadas</button><button class="ph-btn" onclick="setAllUx('ahora')">Todo como ahora</button></div>
    ${UX_AREAS.map(a => `<section class="ux-area" id="ux-${a.k}">
      <h2>${escapeHtml(a.t)}</h2><p class="ux-where">${escapeHtml(a.where)}</p>
      <p class="ux-why">${escapeHtml(a.why)}</p>
      <div class="ux-opts" role="radiogroup" aria-label="${escapeHtml(a.t)}">${a.opts.map(([v, l, d]) => `
        <button class="ux-opt ${p[a.k] === v ? 'on' : ''}" role="radio" aria-checked="${p[a.k] === v}" onclick="setUxOpt('${a.k}','${v}');renderUxLab()">
          <span class="ux-radio" aria-hidden="true"></span>
          <span class="ux-ot"><b>${v === 'ahora' ? '' : 'Opción ' + v.toUpperCase() + ' · '}${escapeHtml(l)}${v === a.rec ? ' <em>Recomendada</em>' : ''}</b><small>${escapeHtml(d)}</small></span>
        </button>`).join('')}</div>
      <button class="ux-try" onclick="go('${a.go}')">Probar en la app ${ico('chevR')}</button>
    </section>`).join('')}
    <label class="ux-fabset"><span>Botón flotante "Opciones"</span><input type="checkbox" ${p.fab ? 'checked' : ''} onchange="setUxOpt('fab', this.checked)"></label>
  </div>`;
}
// Botón flotante para volver a las opciones desde cualquier pantalla (no en la propia pantalla ni en la videollamada).
function updateUxFab(hash){
  const ph = document.querySelector && document.querySelector('.phone'); if (!ph) return;
  let fab = document.getElementById('ux-fab');
  if (!fab || !fab.classList){ fab = document.createElement('button'); fab.id = 'ux-fab'; fab.className = 'ux-fab'; fab.onclick = () => go('opciones'); fab.innerHTML = `${ico('sliders')}<span>Opciones</span>`; fab.setAttribute('aria-label', 'Opciones de diseño'); ph.appendChild(fab); }
  const h = String(hash || '');
  // Solo en las cuatro secciones (con la barra de abajo): en las pantallas interiores taparía sus botones.
  fab.hidden = !uxPrefs().fab || !/^(#\/?)?(feed|mapa|grupos|perfil|p\/.*)?$/.test(h);
}

/* ---------- tarjetas de planes ---------- */
function planTiles(plans){
  const o = uxOpt('tarjetas');
  if (o === 'a') return `<div class="pgrid">${plans.map(planCard).join('')}</div>`;
  if (o === 'b') return `<div class="plist">${plans.map(planRow).join('')}</div>`;
  return `<div class="grid">${plans.map(gridCell).join('')}</div>`;
}
function planBadge(p){
  if (callLive(p)) return `<span class="pc-badge live">${ico('live')} En directo</span>`;
  if (p.featured) return '<span class="pc-badge">Destacado</span>';
  if (typeof isExclusive === 'function' && isExclusive(p)) return `<span class="pc-badge">${ico('lock')} Solo en la app</span>`;
  if (isOnline(p)) return `<span class="pc-badge">${ico('video')} Videollamada</span>`;
  return '';
}
function planWhere(p){
  if (isOnline(p)) return 'Por videollamada';
  const pl = getPlace(p.placeId); if (!pl) return '';
  return pl.secret ? 'Lugar por desvelar' : pl.name;
}
function planPrice(p){ return (p.paid ? money(p.price) : 'Gratis') + (p.joined ? ` · ${p.joined} van` : ''); }
function planCard(p){
  return `<button class="pcard" onclick="go('plan/${p.id}')">
    <span class="pc-img ${p.gradient}">${coverImg(planCover(p), 500)}${planBadge(p)}</span>
    <span class="pc-when">${tileWhen(p)}</span>
    <span class="pc-title">${escapeHtml(p.title)}</span>
    <span class="pc-meta">${escapeHtml(planWhere(p))}</span>
    <span class="pc-meta">${planPrice(p)}</span>
  </button>`;
}
function planRow(p){
  return `<button class="prow" onclick="go('plan/${p.id}')">
    <span class="pr-img ${p.gradient}">${coverImg(planCover(p), 300)}</span>
    <span class="pr-tx">
      <span class="pc-when">${tileWhen(p)}${callLive(p) ? ' · <b class="pr-live">En directo</b>' : ''}</span>
      <span class="pc-title">${escapeHtml(p.title)}</span>
      <span class="pc-meta">${ico(isOnline(p) ? 'video' : 'pin')} ${escapeHtml(planWhere(p))}</span>
      <span class="pc-meta">${ico('ticket')} ${planPrice(p)}</span>
    </span>
  </button>`;
}

/* ---------- filtros: hoja desde abajo (A) y atajos (B) ---------- */
const FILTER_QUICK = [['when','hoy','Hoy'],['when','manana','Mañana'],['when','finde','Este finde'],['price','gratis','Gratis'],['mode','online','Videollamada']];
const FILTER_DEF = { category:'todas', size:'todos', price:'todos', when:'todo', mode:'todos' };
function buildFiltersUx(){
  const cont = document.getElementById('feed-filters'); if (!cont) return;
  const quick = uxOpt('filtros') === 'b';
  cont.innerHTML = `
    <div class="filter-bar">
      <button class="search-entry" onclick="go('buscar')">${ico('search')}<span>Busca planes, personas o #temas</span></button>
      <button class="filter-btn" id="filter-btn" aria-haspopup="dialog" onclick="openFilterSheet()">${ico('sliders')}<span>Filtros</span><em id="filter-count" hidden></em></button>
    </div>
    <div class="filter-active ${quick ? 'fq' : ''}" id="filter-active"></div>`;
  renderFilterStateUx();
}
function renderFilterStateUx(){
  const act = activeFilters();
  const n = document.getElementById('filter-count'), btn = document.getElementById('filter-btn'), box = document.getElementById('filter-active');
  if (n){ n.textContent = String(act.length); n.hidden = !act.length; }
  if (btn && btn.classList) btn.classList.toggle('on', act.length > 0);
  if (box){
    const quick = uxOpt('filtros') === 'b';
    // Los puestos que no son atajos salen primero, con su aspa para quitarlos.
    const extra = act.filter(([k]) => !quick || !FILTER_QUICK.some(q => q[0] === k && q[1] === state[k]));
    box.innerHTML = extra.map(([k, def, l]) => `<button class="f-chip on" onclick="clearFilter('${k}','${def}')" aria-label="Quitar el filtro ${escapeHtml(l)}">${escapeHtml(l)}${ico('close')}</button>`).join('')
      + (quick ? FILTER_QUICK.map(([k, v, l]) => `<button class="f-chip ${state[k] === v ? 'on' : ''}" aria-pressed="${state[k] === v}" onclick="toggleQuickFilter('${k}','${v}')">${state[k] === v ? ico('check') : ''}${l}</button>`).join('') : '');
  }
  const sb = document.getElementById('fs-apply');
  if (sb){ const c = filteredPlans().length; sb.textContent = c ? `Ver ${c} ${c === 1 ? 'plan' : 'planes'}` : 'Ningún plan con estos filtros'; sb.disabled = !c; }
  const sc = document.getElementById('fs-clear'); if (sc) sc.disabled = !act.length;
}
function toggleQuickFilter(k, v){ state[k] = state[k] === v ? FILTER_DEF[k] : v; renderFeed(); }
function openFilterSheet(){
  const sec = (t, k, opts, wrap) => `<section class="fs-sec"><h3>${t}</h3><div class="fs-opts ${wrap ? 'wrap' : ''}" role="radiogroup" aria-label="${t}">${opts.map(([v, l, i]) =>
    `<button class="fs-o ${state[k] === v ? 'on' : ''}" role="radio" aria-checked="${state[k] === v}" data-k="${k}" data-v="${v}" onclick="setSheetFilter('${k}','${v}')">${i ? ico(i) : ''}<span>${l}</span></button>`).join('')}</div></section>`;
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet fsheet" role="dialog" aria-label="Filtros">
    <div class="sheet-h"><span>Filtros</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list">
      ${sec('Cuándo', 'when', [['todo','Cuando sea'],['hoy','Hoy'],['manana','Mañana'],['finde','Este finde'],['semana','Próximos 7 días']], true)}
      ${sec('Tema', 'category', [['todas','Todos','hash']].concat(activeCategories().map(c => [c.id, c.label, ICON_FOR_CAT[c.id] || 'hash'])), true)}
      ${sec('Precio', 'price', [['todos','Cualquiera'],['gratis','Gratis'],['pago','De pago']])}
      ${sec('Cómo', 'mode', [['todos','Los dos'],['presencial','En persona'],['online','Videollamada']])}
      ${sec('Tamaño del grupo', 'size', [['todos','Cualquiera'],['intimo','Íntimo'],['mediano','Mediano'],['grande','Grande']], true)}
    </div>
    <div class="fs-foot"><button class="link-btn" id="fs-clear" onclick="clearFilters();openFilterSheet()">Borrar todo</button><button class="btn-primary" id="fs-apply" onclick="closeOverlay()">Ver planes</button></div>
  </div>`);
  renderFilterStateUx();
}
function setSheetFilter(k, v){
  state[k] = v;
  document.querySelectorAll(`.fs-o[data-k="${k}"]`).forEach(b => { const on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
  renderFeed();
  if (/^#\/mapa/.test(location.hash || '')) renderMap();
}

/* ---------- crear plan: por pasos (A) y lo esencial (B) ---------- */
const CREATE_STEPS = ['Qué', 'Cuándo y dónde', 'Cómo es', 'Revisa'];
function createPlanUx(f, d){
  if (uxOpt('crear') === 'b'){
    return `<div class="page-body form cform">
      ${f.banner}${f.title}${f.cat}${f.date}${f.mode}${f.online}${f.place}${f.desc}
      <details class="more-opts" id="more-opts"><summary><span><b>Más opciones</b><small id="more-sum">${escapeHtml(moreSummary())}</small></span>${ico('chevR')}</summary>
        ${f.cover}${f.size}${f.price}${f.access}${f.group}</details>
      <div class="form-actions"><button class="btn-primary" onclick="publishPlan()">${ico('check')} Publicar plan</button></div>
    </div>`;
  }
  const s = state.cstep || 1;
  return `<div class="page-body form cform steps" data-step="${s}">
    <div class="cs-prog" aria-live="polite"><span id="cs-label">Paso ${s} de 4 · ${CREATE_STEPS[s - 1]}</span><div class="cs-bar">${CREATE_STEPS.map((_, i) => `<i class="${i < s ? 'on' : ''}"></i>`).join('')}</div></div>
    <section class="cstep" data-s="1">${f.banner}${f.title}${f.cat}${f.desc}${f.cover}</section>
    <section class="cstep" data-s="2">${f.date}${f.mode}${f.online}${f.place}</section>
    <section class="cstep" data-s="3">${f.size}${f.price}${f.access}${f.group}</section>
    <section class="cstep" data-s="4"><div id="cs-review"></div></section>
    <div class="cs-nav"><button class="ph-btn" id="cs-back" onclick="createStep(-1)">Atrás</button><button class="btn-primary" id="cs-next" onclick="createStep(1)">Siguiente</button></div>
  </div>`;
}
function afterCreatePlanUx(){ if (uxOpt('crear') === 'a') showCreateStep(state.cstep || 1); }
function showCreateStep(s){
  state.cstep = s;
  if (s === 4){ const r = document.getElementById('cs-review'); if (r) r.innerHTML = planReview(); }
  const box = document.querySelector && document.querySelector('.cform.steps'); if (!box) return;
  box.dataset.step = String(s);
  const l = document.getElementById('cs-label'); if (l) l.textContent = `Paso ${s} de 4 · ${CREATE_STEPS[s - 1]}`;
  box.querySelectorAll('.cs-bar i').forEach((i, n) => i.classList.toggle('on', n < s));
  const back = document.getElementById('cs-back'), next = document.getElementById('cs-next');
  if (back) back.hidden = s === 1;
  if (next){ next.innerHTML = s === 4 ? `${ico('check')} Publicar plan` : 'Siguiente'; }
  const v = document.getElementById('view-page'); if (v) v.scrollTop = 0;
}
// Al pasar de paso se comprueba solo lo de ese paso; al publicar, publishPlan lo comprueba todo.
function createStep(dir){
  const s = state.cstep || 1;
  if (dir > 0 && s === 4) return publishPlan();
  if (dir > 0){
    const bad = planFormError();
    if (bad && stepOf(bad.id) <= s) return markInvalid(bad.id, bad.msg);
  }
  showCreateStep(Math.min(4, Math.max(1, s + dir)));
}
function stepOf(id){ const el = document.getElementById(id), sec = el && el.closest ? el.closest('.cstep') : null; return sec ? Number(sec.dataset.s) : 1; }
function uxRevealField(el){
  if (uxOpt('crear') === 'a' && el && el.closest){ const sec = el.closest('.cstep'); if (sec && Number(sec.dataset.s) !== state.cstep) showCreateStep(Number(sec.dataset.s)); }
  if (uxOpt('crear') === 'b' && el && el.closest){ const det = el.closest('details'); if (det) det.open = true; }
}
function moreSummary(){
  const d = state.draft;
  return [d.price === 'pago' ? 'De pago' : 'Gratis', { intimo:'Íntimo', mediano:'Mediano', grande:'Grande' }[d.size] || 'Mediano',
    d.access === 'aprobacion' ? 'Con aprobación' : 'Libre', d.photo ? 'Tu foto' : 'Foto del tema'].join(' · ');
}
function planReview(){
  const d = state.draft, pl = getPlace(val('f-place')), raw = val('f-date');
  const when = raw ? new Date(raw) : null, cat = getCategory(d.cat);
  const row = (k, v, step) => `<button class="rv-row" onclick="showCreateStep(${step})"><span class="rv-k">${k}</span><span class="rv-v">${v}</span><span class="rv-e">Cambiar</span></button>`;
  return `<div class="rv-cover">${coverImg(d.photo || planCover({ category: d.cat, online: d.mode === 'online' ? {} : null }), 820)}</div>
    <h2 class="rv-title">${escapeHtml(val('f-title') || 'Sin título')}</h2>
    <div class="rv-list">
      ${row('Tema', escapeHtml(cat ? cat.label : ''), 1)}
      ${row('Cuándo', when ? escapeHtml(whenLong(when)) : 'Sin elegir', 2)}
      ${row('Dónde', d.mode === 'online' ? 'Por videollamada' : escapeHtml(pl ? pl.name : 'Sin elegir'), 2)}
      ${row('Precio', d.price === 'pago' ? escapeHtml(money(parseFloat(String(val('f-price') || 0).replace(',', '.')) || 0)) + ' por plaza' : 'Gratis', 3)}
      ${d.mode === 'online' ? '' : row('Grupo', escapeHtml({ intimo:'Íntimo', mediano:'Mediano', grande:'Grande' }[d.size] || ''), 3)}
      ${d.mode === 'online' ? '' : row('Asistencia', d.access === 'aprobacion' ? 'Con aprobación' : 'Libre', 3)}
    </div>
    <p class="hint">Al publicarlo sale en Descubrir. Después puedes cambiarlo desde su ficha.</p>`;
}
function whenLong(d){
  const dias = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'], meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  return `${dias[d.getDay()]} ${d.getDate()} de ${meses[d.getMonth()]} · ${fmtHour(d)}`;
}

/* ---------- elegir el día y la hora con botones ---------- */
// Escribe en #f-date (oculto) el mismo valor que el campo de fecha del sistema: AAAA-MM-DDTHH:MM.
// Cuándo: una fila que dice lo elegido; al tocarla, los días y la hora en una hoja desde abajo.
function whenPicker(pre){
  const pd = pre ? new Date(pre) : null;
  return `<div class="field" id="when-field"><label>Cuándo</label>
    <input id="f-date" type="hidden" value="${escapeHtml(pre || '')}" />
    ${pickRow('when-row', 'clock', pd ? whenLong(pd) : '', 'Elige día y hora', 'openWhenSheet()')}</div>`;
}
// Fila de formulario que abre una hoja: lo elegido a la vista, sin ocupar la pantalla.
function pickRow(id, icon, value, empty, onclick){
  return `<button type="button" class="pick-row2${value ? '' : ' empty'}" id="${id}" onclick="${onclick}">${ico(icon)}<span class="pr-v">${escapeHtml(value || empty)}</span>${ico('chevR')}</button>`;
}
function setPickRow(id, value){ const r = document.getElementById(id); if (!r) return; const v = r.querySelector && r.querySelector('.pr-v'); if (v) v.textContent = value; r.classList && r.classList.remove('empty'); }
function openWhenSheet(){
  const p2 = (n) => String(n).padStart(2, '0'), iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const pre = val('f-date'), pd = pre ? new Date(pre) : null, now = new Date();
  const dayV = state.wpDay || (pd ? iso(pd) : ''), hourV = pd ? fmtHour(pd) : '20:00';
  const dias = ['dom','lun','mar','mié','jue','vie','sáb'];
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(now); d.setDate(now.getDate() + i); return [iso(d), i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `${dias[d.getDay()]} ${d.getDate()}`]; });
  const other = dayV && !days.some(x => x[0] === dayV);
  const hours = []; for (let h = 0; h < 24; h++) for (const m of [0, 30]) hours.push(`${p2(h)}:${p2(m)}`);
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet wsheet" role="dialog" aria-label="Cuándo">
    <div class="sheet-h"><span>¿Cuándo es?</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list">
      <h3 class="pp-h">Día</h3>
      <div class="chips wp-days" id="wp-days" role="radiogroup" aria-label="Día">${days.map(([v, l]) => `<button data-v="${v}" class="${dayV === v ? 'active' : ''}" role="radio" aria-checked="${dayV === v}" onclick="pickDay('${v}')"><span>${l}</span></button>`).join('')}
        <button data-v="otro" class="${other ? 'active' : ''}" onclick="pickDay('otro')"><span>Otro día</span></button></div>
      <input id="wp-other" type="date" ${other ? '' : 'hidden'} value="${other ? dayV : ''}" min="${iso(now)}" onchange="pickDay(this.value, true)" aria-label="Elige el día" />
      <h3 class="pp-h">Hora</h3>
      <select id="wp-hour" onchange="syncWhen()">${hours.map(h => `<option ${h === hourV ? 'selected' : ''}>${h}</option>`).join('')}</select>
      <p class="pp-note" id="wp-hint">${pd ? escapeHtml(whenLong(pd)) : 'Elige el día; la hora es a las 20:00 si no la cambias.'}</p>
    </div>
    <div class="fs-foot"><button class="btn-primary" id="wp-ok" onclick="whenDone()">Listo</button></div></div>`);
}
function whenDone(){
  if (!state.wpDay && !val('f-date')) return toast('Elige un día');
  syncWhen(); closeOverlay();
  if (state.cstep === 4) showCreateStep(4);
}
// Tema: fila con el tema elegido; la lista, en una hoja. Un toque elige y cierra.
function catRow(d){
  const c = (activeCategories().find(x => x.id === d.cat) || {});
  return `<div class="field" id="cat-field"><label>Tema</label>${pickRow('cat-row', ICON_FOR_CAT[d.cat] || 'hash', c.label || '', 'Elige un tema', 'openCatSheet()')}</div>`;
}
function openCatSheet(){
  const cur = state.draft.cat;
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Tema">
    <div class="sheet-h"><span>¿De qué va el plan?</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list" role="radiogroup">${activeCategories().map(c => `<button class="pp-row${c.id === cur ? ' on' : ''}" role="radio" aria-checked="${c.id === cur}" onclick="pickCat('${c.id}')">${ico(ICON_FOR_CAT[c.id] || 'hash')}<span class="pp-tx"><b>${c.label}</b></span>${c.id === cur ? `<span class="pp-ok">${ico('check')}</span>` : ''}</button>`).join('')}</div></div>`);
}
function pickCat(id){
  setDraft('cat', id);
  const r = document.getElementById('cat-row'), c = activeCategories().find(x => x.id === id);
  setPickRow('cat-row', c ? c.label : '');
  const i = r && r.querySelector && r.querySelector('.ico'); if (i) i.innerHTML = SVG[ICON_FOR_CAT[id] || 'hash'] || '';
  closeOverlay();
}
function pickDay(v, fromOther){
  const other = document.getElementById('wp-other');
  if (v === 'otro'){ if (other){ other.hidden = false; other.focus && other.focus(); } document.querySelectorAll('#wp-days button').forEach(b => b.classList.toggle('active', b.dataset.v === 'otro')); return; }
  if (!fromOther && other) other.hidden = true;
  document.querySelectorAll('#wp-days button').forEach(b => { const on = fromOther ? b.dataset.v === 'otro' : b.dataset.v === v; b.classList.toggle('active', on); b.setAttribute('aria-checked', String(on)); });
  state.wpDay = v; syncWhen();
}
function syncWhen(){
  const day = state.wpDay || (val('f-date') || '').slice(0, 10); if (!day) return;
  const hour = val('wp-hour') || '20:00', f = document.getElementById('f-date');
  if (f){ f.value = `${day}T${hour}`; const fl = f.closest && f.closest('.field'); if (fl && fl.classList) fl.classList.remove('invalid'); }
  const txt = whenLong(new Date(`${day}T${hour}`));
  const h = document.getElementById('wp-hint'); if (h) h.textContent = txt;
  setPickRow('when-row', txt);
}

/* ---------- ficha limpia: lo secundario, en el menú "···" ---------- */
function openPlanMenu(id){
  const p = getPlan(id); if (!p) return;
  const pr = recoPrefs(), lab = catLabel(p.category), less = pr.lessCats.includes(p.category), hidden = pr.hiddenPlans.includes(p.id);
  const reco = !(isCancelled(p) || isHost(p));
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Opciones del plan">
    <div class="sheet-h"><span>${escapeHtml(p.title)}</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list">
      ${reco ? `<button class="sh-row" onclick="openPlanWhy('${id}')">${ico('spark')}<span>Por qué veo este plan</span>${ico('chevR')}</button>
      <button class="sh-row" onclick="closeOverlay();notInterestedPlan('${id}')">${ico('eye')}<span>${hidden ? 'Volver a enseñármelo' : 'No me interesa este plan'}</span>${ico('chevR')}</button>
      <button class="sh-row" onclick="closeOverlay();toggleLessCat('${p.category}','${id}')">${ico('layers')}<span>${less ? 'Ver otra vez planes de ' : 'Ver menos planes de '}${escapeHtml(lab)}</span>${ico('chevR')}</button>` : ''}
      <button class="sh-row" onclick="closeOverlay();openShare('plan:${id}')">${ico('send')}<span>Compartir</span>${ico('chevR')}</button>
      ${isHost(p) ? '' : `<button class="sh-row danger" onclick="closeOverlay();reportPlan('${id}')">${ico('alert')}<span>Reportar este plan</span>${ico('chevR')}</button>`}
    </div></div>`);
}
function openPlanWhy(id){
  const p = getPlan(id); if (!p) return;
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Por qué ves este plan">
    <div class="sheet-h"><span>Por qué ves este plan</span><button class="sv-x" onclick="openPlanMenu('${id}')" aria-label="Volver">${ico('chevL')}</button></div>
    <div class="sheet-list"><ul class="ad-why">${planScore(p).why.slice(0, 3).map(w => `<li>${ico('check')}<span>${escapeHtml(w)}</span></li>`).join('')}</ul>
      <button class="ph-btn" onclick="closeOverlay();go('intereses')">Tus intereses</button></div></div>`);
}

/* ---------- Ajustes por secciones ---------- */
const SET_SECTIONS = [
  ['cuenta', 'Cuenta', 'user', 'Perfil, identidad, tus perfiles y tipo de cuenta', ['Cuenta']],
  ['privacidad', 'Privacidad', 'lock', 'Quién te ve, menciones, mensajes y valoraciones', ['Privacidad', 'Menciones y etiquetas', 'Mensajes', 'Valoraciones de planes']],
  ['seguridad', 'Seguridad', 'shield', 'Contactos de confianza, bloqueos y reportes', ['Tu seguridad']],
  ['general', 'General', 'gear', 'Notificaciones, acceso, tus datos, pagos y cobros', ['General']],
  ['prototipo', 'Prototipo', 'sliders', 'Opciones de diseño y herramientas de prueba', ['Prototipo']],
];
function settingsBySection(view, html){
  // Los grupos de siempre, cortados por su título; cada sección enseña los suyos.
  const raw = html.split('<div class="set-group">').slice(1);
  const parts = raw.map((g, i) => { const m = g.match(/<div class="set-title">([^<]*)<\/div>/);
    return [m ? m[1] : '', '<div class="set-group">' + (i === raw.length - 1 ? g.replace(/<\/div>\s*$/, '') : g)]; });   // el último lleva el cierre de la página
  const sec = SET_SECTIONS.find(x => x[0] === String(location.hash || '').split('/')[2]);
  if (sec){
    view.innerHTML = pageHead(sec[1]) + `<div class="page-body set-sec">${parts.filter(([t]) => sec[4].includes(t)).map(([, g]) => g).join('')}</div>`;
    return;
  }
  const logout = parts.find(([t]) => !t);
  view.innerHTML = pageHead('Ajustes') + `<div class="page-body"><div class="set-group">${SET_SECTIONS.map(([k, t, i, d]) =>
    `<button class="set-row" onclick="go('ajustes/${k}')"><span class="sr-ic">${ico(i)}</span><span class="sr-l">${t}<span class="or-s">${d}</span></span><span class="pl-arrow">${ico('chevR')}</span></button>`).join('')}</div>
    ${logout ? logout[1] : ''}</div>`;
}

/* ---------- mapa con filtros ---------- */
function mapFiltersHtml(){
  const n = filteredPlans().length, act = activeFilters().length;
  return `<div class="map-f"><div class="filter-active fq">${FILTER_QUICK.map(([k, v, l]) => `<button class="f-chip ${state[k] === v ? 'on' : ''}" aria-pressed="${state[k] === v}" onclick="toggleMapFilter('${k}','${v}')">${state[k] === v ? ico('check') : ''}${l}</button>`).join('')}</div>
    <button class="filter-btn ${act ? 'on' : ''}" onclick="openFilterSheet()" aria-haspopup="dialog">${ico('sliders')}<span>Filtros</span>${act ? `<em>${act}</em>` : ''}</button></div>
    <h3>${n ? `${n} ${n === 1 ? 'plan' : 'planes'} cerca de ti` : 'Ningún plan con estos filtros'}</h3>
    <div class="sub">${n ? 'Toca un lugar del mapa para ver solo los suyos.' : 'Quita algún filtro para ver más.'}</div>`;
}
function toggleMapFilter(k, v){ state[k] = state[k] === v ? FILTER_DEF[k] : v; renderMap(); }
function mapPlaceDim(pl){ return uxOpt('mapa') === 'a' && !filteredPlans().some(p => p.placeId === pl.id); }

/* ---------- registro: fecha de nacimiento con desplegables y contraseñas visibles ---------- */
function birthPicker(pre){
  const [y, m, d] = String(pre || '').split('-');
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const top = new Date().getFullYear() - 18, years = []; for (let k = top; k >= top - 82; k--) years.push(k);
  const opt = (v, l, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${l}</option>`;
  return `<div class="field"><label>Fecha de nacimiento</label><input id="f-birth" type="hidden" value="${escapeHtml(pre || '')}" />
    <div class="bd-row">
      <select id="f-bd" aria-label="Día" onchange="syncBirth()"><option value="">Día</option>${Array.from({ length: 31 }, (_, i) => opt(String(i + 1).padStart(2, '0'), i + 1, d)).join('')}</select>
      <select id="f-bm" aria-label="Mes" onchange="syncBirth()"><option value="">Mes</option>${meses.map((l, i) => opt(String(i + 1).padStart(2, '0'), l, m)).join('')}</select>
      <select id="f-by" aria-label="Año" onchange="syncBirth()"><option value="">Año</option>${years.map(k => opt(k, k, y)).join('')}</select>
    </div></div>`;
}
function syncBirth(){
  const d = val('f-bd'), m = val('f-bm'), y = val('f-by'), f = document.getElementById('f-birth');
  if (f) f.value = d && m && y ? `${y}-${m}-${d}` : '';
}
function addShowPassword(root){
  (root.querySelectorAll ? root.querySelectorAll('input[type="password"]') : []).forEach(inp => {
    if (!inp.parentNode || inp.dataset.pw) return; inp.dataset.pw = '1';
    const w = document.createElement('div'); w.className = 'pw-wrap'; inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pw-show'; b.textContent = 'Mostrar';
    b.onclick = () => { const on = inp.type === 'password'; inp.type = on ? 'text' : 'password'; b.textContent = on ? 'Ocultar' : 'Mostrar'; b.setAttribute('aria-pressed', String(on)); };
    b.setAttribute('aria-label', 'Mostrar la contraseña'); w.appendChild(b);
  });
}


/* ---------- Lugar del plan: buscador en vez de desplegable ----------
   Un desplegable no sirve con miles de sitios ni deja añadir uno nuevo. Se busca por nombre,
   ciudad o dirección; sin escribir salen los sitios que ya usaste; y si no está, se añade. */
function placeField(id){
  return `<input type="hidden" id="f-place" value="${escapeHtml(id || '')}" /><div id="place-pick">${placeChosenHtml(id)}</div>`;
}
function placeChosenHtml(id){
  const pl = id ? getPlace(id) : null;
  if (!pl) return `<button type="button" class="pp-btn" onclick="openPlacePicker()">${ico('search')}<span>Busca un sitio o una dirección</span></button>`;
  return `<button type="button" class="pp-chosen" onclick="openPlacePicker()">${ico('pin')}<span class="pp-tx"><b>${escapeHtml(pl.name)}</b><span>${escapeHtml(placeSub(pl))}</span></span><span class="pp-chg">Cambiar</span></button>`;
}
function placeSub(pl){
  return [pl.address, pl.city].filter(Boolean).join(', ') + ' · ' + (pl.createdBy === 'me' ? 'Sitio añadido por ti' : (pl.kind === 'negocio' ? 'Local verificado' : 'Lugar público'));
}
const normTxt = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
// Sitios donde ya has organizado o al que te apuntaste: los primeros que salen sin escribir.
function myRecentPlaces(){
  const ids = [];
  PLACES.filter(pl => pl.createdBy === 'me').forEach(pl => ids.push(pl.id));
  PLANS.filter(p => p.placeId && (p.hostId === 'me' || state.joined.has(p.id))).forEach(p => { if (!ids.includes(p.placeId)) ids.push(p.placeId); });
  return ids.map(getPlace).filter(pl => pl && !pl.secret).slice(0, 5);
}
function searchPlaces(q){
  const n = normTxt(q).trim(); if (!n) return [];
  return PLACES.filter(pl => !pl.secret && [pl.name, pl.city, pl.address, pl.hashtag].some(f => normTxt(f).includes(n))).slice(0, 8);
}
function openPlacePicker(){
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet ppsheet" role="dialog" aria-label="Elegir lugar">
    <div class="sheet-h"><span>¿Dónde es el plan?</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="pp-search">${ico('search')}<input id="pp-q" type="search" autocomplete="off" placeholder="Nombre del sitio, calle o ciudad" oninput="renderPlaceResults()" /></div>
    <div class="sheet-list" id="pp-res">${placeResultsHtml('')}</div></div>`);
  const q = document.getElementById('pp-q'); if (q && q.focus) q.focus();
}
function placeRow(pl){
  return `<button class="pp-row" onclick="pickPlace('${pl.id}')">${ico('pin')}<span class="pp-tx"><b>${escapeHtml(pl.name)}</b><span>${escapeHtml(placeSub(pl))}</span></span></button>`;
}
function placeResultsHtml(q){
  const t = String(q || '').trim();
  if (!t){
    const mine = myRecentPlaces(), rest = PLACES.filter(pl => !pl.secret && !mine.includes(pl)).slice(0, 6);
    return (mine.length ? `<h3 class="pp-h">Usados por ti</h3>${mine.map(placeRow).join('')}` : '')
      + `<h3 class="pp-h">Otros sitios</h3>${rest.map(placeRow).join('')}<p class="pp-note">Escribe para buscar entre todos los sitios. Si no está, lo puedes añadir.</p>`;
  }
  const found = searchPlaces(t), exact = found.some(pl => normTxt(pl.name) === normTxt(t));
  return (found.length ? found.map(placeRow).join('') : `<p class="pp-note">No hay ningún sitio que coincida con «${escapeHtml(t)}».</p>`)
    + (exact ? '' : `<button class="pp-row pp-add" onclick="newPlaceForm()">${ico('plus')}<span class="pp-tx"><b>Añadir «${escapeHtml(t)}»</b><span>Es un sitio nuevo: pon la dirección</span></span></button>`);
}
function renderPlaceResults(){
  const box = document.getElementById('pp-res'); if (box) box.innerHTML = placeResultsHtml(val('pp-q'));
}
function pickPlace(id){
  state.draft.placeId = id;
  const inp = document.getElementById('f-place'); if (inp) inp.value = id;
  const box = document.getElementById('place-pick'); if (box) box.innerHTML = placeChosenHtml(id);
  const f = document.getElementById('place-field'); if (f && f.classList) f.classList.remove('invalid');
  closeOverlay();
  if (typeof showCreateStep === 'function' && state.cstep === 4) showCreateStep(4);   // el resumen, al día
}
function newPlaceForm(){
  const name = String(val('pp-q') || '').trim();
  const box = document.getElementById('pp-res'); if (!box) return;
  box.innerHTML = `<div class="form pp-new">
    <div class="field"><label for="np-name">Nombre del sitio</label><input id="np-name" maxlength="60" value="${escapeHtml(name)}" placeholder="Ej. Bar La Esquina" /></div>
    <div class="field"><label for="np-addr">Dirección</label><input id="np-addr" maxlength="90" placeholder="Calle y número" /></div>
    <div class="field"><label for="np-city">Ciudad</label><input id="np-city" maxlength="40" value="${escapeHtml(ME.city || 'Madrid')}" /></div>
    <p class="hint">Se guarda para tus próximos planes. Quien vea el plan ve el nombre y la dirección.</p>
    <button class="btn-primary" onclick="saveNewPlace()">${ico('check')} Usar este sitio</button>
    <button class="link-btn pp-back" onclick="renderPlaceResults()">Volver a buscar</button></div>`;
  const a = document.getElementById(name ? 'np-addr' : 'np-name'); if (a && a.focus) a.focus();
}
function saveNewPlace(){
  const name = String(val('np-name') || '').trim(), address = String(val('np-addr') || '').trim(), city = String(val('np-city') || '').trim();
  if (name.length < 2) return toast('Escribe el nombre del sitio');
  if (address.length < 3) return toast('Escribe la dirección, para que la gente llegue');
  if (!city) return toast('Escribe la ciudad');
  const pl = { id:'lp' + Date.now(), name, address, city, kind:'publico', verified:false, category:(state.draft && state.draft.cat) || 'social',
    hashtag:'', x: 20 + Math.round(Math.random() * 60), y: 25 + Math.round(Math.random() * 55), rating:0, createdBy:'me' };
  PLACES.push(pl); saveState();
  pickPlace(pl.id); toast('Sitio añadido');
}


/* ---------- Chispas en Descubrir ---------- */
// "Como ahora": la tira de siempre arriba. A: una sola fila. B: un bloque explicado entre los planes.
function feedWithIdeas(plans){
  const opt = uxOpt('chispas'), list = visibleIdeas();
  if (opt === 'ahora' || !list.length) return ideasStrip() + (plans.length ? planTiles(plans) : '');
  if (opt === 'a') return ideasBar(list) + (plans.length ? planTiles(plans) : '');
  const block = `<section class="ideas-box"><div class="ideas-h"><span>${ico('spark')} Chispas</span><button class="link-btn" onclick="go('chispas')">Ver todas</button></div>
    <p class="ideas-sub">Planes que alguien está pensando hacer. Si se anima suficiente gente, se hacen.</p>
    <div class="ideas-row">${list.slice(0, 8).map(ideaCard).join('')}</div></section>`;
  if (!plans.length) return block;
  return planTiles(plans.slice(0, 4)) + block + (plans.length > 4 ? planTiles(plans.slice(4)) : '');
}
function ideasBar(list){
  const n = list.length;
  return `<button class="ideas-bar" onclick="go('chispas')"><span class="ib-ic">${ico('spark')}</span>
    <span class="ib-tx"><b>${n === 1 ? '1 chispa' : n + ' chispas'} buscando gente</b><span>${escapeHtml(list.slice(0, 3).map(x => x.title).join(' · '))}</span></span>${ico('chevR')}</button>`;
}


/* ---------- Crear plan, paso 3: tamaño, precio, cancelación, asistencia y grupo en filas ----------
   Cada campo es una fila con lo elegido; al tocarla, las opciones con su explicación en una hoja. */
function choiceDefs(key){
  const d = state.draft;
  if (key === 'size') return { label:'Tamaño del grupo', field:'size-field', title:'¿Cuánta gente?', icon:'users', cur:d.size || 'mediano',
    opts:[['intimo','Íntimo','De 2 a 8 personas','user'],['mediano','Mediano','De 6 a 20 personas','users'],['grande','Grande','De 15 a 60 personas','group']] };
  if (key === 'price') return { label:'Precio', title:'¿Cuesta algo?', icon:'ticket', cur:d.price || 'gratis',
    opts:[['gratis','Gratis','No se paga nada por apuntarse','ticket'],['pago','De pago','Se paga al reservar la plaza; te llega el 85 % después del plan','euro']] };
  if (key === 'policy') return { label:'Cancelación', title:'Si alguien cancela', icon:'shield', cur:d.policy || 'flexible',
    opts:Object.entries(CANCEL_POLICIES).map(([k, v]) => [k, v.label, v.text[0].toUpperCase() + v.text.slice(1), 'shield']) };
  if (key === 'access') return { label:'Quién puede ir', field:'access-field', title:'¿Quién puede ir?', icon:'globe', cur:d.access || 'libre',
    opts:[['libre','Cualquiera','Se apunta sin esperar; al llegar escanea tu QR','globe'],['aprobacion','Con aprobación','Te piden ir y tú decides a quién aceptas','hand']] };
  if (key === 'group'){
    const gs = GROUPS.filter(g => g.members.some(m => m.userId === 'me' && m.role === 'admin'));
    return { label:'Grupo organizador', title:'¿Lo organiza un grupo?', icon:'group', cur:d.group || '',
      opts:[['', 'Ninguno', 'Lo organizas tú', 'user']].concat(gs.map(g => [g.id, g.name, 'Sus admins aprueban las solicitudes', 'group'])) };
  }
}
function choiceText(key){
  const c = choiceDefs(key), o = c.opts.find(x => x[0] === c.cur) || c.opts[0];
  return key === 'size' ? `${o[1]} · ${o[2].replace('De ', 'de ')}` : o[1];
}
function choiceRow(key){
  const c = choiceDefs(key), o = c.opts.find(x => x[0] === c.cur) || c.opts[0];
  return (key === 'group' ? `<input type="hidden" id="f-group" value="${escapeHtml(c.cur)}" />` : '') + pickRow(key + '-row', o[3] || c.icon, choiceText(key), '', `openChoiceSheet('${key}')`);
}
function choiceField(key, d){
  const c = choiceDefs(key), hide = c.field && d.mode === 'online';
  return `<div class="field"${c.field ? ` id="${c.field}"` : ''} ${hide ? 'hidden' : ''}><label>${c.label}</label>${choiceRow(key)}</div>`;
}
function openChoiceSheet(key){
  const c = choiceDefs(key);
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="${c.label}">
    <div class="sheet-h"><span>${c.title}</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list" role="radiogroup">${c.opts.map(([v, l, s, i]) => `<button class="pp-row${v === c.cur ? ' on' : ''}" role="radio" aria-checked="${v === c.cur}" onclick="pickChoice('${key}','${v}')">${ico(i || c.icon)}<span class="pp-tx"><b>${escapeHtml(l)}</b><span>${escapeHtml(s)}</span></span>${v === c.cur ? `<span class="pp-ok">${ico('check')}</span>` : ''}</button>`).join('')}</div></div>`);
}
function pickChoice(key, v){
  if (key === 'group'){ state.draft.group = v; const g = document.getElementById('f-group'); if (g) g.value = v; }
  else setDraft(key, v);
  const r = document.getElementById(key + '-row');
  if (r){ setPickRow(key + '-row', choiceText(key)); const c = choiceDefs(key), o = c.opts.find(x => x[0] === v); const i = r.querySelector && r.querySelector('.ico'); if (i && o) i.innerHTML = SVG[o[3] || c.icon] || ''; }
  closeOverlay();
  const ms = document.getElementById('more-sum'); if (ms) ms.textContent = moreSummary();
}
