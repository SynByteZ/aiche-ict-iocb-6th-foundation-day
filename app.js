/* ==========================================================================
   AIChE ICT-IOCB 6th Foundation Day — The Royal Invitation Experience
   GSAP 6-Scene Choreography, Zoom Viewer, Sharing & Personalization
   ========================================================================== */

(function () {
  const landingScreen = document.getElementById('landing-screen');
  const cardScreen = document.getElementById('card-screen');

  const nameForm = document.getElementById('name-form');
  const guestInput = document.getElementById('guest-name');
  const nameError = document.getElementById('name-error');

  const heroEnvelopeWrap = document.getElementById('hero-envelope-wrap');
  const heroEnvelope = document.getElementById('hero-envelope');
  const heroFlap = document.getElementById('hero-flap');
  const heroWaxSeal = document.getElementById('hero-wax-seal');
  const waxSealShine = document.getElementById('wax-seal-shine');
  const envelopeCardInsert = document.getElementById('envelope-card-insert');
  const bgSpotlight = document.getElementById('bg-spotlight');
  const skipBtn = document.getElementById('skip-animation-btn');

  const invitationCard = document.getElementById('invitation-card');
  const recipientNameDisplay = document.getElementById('recipient-name-display');
  const cardSalutation = document.getElementById('card-salutation');
  const anniversaryEmblem = document.getElementById('anniversary-emblem');
  const actionsBar = document.querySelector('.card-actions-bar');

  const audioToggle = document.getElementById('audio-toggle');
  const btnDownload = document.getElementById('btn-download');
  const btnViewFull = document.getElementById('btn-view-full');
  const btnShare = document.getElementById('btn-share');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const btnReplay = document.getElementById('btn-replay');
  const btnChangeName = document.getElementById('btn-change-name');

  const zoomModal = document.getElementById('zoom-modal');
  const zoomPreviewImg = document.getElementById('zoom-preview-img');
  const zoomLevelLabel = document.getElementById('zoom-level-label');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomCloseBtn = document.getElementById('zoom-close-btn');

  const shareModal = document.getElementById('share-modal');
  const shareModalClose = document.getElementById('share-modal-close');
  const shareWaLink = document.getElementById('share-wa-link');
  const shareEmailLink = document.getElementById('share-email-link');
  const shareLiLink = document.getElementById('share-li-link');
  const shareModalCopy = document.getElementById('share-modal-copy');
  const toastEl = document.getElementById('toast');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  let currentGuestName = '';
  let activeTimeline = null;
  let idleFloatTween = null;
  let toastTimer = null;
  let zoomScale = 1;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2800);
  }

  function getCleanShareUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function formatGuestName(raw) {
    // Preserve exact preferred spelling, capitalization, Unicode, hyphens & apostrophes
    return raw.trim().replace(/\s+/g, ' ');
  }

  function startIdleEnvelopeMotion() {
    if (prefersReducedMotion || !hasGsap) return;
    if (idleFloatTween) idleFloatTween.kill();

    idleFloatTween = window.gsap.to(heroEnvelope, {
      y: -7,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Occasional soft golden reflection across the wax seal
    window.gsap.fromTo(
      waxSealShine,
      { opacity: 0, x: -24 },
      { opacity: 0.75, x: 24, duration: 1.4, repeat: -1, repeatDelay: 4.2, ease: 'power1.inOut' }
    );
  }

  function resetLandingVisuals() {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    skipBtn.classList.add('hidden');

    if (hasGsap) {
      window.gsap.set('.landing-fade-item', { clearProps: 'all' });
      window.gsap.set([heroEnvelope, heroEnvelopeWrap, heroWaxSeal, heroFlap, envelopeCardInsert, bgSpotlight], {
        clearProps: 'all'
      });
    }
    startIdleEnvelopeMotion();
  }

  function switchScreen(target) {
    [landingScreen, cardScreen].forEach((s) => {
      s.classList.remove('active');
      s.setAttribute('aria-hidden', 'true');
    });
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  function completeRevealImmediately() {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    skipBtn.classList.add('hidden');
    switchScreen(cardScreen);

    if (hasGsap) {
      window.gsap.set([invitationCard, cardSalutation, recipientNameDisplay, anniversaryEmblem, actionsBar], {
        clearProps: 'all'
      });
    }
    if (window.CeremonialParticles) {
      window.CeremonialParticles.burst();
    }
  }

  function runCeremonialSequence(name) {
    currentGuestName = name;
    recipientNameDisplay.textContent = `${name},`;

    if (prefersReducedMotion || !hasGsap) {
      completeRevealImmediately();
      return;
    }

    if (idleFloatTween) {
      idleFloatTween.kill();
      idleFloatTween = null;
    }

    skipBtn.classList.remove('hidden');

    const tl = window.gsap.timeline({
      onComplete: () => {
        skipBtn.classList.add('hidden');
        activeTimeline = null;
      }
    });
    activeTimeline = tl;

    // Scene I (0.0 - 0.8s): Surrounding typography & form dissolve; envelope centres & warms
    tl.to('.landing-fade-item', {
      opacity: 0,
      y: -12,
      duration: 0.75,
      stagger: 0.05,
      ease: 'power2.inOut'
    }, 0)
    .to(heroEnvelope, {
      y: -16,
      scale: 1.08,
      duration: 0.8,
      ease: 'power2.out'
    }, 0)
    .to(bgSpotlight, {
      scale: 1.18,
      opacity: 1,
      duration: 0.85,
      ease: 'power1.out'
    }, 0)

    // Scene II (0.8 - 1.6s): Golden reflection, wax seal rotates, lifts & releases
    .fromTo(waxSealShine, { opacity: 0, x: -28 }, { opacity: 1, x: 28, duration: 0.55, ease: 'power1.inOut' }, 0.8)
    .call(() => {
      if (window.CeremonialAudio) window.CeremonialAudio.playWaxRelease();
    }, null, 0.95)
    .to(heroWaxSeal, {
      y: -16,
      rotation: 14,
      scale: 1.12,
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out'
    }, 0.95)

    // Scene III (1.6 - 2.6s): Envelope flap unfolds in 3D, revealing ivory floral lining
    .to(heroFlap, {
      rotationX: -180,
      duration: 0.95,
      ease: 'power2.inOut',
      onStart: () => {
        heroFlap.style.zIndex = '1';
      }
    }, 1.6)

    // Scene IV (2.6 - 4.0s): Ivory card insert rises; envelope glides down; main card enters
    .to(envelopeCardInsert, {
      y: -110,
      duration: 0.95,
      ease: 'power3.out',
      onStart: () => {
        envelopeCardInsert.style.zIndex = '6';
      }
    }, 2.55)
    .to(heroEnvelope, {
      y: 80,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.in'
    }, 3.25)
    .call(() => {
      switchScreen(cardScreen);
      window.gsap.set(invitationCard, { opacity: 0, y: 36, scale: 0.96 });
      window.gsap.set(recipientNameDisplay, { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 });
      window.gsap.set(actionsBar, { opacity: 0, y: 14 });
    }, null, 3.75)
    .to(invitationCard, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out'
    }, 3.8)

    // Scene V (4.0 - 5.0s): Calligraphic fountain-pen reveal of recipient's name
    .to(recipientNameDisplay, {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      duration: 1.05,
      ease: 'power2.inOut'
    }, 4.25)

    // Scene VI (5.0 - 6.0s): Anniversary emblem glow, restrained confetti & calm reading state
    .fromTo(
      anniversaryEmblem,
      { filter: 'drop-shadow(0 0 0px rgba(228,197,139,0))' },
      { filter: 'drop-shadow(0 0 14px rgba(228,197,139,0.55))', duration: 0.65, yoyo: true, repeat: 1 },
      5.0
    )
    .call(() => {
      if (window.CeremonialParticles) window.CeremonialParticles.burst();
    }, null, 5.1)
    .to(actionsBar, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: 'power2.out'
    }, 5.25);
  }

  // Form Submission
  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleaned = formatGuestName(guestInput.value);

    if (!cleaned) {
      nameError.textContent = 'Every invitation deserves a name. Kindly enter yours.';
      guestInput.focus();
      return;
    }

    nameError.textContent = '';

    if (window.CeremonialAudio) {
      window.CeremonialAudio.start();
      audioToggle.classList.remove('hidden');
    }

    runCeremonialSequence(cleaned);
  });

  guestInput.addEventListener('input', () => {
    if (nameError.textContent) nameError.textContent = '';
  });

  skipBtn.addEventListener('click', completeRevealImmediately);

  // Audio Toggle
  audioToggle.addEventListener('click', () => {
    if (!window.CeremonialAudio) return;
    const isMuted = window.CeremonialAudio.toggleMute();
    audioToggle.classList.toggle('is-muted', isMuted);
    audioToggle.setAttribute('aria-pressed', String(isMuted));
    showToast(isMuted ? 'Music muted' : 'Music playing');
  });

  // Replay Invitation
  btnReplay.addEventListener('click', () => {
    if (!currentGuestName) return;
    resetLandingVisuals();
    switchScreen(landingScreen);
    setTimeout(() => runCeremonialSequence(currentGuestName), 80);
  });

  // Change Name
  btnChangeName.addEventListener('click', () => {
    resetLandingVisuals();
    guestInput.value = '';
    switchScreen(landingScreen);
    setTimeout(() => guestInput.focus(), 140);
  });

  // Copy Clean Invitation Link
  async function copyInvitationLink() {
    const url = getCleanShareUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch (_) {
      const temp = document.createElement('input');
      temp.value = url;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showToast('Your invitation link has been copied.');
  }

  btnCopyLink.addEventListener('click', copyInvitationLink);
  shareModalCopy.addEventListener('click', () => {
    copyInvitationLink();
    shareModal.classList.add('hidden');
  });

  // Share Invitation (Exact Master Prompt Message)
  function getShareMessage(url) {
    return `Some moments become more meaningful when shared with extraordinary people.\n\nA special invitation from the AIChE ICT-IOCB Student Chapter awaits you.\n\n✨ Unveil your invitation here\n${url}`;
  }

  function openShareModal() {
    const url = getCleanShareUrl();
    const message = getShareMessage(url);
    const encodedMessage = encodeURIComponent(message);
    const encodedUrl = encodeURIComponent(url);

    shareWaLink.href = `https://wa.me/?text=${encodedMessage}`;
    shareEmailLink.href = `mailto:?subject=${encodeURIComponent('A Special Invitation Awaits You | AIChE ICT-IOCB')}&body=${encodedMessage}`;
    shareLiLink.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    shareModal.classList.remove('hidden');
  }

  btnShare.addEventListener('click', async () => {
    const url = getCleanShareUrl();
    const text = `Some moments become more meaningful when shared with extraordinary people.\n\nA special invitation from the AIChE ICT-IOCB Student Chapter awaits you.\n\n✨ Unveil your invitation here`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'A Special Invitation Awaits You | AIChE ICT-IOCB',
          text,
          url
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    openShareModal();
  });

  shareModalClose.addEventListener('click', () => shareModal.classList.add('hidden'));
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) shareModal.classList.add('hidden');
  });

  // Download Personalized Invitation (Minimum 2160px wide PNG)
  btnDownload.addEventListener('click', async () => {
    if (!currentGuestName || !window.CardExporter) return;
    btnDownload.disabled = true;
    const labelSpan = btnDownload.querySelector('span');
    const orig = labelSpan.textContent;
    labelSpan.textContent = 'Preparing…';
    try {
      await window.CardExporter.download(currentGuestName);
      showToast('High-resolution invitation downloaded.');
    } catch (_) {
      showToast('Could not generate image. Please try again.');
    } finally {
      btnDownload.disabled = false;
      labelSpan.textContent = orig;
    }
  });

  // Full-Screen Zoomable Invitation Viewer
  function applyZoom(nextScale) {
    zoomScale = Math.min(2.5, Math.max(0.75, nextScale));
    zoomPreviewImg.style.transform = `scale(${zoomScale})`;
    zoomLevelLabel.textContent = `${Math.round(zoomScale * 100)}%`;
  }

  async function openFullViewer() {
    if (!currentGuestName || !window.CardExporter) return;
    try {
      const dataUrl = await window.CardExporter.renderDataUrl(currentGuestName);
      zoomPreviewImg.src = dataUrl;
      applyZoom(1);
      zoomModal.classList.remove('hidden');
    } catch (_) {
      showToast('Could not open full-screen viewer.');
    }
  }

  btnViewFull.addEventListener('click', openFullViewer);
  invitationCard.addEventListener('click', openFullViewer);
  invitationCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openFullViewer();
    }
  });

  zoomInBtn.addEventListener('click', () => applyZoom(zoomScale + 0.25));
  zoomOutBtn.addEventListener('click', () => applyZoom(zoomScale - 0.25));
  zoomCloseBtn.addEventListener('click', () => zoomModal.classList.add('hidden'));
  zoomModal.addEventListener('click', (e) => {
    if (e.target === zoomModal || e.target.id === 'zoom-viewport') {
      zoomModal.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!zoomModal.classList.contains('hidden')) zoomModal.classList.add('hidden');
      if (!shareModal.classList.contains('hidden')) shareModal.classList.add('hidden');
    }
  });

  // Subtle Desktop Cursor Perspective on Envelope & Card Sheen
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      if (landingScreen.classList.contains('active') && !activeTimeline) {
        const rx = ((e.clientY / window.innerHeight) - 0.5) * -5;
        const ry = ((e.clientX / window.innerWidth) - 0.5) * 6;
        heroEnvelopeWrap.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });

    invitationCard.addEventListener('mousemove', (e) => {
      const rect = invitationCard.getBoundingClientRect();
      invitationCard.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      invitationCard.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  }

  startIdleEnvelopeMotion();
})();
