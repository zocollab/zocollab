// src/components/campaign/form-input.tsx
import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
};

export function FormInput({ label, value, onChangeText, placeholder, multiline, keyboardType }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={multiline ? Colors.textMuted : '#9CA3AF'}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[styles.base, multiline ? styles.multiline : styles.single]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700' },
  base: { borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, minHeight: 50 },
  single: { backgroundColor: '#FFFFFF', color: '#111827' },
  multiline: {
    backgroundColor: Colors.inputBg,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    minHeight: 110,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
});
