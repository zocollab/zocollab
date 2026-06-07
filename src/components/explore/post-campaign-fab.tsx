// src/components/explore/post-campaign-fab.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = { onPress: () => void };

export function PostCampaignFab({ onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.fab, pressed && styles.pressed]}>
      <Ionicons name="add" size={20} color="#fff" />
      <Text style={styles.label}>Post Campaign</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 50,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: Colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  pressed: { opacity: 0.9 },
  label: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
