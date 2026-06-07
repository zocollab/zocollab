// src/components/campaign/creator-select-row.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { SelectCreator } from '@/data/creators';

type Props = { creator: SelectCreator; checked: boolean; onToggle: () => void };

export function CreatorSelectRow({ creator, checked, onToggle }: Props) {
  return (
    <Pressable onPress={onToggle} style={styles.row}>
      <Image source={{ uri: creator.avatar }} style={styles.avatar} contentFit="cover" />
      <View style={styles.info}>
        <Text style={styles.name}>{creator.name}</Text>
        <Text style={styles.meta}>
          {creator.category}  |  {creator.reach}
        </Text>
      </View>
      <Ionicons
        name={checked ? 'checkbox' : 'square-outline'}
        size={24}
        color={checked ? Colors.primary : Colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  info: { flex: 1 },
  name: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  meta: { color: Colors.textMuted, fontSize: 13, marginTop: 2 },
});
