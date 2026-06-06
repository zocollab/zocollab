// src/app/(onboarding)/welcome.tsx
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/colors';

export default function Welcome() {
  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.wordmark}>ZoCollab</Text>
        </View>
        <PrimaryButton label="Get Started" onPress={() => router.push('/(onboarding)/role')} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingBottom: 24 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wordmark: {
    color: Colors.textPrimary,
    fontSize: 44,
    fontWeight: '500',
    // System serif approximation of the Figma wordmark; refine font later.
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  },
});
