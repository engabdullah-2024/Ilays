/** Pure helpers for moving through a poem one line at a time. */

export function nextLine(current: number, total: number): number {
  return Math.min(Math.max(total - 1, 0), current + 1);
}

export function prevLine(current: number): number {
  return Math.max(0, current - 1);
}

export function isLastLine(current: number, total: number): boolean {
  return total > 0 && current === total - 1;
}

/** Share of the poem reached, 0..1. Reaching the last line counts as 1. */
export function progress(current: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(1, (current + 1) / total);
}

/** First letter of a line, upper case, skipping quotes and punctuation. */
export function leadLetter(line: string): string {
  const match = line.match(/\p{L}/u);
  return match ? match[0].toLocaleUpperCase('so') : '';
}

/**
 * Somali poems repeat one sound at the start of a word in every line
 * (higgaad). For a child-friendly hint we check the first letter of each line.
 */
export function sharedLeadLetter(lines: string[]): string | null {
  if (lines.length === 0) return null;
  const first = leadLetter(lines[0]);
  return first && lines.every((l) => leadLetter(l) === first) ? first : null;
}
