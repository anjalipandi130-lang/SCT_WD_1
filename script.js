/* ═══════════════════════════════════════
   LUMIÈRE — Makeup Landing Page JS
═══════════════════════════════════════ */

// ── 1. NAVBAR: scroll color change ──────────────────────
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightActiveSection();
});

// ── 2. HAMBURGER: mobile menu toggle ────────────────────
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// close mobile nav on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── 3. ACTIVE LINK: highlight current section ───────────
function highlightActiveSection() {
  const sections  = document.querySelectorAll('section[id]');
  const links     = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

// ── 4. NEWSLETTER FORM ──────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('emailInput');
  const btn   = e.target.querySelector('button');
  const note  = e.target.querySelector('.form-note');

  // swap to success state
  btn.textContent    = '✓ Subscribed!';
  btn.style.background = '#1aaf90';
  note.textContent   = `Welcome! Check ${input.value} for your 15% discount code.`;
  input.value        = '';
  input.disabled     = true;
  btn.disabled       = true;
}

// ── 5. SCROLL-REVEAL: fade cards in ─────────────────────
const revealTargets = document.querySelectorAll(
  '.feature-card, .product-card, .hero-content, .hero-visual'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  revealObserver.observe(el);
});

// stagger feature cards
document.querySelectorAll('.feature-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.product-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});