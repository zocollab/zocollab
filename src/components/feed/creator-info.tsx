// src/components/feed/creator-info.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { FeedPost } from '@/data/feed';

export function CreatorInfo({ post }: { post: FeedPost }) {
  return (
    <View style={styles.row}>
      <LinearGradient colors={['#F56040', '#C13584', '#7C5CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ring}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} contentFit="cover" />
      </LinearGradient>
      <View style={styles.text}>
        <Text style={styles.handle}>{post.handle}</Text>
        <Text style={styles.category}>{post.category}</Text>
      </View>
      <Pressable style={({ pressed }) => [styles.collab, pressed && styles.pressed]}>
        <Text style={styles.collabLabel}>Collab</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  ring: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: '#000' },
  text: { marginRight: 6 },
  handle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  category: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },
  collab: { backgroundColor: '#fff', paddingHorizontal: 22, paddingVertical: 9, borderRadius: 999 },
  pressed: { opacity: 0.85 },
  collabLabel: { color: '#000', fontSize: 14, fontWeight: '700' },
});
