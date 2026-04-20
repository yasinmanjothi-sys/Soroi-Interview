/* ── SCROLL ANIMATIONS ────────────────────────────── */

(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
})();

/* ── INSTAGRAM CAROUSEL ───────────────────────────── */

(function () {
  const track = document.querySelector('.ig-track');
  const dots = document.querySelectorAll('.ig-dot');
  const total = 10;
  let current = 0;
  let autoTimer = null;
  let isDragging = false;
  let startX = 0;
  let interacted = false;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }

  function pauseAuto() {
    clearInterval(autoTimer);
    interacted = true;
    setTimeout(() => {
      startAuto();
      interacted = false;
    }, 3000);
  }

  /* Dots */
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      pauseAuto();
    });
  });

  /* Chevrons */
  const prevBtn = document.querySelector('.chevron-btn.prev');
  const nextBtn = document.querySelector('.chevron-btn.next');
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); pauseAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); pauseAuto(); });

  /* Touch */
  const carousel = document.querySelector('.ig-carousel-area');
  if (carousel) {
    carousel.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? current + 1 : current - 1);
        pauseAuto();
      }
    });

    /* Mouse drag */
    carousel.addEventListener('mousedown', (e) => { isDragging = true; startX = e.clientX; });
    carousel.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diff = startX - e.clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? current + 1 : current - 1);
        pauseAuto();
      }
    });
    carousel.addEventListener('mouseleave', () => { isDragging = false; });
  }

  goTo(0);
  startAuto();
})();

/* ── LIGHTBOX ─────────────────────────────────────── */

(function () {
  const slides = [
    'images/slide-01.png', 'images/slide-02.png', 'images/slide-03.png',
    'images/slide-04.png', 'images/slide-05.png', 'images/slide-06.png',
    'images/slide-07.png', 'images/slide-08.png', 'images/slide-09.png',
    'images/slide-10.png'
  ];

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCounter = document.getElementById('lb-counter');
  let current = 0;

  function open(index) {
    current = index;
    lbImg.src = slides[current];
    lbCounter.textContent = `${current + 1} / ${slides.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function prev() {
    current = (current - 1 + slides.length) % slides.length;
    lbImg.src = slides[current];
    lbCounter.textContent = `${current + 1} / ${slides.length}`;
  }

  function next() {
    current = (current + 1) % slides.length;
    lbImg.src = slides[current];
    lbCounter.textContent = `${current + 1} / ${slides.length}`;
  }

  document.querySelectorAll('.grid-slide').forEach((el, i) => {
    el.addEventListener('click', () => open(i));
  });

  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', prev);
  document.getElementById('lb-next').addEventListener('click', next);

  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
})();

/* ── BROCHURE VIEWER ──────────────────────────────── */

(function () {
  const viewer = document.querySelector('.brochure-viewer');
  if (!viewer) return;

  const pages = viewer.querySelectorAll('.brochure-page');
  const status = document.getElementById('brochure-status');
  const prevBtn = document.getElementById('brochure-prev');
  const nextBtn = document.getElementById('brochure-next');
  let current = 0;

  function show(index) {
    pages.forEach((p, i) => p.classList.toggle('active', i === index));
    if (status) status.textContent = `Page ${index + 1} of ${pages.length}`;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { current = Math.max(0, current - 1); show(current); });
  if (nextBtn) nextBtn.addEventListener('click', () => { current = Math.min(pages.length - 1, current + 1); show(current); });

  show(0);
})();
