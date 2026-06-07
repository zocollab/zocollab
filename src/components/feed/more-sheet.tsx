// src/components/feed/more-sheet.tsx
import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type MoreAction = 'save' | 'interested' | 'not-interested';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect?: (action: MoreAction) => void;
};

const OPTIONS: { key: MoreAction; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'save', label: 'Save', icon: 'bookmark-outline' },
  { key: 'interested', label: 'Interested', icon: 'checkmark' },
  { key: 'not-interested', label: 'Not Interested', icon: 'close' },
];

/**
 * Bottom sheet shown when tapping "More" on a feed card. Slides up over a dimmed
 * backdrop; tapping the backdrop (or an option) dismisses it.
 */
export function MoreSheet({ visible, onClose, onSelect }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Stop taps on the sheet from dismissing. */}
        <Pressable style={[styles.sheet, { marginBottom: insets.bottom + 12 }]} onPress={() => {}}>
          {OPTIONS.map((o) => (
            <Pressable
              key={o.key}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              onPress={() => {
                onSelect?.(o.key);
                onClose();
              }}
            >
              <View style={styles.iconCircle}>
                <Ionicons name={o.icon} size={20} color="#fff" />
              </View>
              <Text style={styles.label}>{o.label}</Text>
            </Pressable>
          ))}
          <View style={styles.grabber} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    marginHorizontal: 12,
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 12, paddingHorizontal: 8, borderRadius: 16 },
  rowPressed: { backgroundColor: 'rgba(255,255,255,0.06)' },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2C2C2E' },
  label: { color: '#fff', fontSize: 16, fontWeight: '500' },
  grabber: { width: 40, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)', alignSelf: 'center', marginTop: 10 },
});
