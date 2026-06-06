// src/app/(onboarding)/instagram.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { TextField } from '@/components/text-field';
import { Colors } from '@/constants/colors';

const INSTAGRAM_GRADIENT = ['#C13584', '#E1306C', '#F56040'] as const;

export default function Instagram() {
  // UI-only pass: these fields are intentionally inert. The real integration will
  // replace the password field with Instagram/Facebook OAuth — credentials are never
  // collected or transmitted from here. See spec 2026-06-06-onboarding-auth-flow-design.
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  // End of this onboarding pass — return to the app root.
  const finish = () => router.replace('/');

  return (
    <ScreenBackground>
      <ScreenHeader action={{ label: 'SKIP', onPress: finish }} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <LinearGradient colors={INSTAGRAM_GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
            <Ionicons name="logo-instagram" size={20} color="#fff" />
          </LinearGradient>
          <Text style={styles.eyebrow}>SECURITY SANDBOX API</Text>
          <Text style={styles.heading}>Link Instagram Profile</Text>
          <Text style={styles.paragraph}>
            Our system calls Meta APIs to fetch your active reach stats, audience hubs, and
            niche classifications.
          </Text>

          <View style={styles.fields}>
            <TextField
              label="USER ID"
              icon="person-outline"
              placeholder="Enter User ID"
              autoCapitalize="none"
              value={userId}
              onChangeText={setUserId}
            />
            <TextField
              label="PASSWORD"
              icon="lock-closed-outline"
              placeholder="Enter Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.footer}>
            <Pressable onPress={finish} style={({ pressed }) => pressed && styles.pressed}>
              <LinearGradient
                colors={INSTAGRAM_GRADIENT}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.authButton}
              >
                <Text style={styles.authLabel}>Authorize Meta Access</Text>
              </LinearGradient>
            </Pressable>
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
    marginBottom: 14,
  },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heading: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 4 },
  paragraph: { color: Colors.textMuted, fontSize: 14, marginTop: 10, lineHeight: 20 },
  fields: { marginTop: 28, gap: 18 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
  authButton: {
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authLabel: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
