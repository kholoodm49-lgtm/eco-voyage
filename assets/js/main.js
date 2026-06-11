/* ============================================================
   EcoVoyage — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Inject real images from base64 data ── */
  if (typeof ECO_IMAGES !== 'undefined') {
    const map = {
      '[data-img="solar"]':          ECO_IMAGES.solar,
      '[data-img="trans_eco"]':      ECO_IMAGES.trans_eco,
      '[data-img="transport"]':      ECO_IMAGES.transport,
      '[data-img="transport_foot"]': ECO_IMAGES.transport_foot,
      '[data-img="trees"]':          ECO_IMAGES.trees,
      '[data-img="waste"]':          ECO_IMAGES.waste,
      '[data-img="water_cons"]':     ECO_IMAGES.water_cons,
    };
    Object.entries(map).forEach(([sel, src]) => {
      document.querySelectorAll(sel).forEach(el => {
        if (el.tagName === 'IMG') el.src = src;
        else el.style.backgroundImage = `url('${src}')`;
      });
    });
  }

  /* ── Sticky header ── */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });

  /* ── Mobile nav ── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  const navCta    = document.querySelector('.nav-cta');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('mobile-open');
    navCta.classList.toggle('mobile-open');
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('mobile-open');
      navCta.classList.remove('mobile-open');
    });
  });

  /* ── Scroll to top ── */
  const scrollTopBtn = document.getElementById('scroll-top');
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Intersection Observer — fade-up animations ── */
  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    observer.observe(el);
  });

  /* ── Progress bars animation ── */
  const progressBars = document.querySelectorAll('.progress-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.dataset.width;
        entry.target.style.width = target;
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => {
    barObserver.observe(bar);
  });

  /* ── Contact form submit ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'var(--mint)';
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  /* ── Smooth active nav highlight ── */
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navAs.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--forest)' : '';
    });
  });

  /* ── Counter animation ── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }, 16);
  }

  const counterEls = document.querySelectorAll('[data-target]');
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counterEls.forEach(el => counterObs.observe(el));
});
