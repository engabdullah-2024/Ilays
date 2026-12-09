import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

import { Intro } from '@/components/intro';
import { C } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold });
  const [intro, setIntro] = useState(true);
  const closeIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <View style={{ flex: 1, backgroundColor: C.night }}>
      <StatusBar style={intro ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.canvas } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="read/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="developer" options={{ animation: 'slide_from_right', contentStyle: { backgroundColor: C.night } }} />
        <Stack.Screen name="done/[id]" options={{ animation: 'slide_from_bottom', contentStyle: { backgroundColor: C.night } }} />
      </Stack>
      {intro ? <Intro onDone={closeIntro} /> : null}
    </View>
  );
}
