/* Movimento sutil e acessível para o portfólio e o Cantinho de Estudos. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  document.documentElement.classList.add('motion-ready');

  const revealSelectors = [
    '.hero-copy > *', '.hero-visual', '.section-heading', '.value-card',
    '.timeline-card', '.credential-card', '.study-card', '.contact-card',
    '.study-page-heading', '.dashboard-top', '.focus-timer-panel',
    '.session-fields-panel', '.history-column', '.analytics-card',
    '.ranking-card', '.activity-analytics', '.edital-panel', '.study-stats > div'
  ].join(',');

  const reveal = (root = document) => {
    root.querySelectorAll(revealSelectors).forEach((el, index) => {
      if (el.dataset.motionReveal) return;
      el.dataset.motionReveal = 'true';
      el.classList.add('motion-reveal');
      if (el.matches('.hero-copy > *')) el.style.setProperty('--motion-delay', `${Math.min(index * 65, 390)}ms`);
      else if (el.matches('.value-card,.credential-card,.study-stats > div')) {
        const siblings = [...el.parentElement.children];
        el.style.setProperty('--motion-delay', `${Math.min(siblings.indexOf(el) * 85, 340)}ms`);
      }
      observer.observe(el);
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  reveal();
  const mutationObserver = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) reveal(node);
    }));
  });
  mutationObserver.observe(document.body, { childList: true, subtree: true });

  const header = document.querySelector('.navbar, .study-nav');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 18);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Barra discreta de progresso de leitura.
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  let ticking = false;
  const updateProgress = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      ticking = false;
    });
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
})();
