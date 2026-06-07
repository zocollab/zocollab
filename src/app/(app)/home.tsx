// src/app/(app)/home.tsx
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { FeedCard } from '@/components/feed/feed-card';
import { FeedTopBar } from '@/components/feed/feed-top-bar';
import { MoreSheet } from '@/components/feed/more-sheet';
import { FEED, type FeedPost } from '@/data/feed';

export default function Home() {
  const { height: winH } = useWindowDimensions();
  const [h, setH] = useState(winH);
  const [audienceIndex, setAudienceIndex] = useState(0); // 0 = Brands, 1 = Creators
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [moreOpen, setMoreOpen] = useState(false);

  const audience = audienceIndex === 0 ? 'brand' : 'creator';
  const data = FEED.filter((p) => p.type === audience);

  // Stable callbacks so memoized FeedCards don't all re-render on a like.
  const toggleLike = useCallback((id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const openMore = useCallback(() => setMoreOpen(true), []);

  const renderItem = useCallback(
    ({ item }: { item: FeedPost }) => (
      <FeedCard post={item} height={h} liked={liked.has(item.id)} onToggleLike={toggleLike} onMore={openMore} />
    ),
    [h, liked, toggleLike, openMore],
  );

  return (
    <View style={styles.fill} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        // Reels feel: a light flick advances exactly one reel (snap to each card,
        // momentum capped to one page, fast settle). Responds to flick velocity, so
        // it needs far less drag than pagingEnabled. Best judged on a touchscreen.
        snapToInterval={h}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        getItemLayout={(_, index) => ({ length: h, offset: h * index, index })}
        renderItem={renderItem}
        // Perf: keep neighbours mounted so the next reel is ready, but drop far ones.
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        windowSize={3}
        removeClippedSubviews
      />
      <FeedTopBar audienceIndex={audienceIndex} onAudienceChange={setAudienceIndex} />
      <MoreSheet visible={moreOpen} onClose={() => setMoreOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000' },
});
