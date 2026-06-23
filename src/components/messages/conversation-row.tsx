// src/components/messages/conversation-row.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { Conversation } from '@/data/messages';

// Blue read-receipt tick, sampled from the Figma design.
const READ_BLUE = '#0A84FF';

type Props = { item: Conversation; onPress?: () => void };

export function ConversationRow({ item, onPress }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={onPress}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      <View style={styles.center}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.previewRow}>
          {item.kind === 'photo' ? (
            <Ionicons name="camera-outline" size={15} color={Colors.textMuted} style={styles.previewIcon} />
          ) : item.read ? (
            <Ionicons name="checkmark-done" size={16} color={READ_BLUE} style={styles.previewIcon} />
          ) : null}
          <Text style={styles.preview} numberOfLines={1}>
            {item.preview}
          </Text>
        </View>
      </View>

      <Text style={styles.time}>{item.time}</Text>
      <Ionicons name="chevron-forward" size={18} color={Colors.textFaint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', height: 74, paddingHorizontal: 16 },
  pressed: { backgroundColor: 'rgba(255,255,255,0.04)' },
  avatar: { width: 52, height: 52, borderRadius: 26, marginRight: 12, backgroundColor: Colors.card },
  center: { flex: 1, justifyContent: 'center', gap: 4 },
  name: { color: Colors.textPrimary, fontSize: 16, fontWeight: '600', letterSpacing: -0.33 },
  previewRow: { flexDirection: 'row', alignItems: 'center' },
  previewIcon: { marginRight: 5 },
  preview: { flex: 1, color: '#8E8E93', fontSize: 14, letterSpacing: -0.15 },
  time: { alignSelf: 'flex-start', marginTop: 8, marginRight: 6, color: '#8E8E93', fontSize: 14, letterSpacing: -0.15 },
});
