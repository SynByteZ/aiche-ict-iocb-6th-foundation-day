/* ==========================================================================
   Ambient Gold Dust & Celebration Sparkles (Lightweight 2D Canvas)
   ========================================================================== */

(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.innerWidth < 600;
  const ambientCount = prefersReducedMotion ? 0 : (isSmallScreen ? 24 : 44);

  let width = 0;
  let height = 0;
  const ambientMotes = [];
  const bursts = [];

  const GOLD_PALETTE = ['#E6CFA0', '#C8A86B', '#F3E4C3', '#B8924C'];
  const CELEBRATION_PALETTE = ['#E6CFA0', '#C8A86B', '#1B6B40', '#FAF6EE', '#DFC48E'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createMote() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.28 + 0.08),
      alpha: Math.random() * 0.45 + 0.15,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)]
    };
  }

  function initAmbient() {
    ambientMotes.length = 0;
    for (let i = 0; i < ambientCount; i += 1) {
      ambientMotes.push(createMote());
    }
  }

  function triggerCelebrationBurst() {
    if (prefersReducedMotion) return;

    const originX = width * 0.5;
    const originY = height * 0.44;
    const count = isSmallScreen ? 48 : 80;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.2 + 2.0;
      const isConfetti = i % 3 === 0;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        gravity: isConfetti ? 0.09 : 0.055,
        drag: 0.982,
        size: isConfetti ? Math.random() * 5 + 4 : Math.random() * 2.5 + 1.4,
        isConfetti,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        decay: Math.random() * 0.008 + 0.007,
        color: CELEBRATION_PALETTE[Math.floor(Math.random() * CELEBRATION_PALETTE.length)]
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    // Ambient floating gold motes
    for (let i = 0; i < ambientMotes.length; i += 1) {
      const m = ambientMotes[i];
      m.x += m.vx;
      m.y += m.vy;
      m.phase += m.twinkleSpeed;

      if (m.y < -10) m.y = height + 10;
      if (m.x < -10) m.x = width + 10;
      if (m.x > width + 10) m.x = -10;

      const currentAlpha = m.alpha * (0.65 + 0.35 * Math.sin(m.phase));
      ctx.globalAlpha = currentAlpha;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Celebration sparkles & confetti
    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const p = bursts[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0.02) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.isConfetti) {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  resize();
  initAmbient();
  if (!prefersReducedMotion) {
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => {
    resize();
    initAmbient();
  });

  window.CeremonialParticles = {
    burst: triggerCelebrationBurst
  };
})();
