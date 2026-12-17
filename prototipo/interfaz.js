/* =========================================================================
   Interfaz (revisión de experiencia 2): las piezas que hacen la app fácil de usar.
   Tarjetas de planes en dos columnas, filtros con atajos y hoja, crear plan por pasos con
   filas que abren hojas, lugar con buscador, menú "···" de la ficha, Ajustes por secciones,
   mapa con filtros, registro (fecha en desplegables, "Mostrar" contraseña), chispas en una
   fila y selector de miembros de un grupo. Detalle en docs/revision-experiencia-2.md.
   ========================================================================= */

/* ---------- tarjetas de planes ---------- */
// Dos columnas: foto grande y, debajo, cuándo, título, lugar y precio con letra legible.
function planTiles(plans){ return `<div class="pgrid">${plans.map(planCard).join('')}</div>`; }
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
/* ---------- filtros: atajos de un toque y el resto en una hoja desde abajo ---------- */
const FILTER_QUICK = [['when','hoy','Hoy'],['when','manana','Mañana'],['when','finde','Este finde'],['price','gratis','Gratis'],['mode','online','Videollamada']];
const FILTER_DEF = { category:'todas', size:'todos', price:'todos', when:'todo', mode:'todos' };
function buildFiltersUx(){
  const cont = document.getElementById('feed-filters'); if (!cont) return;
  cont.innerHTML = `
    <div class="filter-bar">
      <button class="search-entry" onclick="go('buscar')">${ico('search')}<span>Busca planes, personas o #temas</span></button>
      <button class="filter-btn" id="filter-btn" aria-haspopup="dialog" onclick="openFilterSheet()">${ico('sliders')}<span>Filtros</span><em id="filter-count" hidden></em></button>
    </div>
    <div class="filter-active fq" id="filter-active"></div>`;
  renderFilterStateUx();
}
function renderFilterStateUx(){
  const act = activeFilters();
  const n = document.getElementById('filter-count'), btn = document.getElementById('filter-btn'), box = document.getElementById('filter-active');
  if (n){ n.textContent = String(act.length); n.hidden = !act.length; }
  if (btn && btn.classList) btn.classList.toggle('on', act.length > 0);
  if (box){
    // Los puestos que no son atajos salen primero, con su aspa para quitarlos.
    const extra = act.filter(([k]) => !FILTER_QUICK.some(q => q[0] === k && q[1] === state[k]));
    box.innerHTML = extra.map(([k, def, l]) => `<button class="f-chip on" onclick="clearFilter('${k}','${def}')" aria-label="Quitar el filtro ${escapeHtml(l)}">${escapeHtml(l)}${ico('close')}</button>`).join('')
      + FILTER_QUICK.map(([k, v, l]) => `<button class="f-chip ${state[k] === v ? 'on' : ''}" aria-pressed="${state[k] === v}" onclick="toggleQuickFilter('${k}','${v}')">${state[k] === v ? ico('check') : ''}${l}</button>`).join('');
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

/* ---------- crear plan por pasos: Qué, Cuándo y dónde, Cómo es y Revisa ---------- */
const CREATE_STEPS = ['Qué', 'Cuándo y dónde', 'Cómo es', 'Revisa'];
function createPlanSteps(f){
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
// Si falta un dato al publicar, se abre el paso donde está.
function uxRevealField(el){
  if (el && el.closest){ const sec = el.closest('.cstep'); if (sec && Number(sec.dataset.s) !== state.cstep) showCreateStep(Number(sec.dataset.s)); }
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
      ${d.price === 'pago' ? row('Cancelación', escapeHtml((CANCEL_POLICIES[d.policy || 'flexible'] || {}).label || ''), 3) : ''}
      ${d.mode === 'online' ? '' : row('Tamaño', escapeHtml({ intimo:'Íntimo, de 2 a 8', mediano:'Mediano, de 6 a 20', grande:'Grande, de 15 a 60' }[d.size || 'mediano'] || ''), 3)}
      ${d.mode === 'online' ? '' : row('Asistencia', d.access === 'aprobacion' ? 'Con aprobación' : 'Libre', 3)}
      ${row('Organiza', d.group && getGroup(d.group) ? escapeHtml(getGroup(d.group).name) : 'Tú', 3)}
    </div>
    <p class="hint">Al publicarlo sale en Descubrir. Después puedes cambiarlo desde su ficha.</p>`;
}
function whenLong(d){
  const dias = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'], meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  return `${dias[d.getDay()]} ${d.getDate()} de ${meses[d.getMonth()]} · ${fmtHour(d)}`;
}

/* ---------- elegir el día y la hora ---------- */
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
  ['prototipo', 'Prototipo', 'sliders', 'Herramientas de prueba de la demo', ['Prototipo']],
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
// Los lugares sin planes que pasen los filtros se ven apagados en el mapa.
function mapPlaceDim(pl){ return !filteredPlans().some(p => p.placeId === pl.id); }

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


/* ---------- Chispas en Descubrir: una sola fila encima de los planes ---------- */
function feedWithIdeas(plans){
  return ideasBar(visibleIdeas()) + (plans.length ? planTiles(plans) : '');
}
function ideasBar(list){
  const n = list.length;
  if (!n) return `<button class="ideas-bar" onclick="go('crear-chispa')"><span class="ib-ic">${ico('spark')}</span>
    <span class="ib-tx"><b>Lanza una chispa</b><span>"Estoy pensando… ¿alguien se anima?"</span></span>${ico('chevR')}</button>`;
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
    opts:[['gratis','Gratis','No se paga nada por apuntarse','ticket'],['pago','De pago','Se paga al reservar la plaza; te llega el 85 % después del plan' + (typeof payoutsReady === 'function' && !payoutsReady() ? '. Antes de publicarlo te pediremos tu IBAN y tus datos fiscales para cobrar' : ''),'euro']] };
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
}
