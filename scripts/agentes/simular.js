/* =========================================================================
   Usuarios simulados (sin IA): cada uno se registra con su propia cuenta y usa Plannet
   tocando la interfaz, con un orden y unos textos que salen de su forma de ser. Genera
   mucha actividad sin gastar tokens; la revisión de cada pantalla la hace lib.js.

   node scripts/agentes/simular.js [n_usuarios=6] [acciones_por_usuario=30] [carpeta]
   Deja en la carpeta (por defecto pruebas/agentes/<fecha>/):
     actividad.jsonl   cada acción: quién, qué, con qué datos, si salió bien, aviso y ruta
     hallazgos.jsonl   fallos de diseño y usabilidad, con la captura donde se ven
     contenido-*.json  lo que ha creado cada usuario (publicaciones, comentarios, chispas...)
     estado-*.json     su localStorage completo, para cargarlo y verlo en la app
   ========================================================================= */
const fs = require('fs');
const path = require('path');
const { abrir, A, cerrarTodo, RAIZ } = require('./lib');

const N = +process.argv[2] || 6, PASOS = +process.argv[3] || 30;
const hoy = new Date().toISOString().slice(0, 10);
const DIR = process.argv[4] || path.join(RAIZ, 'pruebas', 'agentes', hoy, 'simulados');

// Semilla fija: dos ejecuciones con los mismos parámetros hacen lo mismo (se pueden comparar).
let semilla = 20261217;
const rnd = () => ((semilla = (semilla * 1103515245 + 12345) % 2147483648) / 2147483648);
const uno = l => l[Math.floor(rnd() * l.length)];

// Formas de usar la app (lo que más hace cada una pesa más).
const PERFILES = {
  exploradora: { mirarDescubrir: 3, filtrar: 3, abrirPlan: 4, mapa: 3, buscar: 3, apuntarse: 2, meGusta: 2, comentar: 1, seguir: 1, publicar: 1, lanzarChispa: 1, animarseChispa: 1, mensaje: 1, editarBio: 1 },
  social:      { meGusta: 4, comentar: 4, seguir: 3, mensaje: 3, publicar: 2, abrirPlan: 1, apuntarse: 1, buscar: 1, animarseChispa: 2, mirarDescubrir: 1, lanzarChispa: 1, mapa: 1, editarBio: 1, filtrar: 1 },
  organizadora:{ lanzarChispa: 4, publicar: 3, apuntarse: 2, abrirPlan: 2, animarseChispa: 2, mensaje: 2, comentar: 1, buscar: 1, mapa: 1, filtrar: 1, seguir: 1, meGusta: 1, mirarDescubrir: 1, editarBio: 1 },
};
const NOMBRES = [['Ana Ruiz','ana_ruiz','exploradora'],['Javier Mena','javi_mena','social'],['Lucía Pardo','lupardo','organizadora'],['Omar Haddad','omarh','exploradora'],['Carmen Vidal','carmenvidal','social'],['Pablo Soto','pablosoto','organizadora'],['Irene Gil','irenegil','exploradora'],['Dani Ortega','daniortega','social'],['Marta León','martaleon','organizadora'],['Sergio Paz','sergiopaz','exploradora']];
const TEMAS = ['outdoor','fiesta','gastro','cultura','deporte','bienestar','social','viajeros'];
const COMENTARIOS = ['¿A qué hora quedáis?','Qué buena pinta, me apunto la próxima','¿Hace falta llevar algo?','Yo fui la semana pasada y repetiría','¿Se puede ir con un amigo?','Me encanta este sitio','¿Es apto para principiantes?','Gracias por organizarlo'];
const PUBLICACIONES = ['Ruta corta por la sierra y vuelta antes de comer','Primera vez en este bar y no será la última','Atardecer con gente que conocí ayer','Café, libro y nadie con prisa','Probando la carta nueva con amigos','Domingo de mercado y vermú'];
const CHISPAS = [['Vermú el sábado en Lavapiés','Me apetece un vermú tranquilo antes de comer. ¿Alguien?'],['Ruta fácil el domingo','Algo de dos o tres horas, sin prisas. ¿Quién se anima?'],['Cine de verano esta semana','Hay sesión al aire libre. ¿Vamos?'],['Partido de pádel','Busco dos personas para un partido el jueves por la tarde'],['Cena de tapas','Ruta de tapas por La Latina el viernes']];
const MENSAJES = ['Hola, ¿vas al plan del sábado?','¿Te apetece quedar para la ruta?','Vi tu publicación, ¡qué sitio tan bonito!','¿Conoces algún plan para este finde?'];
const GENTE = ['lucia','marco','david','sara','nora','ana'];
const ATAJOS = ['Hoy','Mañana','Este finde','Gratis','Videollamada'];
const BUSQUEDAS = ['jazz','ruta','vino','#atardecerdebod','lucia','yoga','cena'];
const BIOS = ['Me gusta caminar y probar bares nuevos','Nueva en Madrid, con ganas de conocer gente','Fotografía, montaña y buen café','Siempre con un plan en la cabeza'];

function elegirAccion(pesos){ const t = Object.values(pesos).reduce((a, b) => a + b, 0); let x = rnd() * t; for (const [k, v] of Object.entries(pesos)){ if ((x -= v) < 0) return k; } return Object.keys(pesos)[0]; }

async function usuario(i, vistos){
  const [nombre, usuarioId, tipo] = NOMBRES[i % NOMBRES.length];
  const persona = { id: usuarioId, nombre, usuario: usuarioId + (i >= NOMBRES.length ? i : ''), email: `${usuarioId}${i}@ejemplo.com`, tipo,
    intereses: [...TEMAS].sort(() => rnd() - .5).slice(0, 3), nacido: 1980 + Math.floor(rnd() * 22) };
  const u = await abrir(persona, DIR, { vistos });
  await A.registrarse(u);
  if (rnd() < 0.7) await A.verificarse(u);   // algunos no se verifican: así se ve qué pasa sin verificar
  for (let k = 0; k < PASOS; k++){
    const a = elegirAccion(PERFILES[tipo]);
    if (a === 'filtrar') await A.filtrar(u, uno(ATAJOS));
    else if (a === 'abrirPlan') await A.abrirPlan(u, Math.floor(rnd() * 12));
    else if (a === 'apuntarse') await A.apuntarse(u, Math.floor(rnd() * 12));
    else if (a === 'meGusta') await A.meGusta(u, Math.floor(rnd() * 6));
    else if (a === 'comentar') await A.comentar(u, uno(COMENTARIOS), Math.floor(rnd() * 6));
    else if (a === 'publicar') await A.publicar(u, uno(PUBLICACIONES));
    else if (a === 'seguir') await A.seguir(u, uno(GENTE));
    else if (a === 'buscar') await A.buscar(u, uno(BUSQUEDAS));
    else if (a === 'lanzarChispa'){ const [t, x] = uno(CHISPAS); await A.lanzarChispa(u, t, x); }
    else if (a === 'animarseChispa') await A.animarseChispa(u, Math.floor(rnd() * 4));
    else if (a === 'mensaje') await A.mensaje(u, uno(GENTE), uno(MENSAJES));
    else if (a === 'mapa') await A.mapa(u);
    else if (a === 'editarBio') await A.editarBio(u, uno(BIOS));
    else await A.mirarDescubrir(u);
  }
  await A.recorrer(u, ['perfil', 'notificaciones', 'mensajes', 'agenda', 'ajustes', 'grupos']);
  await u.exportar(); await u.cerrar();
  console.log(`${persona.nombre} (${tipo}): hecho`);
}

(async () => {
  fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
  const vistos = new Set();   // un mismo fallo se apunta una vez aunque lo vean varios
  const t0 = Date.now();
  // De tres en tres a la vez: más rápido, sin saturar la máquina.
  for (let i = 0; i < N; i += 3) await Promise.all([i, i + 1, i + 2].filter(x => x < N).map(x => usuario(x, vistos)));
  await cerrarTodo();
  const act = fs.readFileSync(path.join(DIR, 'actividad.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l));
  const hall = fs.existsSync(path.join(DIR, 'hallazgos.jsonl')) ? fs.readFileSync(path.join(DIR, 'hallazgos.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  setTimeout(() => process.exit(0), 500);
  console.log(`\n${act.length} acciones (${act.filter(a => a.ok).length} bien) · ${hall.length} hallazgos · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})();
