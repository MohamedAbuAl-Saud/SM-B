import { getCookie, setFunctionalCookie } from './assetCache';

const SOUND_COOKIE = 'sm_sound';
const SOUND_STORAGE = 'sm_sound_enabled';

let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let lastHoverTime = 0;
let listenersInstalled = false;

if (typeof window !== 'undefined') {
  const cookieVal = getCookie(SOUND_COOKIE);
  const storedVal = (() => {
    try {
      return localStorage.getItem(SOUND_STORAGE);
    } catch {
      return null;
    }
  })();
  const initial = cookieVal ?? storedVal;
  if (initial === '0') {
    soundEnabled = false;
  }
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function isCyberSoundEnabled(): boolean {
  return soundEnabled;
}

export function setCyberSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  setFunctionalCookie(SOUND_COOKIE, enabled ? '1' : '0', 365);
  try {
    localStorage.setItem(SOUND_STORAGE, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  if (enabled) {
    playCyberToggle();
  }
}

export function playCyberClick(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

export function playCyberHover(): void {
  const perfNow = performance.now();
  if (perfNow - lastHoverTime < 95) return;
  lastHoverTime = perfNow;

  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1080, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.018);

  gain.gain.setValueAtTime(0.016, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.02);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.022);
}

export function playCyberSuccess(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 783.99];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = now + i * 0.055;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  });
}

export function playCyberModalOpen(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(360, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);
}

export function playCyberModalClose(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.07);

  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.085);
}

export function playCyberToggle(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(720, now + 0.055);

  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

export function initGlobalCyberSounds(): () => void {
  if (typeof window === 'undefined' || listenersInstalled) return () => undefined;
  listenersInstalled = true;

  const unlockAudio = () => {
    getContext();
  };

  const handleDocumentClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const interactive = target.closest('button, a, [role="button"]');
    if (!interactive) return;
    if (interactive.getAttribute('data-sound') === 'custom') return;
    playCyberClick();
  };

  const handleDocumentOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const interactive = target.closest('button, a');
    if (!interactive) return;
    playCyberHover();
  };

  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });
  document.addEventListener('click', handleDocumentClick, true);
  document.addEventListener('mouseover', handleDocumentOver, { passive: true });

  return () => {
    listenersInstalled = false;
    window.removeEventListener('pointerdown', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
    document.removeEventListener('click', handleDocumentClick, true);
    document.removeEventListener('mouseover', handleDocumentOver);
  };
}
