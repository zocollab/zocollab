// src/components/screen-background.tsx
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

type Props = {
  /** A require()'d image used as the full-bleed background (exported from Figma). */
  source: number;
  children: React.ReactNode;
  /** Set false to let content reach the very edges (e.g. full-bleed buttons). */
  safe?: boolean;
};

/**
 * Full-screen background that renders the exact Figma background image edge-to-edge
 * (cover-fit, centered — matching Figma's object-cover), with content laid out on top
 * inside the safe area. Image-based so the design matches Figma pixel-for-pixel.
 */
export function ScreenBackground({ source, children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <View style={[styles.fill, { backgroundColor: Colors.bgBase }]}>
      <Image source={source} style={StyleSheet.absoluteFill} contentFit="cover" />
      <Inner style={styles.fill}>{children}</Inner>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
