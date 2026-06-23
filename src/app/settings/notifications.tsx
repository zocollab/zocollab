// src/app/settings/notifications.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { Colors } from '@/constants/colors';

function Checkbox({ value, onPress, disabled }: { value: boolean; onPress?: () => void; disabled?: boolean }) {
  return (
    <Pressable onPress={disabled ? undefined : onPress} hitSlop={8} style={[styles.cb, value && styles.cbOn]}>
      {value ? <Ionicons name="checkmark" size={14} color="#fff" /> : null}
    </Pressable>
  );
}

type ChannelProps = { icon: keyof typeof Ionicons.glyphMap; title: string; subtitle: string; value: boolean; onToggle: () => void };
function Channel({ icon, title, subtitle, value, onToggle }: ChannelProps) {
  return (
    <View style={styles.channel}>
      <Ionicons name={icon} size={22} color="#fff" />
      <View style={styles.channelText}>
        <Text style={styles.channelTitle}>{title}</Text>
        <Text style={styles.channelSub}>{subtitle}</Text>
      </View>
      <Checkbox value={value} onPress={onToggle} />
    </View>
  );
}

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [txn, setTxn] = useState(true);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Notification" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.intro}>Manage how and when you receive updates from Zocollab</Text>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>DELIVERY CHANNELS</Text>
          <Channel icon="notifications-outline" title="Push Notifications" subtitle="Instant alerts on your device" value={push} onToggle={() => setPush((v) => !v)} />
          <View style={styles.divider} />
          <Channel icon="mail-outline" title="Email Alerts" subtitle="Weekly summaries and reports" value={email} onToggle={() => setEmail((v) => !v)} />
          <View style={styles.divider} />
          <Channel icon="chatbox-outline" title="SMS Notifications" subtitle="Critical security texts" value={sms} onToggle={() => setSms((v) => !v)} />
        </View>

        <View style={styles.card}>
          <View style={styles.badge}>
            <Ionicons name="cash-outline" size={20} color="#fff" />
          </View>
          <Text style={styles.bigTitle}>Transaction Alerts</Text>
          <Text style={styles.bigDesc}>Get notified for every spend, deposit, or transfer above $10.</Text>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Enabled</Text>
            <Checkbox value={txn} onPress={() => setTxn((v) => !v)} />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#fff" />
          </View>
          <Text style={styles.bigTitle}>Security Updates</Text>
          <Text style={styles.bigDesc}>Alerts for new logins, password changes, and suspicious activity.</Text>
          <View style={styles.statusRow}>
            <Text style={styles.mandatory}>Mandatory</Text>
            <Checkbox value disabled />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },
  intro: { color: Colors.textMuted, fontSize: 15, lineHeight: 21 },

  card: {
    borderRadius: 20,
    padding: 16,
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  sectionLabel: { color: '#fff', fontSize: 13, fontWeight: '700', letterSpacing: 1, marginBottom: 4 },

  channel: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  channelText: { flex: 1 },
  channelTitle: { color: '#fff', fontSize: 16 },
  channelSub: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.12)' },

  badge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)' },
  bigTitle: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 4 },
  bigDesc: { color: Colors.textMuted, fontSize: 15, lineHeight: 21 },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  statusLabel: { color: '#fff', fontSize: 14 },
  mandatory: { color: '#FF6B6B', fontSize: 14 },

  cb: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cbOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
});
