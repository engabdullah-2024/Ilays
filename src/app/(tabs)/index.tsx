import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Star } from '@/components/brand';
import { Chip, LargeTitle, ListGroup, ListRow, PillButton, SectionHeader, StoryRing, T, Tap, Tile } from '@/components/ui';
import { hadraawi } from '@/content/hadraawi';
import { getPoem, poemsBy } from '@/content/poems';
import { sharedLeadLetter } from '@/lib/reader';
import { greeting, minutesToRead, poemOfTheDay } from '@/lib/today';
import { C, F } from '@/theme/tokens';

const portrait = require('@/assets/images/hadraawi.jpg');

const START_HERE: { id: string; tile: [string, string] }[] = [
  { id: 'practice-hooyo', tile: ['#FDE2DE', '#B0342A'] },
  { id: 'hooyo', tile: ['#DCEAFB', '#1B5FB8'] },
  { id: 'baladweyn', tile: ['#D9F1F0', '#0F6E6A'] },
];

export default function Today() {
  const insets = useSafeAreaInsets();
  const now = new Date();
  const poem = poemOfTheDay(poemsBy('hadraawi'), now);
  const stanzaEnd = poem.lines.findIndex((l, i) => i > 0 && l.stanzaStart);
  const firstStanza = stanzaEnd > 0 ? poem.lines.slice(0, stanzaEnd) : poem.lines;
  const lead = sharedLeadLetter(firstStanza.map((l) => l.so));
  const open = (id: string) => router.push({ pathname: '/read/[id]', params: { id, from: 'Today' } });

  return (
    <ScrollView style={{ backgroundColor: C.canvas }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 28, gap: 22 }}>
      <LargeTitle
        kicker={greeting(now)}
        title="Today"
        right={
          <Tap onPress={() => router.navigate('/me')} style={styles.avatar} label="Your profile">
            <Star size={20} fill={C.night} />
          </Tap>
        }
      />

      <View style={{ gap: 12 }}>
        <SectionHeader title="Poets" link="See all" onLink={() => router.navigate('/poets')} />
        <View style={styles.poets}>
          <Tap onPress={() => router.navigate('/poets')} style={styles.poet} label="Hadraawi">
            <StoryRing photo={portrait} />
            <T style={styles.poetName}>{hadraawi.name}</T>
          </Tap>
          <View style={styles.poet} accessible accessibilityLabel="More poets coming soon">
            <StoryRing seen initial="+" bg={C.fill} fg={C.muted} />
            <T style={[styles.poetName, { color: C.muted }]}>Coming soon</T>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHead}>
          <View style={styles.cardStar}>
            <Star size={22} fill={C.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <T style={{ fontFamily: F.bold, fontSize: 15 }}>Tonight&apos;s poem</T>
            <T style={{ fontSize: 13, color: C.muted }}>
              {poem.lines.length} lines, {minutesToRead(poem.lines.length)} min read
            </T>
          </View>
          {lead ? <Chip text={`Starts with ${lead}`} /> : null}
        </View>
        <View style={{ gap: 4 }}>
          <T style={styles.cardTitle}>
            {poem.title}
          </T>
          <T style={styles.preview} numberOfLines={2}>
            {poem.lines
              .slice(0, 2)
              .map((l) => l.so)
              .join('\n')}
            …
          </T>
          <T style={{ fontSize: 13, color: C.muted }}>by {hadraawi.name}</T>
        </View>
        <PillButton title="Read the poem" onPress={() => open(poem.id)} />
      </View>

      <View style={{ gap: 10 }}>
        <SectionHeader title="Start here" />
        <ListGroup>
          {START_HERE.map(({ id, tile }, i) => {
            const p = getPoem(id);
            if (!p) return null;
            return (
              <ListRow
                key={id}
                first={i === 0}
                lead={<Tile ch={p.title[0]} bg={tile[0]} fg={tile[1]} />}
                title={p.title}
                subtitle={p.poetId === 'ilays' ? 'Practice poem, with English' : `${hadraawi.name}, ${p.about}`}
                onPress={() => open(id)}
              />
            );
          })}
        </ListGroup>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  poets: { flexDirection: 'row', paddingHorizontal: 14, gap: 8 },
  poet: { width: 74, alignItems: 'center', gap: 6 },
  poetName: { fontFamily: F.medium, fontSize: 13, textAlign: 'center' },
  card: { marginHorizontal: 16, backgroundColor: C.surface, borderRadius: 18, padding: 16, gap: 12 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardStar: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.night, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontFamily: F.heavy, fontSize: 26, letterSpacing: -0.8, lineHeight: 30 },
  preview: { fontSize: 17, lineHeight: 25.5, color: C.body },
});
