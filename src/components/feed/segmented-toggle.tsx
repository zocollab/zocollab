// src/components/feed/segmented-toggle.tsx
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = { options: string[]; index: number; onChange: (index: number) => void };

export function SegmentedToggle({ options, index, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {options.map((opt, i) => {
        const active = i === index;
        return (
          <Pressable key={opt} onPress={() => onChange(i)} style={[styles.seg, active && styles.segActive]}>
            <Text style={[styles.label, active && styles.labelActive]}>{opt}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: 999, padding: 4 },
  seg: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 999 },
  segActive: { backgroundColor: '#000' },
  label: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  labelActive: { color: '#fff' },
});
