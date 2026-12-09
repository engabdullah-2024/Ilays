import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Logo } from '@/components/brand';
import { T } from '@/components/ui';
import { C, F } from '@/theme/tokens';

/** Same size as the native splash image (app.json: imageWidth 160), so the hand-over is seamless. */
const LOGO = 160;

/**
 * Opening screen in the style of big-company apps: the logo alone in the middle,
 * and "from TTMCHANGE" at the bottom. Tap anywhere (or wait) to open Today.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const insets = useSafeAreaInsets();
  const [foot] = useState(() => new Animated.Value(0));
  const [fade] = useState(() => new Animated.Value(1));
  const closing = useRef(false);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    Animated.timing(fade, { toValue: 0, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => onDone());
  }, [fade, onDone]);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) foot.setValue(1);
      else Animated.timing(foot, { toValue: 1, duration: 450, delay: 150, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    });
    const t = setTimeout(close, 1300);
    return () => clearTimeout(t);
  }, [foot, close]);

  const rise = foot.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  return (
    <Animated.View style={[styles.root, { opacity: fade }]}>
      <Pressable style={styles.fill} onPress={close} accessibilityRole="button" accessibilityLabel="Ilays, from TTMCHANGE. Tap to open">
        <View style={styles.center}>
          <Logo size={LOGO} />
        </View>
        <Animated.View style={[styles.foot, { bottom: Math.max(insets.bottom, 12) + 28, opacity: foot, transform: [{ translateY: rise }] }]}>
          <T style={styles.from}>from</T>
          <T style={styles.brand}>TTMCHANGE</T>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, backgroundColor: C.night, zIndex: 10 },
  fill: { flex: 1 },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  foot: { position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 2 },
  from: { fontFamily: F.medium, fontSize: 14, color: C.nightMuted },
  brand: { fontFamily: F.heavy, fontSize: 17, letterSpacing: 1.2, color: '#FFFFFF' },
});
