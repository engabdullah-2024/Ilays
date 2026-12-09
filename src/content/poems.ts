import raw from './hadraawi-poems.json';
import type { Poem, PoemLine } from './types';

/**
 * Hadraawi's poems, sorted A to Z by title.
 *
 * RIGHTS: these texts are protected by copyright. Get written permission from
 * Hadraawi's family or rights holders before publishing the app.
 */
type RawPoem = { id: string; title: string; note?: string; stanzas: string[][] };

const toLines = (stanzas: string[][]): PoemLine[] =>
  stanzas.flatMap((st, s) => st.map((so, i) => ({ so, ...(s > 0 && i === 0 ? { stanzaStart: true } : {}) })));

const hadraawiPoems: Poem[] = (raw as RawPoem[])
  .map((p) => {
    const lines = toLines(p.stanzas);
    return {
      id: p.id,
      poetId: 'hadraawi' as const,
      title: p.title,
      about: `${lines.length} lines`,
      ...(p.note ? { note: p.note } : {}),
      lines,
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'so', { sensitivity: 'base' }));

/** Written for Ilays so children can practise reading. */
const practice: Poem = {
  id: 'practice-hooyo',
  poetId: 'ilays',
  title: 'Hooyo waa ilays',
  about: 'A practice poem from Ilays',
  lines: [
    { so: 'Hooyo waa ilays', en: 'Mother is light', word: { so: 'ilays', en: 'light' } },
    { so: 'Habeenkii bay ii heesaysaa', en: 'At night she sings to me', word: { so: 'heesaysaa', en: 'she sings' } },
    { so: 'Hadalkeedu waa hodan', en: 'Her words are rich', word: { so: 'hodan', en: 'rich, full of good things' } },
    { so: 'Halkay joogto waa hoygayga', en: 'Wherever she is, is my home', word: { so: 'hoy', en: 'home, shelter' } },
  ],
};

export const poems: Poem[] = [practice, ...hadraawiPoems];

export const getPoem = (id: string) => poems.find((p) => p.id === id);
export const poemsBy = (poetId: Poem['poetId']) => poems.filter((p) => p.poetId === poetId);

/** Hadraawi's poems grouped by first letter: [{ letter: 'A', poems }, ...]. */
export const poemsByLetter = (list: Poem[] = poemsBy('hadraawi')) => {
  const groups = new Map<string, Poem[]>();
  for (const p of list) {
    const letter = p.title.charAt(0).toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), p]);
  }
  return [...groups.entries()].map(([letter, items]) => ({ letter, poems: items }));
};
