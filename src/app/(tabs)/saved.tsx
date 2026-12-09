import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookmarkIcon, LargeTitle, ListGroup, ListRow, PillButton, T, Tile } from '@/components/ui';
import { hadraawi } from '@/content/hadraawi';
import { getPoem } from '@/content/poems';
import type { Poem } from '@/content/types';
import { useAppStore } from '@/store/app-store';
import { C, F } from '@/theme/tokens';

export default function Saved() {
  const insets = useSafeAreaInsets();
  const ids = useAppStore((s) => s.saved);
  const finished = useAppStore((s) => s.finished);
  const list = ids.map(getPoem).filter((p): p is Poem => !!p);

  return (
    <ScrollView style={{ backgroundColor: C.canvas }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 28, gap: 18, flexGrow: 1 }}>
      <LargeTitle title="Saved" />
      {list.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <BookmarkIcon color={C.blueText} size={30} />
          </View>
          <T style={styles.emptyTitle}>No saved poems yet</T>
          <T style={styles.emptyText}>Tap the bookmark while you read a poem to keep it here.</T>
          <PillButton title="Find a poem" onPress={() => router.navigate('/poets')} style={{ alignSelf: 'stretch', marginTop: 8 }} />
        </View>
      ) : (
        <ListGroup>
          {list.map((p, i) => (
            <ListRow
              key={p.id}
              first={i === 0}
              lead={<Tile ch={p.title[0]} bg={C.night} fg={C.gold} />}
              title={p.title}
              subtitle={`${p.poetId === 'hadraawi' ? hadraawi.name : 'Ilays'}, ${p.about}${finished.includes(p.id) ? ', read' : ''}`}
              onPress={() => router.push({ pathname: '/read/[id]', params: { id: p.id, from: 'Saved' } })}
            />
          ))}
        </ListGroup>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 8, paddingBottom: 60 },
  emptyIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  emptyTitle: { fontFamily: F.bold, fontSize: 20, color: C.ink },
  emptyText: { fontSize: 16, lineHeight: 23, color: C.muted, textAlign: 'center' },
});
