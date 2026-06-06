// src/app/(onboarding)/otp.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { OtpInput } from '@/components/otp-input';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';

export default function Otp() {
  const [code, setCode] = useState('');
  const complete = code.length === 4;

  return (
    <ScreenBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <View style={styles.badge}>
          <Ionicons name="shield-checkmark" size={18} color={Colors.primary} />
        </View>
        <Text style={styles.eyebrow}>VERIFICATION CHECK</Text>
        <Text style={styles.heading}>Verify Identity Code</Text>
        <Text style={styles.paragraph}>
          We sent a 4-digit code to your workspace inbox. Enter code to securely configure
          profiles.
        </Text>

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
