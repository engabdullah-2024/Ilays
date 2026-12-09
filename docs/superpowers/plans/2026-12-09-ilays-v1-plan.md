# Ilays v1: implementation plan

1. Theme tokens and fonts (Inter via @expo-google-fonts/inter), app.json for Android only.
2. Content model + Hadraawi data + practice poem; tests for content integrity.
3. Pure logic: reader navigation, lead letter, streak; tests first.
4. Store (zustand + AsyncStorage persist): saved, finished, read days, reader prefs; tests.
5. Shared UI: Logo, Wordmark, NavBar, LargeTitle, ListGroup/ListRow, StoryRing, Segmented, TabIcons.
6. Navigation: root Stack (tabs, read/[id], done/[id] as form sheet), JS Tabs with iOS styling.
7. Screens: Today, Poets (Hadraawi), Saved, Me, Reader, Done.
8. Brand assets: icon, adaptive icon, splash (generated from the logo SVG).
9. Verify: jest, tsc, expo lint, `expo export --platform android`.
