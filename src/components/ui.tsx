import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Image, type ImageSourcePropType, Pressable, type StyleProp, StyleSheet, Switch, Text, type TextStyle, View, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { C, F } from '@/theme/tokens';

/* ---------- text ---------- */

export function T({ style, children, ...rest }: React.ComponentProps<typeof Text>) {
  return (
    <Text style={[styles.text, style]} {...rest}>
      {children}
    </Text>
  );
}

/* ---------- icons ---------- */

export function ChevronLeft({ color = C.blueText }: { color?: string }) {
  return (
    <Svg width={13} height={22} viewBox="0 0 13 22">
      <Path d="M11 2L2 11l9 9" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronRight() {
  return (
    <Svg width={8} height={14} viewBox="0 0 8 14">
      <Path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke={C.chevron} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function BookmarkIcon({ color, filled = false, size = 22 }: { color: string; filled?: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M6 3.5h12v17l-6-4-6 4z" fill={filled ? color : 'none'} stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </Svg>
  );
}

/* ---------- pressable with iOS-style fade ---------- */

export function Tap({
  onPress,
  style,
  children,
  label,
  disabled,
  role = 'button',
}: {
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  label?: string;
  disabled?: boolean;
  role?: 'button' | 'link' | 'tab';
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityLabel={label}
      style={({ pressed }) => [style, pressed && !disabled ? { opacity: 0.55 } : null]}>
      {children}
    </Pressable>
  );
}

/* ---------- nav bar (52px, back link, centered title) ---------- */

export function NavBar({
  back = 'Today',
  onBack,
  title,
  right,
  bg = C.tabBar,
  border = C.hairline,
  link = C.blueText,
  ink = C.ink,
}: {
  back?: string;
  onBack?: () => void;
  title?: string;
  right?: ReactNode;
  bg?: string;
  border?: string;
  link?: string;
  ink?: string;
}) {
  return (
    <View style={[styles.nav, { backgroundColor: bg, borderBottomColor: border }]}>
      <View style={styles.navSide}>
        <Tap onPress={onBack ?? (() => router.back())} style={styles.back} label={`Back to ${back}`}>
          <ChevronLeft color={link} />
          <T style={[styles.backText, { color: link }]}>{back}</T>
        </Tap>
      </View>
      <T style={[styles.navTitle, { color: ink }]} numberOfLines={1}>
        {title ?? ''}
      </T>
      <View style={[styles.navSide, { alignItems: 'flex-end' }]}>{right}</View>
    </View>
  );
}

/* ---------- headings ---------- */

export function LargeTitle({ kicker, title, right }: { kicker?: string; title: string; right?: ReactNode }) {
  return (
    <View style={styles.largeRow}>
      <View style={{ gap: 2, flex: 1 }}>
        {kicker ? <T style={styles.kicker}>{kicker}</T> : null}
        <T style={styles.large} accessibilityRole="header">
          {title}
        </T>
      </View>
      {right}
    </View>
  );
}

export function SectionHeader({ title, link, onLink }: { title: string; link?: string; onLink?: () => void }) {
  return (
    <View style={styles.section}>
      <T style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </T>
      {link ? (
        <Tap onPress={onLink} role="link">
          <T style={styles.sectionLink}>{link}</T>
        </Tap>
      ) : null}
    </View>
  );
}

/* ---------- inset grouped list ---------- */

export function ListGroup({ children, inset = true }: { children: ReactNode; inset?: boolean }) {
  return <View style={[styles.group, inset && { marginHorizontal: 16 }]}>{children}</View>;
}

export function ListRow({
  lead,
  title,
  subtitle,
  onPress,
  first,
  trailing,
}: {
  lead?: ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  first?: boolean;
  trailing?: ReactNode;
}) {
  return (
    <Tap onPress={onPress} style={[styles.row, !first && styles.rowSep]} label={subtitle ? `${title}, ${subtitle}` : title}>
      {lead}
      <View style={{ flex: 1, minWidth: 0 }}>
        <T style={styles.rowTitle} numberOfLines={1}>
          {title}
        </T>
        {subtitle ? (
          <T style={styles.rowSub} numberOfLines={2}>
            {subtitle}
          </T>
        ) : null}
      </View>
      {trailing ?? (onPress ? <ChevronRight /> : null)}
    </Tap>
  );
}

export function Tile({ ch, bg, fg }: { ch: string; bg: string; fg: string }) {
  return (
    <View style={[styles.tile, { backgroundColor: bg }]}>
      <T style={[styles.tileText, { color: fg }]}>{ch}</T>
    </View>
  );
}

/** Key–value row used on About lists. */
export function KeyValue({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <View style={[styles.kv, !last && styles.kvSep]}>
      <T style={styles.kvKey}>{k}</T>
      <T style={styles.kvVal}>{v}</T>
    </View>
  );
}

export function SwitchRow({ title, value, onChange, first }: { title: string; value: boolean; onChange: (v: boolean) => void; first?: boolean }) {
  return (
    <View style={[styles.row, !first && styles.rowSep]}>
      <T style={[styles.rowTitle, { flex: 1 }]}>{title}</T>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: C.blue, false: C.seg }} thumbColor="#FFFFFF" accessibilityLabel={title} />
    </View>
  );
}

/* ---------- story ring ---------- */

export function StoryRing({
  size = 58,
  seen = false,
  photo,
  initial,
  bg = C.blue,
  fg = '#FFFFFF',
}: {
  size?: number;
  seen?: boolean;
  photo?: ImageSourcePropType;
  initial?: string;
  bg?: string;
  fg?: string;
}) {
  const outer = size + 8;
  return (
    <View style={{ width: outer, height: outer }}>
      <Svg width={outer} height={outer} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={C.blue} />
            <Stop offset="1" stopColor={C.gold} />
          </LinearGradient>
        </Defs>
        <Rect width={outer} height={outer} rx={outer / 2} fill={seen ? C.ringSeen : 'url(#ring)'} />
      </Svg>
      <View style={[styles.ringGap, { borderRadius: (outer - 6) / 2 }]}>
        {photo ? (
          <Image source={photo} style={{ width: '100%', height: '100%', borderRadius: size }} resizeMode="cover" />
        ) : (
          <View style={[styles.ringInner, { backgroundColor: bg, borderRadius: size }]}>
            <T style={{ fontFamily: F.bold, fontSize: Math.round(size * 0.38), color: fg }}>{initial}</T>
          </View>
        )}
      </View>
    </View>
  );
}

/* ---------- buttons, chips, segmented ---------- */

export function PillButton({
  title,
  onPress,
  height = 46,
  bg = C.blue,
  color = '#FFFFFF',
  font = F.semibold,
  style,
}: {
  title: string;
  onPress?: () => void;
  height?: number;
  bg?: string;
  color?: string;
  font?: string;
  style?: ViewStyle;
}) {
  return (
    <Tap onPress={onPress} style={[styles.pill, { height, borderRadius: height / 2, backgroundColor: bg }, style ?? {}]} label={title}>
      <T style={{ fontFamily: font, fontSize: 16, color }}>{title}</T>
    </Tap>
  );
}

export function Chip({ text, bg = C.goldSoft, color = C.goldInk, style }: { text: string; bg?: string; color?: string; style?: TextStyle }) {
  return <T style={[styles.chip, { backgroundColor: bg, color }, style]}>{text}</T>;
}

export function Segmented<V extends string>({
  options,
  value,
  onChange,
  bg = C.seg,
  on = '#FFFFFF',
  ink = C.ink,
  stretch = true,
}: {
  options: { value: V; label: ReactNode; a11y?: string }[];
  value: V | null;
  onChange: (v: V) => void;
  bg?: string;
  on?: string;
  ink?: string;
  stretch?: boolean;
}) {
  return (
    <View style={[styles.seg, { backgroundColor: bg }]} accessibilityRole="tablist">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={o.a11y}
            style={[styles.segBtn, stretch ? { flex: 1 } : { paddingHorizontal: 14 }, selected && [styles.segOn, { backgroundColor: on }]]}>
            {typeof o.label === 'string' ? <T style={[styles.segText, { color: ink }]}>{o.label}</T> : o.label}
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- photo hero gradient ---------- */

export function HeroShade() {
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 10 10">
      <Defs>
        <LinearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={C.night} stopOpacity={0.3} />
          <Stop offset="0.25" stopColor={C.night} stopOpacity={0} />
          <Stop offset="0.45" stopColor={C.night} stopOpacity={0} />
          <Stop offset="1" stopColor={C.night} stopOpacity={0.9} />
        </LinearGradient>
      </Defs>
      <Rect width={10} height={10} fill="url(#shade)" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  text: { fontFamily: F.regular, color: C.ink },
  nav: { height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  navSide: { flex: 1, minWidth: 0 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 44, paddingHorizontal: 8, alignSelf: 'flex-start' },
  backText: { fontSize: 17 },
  navTitle: { fontFamily: F.semibold, fontSize: 17, maxWidth: '50%' },
  largeRow: { paddingTop: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  kicker: { fontSize: 15, color: C.muted },
  large: { fontFamily: F.heavy, fontSize: 34, letterSpacing: -1, lineHeight: 39 },
  section: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 20 },
  sectionTitle: { fontFamily: F.bold, fontSize: 21, letterSpacing: -0.4 },
  sectionLink: { fontSize: 16, color: C.blueText },
  group: { backgroundColor: C.surface, borderRadius: 14, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 8, paddingRight: 16, marginLeft: 16 },
  rowSep: { borderTopWidth: 1, borderTopColor: C.separator },
  rowTitle: { fontFamily: F.semibold, fontSize: 17, letterSpacing: -0.2 },
  rowSub: { fontSize: 14, color: C.muted },
  tile: { width: 36, height: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  tileText: { fontFamily: F.heavy, fontSize: 17 },
  kv: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 12 },
  kvSep: { borderBottomWidth: 1, borderBottomColor: C.separator },
  kvKey: { fontSize: 16, color: C.muted },
  kvVal: { fontSize: 16, fontFamily: F.semibold, textAlign: 'right', flexShrink: 1 },
  ringGap: { position: 'absolute', top: 3, left: 3, right: 3, bottom: 3, backgroundColor: '#FFFFFF', padding: 3 },
  ringInner: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  pill: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  chip: { borderRadius: 10, paddingVertical: 4, paddingHorizontal: 10, fontSize: 13, fontFamily: F.semibold, overflow: 'hidden' },
  seg: { flexDirection: 'row', padding: 2, borderRadius: 10 },
  segBtn: { height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  segOn: { shadowColor: C.ink, shadowOpacity: 0.15, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  segText: { fontFamily: F.semibold, fontSize: 14 },
});
