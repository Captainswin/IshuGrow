// ishuGrow v3 – Animations & Interactions
document.addEventListener('DOMContentLoaded', () => {

  // PAGE LOADER
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('done'), 1800);
  }

  // CUSTOM CURSOR
  const cur = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  if (cur && trail) {
    let tx = 0, ty = 0;
    document.addEventListener('mousemove', e => {
      cur.style.left = e.clientX + 'px';
      cur.style.top = e.clientY + 'px';
      setTimeout(() => {
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
      }, 80);
    });
    document.querySelectorAll('a,button,.card,.faq-q,.svc-item').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cur.style.width = '20px'; cur.style.height = '20px';
        trail.style.width = '50px'; trail.style.height = '50px';
      });
      el.addEventListener('mouseleave', () => {
        cur.style.width = '12px'; cur.style.height = '12px';
        trail.style.width = '36px'; trail.style.height = '36px';
      });
    });
  }

  // NAVBAR SCROLL
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(13,27,42,0.97)';
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.background = 'rgba(13,27,42,0.85)';
      navbar.style.boxShadow = 'none';
    }
  }, {passive: true});

  // HAMBURGER
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mobMenu');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      ham.classList.remove('open'); mob.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  // HERO ENTRANCE
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  if (heroContent) setTimeout(() => heroContent.classList.add('animated'), 100);
  if (heroVisual) setTimeout(() => heroVisual.classList.add('show'), 200);

  // REVEAL ON SCROLL
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => ro.observe(el));

  // PROGRESS BARS
  const po = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.w + '%'; });
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.bar-wrap').forEach(el => po.observe(el));

  // ANIMATED COUNTERS
  function animCount(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isFloat = String(target).includes('.');
    let start = 0, startTime = null;
    const duration = 2200;
    function step(ts) {
      if (!startTime) startTime = ts;
      const prog = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      const val = target * eased;
      el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (prog < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-target]').forEach(animCount);
        co.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.hero-stats, .metric-row, .stat-nums').forEach(el => co.observe(el));

  // FAQ
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  // CONTACT FORM
  const cf = document.getElementById('contactForm');
  if (cf) {
    cf.addEventListener('submit', e => {
      e.preventDefault();
      const btn = cf.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '&#10003; Message Sent! We\'ll reach out shortly.';
      btn.style.background = 'linear-gradient(135deg,#25D366,#128C7E)';
      btn.disabled = true;
      setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; cf.reset(); }, 4000);
    });
  }

  // ACTIVE NAV
  const cur2 = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === cur2) a.classList.add('active');
  });

  // TILT EFFECT on cards
  document.querySelectorAll('.card, .testi-card, .price-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // PARALLAX on hero orbs
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('.hero-orb').forEach((orb, i) => {
      const speed = 0.1 + i * 0.05;
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, {passive: true});

  // NUMBER COUNTER on page load for hero stats
  document.querySelectorAll('.stat-val[data-target]').forEach(el => {
    setTimeout(() => animCount(el), 1200);
  });
});
