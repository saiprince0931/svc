// Shared JS for SVC Associates website

document.addEventListener('DOMContentLoaded', () => {

  // ── Active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // ── Navbar scroll shadow
  window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
  });

  // ── Mobile menu toggle
  window.toggleMenu = () => {
    document.getElementById('mobileNav').classList.toggle('open');
  };

  // ── Close mobile menu on outside click
  document.addEventListener('click', e => {
    const mn = document.getElementById('mobileNav');
    const hb = document.querySelector('.hamburger');
    if (mn && !mn.contains(e.target) && hb && !hb.contains(e.target)) {
      mn.classList.remove('open');
    }
  });

  // ── Scroll reveal
  const ro = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), e.target.dataset.delay || 0);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.delay = (i % 4) * 80;
    ro.observe(el);
  });

  // ── Counter animation
  document.querySelectorAll('.count-up').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target + suffix; clearInterval(timer); }
      else el.textContent = Math.floor(start) + suffix;
    }, 20);
  });
});
