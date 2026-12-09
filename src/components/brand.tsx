import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { C, F, STAR_PATH } from '@/theme/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** The Ilays star (24×24 viewBox). */
export function Star({ size, fill }: { size: number; fill: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={STAR_PATH} fill={fill} />
    </Svg>
  );
}

const RAYS: [string, number][] = [
  ['M22 58 H98', 1],
  ['M31 72 H89', 0.8],
  ['M26 86 H94', 0.6],
  ['M40 100 H80', 0.4],
];

/**
 * The Ilays logo: a star above four lines of light, like lines of a poem.
 * With `drawRays`, the four lines draw in one after another.
 */
export function Logo({
  size,
  star = '#FFFFFF',
  ray = C.gold,
  drawRays = false,
  label = 'Ilays logo',
}: {
  size: number;
  star?: string;
  ray?: string;
  drawRays?: boolean;
  label?: string;
}) {
  const progress = useState(() => RAYS.map(() => new Animated.Value(drawRays ? 80 : 0)))[0];

  useEffect(() => {
    if (!drawRays) return;
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      if (reduce) {
        progress.forEach((v) => v.setValue(0));
        return;
      }
      Animated.stagger(
        140,
        progress.map((v) =>
          Animated.timing(v, { toValue: 0, duration: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        ),
      ).start();
    });
    return () => {
      cancelled = true;
    };
  }, [drawRays, progress]);

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" accessibilityRole="image" accessibilityLabel={label}>
      <G transform="translate(37.8 4) scale(1.85)">
        <Path d={STAR_PATH} fill={star} />
      </G>
      {RAYS.map(([d, o], i) => (
        <AnimatedPath
          key={d}
          d={d}
          stroke={ray}
          strokeWidth={7}
          strokeLinecap="round"
          opacity={o}
          strokeDasharray={drawRays ? [80, 80] : undefined}
          strokeDashoffset={drawRays ? progress[i] : undefined}
        />
      ))}
    </Svg>
  );
}

/** "ılays" with a gold star as the dot of the i. */
export function Wordmark({ px, color, star = C.gold }: { px: number; color: string; star?: string }) {
  const st = Math.round(px * 0.26);
  const text = { fontFamily: F.heavy, fontSize: px, lineHeight: px * 1.15, letterSpacing: -px * 0.045, color };
  return (
    <View style={styles.row} accessible accessibilityLabel="Ilays">
      <View>
        <Text style={text}>ı</Text>
        <View style={[styles.tittle, { top: px * 0.1 - Math.round(px * 0.06), marginLeft: -st / 2 - (px * 0.045) / 2 }]}>
          <Star size={st} fill={star} />
        </View>
      </View>
      <Text style={text}>lays</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  tittle: { position: 'absolute', left: '50%' },
});
