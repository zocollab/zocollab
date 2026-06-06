// src/app/(onboarding)/phone.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { TextField } from '@/components/text-field';
import { Colors } from '@/constants/colors';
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
          <View style={styles.badge}>
            <Ionicons name="call" size={18} color={Colors.primary} />
          </View>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.heading}>Enter Phone Number</Text>
          <Text style={styles.paragraph}>
            Receive a verification SMS code to securely lock and register your profile to
            our network database
          </Text>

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
  badge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '22',
    marginBottom: 14,
  },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heading: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 4 },
  paragraph: { color: Colors.textMuted, fontSize: 14, marginTop: 10, lineHeight: 20 },
  fieldWrap: { marginTop: 28 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
