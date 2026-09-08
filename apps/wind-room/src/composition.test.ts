import { describe, expect, it } from 'vitest';
import { CHIMES, DEFAULT_ACTIVE, SPARE_CHIMES } from './chimes';
import { gestureNote, isPentatonicMidi, makeWindPhrase, toStrudelCode } from './composition';

describe('wind composition', () => {
  it('keeps every supported material on the Yo pentatonic scale', () => {
    for (const id of Object.keys(CHIMES) as (keyof typeof CHIMES)[]) {
      for (const force of [0, 0.2, 0.5, 0.8, 1]) expect(isPentatonicMidi(gestureNote(id, force, force - 0.5))).toBe(true);
    }
  });

  it('creates deterministic, bounded phrases that resolve to the root', () => {
    const phrase = makeWindPhrase(DEFAULT_ACTIVE, 31);
    expect(makeWindPhrase(DEFAULT_ACTIVE, 31)).toEqual(phrase);
    expect(phrase.length).toBeLessThanOrEqual(8);
    expect(phrase.every((event) => isPentatonicMidi(event.midi) && event.gain <= 0.72)).toBe(true);
    expect(phrase.at(-1)?.midi).toBe(62);
  });

  it('keeps the seven spare choices unique and excludes repeated brass', () => {
    expect(new Set(SPARE_CHIMES).size).toBe(7);
    expect(SPARE_CHIMES).not.toContain('aged-brass');
  });

  it('emits a Strudel stack with synth voices and no remote samples', () => {
    const code = toStrudelCode(makeWindPhrase(DEFAULT_ACTIVE));
    expect(code).toContain('stack(');
    expect(code).toContain('.sound(');
    expect(code).not.toContain('samples(');
  });
});
