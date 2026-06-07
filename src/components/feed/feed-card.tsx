// src/components/feed/feed-card.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { CreatorInfo } from '@/components/feed/creator-info';
import { FeedActionRail } from '@/components/feed/feed-action-rail';
import type { FeedPost } from '@/data/feed';

type Props = {
  post: FeedPost;
  height: number;
  liked: boolean;
  onToggleLike: (id: string) => void;
  /** Open the shared "More" sheet (hoisted to the screen for performance). */
  onMore: () => void;
};

function FeedCardBase({ post, height, liked, onToggleLike, onMore }: Props) {
  return (
    <View style={[styles.card, { height }]}>
      <Image
        source={{ uri: post.image }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={150}
        cachePolicy="memory-disk"
        recyclingKey={post.id}
      />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent']} style={styles.topScrim} pointerEvents="none" />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.78)']} style={styles.bottomScrim} pointerEvents="none" />
      <View style={styles.rail}>
        <FeedActionRail
          likes={post.likes}
          deals={post.deals}
          liked={liked}
          onToggleLike={() => onToggleLike(post.id)}
          onMore={onMore}
        />
      </View>
      <View style={styles.info}>
        <CreatorInfo post={post} />
      </View>
    </View>
  );
}

// Memoized so only the card whose `liked` flips re-renders — the rest keep their
// decoded images, which keeps paging smooth.
export const FeedCard = memo(FeedCardBase);

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#05070D' },
  topScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 160 },
  bottomScrim: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 300 },
  rail: { position: 'absolute', right: 12, bottom: 160 },
  info: { position: 'absolute', left: 16, right: 16, bottom: 110 },
});
