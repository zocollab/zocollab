import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

/**
 * Root layout: wraps every screen in the app.
 * - SafeAreaProvider lets screens read device safe-area insets (notch, home bar).
 *   Required because our screens use <SafeAreaView> from react-native-safe-area-context.
 * - ThemeProvider gives all screens automatic light/dark colors.
 * - <Stack /> means screens are pushed/popped like a stack of cards.
 *   Each file in src/app becomes a screen (this is Expo Router).
 */
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="auto" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
