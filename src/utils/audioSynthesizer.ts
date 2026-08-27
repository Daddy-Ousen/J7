'use client';

/**
 * Web Audio API Ambient Stadium Atmosphere Synthesizer
 * Generates an ethereal, warm, low-frequency stadium rumble and harmonic pad
 * with ZERO external audio asset overhead. 100% client-synthesized.
 */
class AtmosphereAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private oscHarmonic: OscillatorNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }

  public start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 2.5);
      this.masterGain.connect(this.ctx.destination);

      // 1. Deep Sub Bass Drone (55Hz - A1 Note)
      this.oscSub = this.ctx.createOscillator();
      this.oscSub.type = 'sine';
      this.oscSub.frequency.setValueAtTime(55, this.ctx.currentTime);

      const subFilter = this.ctx.createBiquadFilter();
      subFilter.type = 'lowpass';
      subFilter.frequency.setValueAtTime(110, this.ctx.currentTime);

      this.oscSub.connect(subFilter);
      subFilter.connect(this.masterGain);
      this.oscSub.start();

      // 2. Harmonic Ethereal Pad (110Hz + 165Hz)
      this.oscHarmonic = this.ctx.createOscillator();
      this.oscHarmonic.type = 'triangle';
      this.oscHarmonic.frequency.setValueAtTime(110, this.ctx.currentTime);

      const harmonicFilter = this.ctx.createBiquadFilter();
      harmonicFilter.type = 'bandpass';
      harmonicFilter.frequency.setValueAtTime(220, this.ctx.currentTime);
      harmonicFilter.Q.setValueAtTime(2, this.ctx.currentTime);

      this.oscHarmonic.connect(harmonicFilter);
      harmonicFilter.connect(this.masterGain);
      this.oscHarmonic.start();

      // 3. Filtered Pink Noise for Stadium Air Texture
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.04;
      }

      this.noiseNode = this.ctx.createBufferSource();
      this.noiseNode.buffer = noiseBuffer;
      this.noiseNode.loop = true;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(450, this.ctx.currentTime);

      this.noiseNode.connect(noiseFilter);
      noiseFilter.connect(this.masterGain);
      this.noiseNode.start();

      this.isPlaying = true;
    } catch (err) {
      console.warn('Web Audio synthesis not allowed or supported:', err);
    }
  }

  public stop() {
    if (!this.ctx || !this.masterGain) return;
    try {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);

      setTimeout(() => {
        this.oscSub?.stop();
        this.oscHarmonic?.stop();
        this.noiseNode?.stop();
        this.ctx?.close();
        this.isPlaying = false;
      }, 1300);
    } catch (err) {
      console.warn('Error stopping audio:', err);
      this.isPlaying = false;
    }
  }
}

export const audioEngine = typeof window !== 'undefined' ? new AtmosphereAudioEngine() : null;
