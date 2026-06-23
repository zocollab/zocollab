// src/components/profile/stat-card.tsx
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = { icon: ReactNode; badgeColor: string; label: string; value: string };

export function StatCard({ icon, badgeColor, label, value }: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.badge, { backgroundColor: badgeColor }]}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 96,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(55,49,49,0.38)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  badge: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  label: { color: '#fff', fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  value: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
