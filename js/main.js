/**
 * main.js — shared logic for all Museum-Verse sub-pages
 * Works with navbar/footer injected by shared-nav-footer.js
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 50));
  }

  /* ── MOBILE DRAWER ── */
  const drawer   = document.getElementById('drawer');
  const backdrop = document.getElementById('backdrop');
  const openBtn  = document.getElementById('openDrawer');
  const closeBtn = document.getElementById('closeDrawer');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (backdrop) backdrop.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (openBtn)  openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.drawer-links a').forEach(l => l.addEventListener('click', () => setDrawer(false)));

  /* ── PAGE TRANSITIONS ── */
  document.querySelectorAll('.read-more, .back a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const t   = document.getElementById('pageTransition');
      const url = this.getAttribute('href');
      if (t) { t.classList.add('active'); setTimeout(() => window.location.href = url, 600); }
      else window.location.href = url;
    });
  });

  /* ── FADE ON SCROLL (detail pages) ── */
  function showOnScroll() {
    document.querySelectorAll('.fade').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('show');
    });
  }
  window.addEventListener('scroll', showOnScroll);
  showOnScroll();

  /* ── INTERSECTION OBSERVER (card pages) ── */
  const cardObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-slide, .slide-in').forEach(c => cardObs.observe(c));

  /* ── NEWSLETTER (injected by shared-nav-footer.js) ── */
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const s = document.getElementById('newsletterSuccess');
      if (s) { s.classList.add('show'); setTimeout(() => s.classList.remove('show'), 4000); }
      this.reset();
    });
  }

});
