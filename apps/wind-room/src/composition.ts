import { CHIMES, type ChimeId, type Voice } from './chimes';

export const YO_INTERVALS = [0, 2, 5, 7, 9] as const;
const ROOT_MIDI = 62;
const ROLE_BEATS = [0, 1, 2.5, 3.5] as const;
const ROLE_GAIN = [0.72, 0.54, 0.44, 0.36] as const;

export interface PhraseEvent {
  slot: number;
  chimeId: ChimeId;
  voice: Voice;
  beat: number;
  midi: number;
  gain: number;
  pan: number;
}

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function makeWindPhrase(active: readonly ChimeId[], seed = 17): PhraseEvent[] {
  const random = seeded(seed);
  const events: PhraseEvent[] = [];
  active.slice(0, 4).forEach((id, slot) => {
    const material = CHIMES[id];
    const beat = ROLE_BEATS[slot] ?? slot;
    const gain = ROLE_GAIN[slot] ?? 0.36;
    const pan = -0.72 + slot * 0.48;
    const degree = material.degrees[Math.floor(random() * material.degrees.length)] ?? 0;
    const base = ROOT_MIDI + degree + (material.register - 4) * 12;
    events.push({ slot, chimeId: id, voice: material.voice, beat, midi: base, gain, pan });
    if (slot > 0) {
      const answerDegree = material.degrees[(Math.floor(random() * material.degrees.length) + 1) % material.degrees.length] ?? 7;
      events.push({ slot, chimeId: id, voice: material.voice, beat: beat + 2, midi: ROOT_MIDI + answerDegree + (material.register - 4) * 12, gain: gain * 0.72, pan });
    }
  });
  events.push({ slot: 0, chimeId: active[0] ?? 'bamboo', voice: CHIMES[active[0] ?? 'bamboo'].voice, beat: 7, midi: ROOT_MIDI, gain: 0.48, pan: 0 });
  return events.sort((a, b) => a.beat - b.beat || a.slot - b.slot);
}

export function gestureNote(id: ChimeId, force: number, direction: number): number {
  const material = CHIMES[id];
  const normalized = Math.max(0, Math.min(0.999, force * 0.72 + Math.abs(direction) * 0.28));
  const degree = material.degrees[Math.floor(normalized * material.degrees.length)] ?? material.degrees[0] ?? 0;
  return ROOT_MIDI + degree + (material.register - 4) * 12;
}

export function isPentatonicMidi(midi: number): boolean {
  const pitchClass = ((midi - ROOT_MIDI) % 12 + 12) % 12;
  return YO_INTERVALS.includes(pitchClass as (typeof YO_INTERVALS)[number]);
}

const midiName = (midi: number) => {
  const names = ['c', 'cs', 'd', 'ds', 'e', 'f', 'fs', 'g', 'gs', 'a', 'as', 'b'];
  return `${names[midi % 12]}${Math.floor(midi / 12) - 1}`;
};

const synthFor: Record<Voice, string> = {
  breath: 'triangle', bell: 'sine', glass: 'sine', knock: 'triangle', gong: 'sine', ceramic: 'triangle', shell: 'sine', tube: 'sine', stone: 'triangle',
};

export function toStrudelCode(events: readonly PhraseEvent[]): string {
  const bySlot = new Map<number, PhraseEvent[]>();
  for (const event of events) bySlot.set(event.slot, [...(bySlot.get(event.slot) ?? []), event]);
  const voices = [...bySlot.values()].flatMap((slotEvents) => {
    const first = slotEvents[0];
    if (!first) return [];
    const steps = Array.from({ length: 8 }, () => '~');
    for (const event of slotEvents) steps[Math.max(0, Math.min(7, Math.round(event.beat)))] = midiName(event.midi);
    return [`note("${steps.join(' ')}").sound("${synthFor[first.voice]}").gain(${first.gain.toFixed(2)}).pan(${first.pan.toFixed(2)}).room(0.34).slow(2)`];
  });
  return `setcps(0.62); stack(${voices.join(',')})`;
}

export function arrangementName(active: readonly ChimeId[]): string {
  const airy = active.filter((id) => ['aqua-glass', 'smoke-glass', 'silver-tube', 'shell'].includes(id)).length;
  const grounded = active.filter((id) => ['bamboo', 'wood-cubes', 'cast-iron', 'jade-tablets', 'stoneware-double'].includes(id)).length;
  if (airy >= 3) return 'Sky after rain';
  if (grounded >= 3) return 'Quiet cedar shade';
  return 'Wind across the room';
}

