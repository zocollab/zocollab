// src/components/profile/social-stat-card.tsx
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import type { SocialPlatform, SocialStat } from '@/data/profile';

const ICON: Record<SocialPlatform, { name: keyof typeof Ionicons.glyphMap; color: string }> = {
  instagram: { name: 'logo-instagram', color: '#E1306C' },
  facebook: { name: 'logo-facebook', color: '#1877F2' },
  youtube: { name: 'logo-youtube', color: '#FF0000' },
};

export function SocialStatCard({ stat }: { stat: SocialStat }) {
  const icon = ICON[stat.platform];
  return (
    <View style={styles.card}>
      <Ionicons name={icon.name} size={24} color={icon.color} />
      <Text style={styles.count}>{stat.count}</Text>
      <Text style={styles.growth}>{stat.growth}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#141516', borderRadius: 8, padding: 8, gap: 6 },
  count: { color: '#fff', fontSize: 20, fontWeight: '700' },
  growth: { color: '#94d1b2', fontSize: 10 },
});
