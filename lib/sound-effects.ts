/**
 * Subtle procedural Web Audio API tactile sound synthesizer for StickerUI.
 * Synthesizes organic vinyl click-pops, adhesive peel swishes, sticker press
 * thumps, and precision finish detents with zero external audio assets.
 */

export const SOUND_STORAGE_KEY = 'stickerui:sound-enabled:v1';

let audioCtx: AudioContext | null = null;
let cachedNoiseBuffer: AudioBuffer | null = null;
let cachedEnabled: boolean | null = null;
let lastHoverPeelAt = 0;

function readEnabledFromStorage(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedEnabled === null) {
    cachedEnabled = readEnabledFromStorage();
  }
  return cachedEnabled;
}

export function syncSoundEnabledCache(enabled: boolean): void {
  cachedEnabled = enabled;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !isSoundEnabled()) return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Lazily builds a reusable 0.35s soft pink-weighted noise buffer for organic
 * vinyl peel swishes and subtle paper-press transients.
 */
function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.35);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.1848) * 0.14));
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

function jitter(base: number, pct = 0.035): number {
  return base * (1 + (Math.random() * 2 - 1) * pct);
}

/**
 * Crisp tactile click-pop — selecting a sticker, opening inspector, toggling UI.
 */
export function playClickPop(volume = 1): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const gainScale = Math.max(0.1, Math.min(1.3, volume));

    // Rounded vinyl pop pitch drop
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    const startFreq = jitter(620, 0.04);
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.38, now + 0.052);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.095 * gainScale, now + 0.005);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.058);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);

    // Whisper-short crisp tactile transient
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(jitter(2400, 0.06), now);
    filter.Q.setValueAtTime(2.2, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.045 * gainScale, now + 0.003);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.025);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Silky vinyl adhesive peel swish — lifting/dragging a sticker off its backing
 * or toggling interactive peel mode.
 */
export function playPeelSwish(intensity = 1): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const scale = Math.max(0.2, Math.min(1.25, intensity));

    // Bandpass-swept air noise (classic sticker lift swish)
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.8, now);
    filter.frequency.setValueAtTime(jitter(920, 0.05), now);
    filter.frequency.exponentialRampToValueAtTime(jitter(3500, 0.05), now + 0.075);
    filter.frequency.exponentialRampToValueAtTime(jitter(1650, 0.05), now + 0.125);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.11 * scale, now + 0.022);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.14);

    // Subtle rising vinyl flex overtone
    const flexOsc = ctx.createOscillator();
    const flexGain = ctx.createGain();
    flexOsc.type = 'triangle';
    flexOsc.frequency.setValueAtTime(jitter(290, 0.04), now);
    flexOsc.frequency.exponentialRampToValueAtTime(jitter(560, 0.04), now + 0.085);

    flexGain.gain.setValueAtTime(0.0001, now);
    flexGain.gain.linearRampToValueAtTime(0.026 * scale, now + 0.015);
    flexGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    flexOsc.connect(flexGain);
    flexGain.connect(ctx.destination);
    flexOsc.start(now);
    flexOsc.stop(now + 0.1);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Throttled, extra-gentle hover peel swish for sticker cards so sweeping a cursor
 * across a catalog feels silky and never spams overlapping audio.
 */
export function playHoverPeel(): void {
  if (!isSoundEnabled()) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverPeelAt < 190) return;
  lastHoverPeelAt = nowMs;
  playPeelSwish(0.38);
}

/**
 * Soft grounded vinyl press / stick thump — releasing a dragged sticker onto the
 * stage or placing a sticker on the Studio canvas.
 */
export function playStickerStick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // Warm tactile press body
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(jitter(235, 0.05), now);
    osc.frequency.exponentialRampToValueAtTime(jitter(92, 0.04), now + 0.058);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.11, now + 0.006);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);

    // Subtle paper contact crispness
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1600, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.032, now + 0.003);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.025);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Precision tactile detent tick — switching Flat Vinyl / Glossy / Prism Foil,
 * color swatches, tabs, or layer ordering.
 */
export function playFinishTick(variant: 'flat' | 'glossy' | 'foil' | 'neutral' = 'neutral'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const baseFreq =
      variant === 'flat'
        ? 680
        : variant === 'glossy'
          ? 880
          : variant === 'foil'
            ? 1020
            : 760;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = variant === 'foil' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(jitter(baseFreq, 0.025), now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.034);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.068, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.048);

    // Subtle prismatic harmonic shimmer for Prism Foil
    if (variant === 'foil') {
      const shimmer = ctx.createOscillator();
      const sGain = ctx.createGain();
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(jitter(1530, 0.02), now + 0.014);
      shimmer.frequency.exponentialRampToValueAtTime(1920, now + 0.085);

      sGain.gain.setValueAtTime(0.0001, now + 0.014);
      sGain.gain.linearRampToValueAtTime(0.036, now + 0.024);
      sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

      shimmer.connect(sGain);
      sGain.connect(ctx.destination);
      shimmer.start(now + 0.014);
      shimmer.stop(now + 0.105);
    }
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Light two-note confirmation pop — copying code, saving/bookmarking, exporting.
 */
export function playSuccessPop(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 783.99]; // C5 -> G5 soft fifth
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.048;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(jitter(freq, 0.015), t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, t + 0.065);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.062 : 0.072, t + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.105);
    });
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Gentle detach puff — deleting a sticker from Studio canvas or un-saving.
 */
export function playRemovePoof(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.0, now);
    filter.frequency.setValueAtTime(2100, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + 0.085);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.075, now + 0.01);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.092);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.1);

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.07);

    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(0.055, now + 0.006);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.078);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Feather-light spring-back cascade — resetting hero sticker layout or defaults.
 */
export function playResetCascade(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const freqs = [440, 554.37, 659.25];
    freqs.forEach((freq, idx) => {
      const t = now + idx * 0.036;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(jitter(freq, 0.02), t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.05, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.072);
    });
  } catch {
    // Ignore audio synthesis errors
  }
}
