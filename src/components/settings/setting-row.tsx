// src/components/settings/setting-row.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
};

export function SettingRow({ icon, label, onPress }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.left}>
        <Ionicons name={icon} size={22} color="#fff" />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, minHeight: 40 },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { color: '#fff', fontSize: 16, fontWeight: '500' },
  pressed: { opacity: 0.6 },
});
