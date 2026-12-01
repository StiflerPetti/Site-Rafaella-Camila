/* Home premium: entrada coreografada, scroll spy, trilho da linha do tempo. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.navbar');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 24);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  if (reduce) return;
  root.classList.add('js-motion');

  // Hero: título revelado palavra a palavra (máscara), uma única entrada.
  const h1 = document.querySelector('.hero h1');
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    let n = 0;
    const wrap = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) return f.append(' ');
          const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
          const i = document.createElement('i'); i.textContent = t; i.style.setProperty('--d', `${120 + n++ * 55}ms`);
          w.append(i); f.append(w);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && !c.classList.contains('legal-mark')) wrap(c);
    });
    wrap(h1);
  }
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));

  // Revelar ao rolar: um grupo por contêiner, atrasos curtos e não uniformes.
  const groups = ['.hero-copy>:not(h1)', '.hero-visual', '.section-heading', '.values-grid', '.timeline-hint', '.timeline', '.credential-grid', '.note', '.study-card', '.contact-card'];
  const steps = [0, 70, 130, 180, 220, 255];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  const items = [];
  groups.forEach(sel => document.querySelectorAll(sel).forEach((el, i) => {
    if (sel === '.values-grid' || sel === '.credential-grid') {
      [...el.children].forEach((c, k) => items.push([c, steps[Math.min(k % 3 + Math.floor(k / 3), 5)]]));
    } else items.push([el, sel.startsWith('.hero-copy') ? steps[Math.min(i, 5)] + 200 : 0]);
  }));
  items.forEach(([el, d]) => { el.dataset.r = ''; el.style.setProperty('--d', d + 'ms'); io.observe(el); });

  // Scroll spy do menu.
  const links = [...document.querySelectorAll('#nav-menu a[href^="#"]')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

  // Parallax discreto do retrato (translate, sem tocar no transform).
  const portrait = document.querySelector('.portrait');
  let tick = false;
  if (portrait) addEventListener('scroll', () => {
    if (tick || scrollY > 900) return; tick = true;
    requestAnimationFrame(() => { portrait.style.translate = `0 ${-scrollY * .05}px`; tick = false; });
  }, { passive: true });

  // Linha do tempo: trilho de progresso, botões e arrastar com o mouse.
  const tl = document.querySelector('.timeline-horizontal');
  if (tl) {
    const ctrl = document.createElement('div'); ctrl.className = 'tl-ctrl';
    ctrl.innerHTML = '<button class="tl-btn" type="button" aria-label="Etapa anterior">←</button><div class="tl-bar" aria-hidden="true"><i></i></div><button class="tl-btn" type="button" aria-label="Próxima etapa">→</button>';
    tl.after(ctrl);
    const [prev, next] = ctrl.querySelectorAll('.tl-btn'), bar = ctrl.querySelector('i');
    const upd = () => {
      const max = tl.scrollWidth - tl.clientWidth, p = max > 0 ? tl.scrollLeft / max : 1;
      bar.style.transform = `scaleX(${Math.max(.06, p)})`;
      prev.disabled = tl.scrollLeft < 4; next.disabled = tl.scrollLeft > max - 4;
    };
    const step = () => (tl.firstElementChild?.offsetWidth || 260) + 18;
    prev.onclick = () => tl.scrollBy({ left: -step(), behavior: 'smooth' });
    next.onclick = () => tl.scrollBy({ left: step(), behavior: 'smooth' });
    tl.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    let sx = 0, sl = 0, down = false, moved = false;
    tl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; down = true; moved = false; sx = e.clientX; sl = tl.scrollLeft; });
    addEventListener('pointermove', e => {
      if (!down) return;
      if (!moved && Math.abs(e.clientX - sx) > 5) { moved = true; tl.classList.add('is-drag'); }
      if (moved) tl.scrollLeft = sl - (e.clientX - sx);
    });
    addEventListener('pointerup', () => { down = false; tl.classList.remove('is-drag'); });
    tl.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  }
})();
