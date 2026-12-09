import { developer } from '@/content/developer';

describe('developer page content', () => {
  it('only links to https pages', () => {
    for (const u of [...developer.links, ...developer.projects].map((x) => x.url)) expect(u).toMatch(/^https:\/\//);
  });

  it('keeps the path in year order', () => {
    const years = developer.path.map((p) => Number(p.year));
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });
});
