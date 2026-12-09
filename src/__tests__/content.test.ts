import { hadraawi } from '@/content/hadraawi';
import { getPoem, poems, poemsBy, poemsByLetter } from '@/content/poems';

describe('content', () => {
  it('has unique poem ids', () => {
    const ids = poems.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has every poem with readable lines', () => {
    for (const p of poems) {
      expect(p.lines.length).toBeGreaterThan(0);
      for (const line of p.lines) expect(line.so.trim()).not.toBe('');
    }
  });

  it('has all 60 Hadraawi poems, sorted A to Z', () => {
    const titles = poemsBy('hadraawi').map((p) => p.title);
    expect(titles).toHaveLength(60);
    expect(titles[0]).toBe('Af ku siran');
    expect(titles.at(-1)).toBe('Xamareey Ma Nabad baa');
    expect(titles.join('|')).not.toMatch(/Dib U laabo/i);
  });

  it('cleans the text: no web leftovers, no broken characters', () => {
    const all = poems.flatMap((p) => p.lines.map((l) => l.so)).join('\n');
    expect(all).not.toMatch(/Dib U laabo|\uFFFD|ï¿½|@|http/);
  });

  it('groups poems by first letter in order', () => {
    const letters = poemsByLetter().map((g) => g.letter);
    expect(letters[0]).toBe('A');
    expect([...letters].sort()).toEqual(letters);
  });

  it('keeps the timeline in order', () => {
    const years = hadraawi.timeline.map((e) => e.year);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });

  it('finds poems by id', () => {
    expect(getPoem('practice-hooyo')?.title).toBe('Hooyo waa ilays');
    expect(getPoem('nope')).toBeUndefined();
  });
});
