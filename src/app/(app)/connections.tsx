// src/app/(app)/connections.tsx
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { CollabCard } from '@/components/connections/collab-card';
import { ExploreHeader } from '@/components/explore/explore-header';
import { Colors } from '@/constants/colors';
import { COLLABS, COLLAB_STATS, COLLAB_TABS, TAB_STATUSES } from '@/data/collabs';

export default function Connections() {
  const insets = useSafeAreaInsets();
  const [audienceIndex, setAudienceIndex] = useState(0);
  const [tab, setTab] = useState(0);

  const statuses = TAB_STATUSES[tab];
  const list = COLLABS.filter((c) => statuses.includes(c.status));

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 90 }]}
      >
        <ExploreHeader audienceIndex={audienceIndex} onAudienceChange={setAudienceIndex} />
        <Text style={styles.title}>Collaboration Hub</Text>

        <View style={styles.stats}>
          {COLLAB_STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tabs}>
          {COLLAB_TABS.map((label, i) => {
            const active = i === tab;
            return (
              <Pressable key={label} style={[styles.tab, active && styles.tabActive]} onPress={() => setTab(i)}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.list}>
          {list.map((item) => (
            <CollabCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 6, marginBottom: 16 },

  stats: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, backgroundColor: '#ECECEC', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 14, gap: 6 },
  statLabel: { color: '#555', fontSize: 12 },
  statValue: { color: '#111', fontSize: 26, fontWeight: '800' },

  tabs: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 999, padding: 4, marginTop: 18, marginBottom: 18 },
  tab: { flex: 1, height: 36, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: Colors.primary },
  tabText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  tabTextActive: { color: '#fff', fontWeight: '700' },

  list: { gap: 16 },
});
