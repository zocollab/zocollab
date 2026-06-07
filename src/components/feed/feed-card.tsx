// src/components/feed/feed-card.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CreatorInfo } from '@/components/feed/creator-info';
import { FeedActionRail } from '@/components/feed/feed-action-rail';
import { MoreSheet } from '@/components/feed/more-sheet';
import type { FeedPost } from '@/data/feed';

type Props = { post: FeedPost; height: number; liked: boolean; onToggleLike: () => void };

export function FeedCard({ post, height, liked, onToggleLike }: Props) {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <View style={[styles.card, { height }]}>
      <Image source={{ uri: post.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent']} style={styles.topScrim} pointerEvents="none" />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.78)']} style={styles.bottomScrim} pointerEvents="none" />
      <View style={styles.rail}>
        <FeedActionRail
          likes={post.likes}
          deals={post.deals}
          liked={liked}
          onToggleLike={onToggleLike}
          onMore={() => setMoreOpen(true)}
        />
      </View>
      <View style={styles.info}>
        <CreatorInfo post={post} />
      </View>
      <MoreSheet visible={moreOpen} onClose={() => setMoreOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#05070D' },
  topScrim: { position: 'absolute', top: 0, left: 0, right: 0, height: 160 },
  bottomScrim: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 300 },
  rail: { position: 'absolute', right: 12, bottom: 160 },
  info: { position: 'absolute', left: 16, right: 16, bottom: 110 },
});
