import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Logo } from '@/components/brand';
import { PillButton, T, Tap } from '@/components/ui';
import { hadraawi } from '@/content/hadraawi';
import { getPoem } from '@/content/poems';
import { readingStreak } from '@/lib/streak';
import { useAppStore } from '@/store/app-store';
import { C, F } from '@/theme/tokens';

export default function Done() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const poem = getPoem(id);
  const finishPoem = useAppStore((s) => s.finishPoem);
  const finished = useAppStore((s) => s.finished.length);
  const streak = useAppStore((s) => readingStreak(s.readDays, new Date()));
  const recorded = useRef(false);

  useEffect(() => {
    if (poem && !recorded.current) {
      recorded.current = true;
      finishPoem(poem.id);
    }
  }, [poem, finishPoem]);

  const close = () => {
    router.dismissAll();
  };
  const another = () => {
    router.dismissAll();
    router.navigate('/poets');
  };
  const again = () => poem && router.replace({ pathname: '/read/[id]', params: { id: poem.id } });

  const words = poem?.lines.flatMap((l) => (l.word ? [l.word.so] : [])) ?? [];
  const by = poem?.poetId === 'hadraawi' ? `by ${hadraawi.name}` : 'from Ilays';

  return (
    <View style={{ flex: 1, backgroundColor: C.night }}>
      <StatusBar style="light" />
      <View style={[styles.top, { paddingTop: insets.top }]}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
          <Defs>
            <RadialGradient id="glow" cx="50%" cy="55%" r="60%">
              <Stop offset="0" stopColor={C.gold} stopOpacity={0.22} />
              <Stop offset="1" stopColor={C.gold} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#glow)" />
        </Svg>
        <Logo size={150} drawRays label="Ilays star" />
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={[styles.sheetIn, { paddingBottom: Math.max(28, insets.bottom + 16) }]}>
        <View style={styles.grabRow}>
          <View style={styles.grabber} />
          <Tap onPress={close} style={styles.doneLink} label="Done">
            <T style={{ fontFamily: F.semibold, fontSize: 17, color: C.blueText }}>Done</T>
          </Tap>
        </View>

        <View style={{ gap: 6 }}>
          <T style={styles.big} accessibilityRole="header">
            Waad akhriday!
          </T>
          <T style={styles.summary}>
            You read {poem ? `${poem.title}, ${by}` : 'the poem'}, all {poem?.lines.length ?? 0} lines. That means “You read it!” in Somali.
          </T>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Stat n={poem?.lines.length ?? 0} label="lines read" />
          <Stat n={streak} label={streak === 1 ? 'day in a row' : 'days in a row'} gold />
          <Stat n={finished} label="poems read" />
        </View>

        {words.length ? (
          <View style={{ gap: 10 }}>
            <T style={{ fontFamily: F.bold, fontSize: 15 }}>Your new words</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {words.map((w) => (
                <T key={w} style={styles.wordChip}>
                  {w}
                </T>
              ))}
            </View>
          </View>
        ) : null}

        <View style={{ gap: 4 }}>
          <PillButton title="Choose another poem" height={52} onPress={another} />
          <PillButton title="Read it again" height={48} bg="transparent" color={C.blueText} onPress={again} />
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ n, label, gold }: { n: number; label: string; gold?: boolean }) {
  return (
    <View style={styles.stat}>
      <T style={[styles.statN, gold && { color: '#B07A10' }]}>{n}</T>
      <T style={styles.statL}>{label}</T>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { height: 270, alignItems: 'center', justifyContent: 'center' },
  sheet: { flex: 1, backgroundColor: C.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  sheetIn: { paddingTop: 8, paddingHorizontal: 20, gap: 18 },
  grabRow: { height: 32, alignItems: 'center', justifyContent: 'flex-start' },
  grabber: { width: 38, height: 5, borderRadius: 3, backgroundColor: '#D0D4DC' },
  doneLink: { position: 'absolute', right: 0, top: 0, height: 32, justifyContent: 'center' },
  big: { fontFamily: F.heavy, fontSize: 34, letterSpacing: -1.1, color: C.ink, lineHeight: 40 },
  summary: { fontSize: 16, lineHeight: 24, color: C.body },
  stat: { flex: 1, backgroundColor: '#F0F2F5', borderRadius: 16, padding: 12, gap: 2 },
  statN: { fontFamily: F.heavy, fontSize: 26, color: C.ink },
  statL: { fontSize: 13, color: C.muted },
  wordChip: { backgroundColor: '#F0F2F5', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12, fontFamily: F.semibold, fontSize: 15, color: C.ink, overflow: 'hidden' },
});
