// src/components/text-field.tsx
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = TextInputProps & {
  /** Small uppercase label above the field, e.g. "PHONE NUMBER". */
  label?: string;
  /** Ionicons name shown at the leading edge. */
  icon: keyof typeof Ionicons.glyphMap;
};

export function TextField({ label, icon, style, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.field}>
        <Ionicons name={icon} size={18} color={Colors.textMuted} style={styles.icon} />
        <TextInput
          placeholderTextColor={Colors.textMuted}
          style={[styles.input, style]}
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: 14,
    paddingHorizontal: 14,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, color: Colors.textPrimary, fontSize: 15 },
});
