# Ilays

Ilays ("light") is an Android app that helps Somali children, at home and in the diaspora, read poetry in their mother tongue.

Version 1 has the poems of **Abwaan Hadraawi** (Maxamed Ibraahim Warsame, 1943 to 2022). More poets will come in later versions. Ilays is for reading only: there is no audio.

## What's in the app

- **Today:** a poem of the day, Hadraawi's story ring and a short "Start here" list.
- **Poets:** Hadraawi's page with his photo, 60 poems grouped A to Z with a letter index, and an About tab with his life, songs, books and award.
- **Reader:** read one line at a time, with three text sizes, light and night themes, saved poems and verse spacing for long poems. The practice poem also shows English and word meanings.
- **Done:** "Waad akhriday!" with lines read, days in a row and poems read.
- **Saved** and **Me:** saved poems, reading progress, reading settings and a page about the developer.

Everything is stored on the device. There are no accounts, ads or tracking.

## Tech

- Expo SDK 58, React Native 0.88, TypeScript (strict)
- Expo Router with a custom iOS-style tab bar and stack navigation
- Zustand with AsyncStorage for on-device progress
- Inter font, react-native-svg for the logo and icons, expo-image for photos
- Jest (jest-expo) for tests

## Get started

You need Node.js 20 or newer.

```bash
npm install
```

```bash
npx expo start --android
```

Press `a` to open the app on an Android emulator or a connected phone.

## Checks

Run these before every commit:

```bash
npx tsc --noEmit
```

```bash
npx expo lint
```

```bash
npx jest
```

```bash
npx expo export --platform android
```

## Build for a phone

Ilays uses EAS Build:

```bash
npx eas-cli@latest build --platform android --profile preview
```

## Project layout

```
src/
  app/          screens (Expo Router)
    (tabs)/     Today, Poets, Saved, Me
    read/[id]   the reader
    done/[id]   finished-poem screen
    developer   about the developer
  components/   shared UI, logo, tab bar, intro
  content/      poems (hadraawi-poems.json), Hadraawi facts, developer facts
  lib/          reader, streak and "today" helpers
  store/        saved poems, progress and settings
  theme/        design tokens (colours, fonts, sizes)
assets/images/  icons, splash, photos
```

## Rights

- **Poems:** Hadraawi's poems are protected by copyright. The texts in this repository are for development only. Written permission from his family or rights holders is needed before the app is published.
- **Photos:** Hadraawi's photo needs the photographer's permission before publishing.
- **Facts:** Hadraawi's life story is adapted from Wikipedia, "Mohamed Ibrahim Warsame", under CC BY-SA 4.0.

## Developer

Made by **Abdalla Ali**, Mogadishu, Somalia.

- Website: [engabdalla.dev](https://engabdalla.dev)
- GitHub: [@engabdullah-2024](https://github.com/engabdullah-2024)
