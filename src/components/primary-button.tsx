// src/components/primary-button.tsx
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

/**
 * Primary action button. Matches the Figma spec: solid #0065ff, 44px tall,
 * 14px corners, bold white label, soft drop shadow. Full-width within its parent.
 */
export function PrimaryButton({ label, onPress, disabled, loading }: Props) {
  const off = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      style={({ pressed }) => [styles.button, pressed && !off && styles.pressed, off && styles.dim]}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // Figma drop shadow: 0 10 7.5 / 0 4 3 rgba(0,0,0,0.1), approximated.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  label: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
  dim: { opacity: 0.45 },
});
