# Explore Creators (Brand Discover) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Discover tab placeholder with the brand "Explore Creators" screen — a scroll with a Trending carousel, a Featured Talents 2-column grid, and a floating "Post Campaign" FAB that opens a Create Campaign placeholder.

**Architecture:** New presentational components under `src/components/explore/` + mock data in `src/data/creators.ts`. `discover.tsx` composes a vertical ScrollView (header, title, horizontal Trending FlatList, mapped 2-col grid) with an absolutely-positioned FAB. A new top-level `create-campaign.tsx` pushes over the tabs.

**Tech Stack:** Expo SDK 56, React Native 0.85, expo-router, expo-image, expo-linear-gradient, @expo/vector-icons (Ionicons), react-native-safe-area-context.

**Source design:** "Explore Creators" screen (category chips removed; FAB instead of mid-screen button). Placeholder images (picsum/pravatar).

**Verification model:** No automated test framework; each task's gate is `npx tsc --noEmit` (exit 0) plus a visual check of the running app on the Discover tab. Keep `npx expo start` open.

---

## File Structure

**Create:**
- `src/data/creators.ts` — `Creator` type + `TRENDING_CREATORS`, `FEATURED_CREATORS`
- `src/components/explore/section-header.tsx`
- `src/components/explore/trending-card.tsx`
- `src/components/explore/talent-card.tsx`
- `src/components/explore/post-campaign-fab.tsx`
- `src/components/explore/explore-header.tsx`
- `src/app/create-campaign.tsx` — placeholder screen

**Modify:**
- `src/app/(app)/discover.tsx` — rewrite from ComingSoon placeholder to the Explore screen

---

### Task 1: Creators mock data

**Files:**
- Create: `src/data/creators.ts`

- [ ] **Step 1: Write the file**

```ts
// src/data/creators.ts
export type Creator = {
  id: string;
  handle: string;
  category: string;
  image: string; // remote placeholder
  avatar: string; // remote placeholder
  reachLabel: string; // '850K Reach'
  budget?: string; // '$800+' (trending)
  er?: string; // '8.4% ER' (featured)
  followers?: string; // '850K' (featured)
  avgViews?: string; // '180K' (featured)
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/600/800`;
const ava = (n: number) => `https://i.pravatar.cc/150?img=${n}`;

export const TRENDING_CREATORS: Creator[] = [
  { id: 't1', handle: '@Ven_lew', category: 'Digital Creator', image: img('zoco-t1'), avatar: ava(12), reachLabel: '850K Reach', budget: '$800+' },
  { id: 't2', handle: '@maya.codes', category: 'Tech', image: img('zoco-t2'), avatar: ava(32), reachLabel: '420K Reach', budget: '$500+' },
  { id: 't3', handle: '@fitwithleo', category: 'Fitness', image: img('zoco-t3'), avatar: ava(15), reachLabel: '1.1M Reach', budget: '$1.2k+' },
  { id: 't4', handle: '@thesoukstyle', category: 'Lifestyle', image: img('zoco-t4'), avatar: ava(48), reachLabel: '610K Reach', budget: '$700+' },
];

export const FEATURED_CREATORS: Creator[] = [
  { id: 'f1', handle: '@Sasha_Vane', category: 'Beauty', image: img('zoco-f1'), avatar: ava(45), reachLabel: '850K Reach', er: '8.4% ER', followers: '850K', avgViews: '180K' },
  { id: 'f2', handle: '@veer_p', category: 'Beauty', image: img('zoco-f2'), avatar: ava(13), reachLabel: '850K Reach', er: '8.4% ER', followers: '850K', avgViews: '180K' },
  { id: 'f3', handle: '@reesha_8', category: 'Beauty', image: img('zoco-f3'), avatar: ava(24), reachLabel: '850K Reach', er: '8.4% ER', followers: '850K', avgViews: '180K' },
  { id: 'f4', handle: '@lekha_li', category: 'Beauty', image: img('zoco-f4'), avatar: ava(36), reachLabel: '850K Reach', er: '8.4% ER', followers: '850K', avgViews: '180K' },
  { id: 'f5', handle: '@arjun.shoots', category: 'Lifestyle', image: img('zoco-f5'), avatar: ava(8), reachLabel: '640K Reach', er: '7.1% ER', followers: '640K', avgViews: '120K' },
  { id: 'f6', handle: '@nadia.flux', category: 'Fitness', image: img('zoco-f6'), avatar: ava(27), reachLabel: '930K Reach', er: '9.2% ER', followers: '930K', avgViews: '210K' },
];
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/data/creators.ts
git commit -m "Add creators mock data (trending + featured)"
```

---

### Task 2: SectionHeader

**Files:**
- Create: `src/components/explore/section-header.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/explore/section-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = { title: string; onViewAll?: () => void };

export function SectionHeader({ title, onViewAll }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      <Pressable onPress={onViewAll} style={styles.viewAll}>
        <Text style={styles.viewAllText}>View All</Text>
        <Ionicons name="chevron-forward" size={14} color={Colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { color: Colors.textPrimary, fontSize: 18, fontWeight: '800' },
  viewAll: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  viewAllText: { color: Colors.textMuted, fontSize: 13, fontWeight: '600' },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/explore/section-header.tsx
git commit -m "Add explore SectionHeader"
```

---

### Task 3: TrendingCard

**Files:**
- Create: `src/components/explore/trending-card.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/explore/trending-card.tsx
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import type { Creator } from '@/data/creators';

export function TrendingCard({ creator }: { creator: Creator }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: creator.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.scrim} pointerEvents="none" />
      <View style={styles.tag}>
        <Text style={styles.tagText}>{creator.category.toUpperCase()}</Text>
      </View>
      <View style={styles.bottom}>
        <LinearGradient colors={['#F56040', '#C13584', '#7C5CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ring}>
          <Image source={{ uri: creator.avatar }} style={styles.avatar} contentFit="cover" />
        </LinearGradient>
        <View style={styles.idText}>
          <Text style={styles.handle}>{creator.handle}</Text>
          <Text style={styles.sub}>
            {creator.reachLabel}
            {creator.budget ? `   •   ${creator.budget}` : ''}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 280, height: 180, borderRadius: 18, overflow: 'hidden', marginRight: 14, backgroundColor: '#10151E' },
  scrim: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 110 },
  tag: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  tagText: { color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  bottom: { position: 'absolute', left: 12, right: 12, bottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  ring: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#000' },
  idText: { flex: 1 },
  handle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  sub: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/explore/trending-card.tsx
git commit -m "Add TrendingCard (explore carousel)"
```

---

### Task 4: TalentCard

**Files:**
- Create: `src/components/explore/talent-card.tsx`

- [ ] **Step 1: Write the component**

```tsx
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
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/explore/talent-card.tsx
git commit -m "Add TalentCard (featured grid card)"
```

---

### Task 5: PostCampaignFab

**Files:**
- Create: `src/components/explore/post-campaign-fab.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/explore/post-campaign-fab.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = { onPress: () => void };

export function PostCampaignFab({ onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.fab, pressed && styles.pressed]}>
      <Ionicons name="add" size={20} color="#fff" />
      <Text style={styles.label}>Post Campaign</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 50,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: Colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  pressed: { opacity: 0.9 },
  label: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/explore/post-campaign-fab.tsx
git commit -m "Add PostCampaignFab (floating CTA)"
```

---

### Task 6: ExploreHeader

**Files:**
- Create: `src/components/explore/explore-header.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/explore/explore-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { SegmentedToggle } from '@/components/feed/segmented-toggle';

type Props = { audienceIndex: number; onAudienceChange: (index: number) => void };

export function ExploreHeader({ audienceIndex, onAudienceChange }: Props) {
  return (
    <View style={styles.row}>
      <SegmentedToggle options={['Brands', 'Creators']} index={audienceIndex} onChange={onAudienceChange} />
      <View style={styles.actions}>
        <Pressable style={styles.circle}>
          <Ionicons name="search" size={18} color="#fff" />
        </Pressable>
        <Pressable style={styles.circle}>
          <Ionicons name="sparkles" size={18} color="#fff" />
        </Pressable>
        <Pressable style={styles.circle}>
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
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/explore/explore-header.tsx
git commit -m "Add ExploreHeader (toggle + icon buttons)"
```

---

### Task 7: Create Campaign placeholder screen

**Files:**
- Create: `src/app/create-campaign.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/create-campaign.tsx
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';

export default function CreateCampaign() {
  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScreenHeader />
      <View style={styles.center}>
        <Text style={styles.title}>Create Campaign</Text>
        <Text style={styles.sub}>Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: Colors.textPrimary, fontSize: 22, fontWeight: '700' },
  sub: { color: Colors.textMuted, fontSize: 14, marginTop: 6 },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`. Expected: exit 0 (route `/create-campaign` now exists for Task 8's navigation).
- [ ] **Step 3: Commit**
```bash
git add src/app/create-campaign.tsx
git commit -m "Add Create Campaign placeholder screen"
```

---

### Task 8: Explore Creators screen (rewrite discover.tsx)

Compare against the Figma "Explore Creators": header (toggle + icons), title, Trending
carousel, Featured 2-col grid, floating Post Campaign FAB bottom-right. NO category chips.

**Files:**
- Modify: `src/app/(app)/discover.tsx` (overwrite the ComingSoon placeholder entirely)

- [ ] **Step 1: Overwrite the file**

```tsx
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
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0. Visual: Discover tab shows Explore
  Creators (no category chips); Trending scrolls horizontally; Featured shows 2 columns;
  the FAB floats bottom-right above the tab bar and opens Create Campaign; back returns.
- [ ] **Step 3: Commit**
```bash
git add "src/app/(app)/discover.tsx"
git commit -m "Build Explore Creators screen on the Discover tab"
```

---

## Self-Review (completed during planning)

**Spec coverage:**
- Replace discover placeholder → Task 8. ✅
- Header (toggle + search/sparkle/bell) → Task 6. ✅
- Title "Explore Creators" → Task 8. ✅
- Category chips removed → Task 8 (none rendered). ✅
- Trending carousel → Tasks 2, 3, 8. ✅
- Featured 2-col grid (mapped rows, not nested vertical list) → Tasks 2, 4, 8. ✅
- Post Campaign FAB bottom-right above tab bar → Tasks 5, 8. ✅
- Create Campaign placeholder (top-level, back) → Task 7. ✅
- Mock data → Task 1. ✅
- Visual-only interactivity → Tasks 4/6/8 (Pressables, no real effect). ✅

**Type consistency:** `Creator` fields (`id/handle/category/image/avatar/reachLabel/budget?/er?/followers?/avgViews?`) used identically across data and cards. `SegmentedToggle` index-based API reused by `ExploreHeader`. `SectionHeader`/`TrendingCard`/`TalentCard`/`PostCampaignFab` prop names match their call sites in Task 8. `chunkPairs` returns `Creator[][]`, mapped correctly. ✅

**Placeholder scan:** No TBDs; every code step is complete. Remote image URLs are intentional placeholders (per spec). ✅
