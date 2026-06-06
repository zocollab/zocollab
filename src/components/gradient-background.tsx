// src/components/gradient-background.tsx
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
 * Full-screen dark background with a soft blue radial glow in the upper area,
 * matching the Figma onboarding screens. The glow is an SVG radial gradient
 * (LinearGradient can't do radial) layered over a near-black base.
 */
export function GradientBackground({ children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <View style={[styles.fill, { backgroundColor: Colors.bgBase }]}>
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="zoGlow" cx="50%" cy="28%" rx="85%" ry="60%" fx="50%" fy="24%">
            <Stop offset="0%" stopColor={Colors.glow[0]} stopOpacity={0.95} />
            <Stop offset="35%" stopColor={Colors.glow[1]} stopOpacity={0.9} />
            <Stop offset="70%" stopColor={Colors.glow[2]} stopOpacity={0.95} />
            <Stop offset="100%" stopColor={Colors.glow[3]} stopOpacity={1} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#zoGlow)" />
      </Svg>
      <Inner style={styles.fill}>{children}</Inner>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
