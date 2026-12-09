import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { dayKey } from '@/lib/streak';

export type ReaderPrefs = { textSize: 0 | 1 | 2; night: boolean; english: boolean };

type State = {
  saved: string[];
  finished: string[];
  following: string[];
  readDays: string[];
  prefs: ReaderPrefs;
};

type Actions = {
  toggleSaved: (poemId: string) => void;
  toggleFollow: (poetId: string) => void;
  finishPoem: (poemId: string, when?: Date) => void;
  setTextSize: (size: number) => void;
  setNight: (night: boolean) => void;
  setEnglish: (english: boolean) => void;
  reset: () => void;
};

const initial: State = {
  saved: [],
  finished: [],
  following: [],
  readDays: [],
  prefs: { textSize: 1, night: false, english: true },
};

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
const addOnce = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);

export const useAppStore = create<State & Actions>()(
  persist(
    (set) => ({
      ...initial,
      toggleSaved: (id) => set((s) => ({ saved: toggle(s.saved, id) })),
      toggleFollow: (id) => set((s) => ({ following: toggle(s.following, id) })),
      finishPoem: (id, when = new Date()) =>
        set((s) => ({ finished: addOnce(s.finished, id), readDays: addOnce(s.readDays, dayKey(when)) })),
      setTextSize: (size) =>
        set((s) => ({ prefs: { ...s.prefs, textSize: Math.min(2, Math.max(0, Math.round(size))) as 0 | 1 | 2 } })),
      setNight: (night) => set((s) => ({ prefs: { ...s.prefs, night } })),
      setEnglish: (english) => set((s) => ({ prefs: { ...s.prefs, english } })),
      reset: () => set(initial),
    }),
    { name: 'ilays-v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
