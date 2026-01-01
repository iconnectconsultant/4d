// script.js — Premium v3 (extra motion + 4D polish, mobile-safe)
(function () {
  const cfg = window.ICONNECT_CONFIG || {};
  const formUrl = cfg.DEMO_FORM_URL;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // CTAs
  document.querySelectorAll('[data-demo-cta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!formUrl || String(formUrl).includes('PASTE_YOUR_GOOGLE_FORM_LINK_HERE')) {
        alert('Please paste your Google Form link in config.js (DEMO_FORM_URL).');
        return;
      }
      window.open(formUrl, '_blank', 'noopener,noreferrer');
    });
  });

  // Downloads
  const syllabus = document.querySelector('[data-syllabus]');
  const cert = document.querySelector('[data-demo-cert]');
  if (syllabus && cfg.SYLLABUS_PDF_URL) syllabus.setAttribute('href', cfg.SYLLABUS_PDF_URL);
  if (cert && cfg.DEMO_CERT_PDF_URL) cert.setAttribute('href', cfg.DEMO_CERT_PDF_URL);

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-visible');
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));

  // 3D tilt (desktop only)
  const canTilt =
    window.matchMedia('(min-width: 880px)').matches &&
    !reduce;

  if (canTilt) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (ev) => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width;
        const y = (ev.clientY - r.top) / r.height;
        const rx = (y - 0.5) * -6;
        const ry = (x - 0.5) * 8;
        card.style.transform = `translateY(-2px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Luxury modal for certificate preview
  const modal = document.querySelector('[data-modal]');
  const modalImg = document.querySelector('[data-modal-img]');
  const openBtn = document.querySelector('[data-open-cert]');
  const closeBtn = document.querySelector('[data-close-modal]');
  const backdrop = document.querySelector('[data-modal-backdrop]');

  function openModal() {
    if (!modal || !modalImg) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn && closeBtn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openBtn && openBtn.focus();
  }

  if (modal && modalImg && cfg.DEMO_CERT_PDF_URL) {
    modalImg.src = cfg.DEMO_CERT_PDF_URL;
  }

  openBtn && openBtn.addEventListener('click', openModal);
  closeBtn && closeBtn.addEventListener('click', closeModal);
  backdrop && backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  // Ultra-premium UX motion
  const topbar = document.querySelector('.topbar');

  // Scroll progress bar
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);

  // Cursor glow (desktop only)
  let glow = null;
  const glowOn = window.matchMedia('(min-width: 880px)').matches && !reduce;
  if (glowOn) {
    glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let gx = mx;
    let gy = my;

    const follow = () => {
      gx += (mx - gx) * 0.14;
      gy += (my - gy) * 0.14;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);

    window.addEventListener(
      'mousemove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        glow.classList.add('is-on');
      },
      { passive: true }
    );

    window.addEventListener(
      'mouseout',
      () => {
        glow.classList.remove('is-on');
      },
      { passive: true }
    );
  }

  // Magnetic hover for buttons (desktop only)
  if (glowOn) {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width;
        const y = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.transform = `translate3d(${x * 6}px, ${y * 5}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Scroll handler (topbar depth + progress)
  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const sc = window.scrollY || document.documentElement.scrollTop || 0;
      if (topbar) topbar.classList.toggle('is-scrolled', sc > 8);

      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const pct = Math.min(1, Math.max(0, sc / max));
      progress.style.width = pct * 100 + '%';
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Safety guard
  document.documentElement.style.overflowX = 'hidden';
  document.body.style.overflowX = 'hidden';
})();
