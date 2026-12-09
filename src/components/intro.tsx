import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Logo, Wordmark } from '@/components/brand';
import { T } from '@/components/ui';
import { C, F } from '@/theme/tokens';

/** The canvas splash: night sky, gold glow, logo + wordmark. Tap anywhere (or wait) to open Today. */
export function Intro({ onDone }: { onDone: () => void }) {
  const a = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) a.setValue(1);
      else Animated.timing(a, { toValue: 1, duration: 600, easing: Easing.bezier(0.2, 0.8, 0.2, 1), useNativeDriver: true }).start();
    });
    const t = setTimeout(onDone, 1400);
    return () => clearTimeout(t);
  }, [a, onDone]);

  const scale = a.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] });

  return (
    <Pressable style={styles.root} onPress={onDone} accessibilityRole="button" accessibilityLabel="Open Ilays">
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="43%" r="62%">
            <Stop offset="0" stopColor={C.gold} stopOpacity={0.22} />
            <Stop offset="0.62" stopColor={C.gold} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#glow)" />
      </Svg>
      <View style={{ flex: 1 }} />
      <Animated.View style={{ alignItems: 'center', gap: 22, opacity: a, transform: [{ scale }] }}>
        <Logo size={132} />
        <Wordmark px={56} color="#FFFFFF" />
      </Animated.View>
      <View style={{ flex: 1 }} />
      <View style={styles.foot}>
        <T style={{ fontSize: 13, color: C.nightMuted }}>Somali poems for</T>
        <T style={{ fontSize: 16, fontFamily: F.bold, letterSpacing: -0.2, color: '#FFFFFF' }}>young readers</T>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, backgroundColor: C.night, alignItems: 'center', zIndex: 10 },
  foot: { marginBottom: 44, alignItems: 'center', gap: 4 },
});
