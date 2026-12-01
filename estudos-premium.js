/* Área de estudos: só o essencial — cabeçalho e item ativo da lateral. */
(() => {
  const nav = document.querySelector('.study-nav');
  const upd = () => nav && nav.classList.toggle('is-scrolled', scrollY > 12);
  upd(); addEventListener('scroll', upd, { passive: true });
  const links = [...document.querySelectorAll('.sidebar-link[href^="#"]')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a === map.get(e.target.id)));
  }), { rootMargin: '-35% 0px -55% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
})();
