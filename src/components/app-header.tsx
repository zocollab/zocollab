// src/components/app-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

/** Pushed-screen header: centered title with a circular back button on the left. */
export function AppHeader({ title }: { title: string }) {
  return (
    <View style={styles.header}>
      <Pressable style={styles.back} hitSlop={8} onPress={() => router.back()} accessibilityLabel="Go back">
        <Ionicons name="chevron-back" size={20} color="#fff" />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 56, justifyContent: 'center', alignItems: 'center' },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  back: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
});
