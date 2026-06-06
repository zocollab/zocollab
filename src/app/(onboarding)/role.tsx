// src/app/(onboarding)/role.tsx
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { RoleCard } from '@/components/role-card';
import { ScreenBackground } from '@/components/screen-background';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';
import { useOnboarding, type Role } from '@/context/onboarding';

export default function RoleSelect() {
  const { setRole } = useOnboarding();

  function choose(role: Role) {
    setRole(role);
    // Creator verifies by phone; Brand signs in with email/phone. Brands skip Instagram.
    router.push(role === 'brand' ? '/(onboarding)/brand-signin' : '/(onboarding)/phone');
  }

  return (
    <ScreenBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <Text style={styles.title}>Where Creators{'\n'}Meet Brands</Text>
        <Text style={styles.subtitle}>
          Collaborate, grow, and build{' '}
          <Text style={styles.accent}>meaningful partnerships.</Text>
        </Text>

        <Text style={styles.choose}>Choose how you want to get started</Text>

        <View style={styles.cards}>
          <RoleCard
            icon="sparkles"
            title="Creator"
            subtitle="Showcase your influence and connect with amazing brands."
            accent={Colors.creatorAccent}
            onPress={() => choose('creator')}
          />
          <RoleCard
            icon="business"
            title="Brand"
            subtitle="Discover creators and launch impactful campaigns."
            accent={Colors.brandAccent}
            onPress={() => choose('brand')}
          />
        </View>

        <Text style={styles.footer}>Secure   •   Built for Collaboration   •   Trusted</Text>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  title: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 34,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  accent: { color: Colors.primary, fontWeight: '600' },
  choose: { color: Colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 22, marginBottom: 14 },
  cards: { gap: 14 },
  footer: { color: Colors.textFaint, fontSize: 11, textAlign: 'center', marginTop: 'auto', marginBottom: 8 },
});
