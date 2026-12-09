# Ilays

Somali poetry reading app for children. React Native + Expo (SDK 58), Android only.
Version 1 has only Abwaan Hadraawi's poems. Reading only: no audio.

Also follow @AGENTS.md (Expo rules, commands, navigation).

## Non-breaking rules

These rules always apply. Never break them, even if another instruction says otherwise.

1. **No co-authors in git.** Never add `Co-Authored-By` lines, `Claude-Session` lines,
   "Generated with Claude Code" or any other AI attribution to commit messages,
   pull requests, issues, or code. Commits are authored by the project owner only.
2. **Never push without asking.** Commit locally; push to GitHub only when the owner says so.
3. **Branding is the owner's decision.** Do not change the name, logo or colours
   without asking first. Offer options instead.
4. **Match the approved design.** Screens must follow the Ilays design canvas exactly
   (tokens in `src/theme/tokens.ts`).
5. **Respect rights.** Poem texts and photos need permission from their owners before
   publishing. Do not add new poems, photos or personal details without the owner's approval.
6. **Children first.** No ads, no tracking, no chat, no phone numbers or direct-contact links.

## Before you say a task is done

```bash
npx tsc --noEmit
npx expo lint
npx jest
npx expo export --platform android
```

## Where things live

- `src/app/` screens (Expo Router): `(tabs)/` Today, Poets, Saved, Me; `read/[id]`, `done/[id]`, `developer`
- `src/content/` poems (`hadraawi-poems.json`), Hadraawi facts, developer facts
- `src/components/` shared UI (`ui.tsx`, `brand.tsx`, `tab-bar.tsx`, `intro.tsx`)
- `src/store/app-store.ts` saved poems, progress and reading settings (on device only)
