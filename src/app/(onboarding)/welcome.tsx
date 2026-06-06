// src/app/(onboarding)/welcome.tsx
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { Colors } from '@/constants/colors';

export default function Welcome() {
  return (
    <ScreenBackground>
      <View style={styles.container}>
        <View style={styles.center}>
          {/* Native serif wordmark (vector text = always crisp). */}
          <Text style={styles.wordmark}>ZoCollab</Text>
        </View>
        <PrimaryButton label="Get Started" onPress={() => router.push('/(onboarding)/role')} />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wordmark: {
    color: Colors.textPrimary,
    fontSize: 40,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  },
});
