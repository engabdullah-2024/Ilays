# Ilays v1: design spec

Ilays ("light") is an Android app, built with React Native and Expo, where
Somali diaspora children (8–12) read Somali poetry. Version 1 features one
poet: **Abwaan Hadraawi**. More poets come in later updates.

## Decisions
- Android only. Expo SDK 58, Expo Router, TypeScript.
- Reading only: no audio, no recording.
- No accounts. Progress, saved poems and reading settings stay on the device
  (AsyncStorage via zustand `persist`).
- Content bundled in the app as typed TypeScript data.
- iOS-style navigation (approved design): large titles, back buttons that name
  their destination, a 4-tab bar (Today, Poets, Saved, Me), segmented controls,
  inset grouped lists. Android's system back gesture must keep working.
- Font: Inter (open source). Brand fonts of Apple/Meta are licensed and not used.
- Colours: night #0A1F44, flag blue #4189DD, gold #FFC857, ink #14213D,
  canvas #F2F3F7, white.

## Screens
| Route | Screen |
| --- | --- |
| `(tabs)/index` | Today: greeting, Hadraawi, tonight's poem, poem list |
| `(tabs)/poets` | Hadraawi profile: photo header, Follow, Poems / About segmented |
| `(tabs)/saved` | Saved poems, empty state invites the child to save one |
| `(tabs)/me` | Reading streak, poems finished, reading settings, credits |
| `read/[id]` | Focus reader: lit current line, line numbers, Aa options (size, Light/Night, English), Previous / Next line, word of the line |
| `done/[id]` | Finished sheet: lines read, new words, streak, Read again / Done |

## Content rules
- Hadraawi biography: facts from Wikipedia, rewritten for children, with a
  "Source: Wikipedia" credit in About.
- Hadraawi's poem texts are copyrighted. v1 lists his works with a short
  description; a poem without licensed text shows "Coming soon" and cannot be
  opened. Text is added by filling `lines` in `src/content/poems.ts` once the
  rights holders agree.
- One **practice poem** written for Ilays (credited to Ilays, not Hadraawi) lets
  children use the reader from day one.
- The portrait photo needs the photographer's permission before release.

## Testing
- Unit tests (jest-expo) for pure logic: reader navigation, streak, content
  integrity, store actions.
- Typecheck (`tsc --noEmit`), lint, and an Android bundle export as the build check.
