// Comprehensive Web Audio & HTML5 Audio Engine for Background Music & Sound Effects

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.currentAudioEl = null;
    this.activeNodes = [];
    this.musicVolume = 0.6;
    this.sfxVolume = 0.8;
    this.currentTrackId = null;
    this.isPlayingMusic = false;
    this.proceduralInterval = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        this.musicGain.gain.setValueAtTime(this.musicVolume, this.ctx.currentTime);
        this.sfxGain.gain.setValueAtTime(this.sfxVolume, this.ctx.currentTime);

        this.musicGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMusicVolume(val) {
    this.musicVolume = val;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.05);
    }
    if (this.currentAudioEl) {
      this.currentAudioEl.volume = val;
    }
  }

  setSfxVolume(val) {
    this.sfxVolume = val;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.05);
    }
  }

  stopMusic() {
    this.isPlayingMusic = false;
    // Stop HTML5 audio stream if playing
    if (this.currentAudioEl) {
      this.currentAudioEl.pause();
      this.currentAudioEl.currentTime = 0;
      this.currentAudioEl = null;
    }

    // Clear procedural Web Audio nodes
    this.activeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {
        // ignore
      }
    });
    this.activeNodes = [];

    if (this.proceduralInterval) {
      clearInterval(this.proceduralInterval);
      this.proceduralInterval = null;
    }
  }

  playTrack(track) {
    this.initContext();
    this.stopMusic();
    if (!track) return;

    this.currentTrackId = track.id;
    this.isPlayingMusic = true;

    if (track.type === 'stream') {
      this.playStreamAudio(track.url, track.fallbackUrl);
    } else if (track.type === 'procedural') {
      this.startProceduralGen(track.genType);
    }
  }

  playStreamAudio(url, fallbackUrl) {
    const audio = new Audio();
    audio.src = url;
    audio.loop = true;
    audio.volume = this.musicVolume;
    audio.crossOrigin = 'anonymous';

    audio.play().catch(err => {
      console.warn('Primary stream playback failed, trying fallback:', err);
      if (fallbackUrl) {
        audio.src = fallbackUrl;
        audio.play().catch(e => console.error('Audio playback error:', e));
      }
    });

    this.currentAudioEl = audio;
  }

  startProceduralGen(genType) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    if (genType === 'rain') {
      // Create Pink Noise Rain Generator using Web Audio Buffer
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, now);

      whiteNoise.connect(filter);
      filter.connect(this.musicGain);
      whiteNoise.start();

      this.activeNodes.push(whiteNoise);
    } else if (genType === 'zen') {
      // Zen Singing Bowl Harmonics (432Hz + 864Hz + LFO Tremolo)
      const freqs = [216, 432, 648, 864];
      freqs.forEach(freq => {
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gainNode.gain.setValueAtTime(0.08 / freqs.length, now);

        osc.connect(gainNode);
        gainNode.connect(this.musicGain);

        osc.start();
        this.activeNodes.push(osc);
      });
    } else if (genType === 'cosmic') {
      // Cosmic Ambient Synth Pad
      const chords = [130.81, 164.81, 196.00, 246.94]; // C major 7
      chords.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gainNode = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400 + idx * 50, now);

        gainNode.gain.setValueAtTime(0.05, now);

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.musicGain);

        osc.start();
        this.activeNodes.push(osc);
      });
    } else if (genType === 'binaural') {
      // 432Hz & 442Hz binaural beat (10Hz Alpha wave difference)
      const oscL = this.ctx.createOscillator();
      const oscR = this.ctx.createOscillator();
      const merger = this.ctx.createChannelMerger(2);

      oscL.frequency.setValueAtTime(216, now); // Left 216Hz
      oscR.frequency.setValueAtTime(226, now); // Right 226Hz (10Hz Alpha difference)

      oscL.connect(merger, 0, 0);
      oscR.connect(merger, 0, 1);

      merger.connect(this.musicGain);

      oscL.start();
      oscR.start();

      this.activeNodes.push(oscL, oscR);
    } else if (genType === 'lofi') {
      // Lo-Fi Synth Chord sequence simulation
      const chordList = [
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [146.83, 174.61, 220.00, 261.63], // Dm7
        [130.81, 164.81, 196.00, 246.94]  // Cmaj7
      ];
      let step = 0;

      const playChord = () => {
        if (!this.isPlayingMusic || !this.ctx) return;
        const currentChord = chordList[step % chordList.length];
        step++;

        currentChord.forEach(f => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, this.ctx.currentTime);

          gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 3.8);

          osc.connect(gain);
          gain.connect(this.musicGain);

          osc.start();
          osc.stop(this.ctx.currentTime + 4.0);
        });
      };

      playChord();
      this.proceduralInterval = setInterval(playChord, 4000);
    }
  }

  // Warning Sound (played near time-up)
  playWarningBeep() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now); // A5 note
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.15);

    gain.gain.setValueAtTime(0.15 * this.sfxVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  // Time's Up Alarm (Zen Gong / Digital Chime)
  playAlarm() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Elegant Gong & Chime triad
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0, now + idx * 0.12);
      gain.gain.linearRampToValueAtTime(0.3 * this.sfxVolume, now + idx * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 3.0);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 3.0);
    });
  }
}

export const audioEngine = new AudioEngine();
