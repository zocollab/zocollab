// src/components/messages/chat-bubble.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import type { ChatMessage } from '@/data/messages';

const BLUE = '#007AFF';

export function ChatBubble({ message, avatar }: { message: ChatMessage; avatar?: string }) {
  if (message.mine) {
    return (
      <View style={[styles.row, styles.rowEnd]}>
        <View style={[styles.bubble, styles.mine]}>
          <Text style={[styles.text, styles.mineText]}>{message.text}</Text>
          <View style={styles.meta}>
            <Text style={styles.mineTime}>{message.time}</Text>
            {message.read ? <Ionicons name="checkmark-done" size={14} color="#fff" /> : null}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.row, styles.rowStart]}>
      {avatar ? <Image source={{ uri: avatar }} style={styles.avatar} contentFit="cover" /> : null}
      <View style={[styles.bubble, styles.their]}>
        <Text style={[styles.text, styles.theirText]}>{message.text}</Text>
        <Text style={styles.theirTime}>{message.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: 16 },
  rowEnd: { justifyContent: 'flex-end' },
  rowStart: { justifyContent: 'flex-start', alignItems: 'flex-end', gap: 12 },
  bubble: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, maxWidth: '78%', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
  mine: { backgroundColor: BLUE },
  their: { backgroundColor: '#F2F2F7' },
  text: { fontSize: 14, lineHeight: 20, flexShrink: 1 },
  mineText: { color: '#fff' },
  theirText: { color: '#000' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  mineTime: { color: 'rgba(255,255,255,0.85)', fontSize: 11 },
  theirTime: { color: '#666668', fontSize: 11 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#222' },
});
