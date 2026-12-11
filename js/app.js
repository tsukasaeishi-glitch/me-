/* ==========================================================================
   CWKBGUNG.CV — Interactive Gallery Motion, Lightbox & Guestbook Logic
   ========================================================================== */

(function () {
  'use strict';

  const ARTWORKS = [
    {
      id: 'nocturne-in-gold',
      catalog: 'CAT. 01',
      year: '2026',
      title: 'Nocturne in Gold',
      medium: 'Interactive Web Experience • GSAP & WebGL',
      image: 'assets/art-01.webp',
      alt: 'Nocturne in Gold — Eksplorasi Web Interaktif dan Astrolab Digital',
      role: 'Creative Direction, Visual Design, Front-End Engineering',
      stack: 'HTML5, CSS3, GSAP, Custom Shaders',
      link: 'https://github.com/tsukasaeishi-glitch',
      story:
        'Terinspirasi oleh instrumen astronomi abad ke-17 dan ketenangan ruang pameran malam hari. Nocturne in Gold memadukan cincin astrolab emas yang berotasi halus dengan refleksi air obsidian, mengajak pengunjung merasakan presisi waktu dan gravitasi visual langsung di peramban.'
    },
    {
      id: 'the-silent-architect',
      catalog: 'CAT. 02',
      year: '2025',
      title: 'The Silent Architect',
      medium: 'Design System • Spatial Interface',
      image: 'assets/art-02.webp',
      alt: 'The Silent Architect — Sistem Desain Monumen dan Arsitektur UI',
      role: 'UI Architecture, Typography Direction, Prototyping',
      stack: 'Design Tokens, CSS Grid, Fluid Typography',
      link: 'https://github.com/tsukasaeishi-glitch',
      story:
        'Eksplorasi ruang negatif dan skala monumental dalam desain antarmuka modern. Mengambil pelajaran dari rotunda batu gelap dan seberkas cahaya langit-langit, proyek ini membangun tata letak editorial yang membiarkan tipografi dan keheningan berbicara sebelum satu tombol pun ditekan.'
    },
    {
      id: 'echoes-of-velvet',
      catalog: 'CAT. 03',
      year: '2025',
      title: 'Echoes of Velvet',
      medium: 'Generative Art • Canvas 2D',
      image: 'assets/art-03.webp',
      alt: 'Echoes of Velvet — Visualisasi Generatif dan Eksperimen Audio-Visual',
      role: 'Generative Artist, Creative Coder',
      stack: 'Vanilla JavaScript, Canvas 2D, Web Audio API',
      link: 'https://github.com/tsukasaeishi-glitch',
      story:
        'Apa jadinya jika alunan musik ambient diterjemahkan menjadi sapuan daun emas di atas kanvas beludru hitam? Echoes of Velvet merangkai partikel medan aliran (flow-field) yang merespons dinamika frekuensi rendah, menghasilkan jejak cahaya hangat yang tidak pernah terulang dua kali.'
    },
    {
      id: 'solstice-apparatus',
      catalog: 'CAT. 04',
      year: '2024',
      title: 'Solstice Apparatus',
      medium: 'Creative Direction • Micro-Interactions',
      image: 'assets/art-04.webp',
      alt: 'Solstice Apparatus — Eksperimen Micro-Interaction dan Cahaya Optik',
      role: 'Lead Designer & Front-End Developer',
      stack: 'CSS 3D Transforms, GSAP ScrollTrigger, SVG Optics',
      link: 'https://github.com/tsukasaeishi-glitch',
      story:
        'Studi mendalam tentang bagaimana cahaya optik dan lensa kuningan klasik dapat dihidupkan sebagai bahasa interaksi mikro. Setiap pergeseran kursor membiaskan kilau sampanye di sudut bingkai, menciptakan sensasi menyentuh kaca pameran museum secara fisik.'
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchLike = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. Cursor Spotlight & Multi-Layer Hero Mouse Parallax
     ------------------------------------------------------------------------ */
  function initSpotlightAndParallax() {
    const rootStyle = document.documentElement.style;
    const hero = document.getElementById('entrance');
    const heroLayers = document.querySelectorAll('.hero-layer[data-depth]');

    if (prefersReducedMotion || isTouchLike) {
      rootStyle.setProperty('--spotlight-x', '50vw');
      rootStyle.setProperty('--spotlight-y', '38vh');
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;

    let normTargetX = 0;
    let normTargetY = 0;
    let normCurrentX = 0;
    let normCurrentY = 0;

    window.addEventListener(
      'pointermove',
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        normTargetX = (event.clientX / window.innerWidth - 0.5) * 2;
        normTargetY = (event.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    function tick() {
      currentX += (targetX - currentX) * 0.11;
      currentY += (targetY - currentY) * 0.11;
      normCurrentX += (normTargetX - normCurrentX) * 0.08;
      normCurrentY += (normTargetY - normCurrentY) * 0.08;

      rootStyle.setProperty('--spotlight-x', `${currentX.toFixed(1)}px`);
      rootStyle.setProperty('--spotlight-y', `${currentY.toFixed(1)}px`);

      if (hero && window.scrollY < hero.offsetHeight * 1.15) {
        heroLayers.forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth || '0');
          const moveX = -normCurrentX * depth * 420;
          const moveY = -normCurrentY * depth * 320;
          layer.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
        });
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     2. GSAP Ambient Floating, ScrollTrigger & Mobile Scroll Parallax
     ------------------------------------------------------------------------ */
  function initGSAPMotion() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined') {
      return;
    }

    const { gsap } = window;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Subtle entrance for Hero elements (starts fast so 3-sec impression is immediate)
    gsap.from('.hero-kicker, .hero-display-title, .hero-tagline, .hero-subnote', {
      y: 18,
      opacity: 0,
      duration: 0.9,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Ambient floating animation for the 4 Hero gold frames
    const floatingFrames = document.querySelectorAll('.floating-frame');
    floatingFrames.forEach((frame, idx) => {
      const baseSpeed = parseFloat(frame.dataset.floatSpeed || '4.5');
      const yShift = idx % 2 === 0 ? -12 : 12;
      const rotShift = idx % 2 === 0 ? 1.8 : -1.8;

      gsap.to(frame, {
        y: `+=${yShift}`,
        rotation: `+=${rotShift}`,
        duration: baseSpeed,
        delay: idx * 0.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    if (typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    // Mobile / Touch scroll-based parallax replacing mouse parallax
    if (isTouchLike || window.innerWidth <= 820) {
      gsap.to('.hero-layer--frames', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: '#entrance',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.hero-layer--foreground', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#entrance',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // Exhibition staggered reveal & subtle vertical depth
    gsap.utils.toArray('.gallery-piece').forEach((piece) => {
      gsap.from(piece, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: piece,
          start: 'top 86%',
          once: true
        }
      });
    });

    if (window.innerWidth > 820) {
      gsap.utils.toArray('.gallery-piece--staggered').forEach((piece) => {
        gsap.fromTo(
          piece,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: piece,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });
    }

    // Curator Catalog Card reveal
    gsap.from('.catalog-card', {
      y: 32,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.catalog-card',
        start: 'top 85%',
        once: true
      }
    });

    // Guestbook Invitation Card reveal
    gsap.from('.invitation-card', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.invitation-card',
        start: 'top 88%',
        once: true
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Lightbox / Modal Detail Karya
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const modal = document.getElementById('artworkLightbox');
    const dialog = modal ? modal.querySelector('.lightbox-dialog') : null;
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    const elImage = document.getElementById('lightboxImage');
    const elCatalog = document.getElementById('lightboxCatalog');
    const elYear = document.getElementById('lightboxYear');
    const elTitle = document.getElementById('lightboxTitle');
    const elMedium = document.getElementById('lightboxMedium');
    const elStory = document.getElementById('lightboxStory');
    const elRole = document.getElementById('lightboxRole');
    const elStack = document.getElementById('lightboxStack');
    const elLink = document.getElementById('lightboxProjectLink');

    if (!modal || !dialog) return;

    let activeIndex = 0;
    let lastTriggerEl = null;

    function renderArtwork(index) {
      const normalizedIndex = (index + ARTWORKS.length) % ARTWORKS.length;
      activeIndex = normalizedIndex;
      const work = ARTWORKS[normalizedIndex];

      elImage.src = work.image;
      elImage.alt = work.alt;
      elCatalog.textContent = work.catalog;
      elYear.textContent = work.year;
      elTitle.textContent = work.title;
      elMedium.textContent = work.medium;
      elStory.textContent = work.story;
      elRole.textContent = work.role;
      elStack.textContent = work.stack;
      elLink.href = work.link;
    }

    function openLightbox(workId, triggerEl) {
      const idx = ARTWORKS.findIndex((item) => item.id === workId);
      renderArtwork(idx >= 0 ? idx : 0);
      lastTriggerEl = triggerEl || document.activeElement;

      modal.hidden = false;
      document.body.classList.add('lightbox-open');

      if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
        window.gsap.fromTo(
          dialog,
          { scale: 0.92, opacity: 0, y: 16 },
          { scale: 1, opacity: 1, y: 0, duration: 0.38, ease: 'power3.out' }
        );
      }

      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('lightbox-open');

      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    // Bind triggers from Hero floating frames & Exhibition gallery cards
    document.querySelectorAll('[data-open-lightbox], .floating-frame[data-work-id]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const workId = trigger.dataset.openLightbox || trigger.dataset.workId;
        openLightbox(workId, trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    modal.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => renderArtwork(activeIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => renderArtwork(activeIndex + 1));
    }

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderArtwork(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderArtwork(activeIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. One-Click Copy Email ("Email disalin!")
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const feedback = document.getElementById('copyFeedback');
    const toast = document.getElementById('museumToast');
    const toastMsg = document.getElementById('toastMessage');

    if (!copyBtn) return;

    const btnLabel = copyBtn.querySelector('.btn-label');
    const originalLabel = btnLabel ? btnLabel.textContent : 'Salin Email';
    let hideTimer = null;

    function showCopiedState() {
      copyBtn.classList.add('is-copied');
      if (btnLabel) btnLabel.textContent = 'Email disalin!';
      if (feedback) feedback.textContent = 'Email disalin! Siap ditempel ke aplikasi pesan Anda.';
      if (toast && toastMsg) {
        toastMsg.textContent = 'Email disalin!';
        toast.classList.add('is-visible');
        toast.setAttribute('aria-hidden', 'false');
      }

      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (btnLabel) btnLabel.textContent = originalLabel;
        if (feedback) feedback.textContent = '';
        if (toast) {
          toast.classList.remove('is-visible');
          toast.setAttribute('aria-hidden', 'true');
        }
      }, 2600);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showCopiedState();
      } catch (_err) {
        if (feedback) feedback.textContent = `Silakan salin manual: ${text}`;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'hello@cwkbgung.cv';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(showCopiedState)
          .catch(() => fallbackCopy(email));
      } else {
        fallbackCopy(email);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Subtle Ambient Dust Motes in Gallery Light
     ------------------------------------------------------------------------ */
  function initAmbientDust() {
    const canvas = document.getElementById('ambientDust');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    const particleCount = window.innerWidth < 768 ? 14 : 26;

    const motes = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00022,
      alpha: 0.14 + Math.random() * 0.35
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;

        if (m.y < -0.02) m.y = 1.02;
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;

        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${m.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    });

    rafId = window.requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     Initialize Gallery
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initSpotlightAndParallax();
    initGSAPMotion();
    initLightbox();
    initCopyEmail();
    initAmbientDust();
  });
})();
