// src/components/coming-soon.tsx
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

export function ComingSoon({ title }: { title: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgBase },
  title: { color: Colors.textPrimary, fontSize: 22, fontWeight: '700' },
  sub: { color: Colors.textMuted, fontSize: 14, marginTop: 6 },
});
