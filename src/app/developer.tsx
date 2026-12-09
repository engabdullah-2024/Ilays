import { Image } from 'expo-image';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Star } from '@/components/brand';
import { ListGroup, ListRow, NavBar, T, Tile } from '@/components/ui';
import { developer as d } from '@/content/developer';
import { C, F } from '@/theme/tokens';

const photo = require('@/assets/images/developer.jpg');
const open = (url: string) => WebBrowser.openBrowserAsync(url, { toolbarColor: C.night });

export default function Developer() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.night }}>
      <View style={{ paddingTop: insets.top }}>
        <NavBar back="Me" bg={C.night} border="transparent" link={C.gold} ink="#FFFFFF" />
      </View>
      <ScrollView style={{ flex: 1, backgroundColor: C.canvas }} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.hero}>
          <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
            <Defs>
              <RadialGradient id="devglow" cx="50%" cy="30%" r="55%">
                <Stop offset="0" stopColor={C.gold} stopOpacity={0.2} />
                <Stop offset="1" stopColor={C.gold} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#devglow)" />
          </Svg>
          <View style={styles.frame}>
            <Image source={photo} style={styles.photo} contentFit="cover" accessibilityLabel={`Photo of ${d.name}`} />
          </View>
          <T style={styles.made}>Ilays is made by</T>
          <T style={styles.name} accessibilityRole="header">
            {d.name}
          </T>
          <T style={styles.role}>{d.role}</T>
          <T style={styles.place}>{d.place}</T>
        </View>

        <View style={[styles.sheet, { paddingBottom: Math.max(28, insets.bottom + 16) }]}>
          <View style={styles.quote}>
            <Star size={26} fill={C.gold} />
            <T style={styles.quoteText}>{d.quote}</T>
          </View>

          <View style={styles.stats}>
            {d.stats.map((s) => (
              <View key={s.label} style={styles.stat}>
                <T style={styles.statN}>{s.n}</T>
                <T style={styles.statL}>{s.label}</T>
              </View>
            ))}
          </View>

          <View style={{ gap: 8, paddingHorizontal: 4 }}>
            <T style={styles.para}>{d.about}</T>
            <T style={styles.para}>{d.goal}</T>
          </View>

          <Section title="Projects">
            <ListGroup inset={false}>
              {d.projects.map((p, i) => (
                <ListRow
                  key={p.name}
                  first={i === 0}
                  lead={<Tile ch={p.name[0]} bg={i === 0 ? C.gold : C.night} fg={i === 0 ? C.night : C.gold} />}
                  title={p.name}
                  subtitle={p.text}
                  onPress={() => open(p.url)}
                />
              ))}
            </ListGroup>
          </Section>

          <Section title="His path">
            <ListGroup inset={false}>
              {d.path.map((e, i) => (
                <View key={e.year} style={[styles.event, i > 0 && styles.sep]}>
                  <T style={styles.year}>{e.year}</T>
                  <View style={{ flex: 1, gap: 2 }}>
                    <T style={styles.eventTitle}>{e.title}</T>
                    <T style={styles.eventText}>{e.text}</T>
                  </View>
                </View>
              ))}
            </ListGroup>
          </Section>

          <Section title="Tools he uses">
            <ListGroup inset={false}>
              {d.stack.map((g, i) => (
                <View key={g.area} style={[styles.stackRow, i > 0 && styles.sep]}>
                  <T style={styles.area}>{g.area}</T>
                  <View style={styles.chips}>
                    {g.items.map((it) => (
                      <T key={it} style={styles.chip}>
                        {it}
                      </T>
                    ))}
                  </View>
                </View>
              ))}
            </ListGroup>
          </Section>

          <Section title="Find him online">
            <ListGroup inset={false}>
              {d.links.map((l, i) => (
                <ListRow key={l.label} first={i === 0} title={l.label} subtitle={l.handle} onPress={() => open(l.url)} />
              ))}
            </ListGroup>
            <T style={styles.foot}>Links open in your browser. Ask a grown-up before you visit them.</T>
          </Section>
        </View>
      </ScrollView>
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
  hero: { backgroundColor: C.night, alignItems: 'center', paddingTop: 8, paddingBottom: 44, paddingHorizontal: 24 },
  frame: { width: 132, height: 132, borderRadius: 40, padding: 4, backgroundColor: C.gold, marginBottom: 18 },
  photo: { width: '100%', height: '100%', borderRadius: 36, backgroundColor: '#FFFFFF' },
  made: { fontFamily: F.medium, fontSize: 15, color: C.nightMuted },
  name: { fontFamily: F.heavy, fontSize: 36, letterSpacing: -1.2, lineHeight: 42, color: '#FFFFFF' },
  role: { fontFamily: F.semibold, fontSize: 16, color: C.gold, marginTop: 2 },
  place: { fontSize: 15, color: C.heroSub, marginTop: 2 },
  sheet: { marginTop: -24, backgroundColor: C.canvas, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 20, paddingHorizontal: 16, gap: 24, flexGrow: 1 },
  quote: { backgroundColor: C.surface, borderRadius: 18, padding: 18, gap: 10, borderLeftWidth: 4, borderLeftColor: C.gold },
  quoteText: { fontFamily: F.bold, fontSize: 21, lineHeight: 28, letterSpacing: -0.4, color: C.ink },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: C.surface, borderRadius: 16, padding: 12, gap: 2 },
  statN: { fontFamily: F.heavy, fontSize: 26, color: C.ink },
  statL: { fontSize: 13, color: C.muted },
  para: { fontSize: 16, lineHeight: 24, color: C.body },
  sectionTitle: { fontFamily: F.bold, fontSize: 21, color: C.ink, paddingHorizontal: 4 },
  event: { flexDirection: 'row', gap: 12, paddingVertical: 12, paddingHorizontal: 16 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.separator },
  year: { fontFamily: F.bold, fontSize: 15, color: C.goldNum, width: 44, paddingTop: 1 },
  eventTitle: { fontFamily: F.semibold, fontSize: 16, color: C.ink },
  eventText: { fontSize: 15, lineHeight: 21, color: C.body },
  stackRow: { paddingVertical: 12, paddingHorizontal: 16, gap: 8 },
  area: { fontFamily: F.semibold, fontSize: 15, color: C.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { fontFamily: F.semibold, fontSize: 14, color: C.ink, backgroundColor: '#F0F2F5', borderRadius: 14, paddingVertical: 5, paddingHorizontal: 11, overflow: 'hidden' },
  foot: { fontSize: 13, lineHeight: 18, color: C.muted, paddingHorizontal: 4 },
});
