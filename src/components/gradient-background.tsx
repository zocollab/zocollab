// src/components/gradient-background.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  /** Set false to let content reach the very edges (e.g. full-bleed buttons). */
  safe?: boolean;
};

export function GradientBackground({ children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <LinearGradient
      colors={Colors.bgGradient}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.fill}
    >
      <Inner style={styles.fill}>{children}</Inner>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
