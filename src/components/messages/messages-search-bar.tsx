// src/components/messages/messages-search-bar.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

type Props = { value: string; onChangeText: (text: string) => void };

export function MessagesSearchBar({ value, onChangeText }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.field}>
        <Ionicons name="search" size={16} color="#161A20" />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder="Search by niches or name...."
          placeholderTextColor="#5C5C5C"
        />
      </View>
      <Pressable style={styles.circle}>
        <Ionicons name="sparkles" size={16} color="#fff" />
      </Pressable>
      <Pressable style={styles.circle} onPress={() => router.push('/notifications')}>
        <Ionicons name="notifications-outline" size={18} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 80,
    backgroundColor: '#F1F1F1',
  },
  input: { flex: 1, color: '#161A20', fontSize: 13, padding: 0 },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});
