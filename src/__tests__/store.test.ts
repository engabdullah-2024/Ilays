import { useAppStore } from '@/store/app-store';

jest.mock('@react-native-async-storage/async-storage', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories must use require
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('app store', () => {
  beforeEach(() => useAppStore.getState().reset());

  it('saves and unsaves a poem', () => {
    useAppStore.getState().toggleSaved('practice-hooyo');
    expect(useAppStore.getState().saved).toEqual(['practice-hooyo']);
    useAppStore.getState().toggleSaved('practice-hooyo');
    expect(useAppStore.getState().saved).toEqual([]);
  });

  it('records a finished poem once and the reading day', () => {
    const day = new Date(2026, 11, 9);
    useAppStore.getState().finishPoem('practice-hooyo', day);
    useAppStore.getState().finishPoem('practice-hooyo', day);
    expect(useAppStore.getState().finished).toEqual(['practice-hooyo']);
    expect(useAppStore.getState().readDays).toEqual(['2026-12-09']);
  });

  it('keeps text size within bounds', () => {
    const s = useAppStore.getState();
    s.setTextSize(5);
    expect(useAppStore.getState().prefs.textSize).toBe(2);
    s.setTextSize(-1);
    expect(useAppStore.getState().prefs.textSize).toBe(0);
  });

  it('follows the poet', () => {
    useAppStore.getState().toggleFollow('hadraawi');
    expect(useAppStore.getState().following).toContain('hadraawi');
  });
});
