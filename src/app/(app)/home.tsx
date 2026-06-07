// src/app/(app)/home.tsx
import { useState } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { FeedCard } from '@/components/feed/feed-card';
import { FeedTopBar } from '@/components/feed/feed-top-bar';
import { FEED } from '@/data/feed';

export default function Home() {
  const { height: winH } = useWindowDimensions();
  const [h, setH] = useState(winH);
  const [audienceIndex, setAudienceIndex] = useState(0); // 0 = Brands, 1 = Creators
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const audience = audienceIndex === 0 ? 'brand' : 'creator';
  const data = FEED.filter((p) => p.type === audience);

  function toggleLike(id: string) {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <View style={styles.fill} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        // TikTok-style snapping: a light flick smoothly snaps to the next reel
        // (one page at a time), instead of pagingEnabled's stiff full-drag feel.
        snapToInterval={h}
        snapToAlignment="start"
        decelerationRate="normal"
        disableIntervalMomentum
        getItemLayout={(_, index) => ({ length: h, offset: h * index, index })}
        renderItem={({ item }) => (
          <FeedCard post={item} height={h} liked={liked.has(item.id)} onToggleLike={() => toggleLike(item.id)} />
        )}
      />
      <FeedTopBar audienceIndex={audienceIndex} onAudienceChange={setAudienceIndex} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000' },
});
