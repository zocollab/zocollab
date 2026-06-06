// src/app/(onboarding)/otp.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { OtpInput } from '@/components/otp-input';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenIntro } from '@/components/screen-intro';
import { Colors } from '@/constants/colors';

export default function Otp() {
  const [code, setCode] = useState('');
  const complete = code.length === 4;

  return (
    <ScreenBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <ScreenIntro
          icon="shield-checkmark"
          eyebrow="VERIFICATION CHECK"
          title="Verify Identity Code"
          description="We sent a 4-digit code to your workspace inbox. Enter code to securely configure profiles."
        />

        <Text style={styles.label}>4-DIGIT SECURITY PIN</Text>
        <OtpInput value={code} onChange={setCode} />

        <View style={styles.footer}>
          <PrimaryButton
            label="Continue Onboarding"
            disabled={!complete}
            onPress={() => router.push('/(onboarding)/instagram')}
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 28,
    marginBottom: 12,
  },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
