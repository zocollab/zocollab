// src/components/notifications/notification-item.tsx
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { NotifAction, Notification } from '@/data/notifications';

const RED = '#FF383C';

function Tag({ label, variant }: { label: string; variant: 'blue' | 'green' }) {
  const green = variant === 'green';
  return (
    <View style={[styles.tag, green ? styles.tagGreen : styles.tagBlue]}>
      <Text style={[styles.tagText, green ? styles.tagTextGreen : styles.tagTextBlue]}>{label.toUpperCase()}</Text>
    </View>
  );
}

function ActionButton({ action }: { action: NotifAction }) {
  const label = action === 'accept' ? 'Accept' : action === 'reject' ? 'Reject' : 'Negotiate';
  return (
    <Pressable
      style={({ pressed }) => [
        styles.action,
        action === 'accept' && styles.accept,
        action === 'reject' && styles.reject,
        action === 'negotiate' && styles.negotiate,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.actionText, action === 'reject' && styles.rejectText]}>{label}</Text>
    </Pressable>
  );
}

export function NotificationItem({ item, highlight }: { item: Notification; highlight: boolean }) {
  return (
    <View style={[styles.row, highlight ? styles.highlight : styles.bordered]}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} contentFit="cover" />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          {item.tag ? <Tag label={item.tag.label} variant={item.tag.variant} /> : null}
        </View>

        <Text style={[styles.body, item.italic && styles.italic]}>
          {item.body}
          {'  '}
          <Text style={styles.time}>{item.time}</Text>
        </Text>

        {item.details ? (
          <View style={styles.details}>
            {item.details.map((d) => (
              <Text key={d} style={styles.detail}>{d}</Text>
            ))}
          </View>
        ) : null}

        {item.actions ? (
          <View style={styles.actions}>
            {item.actions.map((a) => (
              <ActionButton key={a} action={a} />
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16, paddingHorizontal: 16, paddingVertical: 12 },
  highlight: { backgroundColor: '#161B2E', borderLeftWidth: 3, borderLeftColor: Colors.primary, paddingLeft: 13 },
  bordered: { borderBottomWidth: 1, borderBottomColor: 'rgba(31,41,55,0.4)' },

  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: Colors.card },
  content: { flex: 1, gap: 6 },

  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { color: '#E5E7EB', fontSize: 17, fontWeight: '700', flexShrink: 1 },

  tag: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 4, borderWidth: 1 },
  tagBlue: { borderColor: Colors.primary },
  tagGreen: { backgroundColor: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.2)' },
  tagText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  tagTextBlue: { color: '#fff' },
  tagTextGreen: { color: '#34D399' },

  body: { color: '#D1D5DB', fontSize: 16, lineHeight: 22 },
  italic: { fontStyle: 'italic' },
  time: { color: '#94A3B8', fontSize: 14 },

  details: { gap: 10, marginTop: 4 },
  detail: { color: '#fff', fontSize: 16, fontWeight: '500', letterSpacing: 0.25 },

  actions: { flexDirection: 'row', gap: 12, marginTop: 6 },
  action: { flex: 1, height: 32, borderRadius: 23, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  accept: { backgroundColor: Colors.primary },
  reject: { borderWidth: 1, borderColor: RED },
  negotiate: { backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#374151' },
  actionText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  rejectText: { color: RED },
  pressed: { opacity: 0.85 },
});
