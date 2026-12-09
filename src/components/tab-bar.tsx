import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { T } from '@/components/ui';
import { C, F, STAR_PATH } from '@/theme/tokens';

type Kind = 'index' | 'poets' | 'saved' | 'me';

export function TabIcon({ kind, color, on }: { kind: Kind; color: string; on: boolean }) {
  const f = on ? color : 'none';
  const s = { stroke: color, strokeWidth: 1.8 };
  return (
    <Svg width={26} height={26} viewBox="0 0 24 24">
      {kind === 'index' && <Path d={STAR_PATH} fill={f} {...s} strokeLinejoin="round" />}
      {kind === 'poets' && (
        <>
          <Circle cx={9} cy={8} r={3.5} fill={f} {...s} />
          <Path d="M2.5 20a6.5 6.5 0 0 1 13 0z" fill={f} {...s} strokeLinejoin="round" />
          <Circle cx={17} cy={9} r={2.8} fill="none" {...s} />
          <Path d="M17.5 14.5a5 5 0 0 1 4 5" fill="none" {...s} strokeLinecap="round" />
        </>
      )}
      {kind === 'saved' && <Path d="M6 3.5h12v17l-6-4-6 4z" fill={f} {...s} strokeLinejoin="round" />}
      {kind === 'me' && (
        <>
          <Circle cx={12} cy={12} r={9.5} fill="none" {...s} />
          <Circle cx={12} cy={10} r={3.2} fill={f} {...s} />
          <Path d="M6.5 18.5a6.5 6.5 0 0 1 11 0" fill="none" {...s} strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}

const LABELS: Record<Kind, string> = { index: 'Today', poets: 'Poets', saved: 'Saved', me: 'Me' };

/** iOS-style tab bar: 58px of tabs above the system inset, blur-tinted, hairline top. */
export function TabBar({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]} accessibilityRole="tablist">
      {state.routes.map((route, i) => {
        const on = i === state.index;
        const kind = route.name as Kind;
        const color = on ? C.blueText : C.inactive;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={LABELS[kind]}
            onPress={() => {
              const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!on && !e.defaultPrevented) navigateToTab(route.key);
            }}
            style={styles.tab}>
            <TabIcon kind={kind} color={color} on={on} />
            <T style={[styles.label, { color, fontFamily: on ? F.semibold : F.medium }]}>{LABELS[kind]}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: C.tabBar, borderTopWidth: 1, borderTopColor: C.tabBorder },
  tab: { flex: 1, alignItems: 'center', gap: 2, paddingTop: 7, minHeight: 58 },
  label: { fontSize: 11 },
});
