// src/app/(onboarding)/phone.tsx
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenIntro } from '@/components/screen-intro';
import { TextField } from '@/components/text-field';
import { useOnboarding } from '@/context/onboarding';

export default function Phone() {
  const { phone, setPhone, role } = useOnboarding();
  const eyebrow = `${role === 'brand' ? 'BRAND' : 'CREATOR'} VERIFICATION`;
  const valid = phone.trim().length >= 6;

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
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.footer}>
            <PrimaryButton
              label="Send OTP"
              disabled={!valid}
              onPress={() => router.push('/(onboarding)/otp')}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  fieldWrap: { marginTop: 28 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
