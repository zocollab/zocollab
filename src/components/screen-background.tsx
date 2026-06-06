// src/components/screen-background.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  /** Set false to let content reach the very edges (e.g. full-bleed buttons). */
  safe?: boolean;
};

// Stops sampled from the Figma background (center column, top -> bottom): a blue
// glow near the top, fading to near-black mid-screen, with a faint blue glow at the
// bottom. Rendered as a native/CSS gradient (smooth + dithered, never grainy).
const COLORS = [
  '#07152B', '#244C95', '#19386C', '#050D18', '#02040C', '#01030A', '#03101F', '#0A2A55', '#0B2E60',
] as const;
const LOCATIONS = [0, 0.13, 0.25, 0.4, 0.52, 0.66, 0.8, 0.92, 1] as const;

/**
 * Shared onboarding background, reconstructed natively (not a raster image) for
 * crisp, band-free quality. A near-vertical gradient with a slight diagonal sweep,
 * approximating the Figma design.
 */
export function ScreenBackground({ children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <View style={[styles.fill, { backgroundColor: Colors.bgBase }]}>
      <LinearGradient
        colors={COLORS}
        locations={LOCATIONS}
        start={{ x: 0.25, y: 0 }}
        end={{ x: 0.05, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Inner style={styles.fill}>{children}</Inner>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
