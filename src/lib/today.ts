import type { Poem } from '@/content/types';

/** Somali greeting for the time of day. */
export function greeting(d: Date): string {
  const h = d.getHours();
  if (h < 12) return 'Subax wanaagsan';
  if (h < 18) return 'Galab wanaagsan';
  return 'Habeen wanaagsan';
}

/** The same poem all day, a new one each day. */
export function poemOfTheDay(list: Poem[], d: Date): Poem {
  const start = new Date(d.getFullYear(), 0, 0).getTime();
  const day = Math.floor((d.getTime() - start) / 86_400_000);
  return list[(d.getFullYear() * 367 + day) % list.length];
}

/** Rough reading time: about 20 short lines a minute, at least 1. */
export const minutesToRead = (lines: number) => Math.max(1, Math.round(lines / 20));
