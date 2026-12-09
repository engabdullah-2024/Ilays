import { leadLetter, nextLine, prevLine, progress, isLastLine, sharedLeadLetter } from '@/lib/reader';

describe('reader navigation', () => {
  it('moves forward but never past the last line', () => {
    expect(nextLine(0, 4)).toBe(1);
    expect(nextLine(3, 4)).toBe(3);
  });

  it('moves back but never before the first line', () => {
    expect(prevLine(2)).toBe(1);
    expect(prevLine(0)).toBe(0);
  });

  it('reports progress as a fraction of lines reached', () => {
    expect(progress(0, 4)).toBe(0.25);
    expect(progress(3, 4)).toBe(1);
    expect(progress(0, 0)).toBe(0);
  });

  it('knows the last line', () => {
    expect(isLastLine(3, 4)).toBe(true);
    expect(isLastLine(2, 4)).toBe(false);
  });
});

describe('alliteration letter', () => {
  it('finds the first letter of a line, ignoring punctuation and case', () => {
    expect(leadLetter('“hooyo waa ilays')).toBe('H');
  });

  it('returns the shared letter when every line starts with it', () => {
    expect(sharedLeadLetter(['Hooyo', 'Habeen', 'hodan'])).toBe('H');
    expect(sharedLeadLetter(['Hooyo', 'Dalka'])).toBeNull();
    expect(sharedLeadLetter([])).toBeNull();
  });
});
