// ═══════════════════════════════════════════════════════
//  UES Temascalcingo · main.js · DISEÑO FINAL
//  Cada bloque revisa que su elemento exista. Sin JS, la página se ve completa:
//  solo faltan el número de días y la respuesta del promedio.
// ═══════════════════════════════════════════════════════

/* ── Días de la convocatoria (2 de marzo al 15 de mayo de 2027). Cambia sola:
      antes cuenta para que abra, durante para que cierre y después invita a preguntar. ── */
const cuenta = document.querySelector('[data-cuenta]');
if (cuenta) {
  const hoy = new Date();
  const dias = (m, d) => Math.round((Date.UTC(2027, m, d) - Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())) / 864e5);
  const abre = dias(2, 2), cierra = dias(4, 15);
  const num = cuenta.querySelector('[data-cuenta-num]');
  const aviso = cuenta.querySelector('[data-cuenta-aviso]');
  if (abre > 0) { num.textContent = abre; aviso.textContent = abre === 1 ? 'día para que abra la primera convocatoria' : 'días para que abra la primera convocatoria'; num.hidden = false; }
  else if (cierra >= 0) { num.textContent = cierra; aviso.textContent = cierra === 1 ? 'día para que cierre la convocatoria' : 'días para que cierre la convocatoria'; num.hidden = false; }
  else aviso.textContent = 'Pregunta por la siguiente convocatoria';
  // Píldora de la portada (tableta y computadora): el mismo número
  const mini = document.querySelector('[data-cuenta-mini]');
  if (mini && !num.hidden) { mini.querySelector('b').textContent = num.textContent; mini.querySelector('span').textContent = aviso.textContent; mini.hidden = false; }
}

/* ── ¿Entras sin examen? 9.0 o más de prepa estatal del Edomex; 9.5 o más de otra escuela. ── */
const prom = document.getElementById('prom');
if (prom) {
  const caja = prom.closest('.pase');
  const botones = [...caja.querySelectorAll('[data-prepa]')];
  const numero = document.getElementById('promNum');
  const res = caja.querySelector('[data-res]');
  const [titulo, texto] = res.querySelectorAll('p');
  let estatal = true;
  const pintar = () => {
    const v = Number(prom.value), min = estatal ? 9 : 9.5, pasa = v >= min - 0.001;
    numero.textContent = v.toFixed(1);
    prom.setAttribute('aria-valuetext', `Promedio ${v.toFixed(1)}`);
    res.classList.toggle('no', !pasa);
    titulo.textContent = pasa ? 'Podrías pedir el pase sin examen' : 'Te toca presentar examen';
    texto.textContent = pasa ? (estatal ? 'Si egresaste hace más de 3 ciclos, pregunta antes.' : 'Confirma tu caso con la escuela.') : `Para el pase necesitas ${min.toFixed(1)} o más.`;
  };
  botones.forEach(b => b.addEventListener('click', () => {
    estatal = b.dataset.prepa === '9';
    botones.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    pintar();
  }));
  prom.addEventListener('input', pintar);
  pintar();
}

/* ── Carreras: un solo botón abre las materias de los 9 semestres juntas.
      Al entrar están cerradas; sin JS se quedan abiertas (nada se pierde). ── */
const botonMaterias = document.querySelector('[data-materias]');
if (botonMaterias) {
  const sems = document.getElementById(botonMaterias.getAttribute('aria-controls'));
  const poner = abierto => {
    sems.hidden = !abierto;
    botonMaterias.setAttribute('aria-expanded', String(abierto));
    botonMaterias.textContent = abierto ? 'Ocultar materias' : 'Ver todas las materias';
  };
  poner(false);
  botonMaterias.addEventListener('click', () => poner(sems.hidden));
}

/* ── Mapa: se carga solo cuando la persona lo pide, para cuidar sus datos móviles ── */
const mapa = document.getElementById('mapa');
const mapaBoton = document.getElementById('mapaBoton');
if (mapa && mapaBoton) {
  mapaBoton.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = mapa.dataset.src;
    iframe.title = 'Mapa: ubicación de la UES Temascalcingo';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    mapa.replaceChildren(iframe);
    iframe.focus();
  }, { once: true });
}
