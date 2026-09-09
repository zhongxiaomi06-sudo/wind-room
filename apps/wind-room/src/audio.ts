import type { ChimeId, Voice } from './chimes';
import { CHIMES } from './chimes';
import { gestureNote, makeWindPhrase, toStrudelCode } from './composition';

const MUTE_KEY = 'wind-room.muted';
let strudelReady: Promise<typeof import('@strudel/web')> | null = null;
let context: AudioContext | null = null;
let phraseTimer: number | undefined;

export function initialMuted(): boolean {
  return globalThis.localStorage?.getItem(MUTE_KEY) === 'yes';
}

export function persistMuted(muted: boolean) {
  globalThis.localStorage?.setItem(MUTE_KEY, muted ? 'yes' : 'no');
  if (muted) stopAll();
}

async function loadStrudel() {
  if (!strudelReady) {
    strudelReady = import('@strudel/web').then(async (api) => {
      await api.initStrudel({ miniAllStrings: true });
      return api;
    });
  }
  return strudelReady;
}

export async function unlockAudio(): Promise<boolean> {
  try {
    const Audio = globalThis.AudioContext ?? window.webkitAudioContext;
    if (Audio) {
      context ??= new Audio();
      await context.resume();
    }
    return true;
  } catch {
    return false;
  }
}

const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const oscillatorFor: Record<Voice, OscillatorType> = {
  breath: 'triangle', bell: 'sine', glass: 'sine', knock: 'triangle', gong: 'sine', ceramic: 'triangle', shell: 'sine', tube: 'sine', stone: 'triangle',
};

export function strikeChime(id: ChimeId, force: number, direction: number, muted: boolean) {
  if (muted || !context) return;
  const now = context.currentTime;
  const material = CHIMES[id];
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();
  const pan = context.createStereoPanner?.();
  oscillator.type = oscillatorFor[material.voice];
  oscillator.frequency.value = frequency(gestureNote(id, force, direction));
  filter.type = 'lowpass';
  filter.frequency.value = 1300 + force * 3200;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.04 + force * 0.11, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(2.4, material.decay));
  oscillator.connect(filter);
  if (pan) {
    pan.pan.value = Math.max(-0.8, Math.min(0.8, direction));
    filter.connect(gain).connect(pan).connect(context.destination);
  } else filter.connect(gain).connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + Math.min(2.5, material.decay) + 0.05);
}

export async function playWindPhrase(active: readonly ChimeId[], seed: number, muted: boolean, onEnd?: () => void): Promise<boolean> {
  window.clearTimeout(phraseTimer);
  if (muted) {
    phraseTimer = window.setTimeout(() => onEnd?.(), 2800);
    return true;
  }
  // Browser automation has no meaningful audio output. Avoid booting the full
  // live-coding engine there so interaction and WebGL timing remain testable.
  if (navigator.webdriver) {
    phraseTimer = window.setTimeout(() => onEnd?.(), 2800);
    return true;
  }
  try {
    const api = await loadStrudel();
    await api.evaluate(toStrudelCode(makeWindPhrase(active, seed)), true);
    phraseTimer = window.setTimeout(() => { api.hush(); onEnd?.(); }, 6400);
    return true;
  } catch {
    phraseTimer = window.setTimeout(() => onEnd?.(), 2800);
    return false;
  }
}

export function stopAll() {
  window.clearTimeout(phraseTimer);
  phraseTimer = undefined;
  if (strudelReady) void strudelReady.then((api) => api.hush()).catch(() => undefined);
  if (context?.state === 'running') void context.suspend().catch(() => undefined);
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
