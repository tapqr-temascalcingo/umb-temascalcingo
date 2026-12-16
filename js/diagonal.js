/* Profundidad: tarjetas que se hunden, números que suben e inclinación con el mouse */
(() => {
  const r = document.getElementById('prom');
  if (r) { const f = () => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); r.addEventListener('input', f); f(); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const T = [...document.querySelectorAll('.mazo .tarjeta')], chico = matchMedia('(max-width: 599.98px)');
  let pide = 0;
  const hunde = () => { pide = 0;
    T.forEach((t, i) => { const n = T[i + 1]; if (!chico.matches || !n) { t.style.transform = t.style.filter = ''; return; }
      const h = t.offsetHeight, p = Math.min(1, Math.max(0, 1 - (n.getBoundingClientRect().top - 14 * (i + 2)) / h));
      t.style.transform = `scale(${1 - .055 * p})`; t.style.filter = p > .01 ? `brightness(${1 - .28 * p})` : ''; }); };
  addEventListener('scroll', () => { if (!pide) pide = requestAnimationFrame(hunde); }, { passive: true }); hunde();
  const ver = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ver.unobserve(e.target);
    const el = e.target, fin = el.textContent, num = Number(fin.replace(/\D/g, '')), pre = fin.startsWith('$') ? '$' : '', t0 = performance.now();
    el.setAttribute('aria-label', fin);
    const paso = t => { const k = Math.min(1, (t - t0) / 1100), v = Math.round(num * (1 - Math.pow(1 - k, 4))); el.textContent = k < 1 ? pre + v.toLocaleString('en-US') : fin; if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso); }), { threshold: .6 });
  document.querySelectorAll('.cuenta-num:not([hidden]), .costo-num, .beca-num').forEach(e => ver.observe(e));
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.tarjeta, .vive').forEach(c => {
    c.style.transition = 'transform .35s cubic-bezier(.16,1,.3,1)';
    c.addEventListener('pointermove', e => { if (chico.matches) return; const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; c.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; }); });
})();
