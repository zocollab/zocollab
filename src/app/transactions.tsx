// src/app/transactions.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { TransactionItem } from '@/components/transactions/transaction-item';
import { Colors } from '@/constants/colors';
import { TRANSACTIONS, type Transaction } from '@/data/transactions';

/** Group transactions into ordered date sections, preserving list order. */
function groupByDate(items: Transaction[]): { date: string; items: Transaction[] }[] {
  const groups: { date: string; items: Transaction[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.date === item.date) last.items.push(item);
    else groups.push({ date: item.date, items: [item] });
  }
  return groups;
}

export default function Transactions() {
  const insets = useSafeAreaInsets();
  const groups = groupByDate(TRANSACTIONS);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Transaction" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={({ pressed }) => [styles.filters, pressed && styles.pressed]}>
          <Ionicons name="options-outline" size={18} color="#fff" />
          <Text style={styles.filtersText}>Filters</Text>
        </Pressable>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Filtered totals</Text>
          <Text style={styles.infoBody}>Select a filter to get a breakdown of your earnings, fees, and taxes.</Text>
        </View>

        <Text style={styles.recent}>Recent transactions</Text>
        <View style={styles.separator} />

        <View style={styles.list}>
          {groups.map((group) => (
            <View key={group.date} style={styles.group}>
              <View style={styles.dateChip}>
                <Text style={styles.dateText}>{group.date}</Text>
              </View>
              {group.items.map((item) => (
                <TransactionItem key={item.id} item={item} />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },

  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#fff',
  },
  filtersText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  infoBox: {
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  infoTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  infoBody: { color: '#fff', fontSize: 14, lineHeight: 22 },

  recent: { color: '#fff', fontSize: 20, fontWeight: '600' },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.2)', marginTop: -8 },

  list: { gap: 24 },
  group: { gap: 8 },
  dateChip: { alignSelf: 'stretch', backgroundColor: 'rgba(53,53,52,0.2)', borderRadius: 4, paddingHorizontal: 16, paddingVertical: 4 },
  dateText: { color: '#D5D5D5', fontSize: 12, fontWeight: '600' },

  pressed: { opacity: 0.85 },
});
