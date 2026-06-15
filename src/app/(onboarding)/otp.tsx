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
import { useOnboarding } from '@/context/onboarding';
import { supabase } from '@/lib/supabase';

export default function Otp() {
  const { role, phone } = useOnboarding();
  const [code, setCode] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const complete = code.length === 6;

  async function onContinue() {
    // Brand path isn't wired to real auth yet (needs email OTP) — keep the mock.
    if (role === 'brand') {
      // TODO: brand email/phone OTP verification.
      router.replace('/home');
      return;
    }

    setVerifying(true);
    setError(null);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      phone,
      token: code,
      type: 'sms',
    });
    setVerifying(false);
    if (verifyError) {
      setError(verifyError.message);
      return;
    }
    // Session is now set and the profile row exists (created by the DB trigger).
    // Creators continue to link Instagram.
    router.replace('/(onboarding)/instagram');
  }

  return (
    <ScreenBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <ScreenIntro
          icon="shield-checkmark"
          eyebrow="VERIFICATION CHECK"
          title="Verify Identity Code"
          description="We sent a 6-digit code to your phone. Enter it to securely configure your profile."
        />

        <Text style={styles.label}>6-DIGIT SECURITY PIN · BUILD v2</Text>
        <OtpInput length={6} value={code} onChange={(c) => { setCode(c); if (error) setError(null); }} />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.footer}>
          <PrimaryButton
            label={verifying ? 'Verifying…' : 'Continue Onboarding'}
            disabled={!complete || verifying}
            onPress={onContinue}
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 28,
    marginBottom: 12,
  },
  error: { color: Colors.brandAccent, fontSize: 13, marginTop: 12 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
