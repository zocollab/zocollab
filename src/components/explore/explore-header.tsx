// src/components/explore/explore-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { SegmentedToggle } from '@/components/feed/segmented-toggle';

type Props = { audienceIndex: number; onAudienceChange: (index: number) => void };

export function ExploreHeader({ audienceIndex, onAudienceChange }: Props) {
  return (
    <View style={styles.row}>
      <SegmentedToggle options={['Brands', 'Creators']} index={audienceIndex} onChange={onAudienceChange} />
      <View style={styles.actions}>
        <Pressable style={styles.circle} onPress={() => router.push('/search')}>
          <Ionicons name="search" size={18} color="#fff" />
        </Pressable>
        <Pressable style={styles.circle}>
          <Ionicons name="sparkles" size={18} color="#fff" />
        </Pressable>
        <Pressable style={styles.circle} onPress={() => router.push('/notifications')}>
          <Ionicons name="notifications-outline" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  actions: { flexDirection: 'row', gap: 10 },
  circle: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)' },
});
