// Theme persistence
(function () {
  const STORAGE_KEY = 'theme-preference';
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');

  function getPreference() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    if (toggle) toggle.querySelector('.icon').textContent = theme === 'dark' ? '🌙' : '☀️';
  }

  // initialize
  setTheme(getPreference());

  // toggle handler
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || getPreference();
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
})();

// Smooth scrolling for anchor links
document.addEventListener('click', (e) =>
{
  const target = e.target;
  if (target.matches('a[href^="#"]')) {
    const id = target.getAttribute('href');
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
});

// Mobile menu toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// (removed) Skill logos on hover

// Scroll-reveal animations
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((el, idx) => {
    el.style.transitionDelay = (idx % 6) * 40 + 'ms';
    observer.observe(el);
  });
})();

// Parallax for hero orbs
(function () {
  const container = document.querySelector('.hero');
  if (!container) return;
  const orbs = Array.from(container.querySelectorAll('.orb'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || orbs.length === 0) return;

  function handleMove(e) {
    const rect = container.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = (e.clientX - cx) / rect.width;  // -0.5..0.5
    const y = (e.clientY - cy) / rect.height; // -0.5..0.5
    orbs.forEach((orb, i) => {
      const intensity = (i + 1) * 8; // depth
      orb.style.transform = `translate(${x * intensity}px, ${y * intensity}px)`;
    });
  }

  window.addEventListener('mousemove', handleMove, { passive: true });
})();

// (removed) scroll progress bar

// Tilt/Depth on project cards + magnetic primary buttons
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const cards = document.querySelectorAll('.project-card');
  cards.forEach((card) => {
    let raf = 0;
    function onMove(e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0..1
      const y = (e.clientY - rect.top) / rect.height; // 0..1
      const rotX = (0.5 - y) * 12; // deeper tilt
      const rotY = (x - 0.5) * 12;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `translateY(-4px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
    }
    function onLeave() {
      cancelAnimationFrame(raf);
      card.style.transform = '';
    }
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  });

  // Magnetic buttons (primary)
  document.querySelectorAll('.btn.primary').forEach((btn) => {
    let raf = 0;
    const strength = 12;
    function onMove(e) {
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2; // -1..1
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
    }
    function onLeave() {
      cancelAnimationFrame(raf);
      btn.style.transform = '';
    }
    btn.addEventListener('mousemove', onMove);
    btn.addEventListener('mouseleave', onLeave);
  });
})();


