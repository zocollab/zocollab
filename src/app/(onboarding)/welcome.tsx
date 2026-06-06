// src/app/(onboarding)/welcome.tsx
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';

// Exact assets exported from Figma (file PCAQOGUpH8Emr1Ljg5Ft3J, welcome frame 1:3642).
const BG = require('../../../assets/figma/onboarding/welcome/bg.png');
const LOGO = require('../../../assets/figma/onboarding/welcome/logo.png');

export default function Welcome() {
  return (
    <ScreenBackground source={BG}>
      <View style={styles.container}>
        <View style={styles.center}>
          {/* ZoCollab wordmark is a logo image in Figma (267x59), not text. */}
          <Image source={LOGO} style={styles.logo} contentFit="contain" />
        </View>
        <PrimaryButton label="Get Started" onPress={() => router.push('/(onboarding)/role')} />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 267, height: 59 },
});
