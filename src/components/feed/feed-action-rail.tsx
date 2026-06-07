// src/components/feed/feed-action-rail.tsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatCount } from '@/data/feed';

type Props = {
  likes: number;
  deals: number;
  liked: boolean;
  onToggleLike: () => void;
  onMore: () => void;
};

export function FeedActionRail({ likes, deals, liked, onToggleLike, onMore }: Props) {
  return (
    <View style={styles.rail}>
      <Pressable onPress={onToggleLike} style={styles.item}>
        <Ionicons name={liked ? 'heart' : 'heart-outline'} size={30} color={liked ? '#FF4D6D' : '#fff'} />
        <Text style={styles.label}>{formatCount(likes + (liked ? 1 : 0))}</Text>
      </Pressable>
      <View style={styles.item}>
        <MaterialCommunityIcons name="handshake-outline" size={30} color="#fff" />
        <Text style={styles.label}>{deals} Deal</Text>
      </View>
      <Pressable onPress={onMore} style={styles.item}>
        <Ionicons name="ellipsis-horizontal" size={28} color="#fff" />
        <Text style={styles.label}>More</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  rail: { alignItems: 'center', gap: 20 },
  item: { alignItems: 'center', gap: 4 },
  label: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
