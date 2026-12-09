import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, type ScrollViewInstance, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChevronLeft, HeroShade, KeyValue, ListGroup, ListRow, Segmented, T, Tap, Tile } from '@/components/ui';
import { hadraawi } from '@/content/hadraawi';
import { poemsByLetter } from '@/content/poems';
import { useAppStore } from '@/store/app-store';
import { C, F } from '@/theme/tokens';

const portrait = require('@/assets/images/hadraawi.png');
const groups = poemsByLetter();
const total = groups.reduce((n, g) => n + g.poems.length, 0);

type Tab = 'poems' | 'about';

export default function Abwaan() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('poems');
  const following = useAppStore((s) => s.following.includes(hadraawi.id));
  const toggleFollow = useAppStore((s) => s.toggleFollow);
  const scroll = useRef<ScrollViewInstance>(null);
  const offsets = useRef<Record<string, number>>({});
  const open = (id: string) => router.push({ pathname: '/read/[id]', params: { id, from: 'Poets' } });

  return (
    <ScrollView ref={scroll} style={{ backgroundColor: C.canvas }} contentContainerStyle={{ paddingBottom: 28 }}>
      <View style={styles.hero}>
        <Image source={portrait} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '22%' }} accessibilityLabel="Photo of Hadraawi" />
        <HeroShade />
        <View style={[styles.heroBar, { top: insets.top + 8 }]}>
          <Tap onPress={() => router.navigate('/')} style={styles.glass} label="Back to Today">
            <ChevronLeft />
            <T style={styles.glassText}>Today</T>
          </Tap>
          <Tap onPress={() => toggleFollow(hadraawi.id)} style={[styles.follow, following && styles.following]} label={following ? 'Following Hadraawi' : 'Follow Hadraawi'}>
            <T style={[styles.followText, following && { color: '#FFFFFF' }]}>{following ? 'Following' : 'Follow'}</T>
          </Tap>
        </View>
        <View style={styles.nameBlock}>
          <T style={styles.name} accessibilityRole="header">
            {hadraawi.name}
          </T>
          <T style={styles.sub}>
            {hadraawi.fullName}, {hadraawi.born} to {hadraawi.died.slice(-4)}
          </T>
        </View>
      </View>

      <View style={styles.sheet}>
        <T style={styles.intro}>{hadraawi.intro}</T>
        <Segmented<Tab>
          value={tab}
          onChange={setTab}
          options={[
            { value: 'poems', label: `Poems (${total})` },
            { value: 'about', label: 'About' },
          ]}
        />
      </View>

      {tab === 'poems' ? (
        <View style={{ gap: 6 }} onLayout={(e) => (offsets.current._list = e.nativeEvent.layout.y)}>
          <View style={styles.index}>
            {groups.map((g) => (
              <Tap
                key={g.letter}
                style={styles.indexBtn}
                label={`Poems starting with ${g.letter}`}
                onPress={() => scroll.current?.scrollTo({ y: (offsets.current._list ?? 0) + (offsets.current[g.letter] ?? 0) - 8 })}>
                <T style={styles.indexLetter}>{g.letter}</T>
              </Tap>
            ))}
          </View>
          {groups.map((g, gi) => (
            <View key={g.letter} style={{ gap: 6 }} onLayout={(e) => (offsets.current[g.letter] = e.nativeEvent.layout.y)}>
              <T style={styles.letter} accessibilityRole="header">
                {g.letter}
              </T>
              <ListGroup>
                {g.poems.map((p, i) => {
                  const firstOverall = gi === 0 && i === 0;
                  return (
                    <ListRow
                      key={p.id}
                      first={i === 0}
                      lead={<Tile ch={p.title[0]} bg={firstOverall ? C.gold : C.night} fg={firstOverall ? C.night : C.gold} />}
                      title={p.title}
                      subtitle={p.about}
                      onPress={() => open(p.id)}
                    />
                  );
                })}
              </ListGroup>
            </View>
          ))}
        </View>
      ) : (
        <About />
      )}
    </ScrollView>
  );
}

function About() {
  return (
    <View style={{ gap: 22 }}>
      <ListGroup>
        <KeyValue k="Full name" v={hadraawi.fullName} />
        <KeyValue k="Lived" v={`${hadraawi.born} to ${hadraawi.died}`} />
        <KeyValue k="Known as" v={hadraawi.knownAs} />
        <KeyValue k="Award" v={hadraawi.award} last />
      </ListGroup>

      <Section title="His life">
        <ListGroup>
          {hadraawi.timeline.map((e, i) => (
            <View key={e.year} style={[styles.event, i > 0 && styles.sep]}>
              <T style={styles.year}>{e.year}</T>
              <T style={styles.eventText}>{e.text}</T>
            </View>
          ))}
        </ListGroup>
      </Section>

      <Section title="Famous songs">
        <ListGroup>
          {hadraawi.songs.map((s, i) => (
            <ListRow key={s.title} first={i === 0} title={s.title} subtitle={s.note} />
          ))}
        </ListGroup>
      </Section>

      <Section title="Books">
        <ListGroup>
          <T style={styles.para}>{hadraawi.works.join(', ')}</T>
        </ListGroup>
      </Section>

      <Section title="Family">
        <ListGroup>
          <T style={styles.para}>{hadraawi.family}</T>
        </ListGroup>
      </Section>

      <T style={styles.source}>{hadraawi.source}</T>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <T style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </T>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: 300, backgroundColor: C.night, overflow: 'hidden' },
  heroBar: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  glass: { height: 40, borderRadius: 20, paddingLeft: 8, paddingRight: 14, flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: 'rgba(255,255,255,0.82)' },
  glassText: { fontFamily: F.semibold, fontSize: 16, color: C.blueText },
  follow: { height: 40, borderRadius: 20, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: C.gold },
  following: { backgroundColor: 'rgba(10,31,68,0.55)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  followText: { fontFamily: F.bold, fontSize: 15, color: C.night },
  nameBlock: { position: 'absolute', left: 20, right: 20, bottom: 36, gap: 2 },
  name: { fontFamily: F.heavy, fontSize: 40, letterSpacing: -1.4, color: '#FFFFFF', lineHeight: 44 },
  sub: { fontSize: 15, color: C.heroSub },
  sheet: { marginTop: -24, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: C.canvas, paddingTop: 18, paddingHorizontal: 16, paddingBottom: 16, gap: 16 },
  intro: { fontSize: 16, lineHeight: 24.8, color: C.body },
  index: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 4 },
  indexBtn: { minWidth: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: C.surface },
  indexLetter: { fontFamily: F.semibold, fontSize: 15, color: C.blueText },
  letter: { fontFamily: F.bold, fontSize: 21, color: C.ink, paddingHorizontal: 20, paddingTop: 10 },
  sectionTitle: { fontFamily: F.bold, fontSize: 21, color: C.ink, paddingHorizontal: 20 },
  event: { flexDirection: 'row', gap: 12, paddingVertical: 12, paddingHorizontal: 16 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.separator },
  year: { fontFamily: F.bold, fontSize: 15, color: C.goldNum, width: 44 },
  eventText: { flex: 1, fontSize: 15, lineHeight: 21, color: C.body },
  para: { fontSize: 15, lineHeight: 22, color: C.body, padding: 16 },
  source: { fontSize: 13, color: C.muted, paddingHorizontal: 20 },
});
