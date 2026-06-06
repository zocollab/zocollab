// src/components/screen-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  /** Optional right-side action, e.g. { label: 'SKIP', onPress }. */
  action?: { label: string; onPress: () => void };
};

export function ScreenHeader({ action }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={12}
        style={styles.backBtn}
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
      </Pressable>
      {action ? (
        <Pressable onPress={action.onPress} hitSlop={12} style={styles.actionBtn}>
          <Text style={styles.actionText}>{action.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 44,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  actionBtn: {
    paddingHorizontal: 14,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  actionText: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
});
