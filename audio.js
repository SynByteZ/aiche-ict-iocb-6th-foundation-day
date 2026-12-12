/* ==========================================================================
   Ceremonial Ambient Music & Soft Wax-Release Sound (Web Audio API)
   Gentle grand piano, soft strings, delicate harp & subtle wax seal chime.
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

      // Warm ceremonial progression (Dmaj9 -> Bm7 -> Gmaj7 -> A6)
      this.chords = [
        [293.66, 440.0, 554.37, 659.25],
        [246.94, 369.99, 440.0, 587.33],
        [196.0, 392.0, 493.88, 587.33],
        [220.0, 329.63, 440.0, 554.37]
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
      const targetGain = this.isMuted ? 0.0001 : 0.13;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(targetGain, now + 2.2);

      this.playCycle();
      this.loopTimer = setInterval(() => this.playCycle(), 4800);
    }

    playWaxRelease() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      // Soft tactile paper/wax release + delicate golden bell harmonic
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.8);
    }

    playCycle() {
      if (!this.ctx || !this.isPlaying || this.isMuted) return;
      const chord = this.chords[this.chordIndex % this.chords.length];
      this.chordIndex += 1;
      const now = this.ctx.currentTime;

      chord.slice(0, 3).forEach((freq) => {
        this.triggerPadNote(freq * 0.5, now, 4.6, 0.13);
      });

      chord.forEach((freq, idx) => {
        this.triggerHarpNote(freq, now + idx * 0.44, 2.9, 0.11);
      });
    }

    triggerPadNote(freq, startTime, duration, peakGain) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(850, startTime);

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
      this.masterGain.gain.exponentialRampToValueAtTime(this.isMuted ? 0.0001 : 0.13, now + 0.35);

      return this.isMuted;
    }
  }

  window.CeremonialAudio = new CeremonialAudio();
})();
