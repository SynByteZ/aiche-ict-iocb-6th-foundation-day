/* ==========================================================================
   AIChE ICT-IOCB 6th Foundation Day — Ceremonial Invitation Orchestrator
   ========================================================================== */

(function () {
  const landingScreen = document.getElementById('landing-screen');
  const openingScreen = document.getElementById('opening-screen');
  const cardScreen = document.getElementById('card-screen');

  const nameForm = document.getElementById('name-form');
  const guestInput = document.getElementById('guest-name');
  const nameError = document.getElementById('name-error');

  const ceremonyEnvelope = document.getElementById('ceremony-envelope');
  const ceremonyFlare = document.getElementById('ceremony-flare');
  const invitationCard = document.getElementById('invitation-card');
  const openingStatusText = document.getElementById('opening-status-text');
  const peekGuestName = document.getElementById('peek-guest-name');
  const recipientNameDisplay = document.getElementById('recipient-name-display');

  const audioToggle = document.getElementById('audio-toggle');
  const btnDownload = document.getElementById('btn-download');
  const btnShareWhatsapp = document.getElementById('btn-share-whatsapp');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const btnReplay = document.getElementById('btn-replay');
  const btnChangeName = document.getElementById('btn-change-name');

  const shareModal = document.getElementById('share-modal');
  const shareModalClose = document.getElementById('share-modal-close');
  const shareWaLink = document.getElementById('share-wa-link');
  const shareLiLink = document.getElementById('share-li-link');
  const shareXLink = document.getElementById('share-x-link');
  const shareModalCopy = document.getElementById('share-modal-copy');
  const toastEl = document.getElementById('toast');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentGuestName = '';
  let toastTimer = null;
  let ceremonyTimers = [];

  function clearCeremonyTimers() {
    ceremonyTimers.forEach((id) => clearTimeout(id));
    ceremonyTimers = [];
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2800);
  }

  function getCleanShareUrl() {
    // Always share the base URL without personal query parameters
    return `${window.location.origin}${window.location.pathname}`;
  }

  function formatGuestName(raw) {
    return raw.trim().replace(/\s+/g, ' ');
  }

  function switchScreen(target) {
    [landingScreen, openingScreen, cardScreen].forEach((screen) => {
      screen.classList.remove('active');
      screen.setAttribute('aria-hidden', 'true');
    });
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  function runOpeningCeremony(name) {
    clearCeremonyTimers();
    currentGuestName = name;
    peekGuestName.textContent = `Dear ${name}`;
    recipientNameDisplay.textContent = name;

    // Reset animation classes
    ceremonyEnvelope.classList.remove('step-unseal', 'step-open', 'step-rise');
    if (ceremonyFlare) ceremonyFlare.classList.remove('is-blooming');
    openingStatusText.textContent = 'Unsealing your personal invitation…';
    openingStatusText.style.opacity = '1';

    if (prefersReducedMotion) {
      switchScreen(cardScreen);
      return;
    }

    switchScreen(openingScreen);

    ceremonyTimers.push(setTimeout(() => {
      ceremonyEnvelope.classList.add('step-unseal');
      if (ceremonyFlare) ceremonyFlare.classList.add('is-blooming');
    }, 350));

    ceremonyTimers.push(setTimeout(() => {
      ceremonyEnvelope.classList.add('step-open');
      openingStatusText.textContent = `For ${name}…`;
    }, 900));

    ceremonyTimers.push(setTimeout(() => {
      ceremonyEnvelope.classList.add('step-rise');
      if (window.CeremonialParticles) {
        window.CeremonialParticles.burst();
      }
    }, 1550));

    ceremonyTimers.push(setTimeout(() => {
      openingStatusText.style.opacity = '0';
    }, 2350));

    ceremonyTimers.push(setTimeout(() => {
      switchScreen(cardScreen);
      // Re-trigger recipient name animation cleanly
      recipientNameDisplay.style.animation = 'none';
      void recipientNameDisplay.offsetWidth;
      recipientNameDisplay.style.animation = '';
    }, 2650));
  }

  // Form Submission
  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleaned = formatGuestName(guestInput.value);

    if (!cleaned) {
      nameError.textContent = 'Please enter your name to unveil your personal invitation.';
      guestInput.focus();
      return;
    }

    nameError.textContent = '';

    // Start soft ceremonial music only after user interaction
    if (window.CeremonialAudio) {
      window.CeremonialAudio.start();
      audioToggle.classList.remove('hidden');
    }

    runOpeningCeremony(cleaned);
  });

  guestInput.addEventListener('input', () => {
    if (nameError.textContent) {
      nameError.textContent = '';
    }
  });

  // Audio Toggle
  audioToggle.addEventListener('click', () => {
    if (!window.CeremonialAudio) return;
    const isMuted = window.CeremonialAudio.toggleMute();
    audioToggle.classList.toggle('is-muted', isMuted);
    audioToggle.setAttribute('aria-pressed', String(isMuted));
    showToast(isMuted ? 'Music muted' : 'Music playing');
  });

  // Replay Opening
  btnReplay.addEventListener('click', () => {
    if (!currentGuestName) return;
    runOpeningCeremony(currentGuestName);
  });

  // Return to Name Entry
  btnChangeName.addEventListener('click', () => {
    clearCeremonyTimers();
    guestInput.value = '';
    switchScreen(landingScreen);
    setTimeout(() => guestInput.focus(), 150);
  });

  // Copy Clean Invitation Link
  async function copyInvitationLink() {
    const url = getCleanShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast('Invitation link copied to clipboard');
    } catch (_) {
      const temp = document.createElement('input');
      temp.value = url;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast('Invitation link copied to clipboard');
    }
  }

  btnCopyLink.addEventListener('click', copyInvitationLink);
  shareModalCopy.addEventListener('click', () => {
    copyInvitationLink();
    shareModal.classList.add('hidden');
  });

  // Share Invitation (Native Web Share API -> WhatsApp / Platform Modal fallback)
  function openShareModal() {
    const url = getCleanShareUrl();
    const message = 'You are cordially invited to the 6th Foundation Day of the AIChE ICT-IOCB Student Chapter. Unveil your personal invitation here:';
    const encodedText = encodeURIComponent(`${message} ${url}`);
    const encodedUrl = encodeURIComponent(url);

    shareWaLink.href = `https://wa.me/?text=${encodedText}`;
    shareLiLink.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    shareXLink.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodedUrl}`;

    shareModal.classList.remove('hidden');
  }

  btnShareWhatsapp.addEventListener('click', async () => {
    const url = getCleanShareUrl();
    const shareData = {
      title: 'AIChE ICT-IOCB Student Chapter — 6th Foundation Day',
      text: 'A special invitation from the AIChE ICT-IOCB Student Chapter awaits you. Tap to unveil your personal invitation:',
      url
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    openShareModal();
  });

  shareModalClose.addEventListener('click', () => {
    shareModal.classList.add('hidden');
  });

  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      shareModal.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !shareModal.classList.contains('hidden')) {
      shareModal.classList.add('hidden');
    }
  });

  // High-Resolution Card Download
  btnDownload.addEventListener('click', async () => {
    if (!currentGuestName || !window.CardExporter) return;
    btnDownload.disabled = true;
    const labelSpan = btnDownload.querySelector('span');
    const originalLabel = labelSpan.textContent;
    labelSpan.textContent = 'Preparing…';

    try {
      await window.CardExporter.download(currentGuestName);
      showToast('High-resolution invitation downloaded');
    } catch (_) {
      showToast('Could not generate image. Please try again.');
    } finally {
      btnDownload.disabled = false;
      labelSpan.textContent = originalLabel;
    }
  });
  // Subtle desktop foil sheen & gentle tilt on invitation card
  if (invitationCard && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    invitationCard.addEventListener('mousemove', (e) => {
      const rect = invitationCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      invitationCard.style.setProperty('--mx', `${px}%`);
      invitationCard.style.setProperty('--my', `${py}%`);

      const tiltY = ((x / rect.width) - 0.5) * 3.2;
      const tiltX = (0.5 - (y / rect.height)) * 2.4;
      invitationCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    });

    invitationCard.addEventListener('mouseleave', () => {
      invitationCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }
})();
