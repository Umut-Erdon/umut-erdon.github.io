import { useEffect } from 'react';

// [selector, stagger in ms between siblings]
const REVEAL = [
  ['.section-label', 0],
  ['.about-layout h2', 0],
  ['.accent-line', 200],
  ['.about-copy p', 90],
  ['.focus-block', 0],
  ['.about-photo', 0],
  ['.learning-block', 0],
  ['.cert-block', 0],
  ['.section-heading', 0],
  ['.skill-card', 90],
  ['.language-row', 0],
  ['.project', 0],
  ['.experience-section h2', 0],
  ['.timeline-item', 120],
  ['.contact-inner > *', 120],
  ['.contact-bottom', 0]
];

export default function useSiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    // Scroll progress bar
    const bar = document.createElement('div');
    bar.className = 'fx-progress';
    document.body.appendChild(bar);
    cleanups.push(() => bar.remove());

    // Scroll: progress + header state
    const topbar = document.querySelector('.topbar');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--fx-progress', max > 0 ? window.scrollY / max : 0);
        topbar?.classList.toggle('fx-scrolled', window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    // Active nav link
    const links = document.querySelectorAll('.nav a');
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          links.forEach(a =>
            a.setAttribute('data-active', String(a.getAttribute('href') === '#' + e.target.id))
          );
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));
    cleanups.push(() => sectionObserver.disconnect());

    if (reduce) return () => cleanups.forEach(fn => fn());

    // Scroll reveal
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add('fx-in');
          revealObserver.unobserve(e.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    REVEAL.forEach(([selector, step]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('fx-reveal');
        el.style.setProperty('--fx-delay', `${i * step}ms`);
        revealObserver.observe(el);
      });
    });
    cleanups.push(() => revealObserver.disconnect());

    // Pointer: card spotlight + hero parallax
    const onMove = e => {
      const card = e.target.closest?.('.skill-card, .project');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      root.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => window.removeEventListener('pointermove', onMove));

    return () => cleanups.forEach(fn => fn());
  }, []);
}
