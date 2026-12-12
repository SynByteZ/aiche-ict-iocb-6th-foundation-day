/* ==========================================================================
   Ceremonial Ambient Music (Web Audio API — Zero External Audio Dependencies)
   Warm, serene royal string/harp progression that starts only on interaction.
   ========================================================================== */

(function () {
  class CeremonialAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.isPlaying = false;
      this.isMuted = false;
      this.loopTimer = null;
      this.chordIndex = 0;

      // D Major 9 -> B Minor 7 -> G Major 7 -> A6sus4 (warm, uplifting, dignified)
      this.chords = [
        [293.66, 440.0, 554.37, 659.25], // Dmaj9
        [246.94, 369.99, 440.0, 587.33], // Bm7
        [196.0, 392.0, 493.88, 587.33],  // Gmaj7
        [220.0, 329.63, 440.0, 554.37]   // A6
      ];
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    start() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.isPlaying) return;

      this.isPlaying = true;
      const now = this.ctx.currentTime;
      const targetGain = this.isMuted ? 0.0001 : 0.14;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(targetGain, now + 1.8);

      this.playCycle();
      this.loopTimer = setInterval(() => this.playCycle(), 4800);
    }

    playCycle() {
      if (!this.ctx || !this.isPlaying || this.isMuted) return;
      const chord = this.chords[this.chordIndex % this.chords.length];
      this.chordIndex += 1;

      const now = this.ctx.currentTime;

      // Soft warm pad
      chord.slice(0, 3).forEach((freq) => {
        this.triggerPadNote(freq * 0.5, now, 4.6, 0.14);
      });

      // Gentle harp-like arpeggio
      chord.forEach((freq, idx) => {
        this.triggerHarpNote(freq, now + idx * 0.42, 2.8, 0.12);
      });
    }

    triggerPadNote(freq, startTime, duration, peakGain) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    }

    triggerHarpNote(freq, startTime, duration, peakGain) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    }

    toggleMute() {
      this.init();
      if (!this.ctx) return false;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isMuted = !this.isMuted;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(this.isMuted ? 0.0001 : 0.14, now + 0.35);

      return this.isMuted;
    }
  }

  window.CeremonialAudio = new CeremonialAudio();
})();
