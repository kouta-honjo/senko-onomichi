(() => {
  'use strict';

  /* ---------- sticky nav on scroll ---------- */
  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    if (window.scrollY > 80) nav.classList.add('is-solid');
    else nav.classList.remove('is-solid');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobileMenu');
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) return closeMenu();
    toggle.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    menu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  /* ---------- reveal on scroll ---------- */
  const revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- reservation form (mock) ---------- */
  const note = document.getElementById('formNote');

  const fmt = (d) => {
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return d;
    return dt.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const roomName = {
    senko:     '千光 Suite',
    ushio:     '潮 Suite',
    niwa:      '庭 Suite',
    tomoshibi: '灯 Room',
  };

  window.senko = {
    submit(ev) {
      ev.preventDefault();
      const form = ev.currentTarget;
      const data = Object.fromEntries(new FormData(form).entries());

      if (new Date(data.checkout) <= new Date(data.checkin)) {
        note.textContent = '※ チェックアウト日はチェックイン日より後にしてください。';
        note.style.color = '#f3c56a';
        return false;
      }

      note.textContent =
        `${data.name} 様、${fmt(data.checkin)} から ${fmt(data.checkout)} まで、` +
        `${roomName[data.room] || data.room}（${data.guests}名様）のご予約リクエストを承りました。` +
        `追って ${data.email} へご連絡いたします。`;
      note.style.color = '#c9a866';
      form.reset();
      return false;
    },
  };

  /* ---------- pre-fill today's date as min ---------- */
  const today = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const ci = document.getElementById('f-checkin');
  const co = document.getElementById('f-checkout');
  if (ci) ci.min = iso;
  if (co) co.min = iso;
  ci?.addEventListener('change', () => {
    if (co && ci.value) co.min = ci.value;
  });

  /* ---------- soft parallax for hero ---------- */
  const heroImg = document.querySelector('.hero-media img');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 600);
          heroImg.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1 + y * 0.00015})`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
})();
