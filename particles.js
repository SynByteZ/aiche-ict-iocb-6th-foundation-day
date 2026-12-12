/* ==========================================================================
   Ambient Gold Dust, Starlight Sparkles & Celebration Confetti
   ========================================================================== */

(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.innerWidth < 600;
  const ambientCount = prefersReducedMotion ? 0 : (isSmallScreen ? 32 : 58);

  let width = 0;
  let height = 0;
  const ambientMotes = [];
  const bursts = [];

  const GOLD_PALETTE = ['#F3E4C3', '#E6CFA0', '#C8A86B', '#D9BC82'];
  const CELEBRATION_PALETTE = ['#F3E4C3', '#E6CFA0', '#C8A86B', '#1B6B40', '#2B8A55', '#FFFDF8'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createMote() {
    const isStar = Math.random() < 0.22;
    const isBokeh = !isStar && Math.random() < 0.16;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: isBokeh ? (Math.random() * 6 + 4) : (Math.random() * 1.9 + 0.7),
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(Math.random() * 0.26 + 0.06),
      alpha: isBokeh ? (Math.random() * 0.08 + 0.03) : (Math.random() * 0.5 + 0.18),
      twinkleSpeed: Math.random() * 0.025 + 0.01,
      phase: Math.random() * Math.PI * 2,
      isStar,
      isBokeh,
      color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)]
    };
  }

  function initAmbient() {
    ambientMotes.length = 0;
    for (let i = 0; i < ambientCount; i += 1) {
      ambientMotes.push(createMote());
    }
  }

  function drawFourPointStar(x, y, radius) {
    ctx.beginPath();
    const inner = radius * 0.28;
    for (let i = 0; i < 8; i += 1) {
      const angle = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? radius * 2.2 : inner;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function triggerCelebrationBurst() {
    if (prefersReducedMotion) return;

    const originX = width * 0.5;
    const originY = height * 0.44;
    const count = isSmallScreen ? 60 : 100;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.8 + 1.8;
      const kind = i % 4 === 0 ? 'confetti' : (i % 4 === 1 ? 'star' : 'spark');
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.8,
        gravity: kind === 'confetti' ? 0.085 : 0.05,
        drag: 0.982,
        size: kind === 'confetti' ? Math.random() * 5.5 + 4 : Math.random() * 2.6 + 1.4,
        kind,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        decay: Math.random() * 0.007 + 0.006,
        color: CELEBRATION_PALETTE[Math.floor(Math.random() * CELEBRATION_PALETTE.length)]
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < ambientMotes.length; i += 1) {
      const m = ambientMotes[i];
      m.x += m.vx;
      m.y += m.vy;
      m.phase += m.twinkleSpeed;

      if (m.y < -16) m.y = height + 16;
      if (m.x < -16) m.x = width + 16;
      if (m.x > width + 16) m.x = -16;

      const currentAlpha = m.alpha * (0.6 + 0.4 * Math.sin(m.phase));
      ctx.globalAlpha = currentAlpha;
      ctx.fillStyle = m.color;

      if (m.isStar) {
        drawFourPointStar(m.x, m.y, m.r);
      } else {
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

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

      if (p.kind === 'confetti') {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55);
      } else if (p.kind === 'star') {
        drawFourPointStar(0, 0, p.size);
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
