// src/app/(onboarding)/brand-signin.tsx
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenIntro } from '@/components/screen-intro';
import { TextField } from '@/components/text-field';
import { useOnboarding } from '@/context/onboarding';

export default function BrandSignIn() {
  // Brands sign in with an email OR phone; stored in the shared `phone` field.
  const { phone, setPhone } = useOnboarding();
  const valid = phone.trim().length >= 4;

  return (
    <ScreenBackground>
      <ScreenHeader />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <ScreenIntro
            icon="mail"
            eyebrow="SECURE LOGIN"
            title="Sign in with Email/Phone number"
            description="Receive a verification SMS code to securely lock and register your profile on to our network database"
          />

          <View style={styles.fieldWrap}>
            <TextField
              label="BRAND EMAIL/PHONE NUMBER"
              icon="mail-outline"
              placeholder="Enter Company Mail ID/Phone number"
              autoCapitalize="none"
              keyboardType="email-address"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.footer}>
            <PrimaryButton
              label="Send One-Time Pin"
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
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  fieldWrap: { marginTop: 28 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
