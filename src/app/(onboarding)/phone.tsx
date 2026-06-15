// src/app/(onboarding)/phone.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenIntro } from '@/components/screen-intro';
import { TextField } from '@/components/text-field';
import { Colors } from '@/constants/colors';
import { useOnboarding } from '@/context/onboarding';
import { toE164 } from '@/lib/phone';
import { supabase } from '@/lib/supabase';

export default function Phone() {
  const { phone, setPhone, role } = useOnboarding();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eyebrow = `${role === 'brand' ? 'BRAND' : 'CREATOR'} VERIFICATION`;
  const valid = phone.trim().length >= 6;

  async function sendOtp() {
    const e164 = toE164(phone);
    setSending(true);
    setError(null);
    const { error: otpError } = await supabase.auth.signInWithOtp({
      phone: e164,
      options: { data: { role: role ?? 'creator' } },
    });
    setSending(false);
    if (otpError) {
      setError(otpError.message);
      return;
    }
    // Persist the exact number we sent to (E.164) so OTP verification matches.
    setPhone(e164);
    router.push('/(onboarding)/otp');
  }

  return (
    <ScreenBackground>
      <ScreenHeader />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <ScreenIntro
            icon="call"
            eyebrow={eyebrow}
            title="Enter Phone Number"
            description="Receive a verification SMS code to securely lock and register your profile to our network database"
          />

          <View style={styles.fieldWrap}>
            <TextField
              label="PHONE NUMBER"
              icon="call-outline"
              placeholder="Enter Phone Number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(t) => {
                setPhone(t);
                if (error) setError(null);
              }}
              editable={!sending}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>

          <View style={styles.footer}>
            <PrimaryButton
              label={sending ? 'Sending…' : 'Send OTP'}
              disabled={!valid || sending}
              onPress={sendOtp}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  fieldWrap: { marginTop: 28 },
  error: { color: Colors.brandAccent, fontSize: 13, marginTop: 10 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
