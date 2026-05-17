/* ===== NAVBAR SCROLL ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = ['home', 'about', 'contact'];
const navLinks = document.querySelectorAll('.menu .nav-link');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 140) current = id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

/* ===== MOBILE DRAWER ===== */
const drawer   = document.getElementById('drawer');
const backdrop = document.getElementById('backdrop');

function setDrawer(open) {
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', !open);
  backdrop.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

document.getElementById('openDrawer').addEventListener('click', () => setDrawer(true));
document.getElementById('closeDrawer').addEventListener('click', () => setDrawer(false));
backdrop.addEventListener('click', () => setDrawer(false));
document.querySelectorAll('.drawer-links a').forEach(l => l.addEventListener('click', () => setDrawer(false)));

/* ===== ENTER MUSEUM BUTTON ===== */
document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enterMuseum');
  const transition = document.getElementById('pageTransition');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      transition.classList.add('active');
      setTimeout(() => window.location.href = 'rooms.html', 600);
    });
  }
});

/* ===== TIMELINE ===== */
const timelineItems = document.querySelectorAll('.timeline-row');

const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      timelineItems.forEach(i => i.classList.remove('active'));
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.5 });

timelineItems.forEach(item => timelineObserver.observe(item));

window.addEventListener('scroll', () => {
  const track    = document.querySelector('.glow-track');
  const progress = document.querySelector('.glow-progress');
  if (!track || !progress) return;
  const rect = track.getBoundingClientRect();
  const pct  = Math.max(0, Math.min(100, ((window.innerHeight / 2 - rect.top) / rect.height) * 100));
  progress.style.height = pct + '%';
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    contactForm.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  });
}

/* ===== NEWSLETTER FORM ===== */
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const success = document.getElementById('newsletterSuccess');
    success.classList.add('show');
    newsletterForm.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  });
}
