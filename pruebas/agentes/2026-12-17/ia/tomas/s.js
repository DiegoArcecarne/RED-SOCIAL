const { abrir, A, F, cerrarTodo } = require('/home/user/RED-SOCIAL/scripts/agentes/lib.js');
const DIR = __dirname;
(async () => {
const u = await abrir({ id:'tomas', nombre:'Tomás Arribas', usuario:'tomas_rutas', email:'tomas@ejemplo.com', intereses:['outdoor','deporte','viajeros'], nacido:1985 }, DIR);
await A.registrarse(u); await A.verificarse(u);
await A.mirarDescubrir(u);
await u.accion('crear grupo', {}, async () => {
  await u.ir('crear-grupo');
  await u.escribe('#f-gname', 'Senderistas de la Sierra');
  await u.escribe('#f-gabout', 'Rutas de domingo por la sierra de Madrid, ritmo tranquilo y comida a la vuelta.');
  const b = u.page.locator('.gp-main'); for (let i=0;i<3;i++) await b.nth(i).click();
  await u.captura('grupo');
  await u.tocaSel('#view-page .form-actions .btn-primary'); await u.esperar(500);
  return (await u.js(() => GROUPS.some(g => g.name==='Senderistas de la Sierra'))) || F('grupo no creado');
});
await u.accion('configurar cobros', {}, async () => {
  await u.ir('cobros'); await u.escribe('#f-legal','Tomás Arribas Ruiz'); await u.escribe('#f-taxid','12345678Z'); await u.escribe('#f-addr','Calle Mayor 12, Madrid'); await u.escribe('#f-iban','ES9121000418450200051332');
  await u.toca('Enviar a verificar'); await u.esperar(800);
  for (let k=0;k<8 && !(await u.js(()=>payoutsReady()));k++) await u.esperar(500);
  await u.captura('cobros-ok');
  return (await u.js(()=>payoutsReady())) || F('cobros no quedan activos: '+(await u.js(()=>ME.payouts&&ME.payouts.status)));
});
await u.accion('crear plan', {titulo:'Ruta a la Laguna de Peñalara'}, async () => {
  await u.ir('crear-plan');
  await u.escribe('#f-title', 'Ruta a la Laguna de Peñalara');
  await u.escribe('#f-desc', 'Subida de unos 12 km con 600 m de desnivel. Ritmo medio, parada para comer en la laguna. Traed agua, calzado de montaña y chubasquero.');
  if (!(await u.tocaSel('#cat-row'))) return F('sin selector de tema');
  await u.toca('Outdoor');
  await u.toca('Siguiente', {exacto:true});
  await u.tocaSel('#when-row'); await u.tocaSel('#wp-days button:nth-child(4)');
  await u.toca('Listo', {exacto:true});
  await u.tocaSel('.pp-btn'); await u.escribe('#pp-q', 'Cotos'); await u.esperar(300);
  await u.tocaSel('.pp-add'); await u.escribe('#np-addr', 'Puerto de Cotos, s/n'); await u.escribe('#np-city','Rascafría');
  await u.tocaSel('#overlay .btn-primary');
  await u.captura('paso2');
  await u.toca('Siguiente', {exacto:true});
  await u.tocaSel('#price-row'); await u.toca('De pago');
  await u.captura('paso3-precio');
  await u.escribe('#f-price', '8'); 
  await u.tocaSel('#access-row'); await u.toca('Con aprobación');
  await u.tocaSel('#group-row'); await u.toca('Senderistas de la Sierra');
  await u.captura('paso3');
  await u.toca('Siguiente', {exacto:true});
  await u.captura('revisa');
  await u.tocaSel('#cs-next'); await u.esperar(600);
  return (await u.js(() => PLANS.some(p => p.title==='Ruta a la Laguna de Peñalara'))) || F('plan no publicado: ' + (await u.ruta()));
});
await u.accion('ficha plan propio', {}, async () => {
  const id = await u.js(() => (PLANS.find(p => p.title==='Ruta a la Laguna de Peñalara')||{}).id);
  if (!id) return F('sin plan');
  await u.ir('plan/'+id); await u.captura('ficha');
  await u.tocaSel('[onclick*="openPlanMenu"]'); await u.captura('menu');
  return true;
});
await u.accion('aviso de cambio', {}, async () => {
  await u.js(() => closeOverlay());
  if (!(await u.toca('Publicar una novedad'))) return F('no hay botón de novedad');
  await u.escribe('#f-upd', 'Cambiamos el punto de encuentro: nos vemos en el aparcamiento de Cotos a las 8:30.');
  await u.captura('aviso');
  await u.tocaSel('#overlay .btn-primary'); await u.esperar(500);
  return true;
});
await u.accion('cobros', {}, async () => { await u.ir('cobros'); return true; });
await u.accion('agenda', {}, async () => { await u.ir('agenda'); await u.captura('agenda'); return true; });
await u.accion('notificaciones', {}, async () => { await u.ir('notificaciones'); await u.captura('notif'); return true; });
await A.publicar(u, 'Jornada estupenda en Peñalara: 14 personas, buen tiempo y laguna casi para nosotros. Gracias a todos.', 'plan');
await u.captura('publicar');
await u.exportar(); await u.cerrar(); await cerrarTodo();
})();
