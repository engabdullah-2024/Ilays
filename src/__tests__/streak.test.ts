import { dayKey, readingStreak } from '@/lib/streak';

describe('reading streak', () => {
  const today = new Date(2026, 11, 9);

  it('formats local days as YYYY-MM-DD', () => {
    expect(dayKey(today)).toBe('2026-12-09');
  });

  it('is zero with no reading days', () => {
    expect(readingStreak([], today)).toBe(0);
  });

  it('counts consecutive days ending today', () => {
    expect(readingStreak(['2026-12-07', '2026-12-08', '2026-12-09'], today)).toBe(3);
  });

  it('still counts a streak that ended yesterday', () => {
    expect(readingStreak(['2026-12-07', '2026-12-08'], today)).toBe(2);
  });

  it('breaks on a missed day', () => {
    expect(readingStreak(['2026-12-05', '2026-12-08', '2026-12-09'], today)).toBe(2);
    expect(readingStreak(['2026-12-01'], today)).toBe(0);
  });

  it('ignores duplicate days', () => {
    expect(readingStreak(['2026-12-09', '2026-12-09'], today)).toBe(1);
  });
});
