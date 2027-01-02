const { abrir, A, F, cerrarTodo } = require('/home/user/RED-SOCIAL/scripts/agentes/lib.js');
(async () => {
const u = await abrir({ id:'rocio2', nombre:'Rocío Belmonte', usuario:'rociobel', email:'rocio2@ejemplo.com', intereses:['gastro','bienestar','social'], nacido:1993 }, __dirname);
await A.registrarse(u);
await u.accion('perfil privado', {}, async()=>{ await u.ir('ajustes/privacidad'); const ok = await u.toca('Perfil público'); await u.esperar(400); return ok; });
await u.captura('21-privado');
await u.accion('menciones solo quien sigo', {}, async()=>{ return u.toca('A quien sigo'); });
await u.accion('abrir menu perfil', {}, async()=>{ await u.ir('u/lucia'); return u.page.locator('button').filter({hasText:'···'}).first().click().then(()=>true).catch(()=>u.tocaSel('.ph-actions button:last-child')); });
await u.captura('22-menu');
await u.accion('reportar', {}, async()=>{ return (await u.toca('Reportar')) || F('no hay Reportar'); });
await u.captura('23-reportar');
await u.accion('motivo reporte', {}, async()=>{ const o = await u.page.locator('#overlay').innerText(); require('fs').writeFileSync(__dirname+'/ov-reporte.txt', o); await u.toca('Acoso') || await u.toca('Spam'); const t=u.page.locator('#overlay textarea').filter({visible:true}).first(); if(await t.count()) await t.fill('Me escribe de forma insistente pidiendome datos personales'); return (await u.toca('Enviar')) || F('no hay Enviar'); });
await u.captura('24-reportado');
await u.accion('bloquear', {}, async()=>{ await u.ir('u/lucia'); await u.page.locator('button').filter({hasText:'···'}).first().click().catch(()=>{}); await u.esperar(300); const ok = await u.toca('Bloquear'); await u.captura('25-bloquear'); return ok || F('no hay Bloquear'); });
await u.exportar(); await u.cerrar(); await cerrarTodo();
})().catch(e=>{console.error(e);process.exit(1)});
