// src/app/(app)/discover.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExploreHeader } from '@/components/explore/explore-header';
import { PostCampaignFab } from '@/components/explore/post-campaign-fab';
import { SectionHeader } from '@/components/explore/section-header';
import { TalentCard } from '@/components/explore/talent-card';
import { TrendingCard } from '@/components/explore/trending-card';
import { Colors } from '@/constants/colors';
import { FEATURED_CREATORS, TRENDING_CREATORS, type Creator } from '@/data/creators';

function chunkPairs(items: Creator[]): Creator[][] {
  const rows: Creator[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}

export default function Discover() {
  const insets = useSafeAreaInsets();
  const [audienceIndex, setAudienceIndex] = useState(0);
  const rows = chunkPairs(FEATURED_CREATORS);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 150 }]}
      >
        <ExploreHeader audienceIndex={audienceIndex} onAudienceChange={setAudienceIndex} />
        <Text style={styles.title}>Explore Creators</Text>

        <SectionHeader title="Trending" />
        <FlatList
          data={TRENDING_CREATORS}
          keyExtractor={(c) => c.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <TrendingCard creator={item} />}
          style={styles.carousel}
        />

        <View style={styles.sectionGap}>
          <SectionHeader title="Featured Talents" />
        </View>
        {rows.map((pair, i) => (
          <View key={pair.map((c) => c.id).join('-')} style={styles.gridRow}>
            {pair.map((c) => (
              <TalentCard key={c.id} creator={c} />
            ))}
            {pair.length === 1 ? <View style={styles.spacer} /> : null}
          </View>
        ))}
      </ScrollView>

      <View style={[styles.fabWrap, { bottom: insets.bottom + 74 }]}>
        <PostCampaignFab onPress={() => router.push('/create-campaign')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8 },
  title: { color: Colors.textPrimary, fontSize: 26, fontWeight: '800', marginTop: 6, marginBottom: 14 },
  carousel: { marginBottom: 8 },
  sectionGap: { marginTop: 22 },
  gridRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  spacer: { flex: 1 },
  fabWrap: { position: 'absolute', right: 16 },
});
