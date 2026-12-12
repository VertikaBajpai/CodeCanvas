import type { SoundItem } from '../types/project';

export const DEFAULT_SOUNDS: SoundItem[] = [
  { id: 'snd-pop', name: 'Pop', category: 'effect', synthKey: 'pop' },
  { id: 'snd-jump', name: 'Jump', category: 'effect', synthKey: 'jump' },
  { id: 'snd-click', name: 'Click', category: 'effect', synthKey: 'click' },
  { id: 'snd-meow', name: 'Meow', category: 'animal', synthKey: 'meow' },
  { id: 'snd-bark', name: 'Bark', category: 'animal', synthKey: 'bark' },
  { id: 'snd-laser', name: 'Laser', category: 'effect', synthKey: 'laser' },
  { id: 'snd-music', name: 'Background Music', category: 'music', synthKey: 'music' },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private volume = 0.8;
  private activeNodes: Set<AudioNode> = new Set();
  private activeAudios: Set<HTMLAudioElement> = new Set();
  private musicInterval: number | null = null;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setVolume(volPercent: number) {
    this.volume = Math.max(0, Math.min(1, volPercent / 100));
    this.activeAudios.forEach((a) => {
      a.volume = this.volume;
    });
  }

  getVolumePercent(): number {
    return Math.round(this.volume * 100);
  }

  stopAll() {
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore already stopped
      }
    });
    this.activeNodes.clear();

    this.activeAudios.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
    this.activeAudios.clear();
  }

  async playSound(sound: SoundItem, waitUntilDone = false): Promise<void> {
    if (sound.dataUrl) {
      return new Promise((resolve) => {
        const audio = new Audio(sound.dataUrl);
        audio.volume = this.volume;
        this.activeAudios.add(audio);
        audio.onended = () => {
          this.activeAudios.delete(audio);
          resolve();
        };
        audio.onerror = () => {
          this.activeAudios.delete(audio);
          resolve();
        };
        audio.play().catch(() => resolve());
        if (!waitUntilDone) resolve();
      });
    }

    const duration = this.playSynth(sound.synthKey || 'pop');
    if (waitUntilDone) {
      await new Promise((r) => setTimeout(r, duration * 1000));
    }
  }

  private playSynth(key: NonNullable<SoundItem['synthKey']>): number {
    const ctx = this.getContext();
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.connect(ctx.destination);
    this.activeNodes.add(gain);

    if (key === 'pop') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.08);
      gain.gain.setValueAtTime(this.volume * 0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.12);
      this.activeNodes.add(osc);
      return 0.12;
    }

    if (key === 'jump') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.22);
      gain.gain.setValueAtTime(this.volume * 0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.25);
      this.activeNodes.add(osc);
      return 0.25;
    }

    if (key === 'click') {
      const osc = ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(this.volume * 0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.05);
      this.activeNodes.add(osc);
      return 0.05;
    }

    if (key === 'meow') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.linearRampToValueAtTime(760, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.42);
      gain.gain.setValueAtTime(this.volume * 0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.45);
      this.activeNodes.add(osc);
      return 0.45;
    }

    if (key === 'bark') {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.16);
      gain.gain.setValueAtTime(this.volume * 0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.18);
      this.activeNodes.add(osc);
      return 0.18;
    }

    if (key === 'laser') {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.22);
      gain.gain.setValueAtTime(this.volume * 0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.24);
      this.activeNodes.add(osc);
      return 0.24;
    }

    if (key === 'music') {
      const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.22);
        noteGain.gain.setValueAtTime(this.volume * 0.22, now + idx * 0.22);
        noteGain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.22 + 0.2);
        osc.connect(noteGain);
        noteGain.connect(ctx.destination);
        osc.start(now + idx * 0.22);
        osc.stop(now + idx * 0.22 + 0.21);
        this.activeNodes.add(osc);
      });
      return notes.length * 0.22;
    }

    return 0.2;
  }
}

export const soundEngine = new SoundEngine();
