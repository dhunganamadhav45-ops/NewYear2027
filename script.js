/* ============================================================
   New Year Love Letter — Vibrant Pink Sparkles, Hearts & Clocks
   ============================================================ */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const stars = [];
  const hearts = [];
  const shootingStars = [];
  const sparks = [];

  // Crisp bright & vibrant pink/white/gold palette designed for light pink sky
  const starColors = ['#ffffff', '#ff4f9a', '#ff8ac0', '#f5a66e'];
  const fireworkColors = ['#ff2e86', '#ff64aa', '#ff9ec9', '#ffffff', '#f7a55e'];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initSky() {
    stars.length = 0;
    hearts.length = 0;

    const starCount = Math.min(95, Math.max(45, Math.floor((width * height) / 14500)));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.9,
        baseAlpha: Math.random() * 0.55 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        sparkle: Math.random() > 0.62,
      });
    }

    const heartCount = Math.min(22, Math.max(12, Math.floor(width / 72)));
    for (let i = 0; i < heartCount; i++) {
      hearts.push(createFloatingHeart(true));
    }
  }

  function createFloatingHeart(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 28,
      size: Math.random() * 11 + 6,
      speedY: Math.random() * 0.45 + 0.22,
      driftAmp: Math.random() * 0.65 + 0.22,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.34 + 0.16,
      color: Math.random() > 0.35 ? '#ff3f92' : '#ff7fb8',
    };
  }

  function drawFourPointStar(x, y, r, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r * 2.1);
    ctx.quadraticCurveTo(0, 0, r * 2.1, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 2.1);
    ctx.quadraticCurveTo(0, 0, -r * 2.1, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 2.1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
    ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.15, 0, size);
    ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.15, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
    ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnShootingStar() {
    if (shootingStars.length > 2) return;
    shootingStars.push({
      x: Math.random() * width * 0.8 + width * 0.1,
      y: Math.random() * height * 0.35,
      vx: -(Math.random() * 5.2 + 4.2),
      vy: Math.random() * 2.3 + 1.6,
      length: Math.random() * 80 + 60,
      life: 1,
    });
  }

  function launchFirework(originX, originY, heartBurst = false) {
    const count = heartBurst ? 44 : 36;
    const baseColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

    for (let i = 0; i < count; i++) {
      let vx;
      let vy;

      if (heartBurst) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        vx = hx * 0.2;
        vy = hy * 0.2;
      } else {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = Math.random() * 3.2 + 1.2;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }

      sparks.push({
        x: originX,
        y: originY,
        vx,
        vy,
        alpha: 1,
        decay: Math.random() * 0.011 + 0.01,
        size: Math.random() * 2.8 + 1.5,
        color: Math.random() > 0.35 ? baseColor : fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
      });
    }
  }

  function triggerRomanticBurst(count = 4) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = width * (0.2 + Math.random() * 0.6);
        const y = height * (0.18 + Math.random() * 0.34);
        launchFirework(x, y, i % 2 === 0);
      }, i * 260);
    }
  }

  let tick = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    tick += 1;

    // Twinkling stars & 4-point sparkles
    for (const s of stars) {
      const twinkle = prefersReduced ? 1 : 0.48 + 0.52 * Math.sin(tick * s.speed + s.phase);
      if (s.sparkle) {
        drawFourPointStar(s.x, s.y, s.r * (0.7 + twinkle * 0.35), s.color, s.baseAlpha * twinkle);
      } else {
        ctx.save();
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Floating vibrant pink hearts
    if (!prefersReduced) {
      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        h.y -= h.speedY;
        h.x += Math.sin(tick * 0.013 + h.phase) * h.driftAmp;
        drawHeart(h.x, h.y, h.size, h.color, h.alpha);
        if (h.y < -30) {
          hearts[i] = createFloatingHeart(false);
        }
      }

      // Occasional rose-gold shooting stars
      if (Math.random() < 0.0045) {
        spawnShootingStar();
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.018;

        if (st.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const grad = ctx.createLinearGradient(
          st.x,
          st.y,
          st.x - st.vx * (st.length / 7),
          st.y - st.vy * (st.length / 7)
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${st.life * 0.95})`);
        grad.addColorStop(0.5, `rgba(255, 79, 154, ${st.life * 0.55})`);
        grad.addColorStop(1, 'rgba(255, 79, 154, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * (st.length / 7), st.y - st.vy * (st.length / 7));
        ctx.stroke();
        ctx.restore();
      }

      // Sparkling fireworks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.028;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(animate);
    }
  }

  resize();
  initSky();
  animate();

  window.addEventListener('resize', () => {
    resize();
    initSky();
    if (prefersReduced) animate();
  });

  // Live Local Clocks: Nepal & Australia
  const clockNepal = document.getElementById('clock-nepal');
  const clockAustralia = document.getElementById('clock-australia');

  function updateClocks() {
    if (!clockNepal || !clockAustralia) return;
    try {
      const now = new Date();
      const fmtNepal = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      const fmtAustralia = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Australia/Sydney',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      clockNepal.textContent = fmtNepal.format(now);
      clockAustralia.textContent = fmtAustralia.format(now);
    } catch {
      clockNepal.textContent = 'Nepal';
      clockAustralia.textContent = 'Australia';
    }
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  // Scroll Reveal Observer
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Active Chapter Nav Dot
  const dots = document.querySelectorAll('.chapter-dot');
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            dots.forEach((dot) => {
              dot.classList.toggle('active', dot.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Gentle Wish Toast Helper
  const toast = document.getElementById('wish-toast');
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  // Interactive Buttons
  const heroSparkleBtn = document.getElementById('hero-sparkle-btn');
  if (heroSparkleBtn) {
    heroSparkleBtn.addEventListener('click', () => {
      triggerRomanticBurst(3);
      showToast('Wish sent across the sky for you, MissNepal. ✨');
    });
  }

  const celebrateBtn = document.getElementById('celebrate-btn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      triggerRomanticBurst(6);
      showToast('Happy New Year, MissNepal. I’ll always be happily waiting for you. ❤️');
    });
  }

  // Polaroid Memory Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDate = document.getElementById('lightbox-date');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = lightbox.querySelector('.lightbox-backdrop');

  let lastFocusedCard = null;
  function openLightbox(card) {
    lastFocusedCard = card;
    lightboxImg.src = card.dataset.img;
    lightboxImg.alt = card.querySelector('img')?.alt || card.dataset.title;
    lightboxTitle.textContent = card.dataset.title || '';
    lightboxDate.textContent = card.dataset.date || '';
    lightboxCaption.textContent = card.dataset.caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedCard) {
      lastFocusedCard.focus();
      lastFocusedCard = null;
    }
  }

  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
