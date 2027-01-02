/* =========================================================================
   Social (simulado en el navegador): fotos, carruseles y vídeos de verdad desde la
   cámara o la galería; menú de cada publicación (editar el pie, eliminar, reportar);
   guardados y etiquetadas en el perfil; seguidores y seguidos; perfiles privados con
   solicitudes de seguimiento; búsqueda de personas, planes y #temas; página de cada
   tema; y la pestaña de Menciones con aceptar o quitar.
   Lo que hará el servidor de verdad: docs/social.md.
   ========================================================================= */
const MAX_ITEMS = 10;                 // fotos por carrusel
const MAX_VIDEO_S = 60, MAX_VIDEO_MB = 50;
const PHOTO_MAX_PX = 1350;

/* ---------- almacén de fotos y vídeos (IndexedDB) ----------
   Las publicaciones guardan "m:<id>"; el archivo vive en IndexedDB (admite vídeos,
   que no caben en localStorage) y se sirve con una URL de objeto. */
const MEDIA = {};
function idbOpen(){
  return new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') return rej(new Error('sin IndexedDB'));
    const r = indexedDB.open('planes-media', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('m');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
function objUrl(blob){ try { return URL.createObjectURL(blob); } catch (e) { return ''; } }
function putMedia(id, blob){
  MEDIA[id] = objUrl(blob);
  return idbOpen().then(db => new Promise(res => { const tx = db.transaction('m', 'readwrite'); tx.objectStore('m').put(blob, id); tx.oncomplete = res; tx.onerror = res; }), () => {});
}
function deleteMedia(id){
  delete MEDIA[id];
  return idbOpen().then(db => new Promise(res => { const tx = db.transaction('m', 'readwrite'); tx.objectStore('m').delete(id); tx.oncomplete = res; tx.onerror = res; }), () => {});
}
function loadAllMedia(){
  return idbOpen().then(db => new Promise(res => {
    const req = db.transaction('m').objectStore('m').openCursor();
    req.onsuccess = () => { const c = req.result; if (c){ if (!MEDIA[c.key]) MEDIA[c.key] = objUrl(c.value); c.continue(); } else res(Object.keys(MEDIA).length); };
    req.onerror = () => res(0);
  }), () => 0);
}
const mediaUrl = (ref) => (ref && ref.startsWith('m:')) ? (MEDIA[ref.slice(2)] || '') : '';

/* ---------- subir fotos y vídeos al crear una publicación ---------- */
function canvasBlob(canvas, quality){ return new Promise(res => canvas.toBlob(b => res(b), 'image/jpeg', quality)); }
// Reduce la foto y la vuelve a codificar: así también se quita la ubicación GPS (EXIF).
function photoToBlob(file){
  return new Promise((resolve, reject) => {
    const url = objUrl(file), img = new Image();
    img.onerror = reject;
    img.onload = () => {
      const k = Math.min(1, PHOTO_MAX_PX / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      canvasBlob(c, 0.85).then(resolve, reject);
    };
    img.src = url;
  });
}
// Duración y miniatura (primer fotograma) de un vídeo.
function videoInfo(file){
  return new Promise((resolve, reject) => {
    const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.playsInline = true;
    v.onerror = () => reject(new Error('vídeo no válido'));
    v.onloadedmetadata = () => { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); };
    v.onseeked = () => {
      const k = Math.min(1, 720 / Math.max(v.videoWidth || 720, v.videoHeight || 720));
      const c = document.createElement('canvas'); c.width = Math.round((v.videoWidth || 720) * k); c.height = Math.round((v.videoHeight || 720) * k);
      try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); } catch (e) {}
      canvasBlob(c, 0.8).then(poster => resolve({ duration: Math.round(v.duration || 0), poster }), reject);
    };
    v.src = objUrl(file);
  });
}
function draftItems(){ return state.draftPost.items || (state.draftPost.items = []); }
// Añade un elemento al borrador (también lo usan las pruebas).
function addDraftItem(item){ const items = draftItems(); items.push(Object.assign({ id: 'd' + Date.now() + items.length }, item)); syncDraftKind(); }
function syncDraftKind(){
  const items = draftItems();
  if (!items.length) return;
  state.draftPost.kind = items.some(i => i.type === 'video') ? 'video' : (items.length > 1 ? 'carrusel' : 'foto');
}
function removeDraftItem(id){ capturePostInputs(); state.draftPost.items = draftItems().filter(i => i.id !== id); syncDraftKind(); if (!draftItems().length) state.draftPost.kind = 'foto'; renderCreatePost(); }
function pickPostMedia(input){
  const files = Array.from((input && input.files) || []); if (!files.length) return;
  capturePostInputs();
  const videos = files.filter(f => /^video\//.test(f.type)), photos = files.filter(f => /^image\//.test(f.type));
  const items = draftItems();
  if (videos.length){
    if (videos.length > 1 || photos.length || items.length){ toast('Un vídeo va solo: sube un vídeo, o hasta 10 fotos'); return; }
    const f = videos[0];
    if (f.size > MAX_VIDEO_MB * 1024 * 1024){ toast(`El vídeo pesa demasiado (máximo ${MAX_VIDEO_MB} MB en la demo)`); return; }
    toast('Preparando el vídeo…');
    videoInfo(f).then(info => {
      if (info.duration > MAX_VIDEO_S){ toast(`El vídeo dura ${info.duration} s: el máximo es ${MAX_VIDEO_S} s`); return; }
      addDraftItem({ type:'video', blob:f, url:objUrl(f), poster:info.poster, posterUrl:objUrl(info.poster), duration:info.duration });
      renderCreatePost();
    }, () => toast('No se ha podido leer el vídeo'));
    return;
  }
  if (items.some(i => i.type === 'video')){ toast('Ya hay un vídeo: quítalo para subir fotos'); return; }
  const room = MAX_ITEMS - items.length;
  if (room <= 0){ toast(`Máximo ${MAX_ITEMS} fotos por carrusel`); return; }
  if (photos.length > room) toast(`Solo caben ${room} fotos más (máximo ${MAX_ITEMS})`);
  Promise.all(photos.slice(0, room).map(photoToBlob)).then(blobs => {
    blobs.forEach(b => addDraftItem({ type:'image', blob:b, url:objUrl(b) }));
    renderCreatePost();
  }, () => toast('No se ha podido leer alguna foto'));
}
// Vista previa de lo subido, como se verá en el muro: el carrusel se desliza (con contador y puntos),
// y debajo las miniaturas para saltar a una foto, cambiarla de orden o quitarla.
function draftPreviewHtml(sticker){
  const items = draftItems();
  if (!items.length) return '';
  if (items[0].type === 'video') return `<div class="pm draft-pm g-dark"><video class="pp-video" src="${items[0].url || ''}" poster="${items[0].posterUrl || ''}" playsinline muted loop controls></video>
    <button class="sv-x pv-x" onclick="removeDraftItem('${items[0].id}')" aria-label="Quitar el vídeo">${ico('close')}</button>${sticker}</div>
    <p class="hint">${items[0].duration || 0} s · máximo ${MAX_VIDEO_S} s.</p>${previewPostBtn()}`;
  if (items.length === 1) return `<div class="pm draft-pm g-dark"><img class="cover-img" src="${items[0].url}" alt="">
    <button class="sv-x pv-x" onclick="removeDraftItem('${items[0].id}')" aria-label="Quitar la foto">${ico('close')}</button>${sticker}</div>
    <p class="hint">1 de ${MAX_ITEMS} fotos: añade más para hacer un carrusel. Quitamos la ubicación GPS que guardan las fotos.</p>${previewPostBtn()}`;
  return `${draftCarousel(items.map(it => it.url), sticker)}
    <div class="draft-thumbs" id="ct-draft">${items.map((it, i) => `<div class="dt ${i === 0 ? 'on' : ''}">
      <button class="dt-img" onclick="draftGo(${i})" aria-label="Ver la foto ${i + 1}"><img src="${it.url}" alt=""><span class="pp-n">${i + 1}</span></button>
      <span class="dt-acts"><button onclick="moveDraftItem('${it.id}',-1)" ${i === 0 ? 'disabled' : ''} aria-label="Mover la foto ${i + 1} antes">${ico('chevL')}</button><button onclick="removeDraftItem('${it.id}')" aria-label="Quitar la foto ${i + 1}">${ico('close')}</button><button onclick="moveDraftItem('${it.id}',1)" ${i === items.length - 1 ? 'disabled' : ''} aria-label="Mover la foto ${i + 1} después">${ico('chevR')}</button></span></div>`).join('')}</div>
    <p class="hint">${items.length} de ${MAX_ITEMS} fotos. Desliza para verlas; con las flechas cambias el orden. Quitamos la ubicación GPS que guardan las fotos.</p>${previewPostBtn()}`;
}
// Carrusel deslizable (el mismo que en el muro) para la vista previa del borrador.
function draftCarousel(srcs, sticker){
  return `<div class="pm pm-car draft-pm"><div class="car-track" id="draft-track" onscroll="carouselDots(this,'draft')">${srcs.map(src => `<div class="car-slide g-dark">${coverImg(src, 700)}</div>`).join('')}</div>
    <span class="pm-count" id="cc-draft">1/${srcs.length}</span><div class="car-dots" id="cd-draft">${srcs.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>${sticker || ''}</div>`;
}
// Sin nada subido: las fotos de muestra de la demo, también deslizables si es un carrusel.
const SAMPLE_POST = ['1566737236500-c8ac43014a67','1495567720989-cebdbdd97913','1551632811-561732d1e306'];
function samplePreviewHtml(kind, sticker){
  if (kind === 'carrusel') return draftCarousel(SAMPLE_POST, sticker);
  return `<div class="pm draft-pm g-grape">${coverImg(SAMPLE_POST[0], 700)}${kind === 'video' ? `<span class="pm-play">${ico('play')}</span>` : ''}${sticker || ''}</div>`;
}
const previewPostBtn = () => `<button class="btn-ghost pv-post" onclick="openPostPreview()">${ico('eye')} Ver cómo quedará</button>`;
function draftGo(i){
  const t = document.getElementById('draft-track'); if (!t) return;
  if (typeof t.scrollTo === 'function') t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' }); else t.scrollLeft = i * (t.clientWidth || 0);
}
function moveDraftItem(id, dir){
  capturePostInputs();
  const items = draftItems(), i = items.findIndex(x => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= items.length) return;
  [items[i], items[j]] = [items[j], items[i]];
  renderCreatePost(); draftGo(j);
}
// La publicación tal y como saldrá en el muro (con el pie, la música, el plan y el lugar), antes de publicar.
function openPostPreview(){
  capturePostInputs();
  const d = state.draftPost, items = draftItems(), linkable = linkablePlans();
  const video = items[0] && items[0].type === 'video';
  if (video){ MEDIA.pv_video = items[0].url; }
  const imgs = items.length ? (video ? [items[0].posterUrl || ''] : items.map(it => it.url)) : (d.kind === 'carrusel' ? SAMPLE_POST : [SAMPLE_POST[0]]);
  const po = { id:'preview', authorId:'me', kind: items.length ? (video ? 'video' : (items.length > 1 ? 'carrusel' : 'foto')) : d.kind, imgs, media: imgs.map(() => 'g-dark'),
    video: video ? 'm:pv_video' : undefined, duration: video ? items[0].duration : 15, caption: d.caption || '', likes:0, ago:0, comments:[],
    placeId: d.place || null, planId: d.origin === 'plan' && linkable.length ? (linkable.some(p => p.id === d.planId) ? d.planId : linkable[0].id) : null,
    trackId: d.trackId || null, hideLikes: d.hideLikes, commentsEnabled: d.comments, taggedUserIds: [...(d.tags || [])] };
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet pv-sheet" role="dialog" aria-label="Vista previa de la publicación">
    <div class="sheet-h"><span>Así se verá</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list"><div class="pv-card">${postCard(po).replace(/id="(cc|cd)-preview"/g, 'id="$1-pv"').replace(/carouselDots\(this,'preview'\)/g, "carouselDots(this,'pv')")}</div>
      <p class="hint">${{ publico:'La verá cualquiera', seguidores:'La verán tus seguidores', amigos:'La verán tus amigos' }[d.audience] || ''}${d.alsoStory ? ' · también en tus Stories 24 h' : ''}.</p>
      <div class="pv-acts"><button class="btn-ghost" onclick="closeOverlay()">Seguir editando</button><button class="btn-primary" onclick="closeOverlay();publishPost()">${ico('check')} Publicar</button></div>
    </div></div>`);
}
// Al publicar: guarda los archivos y devuelve las referencias para la publicación.
function commitDraftMedia(){
  const items = draftItems(); if (!items.length) return null;
  const stamp = Date.now();
  if (items[0].type === 'video'){
    const vid = 'v' + stamp, pid = 'p' + stamp;
    if (items[0].blob) putMedia(vid, items[0].blob); else if (items[0].url) MEDIA[vid] = items[0].url;
    if (items[0].poster) putMedia(pid, items[0].poster); else if (items[0].posterUrl) MEDIA[pid] = items[0].posterUrl;
    return { kind:'video', video:'m:' + vid, imgs:['m:' + pid], duration: items[0].duration || 15 };
  }
  const imgs = items.map((it, i) => { const id = 'i' + stamp + '_' + i; if (it.blob) putMedia(id, it.blob); else if (it.url) MEDIA[id] = it.url; return 'm:' + id; });
  return { kind: imgs.length > 1 ? 'carrusel' : 'foto', imgs };
}
function toggleRealVideo(el){ const v = el.querySelector('video'); if (!v) return; if (v.paused){ v.play(); el.classList.add('playing'); } else { v.pause(); el.classList.remove('playing'); } }
function toggleVideoSound(ev, el){ if (ev && ev.stopPropagation) ev.stopPropagation(); const v = el.closest('.pm').querySelector('video'); if (!v) return; v.muted = !v.muted; el.classList.toggle('on', !v.muted); }

/* ---------- menú de cada publicación ---------- */
function openPostMenu(id){
  const po = POSTS.find(p => p.id === id); if (!po) return;
  const mine = po.authorId === 'me', u = getUser(po.authorId) || { name:'' };
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Opciones de la publicación">
    <div class="sheet-h"><span>Publicación</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list">
      ${mine ? `<button class="sh-row" onclick="openEditCaption('${id}')">${ico('doc')}<span>Editar el pie</span>${ico('chevR')}</button>
        <button class="sh-row danger" onclick="openDeletePost('${id}')">${ico('close')}<span>Eliminar publicación</span>${ico('chevR')}</button>`
      : `<button class="sh-row" onclick="openPostWhy('${id}')">${ico('spark')}<span>Por qué veo esto</span>${ico('chevR')}</button>
        <button class="sh-row" onclick="hidePost('${id}')">${ico('eye')}<span>No me interesa</span>${ico('chevR')}</button>
        <button class="sh-row" onclick="closeOverlay();toggleFollowQuiet('${u.id}')">${ico('user')}<span>${follows('me', u.id) ? 'Dejar de seguir' : 'Seguir'} a ${escapeHtml(u.name)}</span>${ico('chevR')}</button>
        <button class="sh-row danger" onclick="openReport('${u.id}', null, { objectType:'publicacion', postId:'${id}' })">${ico('alert')}<span>Reportar</span>${ico('chevR')}</button>`}
      <button class="sh-row" onclick="closeOverlay();copyShareLink('${id}')">${ico('link')}<span>Copiar enlace</span>${ico('chevR')}</button>
    </div></div>`);
}
function toggleFollowQuiet(uid){ toggleFollow(uid, true); if (state.contentTab === 'vividas' && location.hash.startsWith('#/feed')) renderContent(); }
function openEditCaption(id){
  const po = POSTS.find(p => p.id === id); if (!po) return;
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Editar el pie">
    <div class="sheet-h"><span>Editar el pie</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list form"><div class="field"><label for="f-ecap">Pie ${counter('f-ecap','caption',po.caption)}</label>
      <textarea ${lim('f-ecap','caption')} rows="4">${escapeHtml(po.caption || '')}</textarea></div>
      <button class="btn-primary" onclick="saveCaption('${id}')">${ico('check')} Guardar</button></div></div>`);
}
function saveCaption(id){
  const po = POSTS.find(p => p.id === id); if (!po) return;
  const cap = clip(val('f-ecap'), 'caption') || po.caption;
  guardText(cap, { kind:'publicacion', onEdit: () => openEditCaption(id) }, flag => {
    po.caption = cap; if (flag) po.held = true;
    commitCaption(po);
    return { objectType:'publicacion', postId:id };
  });
}
function commitCaption(po){
  const id = po.id;
  po.mentions = po.caption.match(MENTION_RE) || []; po.hashtags = po.caption.match(/#[\wáéíóúñ]+/gi) || []; po.edited = true;
  saveState(); closeOverlay(); rerenderPost(id); toast('Pie actualizado');
}
function openDeletePost(id){
  showOverlay('ov-sheet', `<div class="sheet-bg" onclick="closeOverlay()"></div><div class="sheet" role="dialog" aria-label="Eliminar publicación">
    <div class="sheet-h"><span>¿Eliminar la publicación?</span><button class="sv-x" onclick="closeOverlay()" aria-label="Cerrar">${ico('close')}</button></div>
    <div class="sheet-list"><p class="hint">Se borran también sus me gusta y comentarios. No se puede deshacer.</p>
      <button class="btn-primary danger-btn" onclick="deletePost('${id}')">Eliminar</button>
      <button class="btn-ghost" onclick="closeOverlay()">Cancelar</button></div></div>`);
}
function deletePost(id){
  const i = POSTS.findIndex(p => p.id === id); if (i < 0) return;
  const po = POSTS[i];
  [].concat(po.imgs || [], po.video ? [po.video] : []).filter(r => String(r).startsWith('m:')).forEach(r => deleteMedia(r.slice(2)));
  POSTS.splice(i, 1);
  for (let k = STORIES.length - 1; k >= 0; k--) if (STORIES[k].sharedPostId === id || STORIES[k].id === 's' + id) STORIES.splice(k, 1);
  saveState(); closeOverlay(); toast('Publicación eliminada');
  router();
}
function deleteComment(postId, idx){
  const po = POSTS.find(p => p.id === postId); if (!po || !po.comments[idx] || po.comments[idx].userId !== 'me') return;
  po.comments.splice(idx, 1); saveState(); openComments(postId); rerenderPost(postId);
}

/* ---------- quién ve qué: perfiles privados y audiencia ---------- */
const isPrivate = (u) => !!u && u.id !== 'me' && u.profilePublic === false;
function canSeeProfile(u){ return !!u && (u.id === 'me' || !isPrivate(u) || follows('me', u.id)); }
function canSeePost(po){
  if (po.removed) return false;                       // retirada por moderación
  if (po.authorId === 'me') return true;              // las tuyas en revisión las ves tú
  if (po.held || isSanctioned(po.authorId)) return false;
  const u = getUser(po.authorId);
  if (!canSeeProfile(u)) return false;
  if ((ME.blocked || []).includes(po.authorId)) return false;
  const aud = po.audience || 'publico';
  if (aud === 'seguidores') return follows('me', po.authorId);
  if (aud === 'amigos') return areFriends('me', po.authorId);
  return true;
}
const hasRequested = (uid) => FOLLOW_REQUESTS.some(([a, b]) => a === 'me' && b === uid);
// Pedir seguir a un perfil privado. En la demo, la persona acepta a los 4 segundos.
function requestFollow(uid){
  const u = getUser(uid) || { name:'' };
  if (hasRequested(uid)){ FOLLOW_REQUESTS.splice(FOLLOW_REQUESTS.findIndex(([a, b]) => a === 'me' && b === uid), 1); toast('Solicitud retirada'); }
  else { FOLLOW_REQUESTS.push(['me', uid]); toast(`Solicitud enviada a ${u.name}`); setTimeout(() => simulateFollowAccepted(uid), 4000); }
  saveState();
}
function simulateFollowAccepted(uid){
  const i = FOLLOW_REQUESTS.findIndex(([a, b]) => a === 'me' && b === uid); if (i < 0) return;
  FOLLOW_REQUESTS.splice(i, 1); FOLLOWS.push(['me', uid]);
  const u = getUser(uid) || { name:'' };
  notify('seguidor', `${u.name} ha aceptado tu solicitud. Ya ves sus publicaciones.`, { route:'u/' + uid });
  saveState();
  if (location.hash === '#/u/' + uid) renderProfile(uid);
}
// Te piden seguirte (si tu perfil es privado).
const incomingRequests = () => FOLLOW_REQUESTS.filter(([, b]) => b === 'me').map(([a]) => a);
function simulateIncomingFollow(){
  if (ME.profilePublic !== false) return;
  const who = USERS.find(u => u.id !== 'me' && !u.managedBy && !follows(u.id, 'me') && !FOLLOW_REQUESTS.some(([a, b]) => a === u.id && b === 'me'));
  if (!who) return;
  FOLLOW_REQUESTS.push([who.id, 'me']);
  notify('seguidor', `${who.name} quiere seguirte.`, { route:'notificaciones' });
  saveState();
}
function answerFollowRequest(uid, accept){
  const i = FOLLOW_REQUESTS.findIndex(([a, b]) => a === uid && b === 'me'); if (i < 0) return;
  FOLLOW_REQUESTS.splice(i, 1);
  if (accept && !follows(uid, 'me')) FOLLOWS.push([uid, 'me']);
  saveState(); toast(accept ? 'Solicitud aceptada' : 'Solicitud eliminada');
  if (location.hash === '#/notificaciones') renderNotifications();
}
// Al pasar el perfil a público, las solicitudes pendientes se aceptan.
function acceptAllIncoming(){ incomingRequests().forEach(uid => { if (!follows(uid, 'me')) FOLLOWS.push([uid, 'me']); }); for (let i = FOLLOW_REQUESTS.length - 1; i >= 0; i--) if (FOLLOW_REQUESTS[i][1] === 'me') FOLLOW_REQUESTS.splice(i, 1); }
function followRequestsHtml(){
  const reqs = incomingRequests(); if (!reqs.length) return '';
  return `<div class="notif-h"><span>Solicitudes para seguirte</span></div>${reqs.map(uid => { const u = getUser(uid) || { name:'', handle:'' };
    return `<div class="au-person"><span class="avatar conv-av">${escapeHtml(u.initials || initials(u.name))}</span><span class="conv-main"><b>${escapeHtml(u.name)}</b><span>${escapeHtml(u.handle)}</span></span>
      <button class="ph-btn primary au-fbtn" onclick="answerFollowRequest('${uid}', true)">Confirmar</button><button class="ph-btn au-fbtn" onclick="answerFollowRequest('${uid}', false)">Eliminar</button></div>`; }).join('')}`;
}

/* ---------- seguidores y seguidos ---------- */
const followersOf = (uid) => FOLLOWS.filter(([, b]) => b === uid).map(([a]) => a);
const followingOf = (uid) => FOLLOWS.filter(([a]) => a === uid).map(([, b]) => b);
// En los perfiles de ejemplo, u.followers es la cifra de partida (sin contarte a ti): si los sigues, suma uno.
function followerCount(u){ const n = followersOf(u.id).length; if (u.id === 'me') return n;
  const others = followersOf(u.id).filter(x => x !== 'me').length; return Math.max(others, u.followers || 0) + (follows('me', u.id) ? 1 : 0); }
function followingCount(u){ const n = followingOf(u.id).length; return u.id === 'me' ? n : Math.max(n, u.following || 0); }
function renderFollowList(kind, uid){
  const u = uid === 'me' ? ME : getUser(uid), view = document.getElementById('view-page');
  if (!u){ view.innerHTML = pageHead('Seguidores') + '<div class="empty-tab"><p>Perfil no encontrado.</p></div>'; return; }
  const ids = (kind === 'seguidores' ? followersOf(u.id) : followingOf(u.id)).filter(id => !(ME.blocked || []).includes(id));
  const total = kind === 'seguidores' ? followerCount(u) : followingCount(u);
  const rows = ids.map(id => { const x = id === 'me' ? ME : getUser(id); if (!x) return '';
    const btn = id === 'me' ? '' : (uid === 'me' && kind === 'seguidores' ? `<button class="ph-btn au-fbtn" onclick="removeFollower('${id}')">Eliminar</button>` : smallFollowBtn(x));
    return `<div class="au-person"><button class="avatar conv-av" onclick="go('${id === 'me' ? 'perfil' : 'u/' + id}')">${escapeHtml(x.initials || initials(x.name))}</button>
      <button class="conv-main lnk" onclick="go('${id === 'me' ? 'perfil' : 'u/' + id}')"><b>${escapeHtml(x.name)}</b><span>${escapeHtml(x.handle || '')}${id !== 'me' && areFriends('me', id) ? ' · Amigos' : ''}</span></button>${btn}</div>`; }).join('');
  view.innerHTML = pageHead(`${kind === 'seguidores' ? 'Seguidores' : 'Seguidos'} · ${u.name}`) + `<div class="page-body inbox">
    <div class="iseg origin-seg">${['seguidores','seguidos'].map(k => `<button class="${k === kind ? 'active' : ''}" onclick="go('${k}/${uid}')"><span>${k === 'seguidores' ? 'Seguidores' : 'Seguidos'}</span><em>${k === 'seguidores' ? followerCount(u) : followingCount(u)}</em></button>`).join('')}</div>
    ${!canSeeProfile(u) ? `<div class="empty-tab"><span class="empty-ic">${ico('lock')}</span><p>Cuenta privada: sigue a ${escapeHtml(u.name)} para ver su lista.</p></div>`
      : (rows || `<div class="empty-tab"><p>Nadie todavía.</p></div>`) + (total > ids.length ? `<p class="hint">Y ${total - ids.length} personas más que no conoces.</p>` : '')}
  </div>`;
}
function smallFollowBtn(x){
  const on = follows('me', x.id), req = hasRequested(x.id);
  return `<button class="ph-btn ${on || req ? '' : 'primary'} au-fbtn" onclick="toggleFollow('${x.id}', true);router()">${on ? 'Siguiendo' : (req ? 'Solicitado' : (isPrivate(x) ? 'Solicitar' : 'Seguir'))}</button>`;
}
function removeFollower(uid){ const i = FOLLOWS.findIndex(([a, b]) => a === uid && b === 'me'); if (i >= 0) FOLLOWS.splice(i, 1); saveState(); toast('Ya no te sigue (no se le avisa)'); router(); }

/* ---------- etiquetadas y guardados en el perfil ---------- */
function taggedPosts(uid){ return POSTS.filter(p => (p.taggedUserIds || []).includes(uid) && canSeePost(p) && (uid !== 'me' || mentionStatus(mentionKey('tag', p.id)) === 'aceptada')); }
function postGrid(list, empty){
  if (!list.length) return `<div class="empty-tab"><span class="empty-ic">${ico('image')}</span><p>${empty}</p></div>`;
  return `<div class="grid pgrid">${list.map(postCell).join('')}</div>`;
}

/* ---------- búsqueda de personas, planes y #temas ---------- */
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function allHashtags(){
  const count = {};
  POSTS.filter(canSeePost).forEach(p => (String(p.caption || '').match(/#[\wáéíóúñ]+/gi) || []).forEach(t => { const k = t.slice(1).toLowerCase(); count[k] = (count[k] || 0) + 1; }));
  PLACES.forEach(pl => { if (pl.hashtag){ const k = pl.hashtag.replace(/^#/, '').toLowerCase(); count[k] = count[k] || 0; } });
  return Object.entries(count).map(([tag, n]) => ({ tag, n })).sort((a, b) => b.n - a.n);
}
// Palabras que la gente usa y no salen en el título: "senderismo" encuentra las rutas por la sierra.
// Cada grupo son palabras que significan lo mismo a la hora de buscar un plan (sin tildes).
const SEARCH_SYNONYMS = [
  ['senderismo','montana','monte','sierra','excursion','trekking','hiking','trail','mirador','pedriza','naturaleza'],
  ['correr','running','carrera','trail','runners'],
  ['cena','cenar','comer','comida','tapas','vermu','vino','cata','restaurante','gastronomia'],
  ['musica','concierto','directo','dj','sesion','sessions','jazz'],
  ['fiesta','baile','bailar','discoteca','copas','rooftop','azotea'],
  ['yoga','meditacion','bienestar','relax'],
  ['museo','exposicion','arte','cultura','teatro'],
  ['atardecer','puesta de sol','sunset'],
  ['viaje','escapada','viajeros'],
];
function searchTerms(n){
  const out = new Set([n]);
  if (n.length >= 4) SEARCH_SYNONYMS.forEach(g => { if (g.some(w => w === n || (w.length >= 4 && (w.startsWith(n) || n.startsWith(w))))) g.forEach(w => out.add(w)); });
  return [...out];
}
function searchAll(q){
  const n = norm(q).replace(/^[#@]/, '').trim();
  if (!n) return { people: [], plans: [], tags: [] };
  const people = USERS.filter(u => u.id !== 'me' && !(ME.blocked || []).includes(u.id) && userMod(u.id).status !== 'expulsada' && [u.name, u.handle, u.bio, u.business && u.business.category].some(f => norm(f).includes(n)));
  const terms = searchTerms(n);
  const fields = (p) => [p.title, p.summary, (getPlace(p.placeId) || {}).name, (getCategory(p.category) || {}).label, (p.host || {}).name].map(norm);
  // Primero lo que lleva la palabra en el título; después, en el resto; al final, lo que sale por un sinónimo.
  const rank = (p) => { const f = fields(p); return f[0].includes(n) ? 2 : (f.some(x => x.includes(n)) ? 1 : 0); };
  const plans = PLANS.filter(p => !isCancelled(p) && canSeeOnline(p) && fields(p).some(f => terms.some(t => f.includes(t))))
    .sort((a, b) => rank(b) - rank(a));
  const tags = allHashtags().filter(t => norm(t.tag).includes(n));
  return { people, plans, tags };
}
function renderSearch(q){
  state.search = { q: q != null ? q : ((state.search || {}).q || ''), tab: (state.search || {}).tab || 'todo' };
  const view = document.getElementById('view-page');
  view.innerHTML = `<div class="page-bar"><button class="pb-back" onclick="history.back()" aria-label="Atrás">${ico('chevL')}</button>
      <div class="mp-search sr-in">${ico('search')}<input id="sr-q" type="search" placeholder="Busca planes, personas o #temas" value="${escapeHtml(state.search.q)}" oninput="state.search.q=this.value;renderSearchResults()" onkeydown="if(event.key==='Enter')saveRecentSearch(this.value)" autocomplete="off"></div></div>
    <div class="page-body inbox">
      <div class="iseg origin-seg" id="sr-tabs"></div>
      <div id="sr-res"></div>
    </div>`;
  renderSearchResults();
}
function setSearchTab(t){ state.search.tab = t; renderSearchResults(); }
function renderSearchResults(){
  const box = document.getElementById('sr-res'), tabsEl = document.getElementById('sr-tabs'); if (!box) return;
  const q = state.search.q, t = state.search.tab, r = searchAll(q);
  if (tabsEl) tabsEl.innerHTML = [['todo','Todo'],['personas','Personas'],['planes','Planes'],['temas','Temas']].map(([v, l]) =>
    `<button class="${t === v ? 'active' : ''}" onclick="setSearchTab('${v}')"><span>${l}</span>${q.trim() ? `<em>${v === 'todo' ? r.people.length + r.plans.length + r.tags.length : (v === 'personas' ? r.people.length : v === 'planes' ? r.plans.length : r.tags.length)}</em>` : ''}</button>`).join('');
  if (!q.trim()){
    const recent = ME.recentSearches || [];
    box.innerHTML = `${recent.length ? `<div class="notif-h"><span>Recientes</span><button class="link-btn" onclick="clearRecentSearches()">Borrar</button></div>
        <div class="tag-chips">${recent.map(s => `<button class="tag-chip" onclick="state.search.q=${escapeHtml(JSON.stringify(s))};renderSearch()">${ico('clock')} ${escapeHtml(s)}</button>`).join('')}</div>` : ''}
      <div class="notif-h"><span>Planes populares</span></div>
      <div class="sr-pop">${popularPlans().map(planCard).join('')}</div>
      <div class="notif-h"><span>Temas populares</span></div>
      <div class="tag-chips">${allHashtags().slice(0, 8).map(x => `<button class="tag-chip" onclick="go('tema/${encodeURIComponent(x.tag)}')">#${escapeHtml(x.tag)}</button>`).join('')}</div>`;
    return;
  }
  const person = (u) => `<button class="conv" onclick="saveRecentSearch(state.search.q);go('u/${u.id}')"><span class="avatar conv-av">${escapeHtml(u.initials || initials(u.name))}</span>
    <span class="conv-main"><b>${escapeHtml(u.name)} ${u.verified ? `<span class="vchk">${ico('check')}</span>` : ''}${typeBadge(u)}</b><span>${escapeHtml(u.handle)}${isPrivate(u) ? ' · Cuenta privada' : ''}${follows('me', u.id) ? ' · Le sigues' : ''}</span></span></button>`;
  const plan = (p) => { const pl = getPlace(p.placeId);
    return `<button class="conv" onclick="saveRecentSearch(state.search.q);go('plan/${p.id}')"><span class="conv-av plan ${p.gradient}">${coverImg(planCover(p), 120)}</span>
      <span class="conv-main"><b>${escapeHtml(p.title)}</b><span>${fmtWhen(new Date(p.when))} · ${escapeHtml(isOnline(p) ? 'Videollamada' : (p.secret ? 'Zona aproximada' : (pl ? pl.name : 'Madrid')))}${p.paid ? ' · ' + p.price + ' €' : ' · Gratis'}</span></span></button>`; };
  const tag = (x) => `<button class="conv" onclick="saveRecentSearch(state.search.q);go('tema/${encodeURIComponent(x.tag)}')"><span class="conv-av tag-av">${ico('hash')}</span>
    <span class="conv-main"><b>#${escapeHtml(x.tag)}</b><span>${x.n} ${x.n === 1 ? 'publicación' : 'publicaciones'}</span></span></button>`;
  const sec = (title, list, fn, k) => list.length ? `${t === 'todo' ? `<div class="notif-h"><span>${title}</span>${list.length > 3 ? `<button class="link-btn" onclick="setSearchTab('${k}')">Ver todo</button>` : ''}</div>` : ''}${(t === 'todo' ? list.slice(0, 3) : list).map(fn).join('')}` : '';
  // Como mucho un resultado patrocinado, encima de los planes y solo si tiene que ver con lo buscado (recomendacion.js).
  const ad = t === 'todo' || t === 'planes' ? searchAdRow(q, r.plans) : null;
  const plans = ad && ad.planId ? r.plans.filter(p => p.id !== ad.planId) : r.plans;
  const html = (t === 'todo' || t === 'personas' ? sec('Personas', r.people, person, 'personas') : '')
    + (ad ? `${t === 'todo' && !plans.length ? '<div class="notif-h"><span>Planes</span></div>' : ''}${ad.html}` : '')
    + (t === 'todo' || t === 'planes' ? sec('Planes', plans, plan, 'planes') : '')
    + (t === 'todo' || t === 'temas' ? sec('Temas', r.tags, tag, 'temas') : '');
  box.innerHTML = html || `<div class="empty-tab sr-none"><span class="empty-ic">${ico('search')}</span><h3>Nada con «${escapeHtml(q)}»</h3><p>Prueba con otra palabra o elige un tema.</p></div>
    <div class="tag-chips">${CATEGORIES.map(c => `<button class="tag-chip" onclick="state.search.q=${escapeHtml(JSON.stringify(c.label))};renderSearch()">${escapeHtml(c.label)}</button>`).join('')}</div>
    <div class="notif-h"><span>Planes populares</span></div>
    <div class="sr-pop">${popularPlans().map(planCard).join('')}</div>`;
}
// Con el buscador vacío: los planes que más gente tiene apuntada (los que se pueden ver).
function popularPlans(){ return PLANS.filter(p => !isCancelled(p) && !p.removed && !p.held && canSeeOnline(p) && new Date(p.when).getTime() + (p.durationMin || 180) * 60000 > Date.now()).sort((a, b) => (b.joined || 0) - (a.joined || 0)).slice(0, 6); }
function saveRecentSearch(q){ q = String(q || '').trim(); if (!q) return; ME.recentSearches = [q].concat((ME.recentSearches || []).filter(x => x !== q)).slice(0, 8); saveState(); }
function clearRecentSearches(){ ME.recentSearches = []; saveState(); renderSearchResults(); }
// Página de un tema: publicaciones con ese hashtag y planes en su lugar.
function renderTag(tag){
  tag = decodeURIComponent(String(tag || '')).replace(/^#/, '').toLowerCase();
  const posts = POSTS.filter(p => canSeePost(p) && (String(p.caption || '').match(/#[\wáéíóúñ]+/gi) || []).some(t => t.slice(1).toLowerCase() === tag));
  const places = PLACES.filter(pl => (pl.hashtag || '').replace(/^#/, '').toLowerCase() === tag);
  const plans = PLANS.filter(p => !isCancelled(p) && places.some(pl => pl.id === p.placeId));
  document.getElementById('view-page').innerHTML = pageHead('#' + tag) + `<div class="page-body"><p class="hint">${posts.length} ${posts.length === 1 ? 'publicación' : 'publicaciones'}${places.length ? ` · tema de ${escapeHtml(places[0].name)}` : ''}</p></div>
    ${plans.length ? `<div class="page-body"><div class="notif-h"><span>Planes aquí</span></div>${plans.map(p => `<button class="conv" onclick="go('plan/${p.id}')"><span class="conv-av plan ${p.gradient}">${coverImg(planCover(p), 120)}</span><span class="conv-main"><b>${escapeHtml(p.title)}</b><span>${fmtWhen(new Date(p.when))}</span></span></button>`).join('')}</div>` : ''}
    ${postGrid(posts, 'Aún no hay publicaciones con este tema.')}`;
}
// Menciones y temas en los textos: tocables.
const MENTION_RE = /@[\wáéíóúñ](?:[\w.áéíóúñ]*[\wáéíóúñ])?/gi;
function openHandle(h){
  const t = String(h || '').toLowerCase();
  if (ME.handle && ME.handle.toLowerCase() === t) return go('perfil');
  const u = USERS.find(x => (x.handle || '').toLowerCase() === t);
  if (u) go('u/' + u.id); else toast('No hay nadie con ese usuario');
}

/* ---------- menciones y etiquetas ----------
   Una mención o etiqueta no se asocia a tu perfil hasta que la aceptas. */
const mentionKey = (kind, postId, idx) => `${kind}:${postId}${idx != null ? ':' + idx : ''}`;
function mentionStatus(key){ return ((ME.mentions || {})[key]) || 'pendiente'; }
function mentionAllowed(authorId){
  const pol = ME.mentionPolicy || 'todos';
  if ((ME.blocked || []).includes(authorId)) return false;
  return pol === 'todos' || (pol === 'seguidos' && follows('me', authorId));
}
function myMentions(){
  const h = (ME.handle || '').toLowerCase(); const out = [];
  if (!h) return out;
  const hasMe = (text) => (String(text || '').match(MENTION_RE) || []).some(m => m.toLowerCase() === h);
  POSTS.forEach(p => {
    if (p.authorId === 'me' || !canSeePost(p)) return;
    if ((p.taggedUserIds || []).includes('me') && mentionAllowed(p.authorId)) out.push({ key: mentionKey('tag', p.id), kind:'tag', post:p, by:p.authorId });
    if (hasMe(p.caption) && mentionAllowed(p.authorId)) out.push({ key: mentionKey('post', p.id), kind:'post', post:p, by:p.authorId });
    (p.comments || []).forEach((c, i) => { if (c.userId !== 'me' && hasMe(c.text) && mentionAllowed(c.userId)) out.push({ key: mentionKey('com', p.id, i), kind:'com', post:p, by:c.userId, text:c.text }); });
  });
  return out.filter(m => mentionStatus(m.key) !== 'rechazada');
}
// Recorta sin partir palabras (ni #temas).
function snippet(t, n){ t = String(t || ''); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t; }
const pendingMentions = () => myMentions().filter(m => mentionStatus(m.key) === 'pendiente');
function answerMention(key, ok){
  ME.mentions = Object.assign({}, ME.mentions || {}, { [key]: ok ? 'aceptada' : 'rechazada' });
  if (!ok && key.startsWith('tag:')){ const po = POSTS.find(p => p.id === key.split(':')[1]); if (po) po.taggedUserIds = (po.taggedUserIds || []).filter(x => x !== 'me'); }
  saveState(); toast(ok ? 'Aceptada: aparece en tu perfil' : 'Quitada: no se asocia a tu perfil'); updateMentionsDot(); if (location.hash.startsWith('#/menciones')) renderMentionsPage(); else renderContent();
}
function updateMentionsDot(){
  const b = document.getElementById('notif-btn');   // las menciones están en Notificaciones
  if (b && b.classList) b.classList.toggle('has-dot', pendingMentions().length > 0);
}
function renderMentionsTab(){
  const all = myMentions(), pend = all.filter(m => mentionStatus(m.key) === 'pendiente'), done = all.filter(m => mentionStatus(m.key) === 'aceptada');
  const what = { tag:'te ha etiquetado en una publicación', post:'te ha mencionado en una publicación', com:'te ha mencionado en un comentario' };
  const item = (m, pending) => { const u = getUser(m.by) || { name:'' };
    return `<div class="mention-it"><button class="mention-th ${(m.post.media || [])[0] || 'g-dark'}" onclick="openPost('${m.post.id}')" aria-label="Ver la publicación">${coverImg((m.post.imgs || [])[0], 200)}</button>
      <div class="mention-tx"><p><b>${escapeHtml(u.name)}</b> ${what[m.kind]}</p><p class="hint">${highlightCaption(snippet(m.kind === 'com' ? m.text : m.post.caption, 90))}</p>
      ${pending ? `<div class="pl-banner-b"><button class="ph-btn primary" onclick="answerMention('${m.key}', true)">Aceptar</button><button class="ph-btn" onclick="answerMention('${m.key}', false)">Quitar</button></div>`
        : `<button class="link-btn dim" onclick="answerMention('${m.key}', false)">Quitar de mi perfil</button>`}</div></div>`; };
  return `<div class="page-body inbox mentions">
    <p class="hint">Cuando alguien te menciona o te etiqueta, no se asocia a tu perfil hasta que lo aceptas. <button class="link-btn" onclick="go('ajustes')">Quién puede mencionarte</button></p>
    ${pend.length ? `<div class="notif-h"><span>Pendientes</span></div>${pend.map(m => item(m, true)).join('')}` : ''}
    ${done.length ? `<div class="notif-h"><span>Aceptadas</span></div>${done.map(m => item(m, false)).join('')}` : ''}
    ${all.length ? '' : `<div class="empty-tab"><span class="empty-ic">${ico('at')}</span><p>Aún nadie te ha mencionado.</p></div>`}
  </div>`;
}
function setMentionPolicy(v){ ME.mentionPolicy = v; saveState(); renderSettings(); }

/* ---------- recibir desde el menú de compartir del móvil ----------
   Con la app instalada (Android), "Plannet" sale en el menú de compartir de la galería o
   del navegador (share_target del manifest). El service worker (sw.js) guarda lo recibido
   y abre #/recibido: fotos o vídeo → nueva publicación; un enlace de planes → se abre. */
const SHARE_INBOX = 'planes-compartido';
function receiveShared(){
  const fallback = () => go('feed');
  if (typeof caches === 'undefined') return fallback();
  caches.open(SHARE_INBOX).then(c => c.match('compartido/meta').then(r => r ? r.json() : null).then(meta => {
    if (!meta) return fallback();
    return Promise.all(Array.from({ length: Math.min(meta.n || 0, MAX_ITEMS) }, (_, i) => c.match('compartido/' + i).then(r => r ? r.blob() : null)))
      .then(blobs => c.keys().then(ks => Promise.all(ks.map(k => c.delete(k)))).then(() => applyShared(meta, blobs.filter(Boolean))));
  })).catch(fallback);
}
// Ruta de la app si lo recibido es un enlace de Plannet (dominio real o web del prototipo).
function sharedLink(text){
  const s = String(text || '');
  const m = s.match(/abrir\.html#\/(plan|p|u|tema)\/([\w.%-]+)/) || s.match(/(?:plannet\.app|\/web)\/(plan|p|u|tema)\/([\w.%-]+?)(?:\.html)?(?=$|[\s?#"'<>])/);
  if (!m) return null;
  if (m[1] === 'u' && !getUser(m[2])){ const u = USERS.find(x => String(x.handle).replace(/^@/, '') === m[2]); return u ? 'u/' + u.id : null; }
  return m[1] + '/' + m[2];
}
function applyShared(meta, blobs){
  const text = [meta.title, meta.text, meta.url].filter(Boolean).join(' ').trim();
  const link = sharedLink(text);
  if (link && !blobs.length){ go(link); return; }
  state.draftPost = freshPostDraft(); state.draftPost.origin = 'vida';
  state.draftPost.caption = clip([meta.text, meta.url].filter(Boolean).join(' '), 'caption');
  go('crear-post'); renderCreatePost(); showView('page');
  if (blobs.length){
    const files = blobs.map((b, i) => typeof File !== 'undefined' ? new File([b], 'compartido-' + i, { type: b.type }) : Object.assign(b, { name: 'compartido-' + i }));
    pickPostMedia({ files });
  }
  toast(blobs.length ? 'Recibido: revisa y publica' : 'Texto recibido en el pie');
}

/* ---------- a quién seguir ----------
   Antes era un paso del alta; ahora sale arriba de Descubrir ▸ Publicaciones mientras sigas a
   pocas cuentas (menos de SUGGEST_UNTIL), y se puede ocultar. Orden: locales y anfitriones
   verificados, gente que comparte planes de tus temas y perfiles con más seguidores. Solo con
   lo que pasa en la app; nada de agenda del móvil ni de otras redes. */
const SUGGEST_UNTIL = 5, SUGGEST_SHOWN = 4, SUGGEST_CAROUSEL = 10;
function myFollowCount(){ return FOLLOWS.filter(f => f[0] === 'me').length; }
function followSuggestions(){
  const cats = new Set(ME.interests || []);
  return USERS.filter(u => u.id !== 'me' && !u.managedBy && !follows('me', u.id) && !(ME.blocked || []).includes(u.id) && !(ME.suggestSkip || []).includes(u.id)).map(u => {
    const hosted = PLANS.filter(p => p.host && p.host.name === u.name);
    const posts = POSTS.filter(p => p.authorId === u.id && p.planId && cats.has((getPlan(p.planId) || {}).category));
    const why = u.type === 'profesional' ? `Local verificado${hosted.length ? ' · ' + hosted.length + (hosted.length === 1 ? ' plan' : ' planes') : ''}`
      : (posts.length ? `Planes de ${(getCategory((getPlan(posts[0].planId) || {}).category) || {}).label || 'tus temas'}`
      : (follows(u.id, 'me') ? 'Te sigue' : 'Popular en Madrid'));
    return { u, why, score: (u.type === 'profesional' && u.verified ? 100 : 0) + posts.length * 10 + (follows(u.id, 'me') ? 30 : 0) + (u.followers || 0) / 100 };
  }).sort((a, b) => b.score - a.score);
}
function suggestBlock(empty){
  if (ME.suggestHidden || (!state.guest && myFollowCount() >= SUGGEST_UNTIL)) return '';
  const list = followSuggestions().slice(0, SUGGEST_CAROUSEL); if (!list.length) return '';
  return `<section class="suggest" aria-label="A quién seguir">
    <div class="suggest-h"><b>A quién seguir</b>
      ${list.length > 1 ? `<button class="link-btn" onclick="followAllSuggested()">Seguir a ${Math.min(list.length, SUGGEST_SHOWN)}</button>` : ''}
      <button class="pb-back sm" onclick="hideSuggestions()" aria-label="Ocultar sugerencias">${ico('close')}</button></div>
    <div class="sg-row">${list.map(({ u, why }) => suggestCard(u, why)).join('')}</div>
  </section>`;
}
/* Tarjeta de sugerencia: manda el perfil (foto de lo que publica, avatar grande, nombre y por qué)
   y el botón queda pequeño y de cristal. Se desliza en horizontal, como en Instagram. */
function suggestCard(u, why){
  const po = canSeeProfile(u) ? postsByUser(u.id).find(x => (x.imgs || []).length) : null;
  const n = u.followers || FOLLOWS.filter(f => f[1] === u.id).length;
  return `<article class="sg-card" data-uid="${u.id}">
    <button class="sg-open" onclick="go('u/${u.id}')" aria-label="Ver el perfil de ${escapeHtml(u.name)}">
      <span class="sg-cover ${po ? '' : 'g-dark'}">${po ? coverImg(po.imgs[0], 400) : ''}</span>
      <span class="avatar sg-av">${escapeHtml(u.initials || initials(u.name))}</span>
      <b class="sg-name"><span>${escapeHtml(u.name)}</span>${u.verified ? `<span class="vchk">${ico('check')}</span>` : ''}</b>
      <span class="sg-why">${escapeHtml(why).replace(/(\d+) /g, '$1\u00a0')}</span>
      ${n ? `<span class="sg-n">${n}\u00a0${n === 1 ? 'seguidor' : 'seguidores'}</span>` : ''}
    </button>
    <button class="sg-x" onclick="dismissSuggestion('${u.id}')" aria-label="No sugerir a ${escapeHtml(u.name)}">${ico('close')}</button>
    <button class="sg-follow" onclick="followSuggested('${u.id}')">${isPrivate(u) ? 'Solicitar' : 'Seguir'}</button>
  </article>`;
}
// Seguir desde la tarjeta: se queda en su sitio con "Siguiendo" (el carrusel no salta).
function followSuggested(uid){
  toggleFollow(uid, true); if (state.guest) return;
  const card = document.querySelector && document.querySelector(`.sg-card[data-uid="${uid}"] .sg-follow`);
  if (card){ const u = getUser(uid); card.textContent = isPrivate(u) && !follows('me', uid) ? 'Solicitado' : 'Siguiendo'; card.classList.add('on'); card.onclick = () => go('u/' + uid); }
  else renderContent();
}
function dismissSuggestion(uid){
  ME.suggestSkip = [...new Set([...(ME.suggestSkip || []), uid])]; saveState();
  const card = document.querySelector && document.querySelector(`.sg-card[data-uid="${uid}"]`);
  if (card && card.remove && card.parentNode && card.parentNode.children.length > 1) card.remove(); else renderContent();
}
function followAllSuggested(){
  if (state.guest) return askAccount('Crea tu cuenta para seguir a gente y sitios');
  const ids = followSuggestions().slice(0, SUGGEST_SHOWN).map(x => x.u.id);
  ids.forEach(id => { if (!follows('me', id)) toggleFollow(id, true); });
  toast(`Sigues a ${ids.length} más`); renderContent();
}
function hideSuggestions(){ ME.suggestHidden = true; saveState(); renderContent(); toast('Sugerencias ocultas: puedes volver a verlas en Ajustes'); }
function toggleSuggestions(){ ME.suggestHidden = !ME.suggestHidden; if (!ME.suggestHidden) ME.suggestSkip = []; saveState(); renderSettings(); }
