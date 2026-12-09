import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

import { BookmarkIcon, ChevronLeft, Chip, NavBar, Segmented, T, Tap } from '@/components/ui';
import { hadraawi } from '@/content/hadraawi';
import { getPoem } from '@/content/poems';
import type { Poem, PoemLine } from '@/content/types';
import { isLastLine, nextLine, prevLine, progress, sharedLeadLetter } from '@/lib/reader';
import { minutesToRead } from '@/lib/today';
import { useAppStore } from '@/store/app-store';
import { C, DayReader, F, NightReader, READER_SIZES, type ReaderTheme } from '@/theme/tokens';

const MAX_DOTS = 12;

export default function ReadScreen() {
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const poem = getPoem(id);
  if (!poem) return <Missing />;
  return <Reader poem={poem} back={from ?? 'Today'} />;
}

function Missing() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: C.surface }}>
      <T style={{ fontFamily: F.bold, fontSize: 20 }}>This poem is not in the app</T>
      <Tap onPress={() => router.back()} label="Go back">
        <T style={{ fontFamily: F.semibold, fontSize: 17, color: C.blueText }}>Go back</T>
      </Tap>
    </View>
  );
}

function Reader({ poem, back }: { poem: Poem; back: string }) {
  const insets = useSafeAreaInsets();
  const { prefs, isSaved, toggleSaved, setTextSize, setNight, setEnglish } = useAppStore(
    useShallow((s) => ({
      prefs: s.prefs,
      isSaved: s.saved.includes(poem.id),
      toggleSaved: s.toggleSaved,
      setTextSize: s.setTextSize,
      setNight: s.setNight,
      setEnglish: s.setEnglish,
    })),
  );
  const t: ReaderTheme = prefs.night ? NightReader : DayReader;
  const size = READER_SIZES[prefs.textSize];
  const total = poem.lines.length;
  const [current, setCurrent] = useState(0);
  const [sheet, setSheet] = useState(false);
  const list = useRef<FlatList<PoemLine>>(null);

  const hasEnglish = poem.lines.some((l) => l.en);
  const lead = useMemo(() => sharedLeadLetter(poem.lines.map((l) => l.so)), [poem]);
  const last = isLastLine(current, total);
  const line = poem.lines[current];
  const poetName = poem.poetId === 'hadraawi' ? hadraawi.name : 'Ilays';

  useEffect(() => {
    list.current?.scrollToIndex({ index: current, viewPosition: 0.35, animated: true });
  }, [current]);

  const finish = () => router.replace({ pathname: '/done/[id]', params: { id: poem.id } });

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <StatusBar style={prefs.night ? 'light' : 'dark'} />
      <View style={{ paddingTop: insets.top, backgroundColor: t.bar }}>
        <NavBar
          back={back}
          bg={t.bar}
          border={t.line}
          link={t.link}
          ink={t.ink}
          right={
            <View style={{ flexDirection: 'row' }}>
              <Tap onPress={() => setSheet((s) => !s)} style={styles.navBtn} label="Reading settings">
                <T style={{ fontFamily: F.bold, fontSize: 20, color: t.link }}>
                  <T style={{ fontFamily: F.bold, fontSize: 15, color: t.link }}>A</T>a
                </T>
              </Tap>
              <Tap onPress={() => toggleSaved(poem.id)} style={styles.navBtn} label={isSaved ? 'Remove from saved' : 'Save poem'}>
                <BookmarkIcon color={t.link} filled={isSaved} />
              </Tap>
            </View>
          }
        />
        <View style={{ height: 3, backgroundColor: t.line }}>
          <View style={{ height: 3, width: `${progress(current, total) * 100}%`, backgroundColor: C.gold }} />
        </View>
      </View>

      <FlatList
        ref={list}
        data={poem.lines}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 24 }}
        initialNumToRender={14}
        maxToRenderPerBatch={20}
        windowSize={9}
        removeClippedSubviews
        onScrollToIndexFailed={({ index, averageItemLength }) => {
          list.current?.scrollToOffset({ offset: index * averageItemLength, animated: false });
          setTimeout(() => list.current?.scrollToIndex({ index, viewPosition: 0.35, animated: true }), 120);
        }}
        ListHeaderComponent={
          <View style={styles.head}>
            <T style={[styles.title, { color: t.ink }]} accessibilityRole="header">
              {poem.title}
            </T>
            <T style={{ fontSize: 14, color: t.mid }}>
              {poetName}, {total} lines, {minutesToRead(total)} min
            </T>
            {lead ? <Chip text={`Every line starts with ${lead}`} style={{ alignSelf: 'flex-start', marginTop: 4 }} /> : null}
            {poem.note ? <T style={[styles.note, { color: t.mid, backgroundColor: t.card }]}>{poem.note}</T> : null}
          </View>
        }
        extraData={`${current}-${size}-${prefs.night}-${prefs.english}`}
        renderItem={({ item, index }) => (
          <LineRow item={item} index={index} on={index === current} size={size} t={t} english={prefs.english} onSelect={setCurrent} />
        )}
      />

      {line.word ? (
        <View style={[styles.word, { backgroundColor: t.card }]}>
          <T style={{ fontFamily: F.semibold, fontSize: 13, color: t.mid }}>Word</T>
          <T style={{ fontFamily: F.heavy, fontSize: 19, color: t.ink }}>
            {line.word.so}
          </T>
          {prefs.english ? <T style={{ fontSize: 15, color: t.mid }}>{line.word.en}</T> : null}
        </View>
      ) : null}

      <View style={[styles.toolbar, { borderTopColor: t.line, backgroundColor: t.bar, paddingBottom: Math.max(30, insets.bottom + 12) }]}>
        <Tap onPress={() => setCurrent(prevLine)} disabled={current === 0} style={[styles.prev, { backgroundColor: t.seg, opacity: current === 0 ? 0.4 : 1 }]} label="Previous line">
          <ChevronLeft color={t.ink} />
        </Tap>
        <View style={{ flex: 1, alignItems: 'center', gap: 6 }}>
          {total <= MAX_DOTS ? (
            <View style={{ flexDirection: 'row', gap: 5 }}>
              {poem.lines.map((_, i) => (
                <View key={i} style={{ height: 6, width: i === current ? 18 : 6, borderRadius: 3, backgroundColor: i <= current ? C.gold : t.line }} />
              ))}
            </View>
          ) : null}
          <T style={{ fontFamily: F.semibold, fontSize: 13, color: t.mid }}>
            Line {current + 1} of {total}
          </T>
        </View>
        {last ? (
          <Tap onPress={finish} style={[styles.next, { backgroundColor: C.gold }]} label="Finish poem">
            <T style={[styles.nextText, { color: C.night }]}>Finish poem</T>
          </Tap>
        ) : (
          <Tap onPress={() => setCurrent((c) => nextLine(c, total))} style={[styles.next, { backgroundColor: C.blue }]} label="Next line">
            <T style={styles.nextText}>Next line</T>
          </Tap>
        )}
      </View>

      {sheet ? (
        <>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setSheet(false)} accessibilityLabel="Close reading settings" />
          <View style={[styles.sheet, { top: insets.top + 60, backgroundColor: prefs.night ? NightReader.card : '#FFFFFF' }]}>
            <SheetRow label="Text size" ink={t.ink}>
              <Segmented<'0' | '1' | '2'>
                stretch={false}
                bg={t.seg}
                on={t.segOn}
                ink={t.ink}
                value={String(prefs.textSize) as '0' | '1' | '2'}
                onChange={(v) => setTextSize(Number(v))}
                options={(['0', '1', '2'] as const).map((v, i) => ({
                  value: v,
                  a11y: ['Small text', 'Medium text', 'Large text'][i],
                  label: <T style={{ width: 16, textAlign: 'center', fontFamily: F.semibold, fontSize: 13 + i * 3, color: t.ink }}>A</T>,
                }))}
              />
            </SheetRow>
            <SheetRow label="Theme" ink={t.ink}>
              <Segmented<'day' | 'night'>
                stretch={false}
                bg={t.seg}
                on={t.segOn}
                ink={t.ink}
                value={prefs.night ? 'night' : 'day'}
                onChange={(v) => setNight(v === 'night')}
                options={[
                  { value: 'day', label: 'Light' },
                  { value: 'night', label: 'Night' },
                ]}
              />
            </SheetRow>
            {hasEnglish ? (
              <SheetRow label="Show English" ink={t.ink}>
                <Switch value={prefs.english} onValueChange={setEnglish} trackColor={{ true: C.blue, false: t.seg }} thumbColor="#FFFFFF" accessibilityLabel="Show English" />
              </SheetRow>
            ) : null}
          </View>
        </>
      ) : null}
    </View>
  );
}

const LETTER = /\p{L}/u;

/** One line of the poem. Memoised so moving to the next line re-renders two rows, not all of them. */
const LineRow = memo(function LineRow({
  item,
  index,
  on,
  size,
  t,
  english,
  onSelect,
}: {
  item: PoemLine;
  index: number;
  on: boolean;
  size: number;
  t: ReaderTheme;
  english: boolean;
  onSelect: (i: number) => void;
}) {
  const at = on ? item.so.search(LETTER) : -1;
  return (
    <Pressable
      onPress={() => onSelect(index)}
      accessibilityRole="button"
      accessibilityLabel={`Line ${index + 1}: ${item.so}`}
      accessibilityState={{ selected: on }}
      style={[styles.line, item.stanzaStart && { marginTop: 18 }, on && { backgroundColor: t.hi }]}>
      <T style={[styles.num, { color: on ? C.goldNum : t.dim }]}>{index + 1}</T>
      <View style={{ flex: 1, gap: 4 }}>
        <T style={{ fontFamily: on ? F.bold : F.medium, fontSize: size, lineHeight: Math.round(size * 1.3), letterSpacing: -0.4, color: on ? t.ink : t.dim }}>
          {at >= 0 ? (
            <>
              {item.so.slice(0, at)}
              <T style={styles.leadPill}>{item.so[at]}</T>
              {item.so.slice(at + 1)}
            </>
          ) : (
            item.so
          )}
        </T>
        {on && english && item.en ? <T style={{ fontSize: 15, color: t.mid }}>{item.en}</T> : null}
      </View>
    </Pressable>
  );
});

function SheetRow({ label, ink, children }: { label: string; ink: string; children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
      <T style={{ fontFamily: F.semibold, fontSize: 15, color: ink }}>{label}</T>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  navBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  head: { paddingHorizontal: 8, paddingTop: 18, paddingBottom: 14, gap: 4 },
  title: { fontFamily: F.heavy, fontSize: 30, letterSpacing: -0.9, lineHeight: 34 },
  note: { fontSize: 14, lineHeight: 20, padding: 12, borderRadius: 12, marginTop: 8 },
  line: { flexDirection: 'row', gap: 6, borderRadius: 16, paddingTop: 12, paddingBottom: 12, paddingRight: 12, paddingLeft: 8 },
  num: { width: 22, fontFamily: F.semibold, fontSize: 13, textAlign: 'right', paddingTop: 6 },
  leadPill: { backgroundColor: C.gold, color: C.night, borderRadius: 6 },
  word: { marginHorizontal: 16, marginBottom: 10, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 14, gap: 2 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 10, paddingHorizontal: 16, borderTopWidth: 1 },
  prev: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  next: { height: 50, borderRadius: 25, paddingHorizontal: 22, alignItems: 'center', justifyContent: 'center' },
  nextText: { fontFamily: F.bold, fontSize: 16, color: '#FFFFFF' },
  sheet: { position: 'absolute', right: 12, width: 280, borderRadius: 16, padding: 16, gap: 14, elevation: 12, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: { width: 0, height: 8 } },
});
