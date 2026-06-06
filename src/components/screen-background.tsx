// src/components/screen-background.tsx
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  /** Set false to let content reach the very edges (e.g. full-bleed buttons). */
  safe?: boolean;
};

/**
 * Shared onboarding background. Rebuilt as smooth vector gradients (NOT a raster
 * image) so it never bands and stays sharp at any resolution. Colors are sampled
 * directly from the Figma background asset: a blue glow in the upper area peaking
 * ~15% down, fading to near-black mid-screen, with a faint blue glow at the bottom.
 */
export function ScreenBackground({ children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <View style={[styles.fill, { backgroundColor: Colors.bgBase }]}>
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          {/* Upper blue glow (peak ~#25539d at ~15% height), fading to the base. */}
          <RadialGradient id="topGlow" cx="50%" cy="15%" rx="82%" ry="44%" fx="53%" fy="13%">
            <Stop offset="0%" stopColor="#2A56A6" stopOpacity={1} />
            <Stop offset="38%" stopColor="#173A6E" stopOpacity={1} />
            <Stop offset="68%" stopColor="#0A1B30" stopOpacity={1} />
            <Stop offset="100%" stopColor={Colors.bgBase} stopOpacity={0} />
          </RadialGradient>
          {/* Faint blue glow rising from the very bottom edge (~#0a2d5e). */}
          <RadialGradient id="bottomGlow" cx="50%" cy="100%" rx="75%" ry="24%" fx="50%" fy="100%">
            <Stop offset="0%" stopColor="#0B2E60" stopOpacity={0.95} />
            <Stop offset="100%" stopColor={Colors.bgBase} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={Colors.bgBase} />
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#topGlow)" />
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#bottomGlow)" />
      </Svg>
      <Inner style={styles.fill}>{children}</Inner>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
