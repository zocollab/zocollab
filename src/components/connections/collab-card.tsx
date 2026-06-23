// src/components/connections/collab-card.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { Collab } from '@/data/collabs';

const RED = '#FF383C';

export function CollabCard({ item }: { item: Collab }) {
  const requested = item.status === 'requested';
  const declined = item.status === 'declined';

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.who}>
          <LinearGradient colors={['#F56040', '#C13584', '#7C5CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ring}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} contentFit="cover" />
          </LinearGradient>
          <View>
            <Text style={styles.handle}>{item.handle}</Text>
            <Text style={styles.reach}>{item.reach}</Text>
          </View>
        </View>

        {requested ? (
          <Text style={styles.sentAgo}>{item.sentAgo}</Text>
        ) : declined ? (
          <View style={styles.declinedTag}>
            <Text style={styles.declinedText}>CREATOR DECLINED</Text>
          </View>
        ) : (
          <View style={styles.amountPill}>
            <Text style={styles.amountPillText}>{item.amount}</Text>
          </View>
        )}
      </View>

      <View style={styles.block}>
        <Text style={styles.label}>Campaign:</Text>
        <Text style={styles.value}>{item.campaign}</Text>
      </View>

      {requested || declined ? (
        <View style={styles.block}>
          <Text style={styles.label}>Offer &amp; Deliverables:</Text>
          <Text style={styles.amountBig}>{item.amount}</Text>
        </View>
      ) : null}

      {item.status === 'active' ? (
        <View style={styles.progressWrap}>
          <View style={styles.progressHead}>
            <Text style={styles.value}>Progress</Text>
            <Text style={styles.value}>{item.progressLabel}</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${Math.round((item.progress ?? 0) * 100)}%` }]} />
          </View>
        </View>
      ) : null}

      {item.status === 'completed' ? (
        <View style={styles.completedRow}>
          <View style={styles.approvedTag}>
            <Text style={styles.approvedText}>APPROVED - PAYMENT RELEASED</Text>
          </View>
          <Text style={styles.date}>{item.completedDate}</Text>
        </View>
      ) : null}

      {requested ? (
        <View style={styles.actions}>
          <Pressable style={({ pressed }) => [styles.btn, styles.primary, pressed && styles.pressed]}>
            <Text style={styles.primaryText}>View Details</Text>
          </Pressable>
          <Pressable style={({ pressed }) => [styles.btn, styles.outline, pressed && styles.pressed]}>
            <Text style={styles.outlineText}>Cancel</Text>
          </Pressable>
        </View>
      ) : declined ? null : (
        <Pressable style={({ pressed }) => [styles.btn, styles.primary, styles.fullBtn, pressed && styles.pressed]}>
          <Text style={styles.primaryText}>View Details</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 14,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  who: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  ring: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: Colors.bgBase },
  handle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  reach: { color: Colors.textMuted, fontSize: 12, marginTop: 1 },

  sentAgo: { color: Colors.textMuted, fontSize: 13 },
  declinedTag: { borderWidth: 1, borderColor: RED, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4 },
  declinedText: { color: RED, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  amountPill: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6 },
  amountPillText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  block: { gap: 2 },
  label: { color: Colors.textMuted, fontSize: 13 },
  value: { color: '#fff', fontSize: 16, fontWeight: '700' },
  amountBig: { color: '#fff', fontSize: 22, fontWeight: '700' },

  progressWrap: { gap: 8 },
  progressHead: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden' },
  fill: { height: 5, borderRadius: 3, backgroundColor: Colors.primary },

  completedRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  approvedTag: { backgroundColor: 'rgba(16,185,129,0.1)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.3)', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  approvedText: { color: '#34D399', fontSize: 11, fontWeight: '700' },
  date: { color: '#fff', fontSize: 13 },

  actions: { flexDirection: 'row', gap: 12 },
  btn: { flex: 1, height: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  fullBtn: { flex: 0 },
  primary: { backgroundColor: Colors.primary },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  outline: { borderWidth: 1, borderColor: Colors.primary },
  outlineText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
