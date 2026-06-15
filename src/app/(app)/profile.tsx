// src/app/(app)/profile.tsx
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/auth';

export default function Profile() {
  const { profile, signOut } = useAuth();

  async function onSignOut() {
    await signOut();
    router.replace('/(onboarding)/welcome');
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.sub}>Coming soon</Text>
      {profile?.instagram_handle ? (
        <Text style={styles.handle}>@{profile.instagram_handle}</Text>
      ) : null}

      <Pressable onPress={onSignOut} style={({ pressed }) => [styles.signOut, pressed && styles.pressed]}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgBase },
  title: { color: Colors.textPrimary, fontSize: 22, fontWeight: '700' },
  sub: { color: Colors.textMuted, fontSize: 14, marginTop: 6 },
  handle: { color: Colors.primary, fontSize: 15, fontWeight: '600', marginTop: 14 },
  signOut: {
    marginTop: 28,
    height: 46,
    paddingHorizontal: 28,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
