// src/components/otp-input.tsx
import { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  /** Number of digits. Defaults to 4. */
  length?: number;
  value: string;
  onChange: (next: string) => void;
};

export function OtpInput({ length = 4, value, onChange }: Props) {
  const refs = useRef<Array<TextInput | null>>([]);

  function setDigit(index: number, digit: string) {
    const clean = digit.replace(/\D/g, '').slice(-1);
    const chars = value.split('');
    chars[index] = clean;
    const next = chars.join('').slice(0, length);
    onChange(next);
    if (clean && index < length - 1) refs.current[index + 1]?.focus();
  }

  function onKeyPress(index: number, key: string) {
    if (key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  }

  return (
    <View style={styles.row}>
      {Array.from({ length }).map((_, i) => (
        <TextInput
          key={i}
          ref={(r) => {
            refs.current[i] = r;
          }}
          value={value[i] ?? ''}
          onChangeText={(t) => setDigit(i, t)}
          onKeyPress={(e) => onKeyPress(i, e.nativeEvent.key)}
          keyboardType="number-pad"
          maxLength={1}
          style={styles.box}
          selectionColor={Colors.primary}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  box: {
    flex: 1,
    height: 60,
    borderRadius: 14,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
});
