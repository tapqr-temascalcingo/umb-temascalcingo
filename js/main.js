// ═══════════════════════════════════════════════════════
//  UES Temascalcingo · main.js
//  Cada bloque revisa que su elemento exista: el mismo archivo
//  sirve para el inicio y para las páginas de carrera.
//  Nada depende del cursor: todo funciona con el dedo y el teclado.
// ═══════════════════════════════════════════════════════

/* ── Barra superior: línea inferior al bajar ── */
const barra = document.getElementById('barra');
if (barra) {
  const f = () => barra.classList.toggle('bajo', scrollY > 8);
  addEventListener('scroll', f, { passive: true }); f();
}

/* ── "Pedir informes" de la barra: aparece solo después de pasar el de la portada,
      para que no se repita en la primera pantalla ── */
const ctaBarra = document.querySelector('[data-cta-barra]');
const ctaPortada = document.querySelector('[data-cta-portada]');
if (ctaBarra && ctaPortada) {
  const mostrar = v => { ctaBarra.classList.toggle('oculto', !v); ctaBarra.inert = !v; };
  new IntersectionObserver(([e]) => mostrar(!e.isIntersecting && e.boundingClientRect.top < 0), {
    rootMargin: `-${barra ? barra.offsetHeight : 60}px 0px 0px 0px`
  }).observe(ctaPortada);
} else if (ctaBarra) {
  ctaBarra.classList.remove('oculto'); ctaBarra.inert = false;
}

/* ── Menú del celular ── */
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
if (menuBtn && menu) {
  const uso = menuBtn.querySelector('use');
  const setMenu = abierto => {
    menu.hidden = !abierto;
    menuBtn.setAttribute('aria-expanded', String(abierto));
    menuBtn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    uso.setAttribute('href', abierto ? '#i-x' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', e => { if (!menu.hidden && !barra.contains(e.target)) setMenu(false); });
  matchMedia('(min-width: 72rem)').addEventListener('change', e => { if (e.matches) setMenu(false); });
}

/* ── Fotos, el 9 y la línea de los cerros aparecen al entrar en pantalla (una sola vez) ── */
/*    Las fotos de un carrusel aparecen juntas cuando el carrusel entra (las que están fuera,
      a la derecha, ya están listas al deslizar), con 60 ms entre una y otra. */
const vistos = [...document.querySelectorAll('.revela, .aparece, .trazo')].filter(el => !el.closest('.carrusel'));
const carruseles = [...document.querySelectorAll('.carrusel')];
const ver = el => {
  if (el.classList.contains('carrusel')) {
    el.querySelectorAll('.revela').forEach((f, i) => { f.style.transitionDelay = `${Math.min(i, 3) * 60}ms`; f.classList.add('visto'); });
  } else el.classList.add('visto');
};
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { ver(e.target); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  [...vistos, ...carruseles].forEach(el => io.observe(el));
} else {
  [...vistos, ...carruseles].forEach(ver);
}

/* ── Carreras: tocar un nombre abre su franja y cierra las demás ── */
document.querySelectorAll('[data-carreras]').forEach(lista => {
  const items = [...lista.querySelectorAll('.c-item')];
  const activar = (item, abrir) => items.forEach(it => {
    const on = it === item && abrir;
    it.classList.toggle('activo', on);
    it.querySelector('.c-nombre').setAttribute('aria-expanded', String(on));
    it.querySelector('.c-detalle').inert = !on;
  });
  items.forEach(it => it.querySelector('.c-nombre').addEventListener('click', () => activar(it, !it.classList.contains('activo'))));
});

/* ── Mapa: se carga solo cuando la persona lo pide ── */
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

/* ── Compartir una carrera: menú del teléfono; si no existe, WhatsApp ── */
document.querySelectorAll('[data-compartir]').forEach(btn => {
  const aviso = btn.closest('.plano-txt')?.querySelector('.compartir-aviso');
  btn.addEventListener('click', async () => {
    const titulo = btn.dataset.titulo || document.title;
    const url = location.href.split('#')[0];
    if (navigator.share) {
      try { await navigator.share({ title: titulo, text: titulo, url }); } catch { /* la persona canceló */ }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`, '_blank', 'noopener');
    if (aviso) aviso.textContent = 'Se abrió WhatsApp para compartir la carrera.';
  });
});
