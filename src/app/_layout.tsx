import {
  PlayfairDisplay_500Medium,
  PlayfairDisplay_600SemiBold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '@/context/auth';

// Keep the splash screen up until our custom fonts have loaded.
SplashScreen.preventAutoHideAsync();

/**
 * Root layout: wraps every screen in the app.
 * - Loads the Playfair Display serif used for the ZoCollab wordmark/titles.
 * - SafeAreaProvider lets screens read device safe-area insets (notch, home bar).
 *   Required because our screens use <SafeAreaView> from react-native-safe-area-context.
 * - ThemeProvider gives all screens automatic light/dark colors.
 * - <Stack /> means screens are pushed/popped like a stack of cards.
 *   Each file in src/app becomes a screen (this is Expo Router).
 */
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_500Medium,
    PlayfairDisplay_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack screenOptions={{ headerShown: false }} />
          <StatusBar style="auto" />
        </ThemeProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
