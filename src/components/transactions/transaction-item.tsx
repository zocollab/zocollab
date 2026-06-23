// src/components/transactions/transaction-item.tsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import type { Transaction, TxnIcon, TxnStatus } from '@/data/transactions';

function LeadingIcon({ icon }: { icon: TxnIcon }) {
  return (
    <View style={styles.badge}>
      {icon === 'cart' ? (
        <Ionicons name="cart-outline" size={19} color="#fff" />
      ) : icon === 'bank' ? (
        <MaterialCommunityIcons name="bank-outline" size={19} color="#fff" />
      ) : (
        <Ionicons name="star-outline" size={19} color="#fff" />
      )}
    </View>
  );
}

function StatusBadge({ status }: { status: TxnStatus }) {
  const added = status === 'ADDED';
  return (
    <View style={[styles.statusBadge, added ? styles.statusAdded : styles.statusCompleted]}>
      <Text style={[styles.statusText, added ? styles.statusTextAdded : styles.statusTextCompleted]}>{status}</Text>
    </View>
  );
}

function Amount({ amount }: { amount: string }) {
  return (
    <View style={styles.amountRow}>
      <Text style={styles.amount}>{amount}</Text>
      <Ionicons name="chevron-forward" size={15} color="rgba(255,255,255,0.55)" />
    </View>
  );
}

export function TransactionItem({ item }: { item: Transaction }) {
  // Milestone layout: no leading icon; shows a person row + status below.
  if (item.person) {
    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.milestoneText}>
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
            {item.subtitle ? <Text style={styles.subtitle}>{item.subtitle}</Text> : null}
          </View>
          <Amount amount={item.amount} />
        </View>
        <View style={styles.personRow}>
          <View style={styles.personLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.person.initials}</Text>
            </View>
            <Text style={styles.personName}>{item.person.name}</Text>
          </View>
          {item.status ? <StatusBadge status={item.status} /> : null}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          {item.icon ? <LeadingIcon icon={item.icon} /> : null}
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        </View>
        <Amount amount={item.amount} />
      </View>
      {item.status ? (
        <View style={styles.statusWrap}>
          <StatusBadge status={item.status} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 16, flexShrink: 1 },
  badge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#201F1F', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 16, flexShrink: 1 },
  subtitle: { color: '#D5D5D5', fontSize: 12, fontWeight: '600', marginTop: 2 },

  amountRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  amount: { color: '#fff', fontSize: 16 },

  milestoneText: { flex: 1, paddingRight: 12 },

  personRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  personLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: { width: 24, height: 24, borderRadius: 6, backgroundColor: '#353534', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  personName: { color: '#D5D5D5', fontSize: 12, fontWeight: '600' },

  statusWrap: { alignSelf: 'flex-start' },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  statusCompleted: { backgroundColor: '#201F1F' },
  statusAdded: { backgroundColor: 'rgba(255,255,255,0.1)' },
  statusText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  statusTextCompleted: { color: '#D5D5D5' },
  statusTextAdded: { color: '#fff' },
});
