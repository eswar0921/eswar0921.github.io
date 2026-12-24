// Pure procedural Web Audio ambient drone — zero external MP3 dependencies, zero autoplay.
// Always requires an explicit user gesture to activate.

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private active = false;

  public isActive(): boolean {
    return this.active;
  }

  public start(): void {
    if (this.active || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 190;
      filter.Q.value = 1.4;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      const oscA = ctx.createOscillator();
      oscA.type = 'sine';
      oscA.frequency.value = 65.41; // C2

      const oscB = ctx.createOscillator();
      oscB.type = 'triangle';
      oscB.frequency.value = 98.0; // G2 subtle fifth

      const oscSub = ctx.createOscillator();
      oscSub.type = 'sine';
      oscSub.frequency.value = 49.0; // low atmospheric warmth

      const oscBGain = ctx.createGain();
      oscBGain.gain.value = 0.25;

      const subGain = ctx.createGain();
      subGain.gain.value = 0.35;

      // Gentle slow harmonic filter drift
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 45;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      oscA.connect(filter);
      oscB.connect(oscBGain);
      oscBGain.connect(filter);
      oscSub.connect(subGain);
      subGain.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      oscA.start();
      oscB.start();
      oscSub.start();
      lfo.start();

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.oscA = oscA;
      this.oscB = oscB;
      this.oscSub = oscSub;
      this.lfo = lfo;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain?.gain.exponentialRampToValueAtTime(0.055, now + 1.4);
    this.active = true;
  }

  public stop(): void {
    if (!this.active || !this.ctx || !this.masterGain) {
      this.active = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    this.active = false;
  }

  public toggle(): boolean {
    if (this.active) {
      this.stop();
    } else {
      this.start();
    }
    return this.active;
  }

  public dispose(): void {
    try {
      this.oscA?.stop();
      this.oscB?.stop();
      this.oscSub?.stop();
      this.lfo?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.oscA = null;
    this.oscB = null;
    this.oscSub = null;
    this.lfo = null;
    this.active = false;
  }
}

export const ambientAudio = new AmbientAudioEngine();
