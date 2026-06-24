// src/components/feed/feed-top-bar.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SegmentedToggle } from '@/components/feed/segmented-toggle';

type Props = { audienceIndex: number; onAudienceChange: (index: number) => void };

export function FeedTopBar({ audienceIndex, onAudienceChange }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingTop: insets.top + 8 }]}>
      <SegmentedToggle options={['Brands', 'Creators']} index={audienceIndex} onChange={onAudienceChange} />
      <View style={styles.actions}>
        <Pressable style={styles.circle} onPress={() => router.push('/search')}>
          <Ionicons name="search" size={20} color="#fff" />
        </Pressable>
        <Pressable style={styles.circle} onPress={() => router.push('/notifications')}>
          <Ionicons name="notifications-outline" size={20} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    zIndex: 10,
  },
  actions: { flexDirection: 'row', gap: 10 },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
});
