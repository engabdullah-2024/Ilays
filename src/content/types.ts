export type PoemLine = {
  /** The Somali line. */
  so: string;
  /** A plain English meaning for children (only on practice poems). */
  en?: string;
  /** One word from the line to learn. */
  word?: { so: string; en: string };
  /** True for the first line of a new stanza (after the first). */
  stanzaStart?: boolean;
};

export type Poem = {
  id: string;
  poetId: 'hadraawi' | 'ilays';
  title: string;
  /** Short line shown under the title in lists. */
  about: string;
  /** A short note about when or why the poem was written (Somali). */
  note?: string;
  lines: PoemLine[];
};

export type TimelineEvent = { year: number; text: string };

export type Poet = {
  id: 'hadraawi';
  name: string;
  fullName: string;
  born: string;
  died: string;
  knownAs: string;
  intro: string;
  timeline: TimelineEvent[];
  /** Published books, as listed on Wikipedia. */
  works: string[];
  songs: { title: string; note: string }[];
  family: string;
  award: string;
  source: string;
};
