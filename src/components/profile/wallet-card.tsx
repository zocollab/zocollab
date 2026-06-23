// src/components/profile/wallet-card.tsx
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { PROFILE } from '@/data/profile';

export function WalletCard() {
  const { total, pending, available } = PROFILE.wallet;
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Total Balance</Text>
      <Text style={styles.total}>{total}</Text>

      <View style={styles.divider} />

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>PENDING PAYOUTS</Text>
          <Text style={styles.metricValue}>{pending}</Text>
        </View>
        <View style={[styles.metric, styles.metricRight]}>
          <Text style={styles.metricLabel}>AVAILABLE</Text>
          <Text style={styles.metricValue}>{available}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={({ pressed }) => [styles.deposit, pressed && styles.pressed]}>
          <Text style={styles.depositText}>Deposite</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.withdraw, pressed && styles.pressed]}>
          <Text style={styles.withdrawText}>Withdraw</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'rgba(55,49,49,0.38)', borderRadius: 20, padding: 16 },
  label: { color: '#878686', fontSize: 14 },
  total: { color: '#fff', fontSize: 32, fontWeight: '700', letterSpacing: -0.9, marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.18)', marginVertical: 16 },
  metrics: { flexDirection: 'row', justifyContent: 'space-between' },
  metric: { gap: 2 },
  metricRight: { alignItems: 'flex-start' },
  metricLabel: { color: '#878686', fontSize: 12, letterSpacing: 0.55 },
  metricValue: { color: '#fff', fontSize: 16, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  deposit: { flex: 1.6, height: 44, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary },
  depositText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  withdraw: { flex: 1, height: 44, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.primary },
  withdrawText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
