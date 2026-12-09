import { poemsBy } from '@/content/poems';
import { greeting, minutesToRead, poemOfTheDay } from '@/lib/today';

describe('today', () => {
  it('greets by time of day', () => {
    expect(greeting(new Date(2026, 0, 1, 8))).toBe('Subax wanaagsan');
    expect(greeting(new Date(2026, 0, 1, 15))).toBe('Galab wanaagsan');
    expect(greeting(new Date(2026, 0, 1, 21))).toBe('Habeen wanaagsan');
  });

  it('keeps one poem all day and changes it the next day', () => {
    const list = poemsBy('hadraawi');
    const a = poemOfTheDay(list, new Date(2026, 4, 3, 7));
    expect(poemOfTheDay(list, new Date(2026, 4, 3, 23))).toBe(a);
    expect(poemOfTheDay(list, new Date(2026, 4, 4, 7))).not.toBe(a);
  });

  it('estimates reading time', () => {
    expect(minutesToRead(4)).toBe(1);
    expect(minutesToRead(200)).toBe(10);
  });
});
