// src/components/explore/talent-card.tsx
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { Creator } from '@/data/creators';

export function TalentCard({ creator }: { creator: Creator }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: creator.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
        <View style={styles.tag}>
          <Text style={styles.tagText}>{creator.category}</Text>
        </View>
        {creator.er ? (
          <View style={styles.erBadge}>
            <Text style={styles.erText}>{creator.er}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        <View style={styles.idRow}>
          <Image source={{ uri: creator.avatar }} style={styles.avatar} contentFit="cover" />
          <View style={styles.idText}>
            <Text style={styles.handle} numberOfLines={1}>{creator.handle}</Text>
            <Text style={styles.reach} numberOfLines={1}>{creator.reachLabel}</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Followers</Text>
            <Text style={styles.statValue}>{creator.followers ?? '—'}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Avg. Views</Text>
            <Text style={styles.statValue}>{creator.avgViews ?? '—'}</Text>
          </View>
        </View>
        <Pressable style={({ pressed }) => [styles.collab, pressed && styles.pressed]}>
          <Text style={styles.collabText}>Collab</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  imageWrap: { height: 120 },
  tag: { position: 'absolute', top: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  tagText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  erBadge: { position: 'absolute', bottom: 8, right: 8, backgroundColor: 'rgba(10,16,26,0.85)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  erText: { color: '#4ADE80', fontSize: 11, fontWeight: '700' },
  body: { padding: 10, gap: 10 },
  idRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: { width: 28, height: 28, borderRadius: 14 },
  idText: { flex: 1 },
  handle: { color: '#fff', fontSize: 13, fontWeight: '700' },
  reach: { color: Colors.textMuted, fontSize: 11 },
  stats: { flexDirection: 'row' },
  stat: { flex: 1 },
  statLabel: { color: Colors.textMuted, fontSize: 10 },
  statValue: { color: '#fff', fontSize: 13, fontWeight: '800' },
  collab: { backgroundColor: Colors.primary, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.9 },
  collabText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
