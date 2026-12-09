import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

import { LargeTitle, ListGroup, ListRow, Segmented, SwitchRow, T } from '@/components/ui';
import { developer } from '@/content/developer';
import { hadraawi } from '@/content/hadraawi';
import { readingStreak } from '@/lib/streak';
import { useAppStore } from '@/store/app-store';
import { C, F } from '@/theme/tokens';

export default function Me() {
  const insets = useSafeAreaInsets();
  const { finished, saved, readDays, prefs, setTextSize, setNight, setEnglish } = useAppStore(
    useShallow((s) => ({ finished: s.finished, saved: s.saved, readDays: s.readDays, prefs: s.prefs, setTextSize: s.setTextSize, setNight: s.setNight, setEnglish: s.setEnglish })),
  );
  const streak = readingStreak(readDays, new Date());

  return (
    <ScrollView style={{ backgroundColor: C.canvas }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 28, gap: 22 }}>
      <LargeTitle title="Me" />

      <View style={styles.stats}>
        <Stat n={streak} label={streak === 1 ? 'day in a row' : 'days in a row'} gold />
        <Stat n={finished.length} label="poems read" />
        <Stat n={saved.length} label="saved" />
      </View>

      <View style={{ gap: 8 }}>
        <T style={styles.head}>Reading</T>
        <ListGroup>
          <View style={styles.row}>
            <T style={styles.rowTitle}>Text size</T>
            <Segmented<'0' | '1' | '2'>
              stretch={false}
              value={String(prefs.textSize) as '0' | '1' | '2'}
              onChange={(v) => setTextSize(Number(v))}
              options={[
                { value: '0', label: <T style={{ fontFamily: F.semibold, fontSize: 14 }}>A</T>, a11y: 'Small text' },
                { value: '1', label: <T style={{ fontFamily: F.semibold, fontSize: 17 }}>A</T>, a11y: 'Medium text' },
                { value: '2', label: <T style={{ fontFamily: F.semibold, fontSize: 20 }}>A</T>, a11y: 'Large text' },
              ]}
            />
          </View>
          <SwitchRow title="Night theme" value={prefs.night} onChange={setNight} />
          <SwitchRow title="Show English" value={prefs.english} onChange={setEnglish} />
        </ListGroup>
        <T style={styles.foot}>English is shown on practice poems. Hadraawi&apos;s poems are in Somali only.</T>
      </View>

      <View style={{ gap: 8 }}>
        <T style={styles.head}>About Ilays</T>
        <ListGroup>
          <T style={styles.para}>
            Ilays helps young Somali readers enjoy poems in their mother tongue. Version 1 has the poems of Abwaan {hadraawi.name}. More poets are coming.
          </T>
        </ListGroup>
        <ListGroup>
          <ListRow
            first
            lead={<Image source={require('@/assets/images/developer.jpg')} style={styles.devPhoto} contentFit="cover" />}
            title={developer.name}
            subtitle="Developer of Ilays"
            onPress={() => router.push('/developer')}
          />
        </ListGroup>
        <T style={styles.foot}>
          Poems by {hadraawi.fullName}. Facts about his life: {hadraawi.source.replace('Source: ', '')}.
        </T>
      </View>
    </ScrollView>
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
  stats: { flexDirection: 'row', gap: 10, paddingHorizontal: 16 },
  stat: { flex: 1, backgroundColor: C.surface, borderRadius: 16, padding: 12, gap: 2 },
  statN: { fontFamily: F.heavy, fontSize: 26, color: C.ink },
  statL: { fontSize: 13, color: C.muted },
  head: { fontFamily: F.bold, fontSize: 21, color: C.ink, paddingHorizontal: 20 },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', marginLeft: 16, paddingRight: 16, paddingVertical: 8, gap: 12 },
  rowTitle: { flex: 1, fontFamily: F.semibold, fontSize: 17, letterSpacing: -0.2, color: C.ink },
  foot: { fontSize: 13, lineHeight: 18, color: C.muted, paddingHorizontal: 20 },
  devPhoto: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#FFFFFF' },
  para: { fontSize: 15, lineHeight: 22, color: C.body, padding: 16 },
});
