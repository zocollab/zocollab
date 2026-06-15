// src/app/(onboarding)/instagram.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenIntro } from '@/components/screen-intro';
import { TextField } from '@/components/text-field';
import { useAuth } from '@/context/auth';
import { supabase } from '@/lib/supabase';

const INSTAGRAM_GRADIENT = ['#C13584', '#E1306C', '#F56040'] as const;

/** Strip a leading "@" and whitespace from the entered User ID. */
function normalizeHandle(raw: string): string {
  return raw.trim().replace(/^@+/, '').replace(/\s+/g, '');
}

export default function Instagram() {
  // The User ID is saved as the creator's Instagram handle. The Password field is
  // intentionally inert — it is never stored or transmitted (collecting a third
  // party's password is unsafe and violates Meta's terms). Real integration will
  // replace it with OAuth.
  const { session, refreshProfile } = useAuth();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);

  // End of onboarding — persist the handle (if any), mark complete, go to the app.
  async function finish(withHandle: boolean) {
    if (saving) return;
    if (!session) {
      router.replace('/(onboarding)/welcome');
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        instagram_handle: withHandle ? normalizeHandle(userId) || null : null,
        onboarding_completed: true,
      })
      .eq('id', session.user.id);
    setSaving(false);
    if (error) {
      Alert.alert('Something went wrong', error.message);
      return;
    }
    await refreshProfile();
    router.replace('/home');
  }

  return (
    <ScreenBackground>
      <ScreenHeader action={{ label: 'SKIP', onPress: () => finish(false) }} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <ScreenIntro
            badge={
              <LinearGradient colors={INSTAGRAM_GRADIENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
                <Ionicons name="logo-instagram" size={20} color="#fff" />
              </LinearGradient>
            }
            eyebrow="SECURITY SANDBOX API"
            title="Link Instagram Profile"
            description="Our system calls Meta APIs to fetch your active reach stats, audience hubs, and niche classifications."
          />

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
            <Pressable onPress={() => finish(true)} style={({ pressed }) => pressed && styles.pressed}>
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
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
