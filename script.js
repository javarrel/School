/* ===================================
   ASHFORD UNIVERSITY — JAVASCRIPT
   =================================== */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- DARK / LIGHT MODE ----
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const saved = localStorage.getItem('au-theme') || 'light';
applyTheme(saved);

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  themeIcon.textContent = t === 'dark' ? '☀' : '◑';
  localStorage.setItem('au-theme', t);
}
themeToggle.addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ---- HERO LOAD REVEAL ----
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal, .hero .hero-badge').forEach(el => el.classList.add('visible'));
});

// ---- SCROLL REVEAL ----
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Stagger grid cards
['programs-grid', 'admissions-grid', 'faculty-grid', 'campus-mosaic', 'faq-right', 'news-grid'].forEach(id => {
  const grid = document.getElementById(id) || document.querySelector('.' + id);
  if (!grid) return;
  grid.querySelectorAll('.reveal-card').forEach((card, i) => {
    card.style.setProperty('--delay', `${i * 0.1}s`);
    revealObs.observe(card);
  });
});
// Also hit standalone reveal-cards
document.querySelectorAll('.reveal-card:not([style*="--delay"])').forEach((card, i) => {
  card.style.setProperty('--delay', `${(i % 6) * 0.1}s`);
  revealObs.observe(card);
});

// ---- COUNTER ANIMATION ----
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hstat-n').forEach(el => counterObs.observe(el));

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2200;
  const start = performance.now();
  const ease = t => t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(ease(progress) * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ---- ACTIVE NAV ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => navObs.observe(s));

// ---- COURSE / PROGRAM SEARCH ----
function filterCourses() {
  const q = (document.getElementById('courseSearch').value || '').toLowerCase().trim();
  const cards = document.querySelectorAll('#programsGrid .prog-card');
  let found = 0;
  cards.forEach(card => {
    const searchable = (card.dataset.search + ' ' + card.querySelector('h3').textContent + ' ' + card.querySelector('p').textContent).toLowerCase();
    const matches = !q || searchable.includes(q);
    card.classList.toggle('hidden', !matches);
    if (matches) found++;
  });
  if (q && found === 0) showToast(`No programs found for "${q}". Try another keyword.`);
}
window.filterCourses = filterCourses;

document.getElementById('courseSearch')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') filterCourses();
});

// ---- FAQ ACCORDION ----
function toggleFaq(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}
window.toggleFaq = toggleFaq;

// ---- STUDENT PORTAL MODAL ----
function openPortal() {
  document.getElementById('portalModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closePortal() {
  document.getElementById('portalModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('portalModal').addEventListener('click', function(e) {
  if (e.target === this) closePortal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePortal(); });
window.openPortal = openPortal;
window.closePortal = closePortal;

function handlePortalLogin(e) {
  e.preventDefault();
  closePortal();
  showToast('✅ Welcome back! Redirecting to your portal...');
}
window.handlePortalLogin = handlePortalLogin;

// ---- CONTACT FORM ----
function handleContact(e) {
  e.preventDefault();
  showToast('✉️ Message sent! We\'ll respond within 24 hours.');
  e.target.reset();
}
window.handleContact = handleContact;

// ---- NEWSLETTER ----
function handleNewsletter(e) {
  e.preventDefault();
  showToast('📬 Subscribed! Welcome to the Ashford community.');
  e.target.reset();
}
window.handleNewsletter = handleNewsletter;

// ---- TOAST ----
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ---- HERO PARALLAX ----
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-img');
  if (!hero) return;
  hero.style.transform = `translateY(${window.scrollY * 0.25}px) scale(1.05)`;
});

// ---- SET MIN DATE ON DATE INPUTS ----
document.querySelectorAll('input[type="date"]').forEach(d => {
  d.setAttribute('min', new Date().toISOString().split('T')[0]);
});
