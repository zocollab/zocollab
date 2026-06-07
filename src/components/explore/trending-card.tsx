// src/components/explore/trending-card.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import type { Creator } from '@/data/creators';

export function TrendingCard({ creator }: { creator: Creator }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: creator.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.scrim} pointerEvents="none" />
      <View style={styles.tag}>
        <Text style={styles.tagText}>{creator.category.toUpperCase()}</Text>
      </View>
      <View style={styles.bottom}>
        <LinearGradient colors={['#F56040', '#C13584', '#7C5CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ring}>
          <Image source={{ uri: creator.avatar }} style={styles.avatar} contentFit="cover" />
        </LinearGradient>
        <View style={styles.idText}>
          <Text style={styles.handle}>{creator.handle}</Text>
          <Text style={styles.sub}>
            {creator.reachLabel}
            {creator.budget ? `   •   ${creator.budget}` : ''}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 280, height: 180, borderRadius: 18, overflow: 'hidden', marginRight: 14, backgroundColor: '#10151E' },
  scrim: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 110 },
  tag: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  tagText: { color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  bottom: { position: 'absolute', left: 12, right: 12, bottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  ring: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#000' },
  idText: { flex: 1 },
  handle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  sub: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },
});
