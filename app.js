/* ═══════════════════════════════════════════════
   THE CHAMBER GROUP — App JS
   ═══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── LOADER ── */
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  if (fill) fill.style.width = '100%';
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) loader.classList.add('hidden');
      document.body.style.overflow = '';
      initAnimations();
    }, 1400);
  });
  document.body.style.overflow = 'hidden';

  /* ── CUSTOM CURSOR ── */
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let cx = 0, cy = 0, dx = 0, dy = 0;

  if (cursor && dot && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
    (function animCursor() {
      dx += (cx - dx) * 0.15;
      dy += (cy - dy) * 0.15;
      cursor.style.left = dx + 'px';
      cursor.style.top = dy + 'px';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      requestAnimationFrame(animCursor);
    })();

    document.querySelectorAll('a, button, .work-card, .client-item, .filter-btn, .magnetic').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.style.width = '60px'; cursor.style.height = '60px'; cursor.style.borderColor = 'rgba(10,10,10,.15)'; });
      el.addEventListener('mouseleave', () => { cursor.style.width = '40px'; cursor.style.height = '40px'; cursor.style.borderColor = 'rgba(10,10,10,.3)'; });
    });
  }

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 80);
    lastY = y;
  }, { passive: true });

  /* ── HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── SCROLL ANIMATIONS ── */
  function initAnimations() {
    const fadeEls = document.querySelectorAll('.js-fade-up');
    const lineEls = document.querySelectorAll('.js-split-line');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => obs.observe(el));
    lineEls.forEach(el => obs.observe(el));
  }

  /* ── HERO PARALLAX ── */
  const heroImg = document.getElementById('heroParallax');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.5) {
        heroImg.style.transform = 'scale(1.1) translateY(' + (y * 0.2) + 'px)';
      }
    }, { passive: true });
  }

  /* ── MAGNETIC BUTTONS ── */
  document.querySelectorAll('.magnetic').forEach(btn => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width / 2;
      const my = e.clientY - r.top - r.height / 2;
      btn.style.transform = 'translate(' + (mx * 0.25) + 'px,' + (my * 0.25) + 'px)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0,0)';
      btn.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1)';
    });
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'transform .15s ease-out';
    });
  });

  /* ── CLIENT FILTER ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const clientItems = document.querySelectorAll('.client-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      clientItems.forEach(item => {
        if (f === 'all' || item.dataset.cat === f) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ── CONTACT FORM ── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const origText = btn.textContent;
      btn.textContent = 'Message Sent ✓';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.textContent = origText;
        btn.style.pointerEvents = '';
        form.reset();
      }, 3000);
    });
  }

  /* ── NAV ACTIVE STATE ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 200;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.opacity = link.getAttribute('href') === '#' + current ? '1' : '';
    });
  }, { passive: true });

})();
