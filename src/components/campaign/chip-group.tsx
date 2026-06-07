// src/components/campaign/chip-group.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

export type ChipOption = { key: string; label: string; icon?: keyof typeof Ionicons.glyphMap };

type Props = {
  label?: string;
  options: ChipOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  multiple?: boolean;
};

export function ChipGroup({ label, options, selected, onChange, multiple }: Props) {
  function toggle(key: string) {
    if (multiple) {
      onChange(selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]);
    } else {
      onChange([key]);
    }
  }

  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.chips}>
        {options.map((o) => {
          const active = selected.includes(o.key);
          return (
            <Pressable key={o.key} onPress={() => toggle(o.key)} style={[styles.chip, active && styles.chipActive]}>
              {o.icon ? (
                <Ionicons name={o.icon} size={16} color={active ? '#fff' : Colors.textMuted} style={styles.icon} />
              ) : null}
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  icon: { marginRight: 6 },
  chipText: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: '#fff' },
});
