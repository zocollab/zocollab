# ZoCollab Explore Creators (Brand Discover) — Design

**Date:** 2026-06-07
**Status:** Approved (architecture)
**Source design:** Figma image of the "Explore Creators" screen (brand Discover tab).

## Goal

Build the brand-facing **Explore Creators** screen as the Discover tab: a scrollable
discovery page with a Trending carousel and a Featured Talents grid, plus a floating
"Post Campaign" primary CTA. UI + local state only; no backend. Category chips removed.

## Scope

**In scope:**
- Replace the `discover.tsx` placeholder with the Explore Creators screen.
- Header (Brands/Creators toggle + search/sparkle/bell), "Explore Creators" title.
- Trending: horizontal carousel of large creator cards.
- Featured Talents: 2-column grid of creator cards (stats + Collab).
- Floating "+ Post Campaign" FAB (bottom-right, above the tab bar) → Create Campaign.
- A `create-campaign` placeholder screen (pushed over the tabs, with a back button).
- Mock creator data; placeholder images.

**Out of scope (later passes):**
- The real create-campaign flow/form, real data/backend, working search/notifications.
- True brand-vs-creator role gating (this is the Discover tab content for now).
- Functional Collab / View All / toggle behavior (visual only).

## Removed from the original design
- The category chips row (All / Lifestyle / Tech / Beauty / Fitness) — removed entirely.
- The original mockup's mid-screen floating Post Campaign button → replaced by a clean
  bottom-right FAB.

## Architecture

### Routing (expo-router)
- `src/app/(app)/discover.tsx` — the Explore Creators screen (Discover tab; unchanged tab
  registration in `(app)/_layout.tsx`).
- `src/app/create-campaign.tsx` — NEW top-level screen (outside the `(app)` tabs group) so
  it pushes OVER the tab bar as a full screen with its own back control. Reached via
  `router.push('/create-campaign')`. Root `_layout.tsx` is already a `Stack`, so this just
  works as a stack screen with `headerShown: false`.

### Screen layout — `discover.tsx`
A `SafeAreaView` + vertical `ScrollView` (`contentContainerStyle` bottom padding so content
clears the tab bar + FAB), on the shared dark background (`Colors.bgBase`):
1. `ExploreHeader` — `SegmentedToggle` (Brands/Creators) + three circular icon buttons
   (search, sparkles, notifications). Toggle state is local/visual this pass.
2. Title `Text` "Explore Creators".
3. Trending: `SectionHeader title="Trending"` + horizontal `FlatList` (horizontal lists may
   nest inside a vertical ScrollView) of `TrendingCard`.
4. Featured Talents: `SectionHeader title="Featured Talents"` + a 2-column grid rendered as
   **mapped rows** (chunk the array into pairs; render Views) — NOT a nested vertical
   FlatList, to avoid VirtualizedList nesting warnings.
5. `PostCampaignFab` — absolutely positioned (sibling of the ScrollView, inside the
   screen root View) bottom-right, above the tab bar.

### Components — `src/components/explore/`
- **`explore-header.tsx`**: props `{ audienceIndex, onAudienceChange }`. Row with
  `SegmentedToggle options={['Brands','Creators']}` left and a row of three
  `circle`-styled `Pressable`s (Ionicons `search`, `sparkles`, `notifications-outline`)
  right.
- **`section-header.tsx`**: props `{ title }`. Row: bold white title left, "View All ›"
  muted pressable right (visual only).
- **`trending-card.tsx`**: props `{ creator }`. ~280px-wide card: `expo-image` cover,
  bottom gradient scrim, a top-left category tag chip, and a bottom row with gradient-ring
  avatar + `@handle` + a sub-line "`{reachLabel}` • `{budget}`".
- **`talent-card.tsx`**: props `{ creator }`. Grid card (flex within a 2-col row): image
  with a top-left category tag + a bottom-right "`{er}`" badge, then below the image:
  gradient-ring avatar + `@handle` + `{reachLabel}`, a stats row with two columns
  ("Followers `{followers}`", "Avg. Views `{avgViews}`"), and a full-width blue **Collab**
  button (local press only).
- **`post-campaign-fab.tsx`**: props `{ onPress }`. Blue pill (`Colors.primary`) with a
  `+` Ionicon and "Post Campaign" label; soft shadow.

### Data — `src/data/creators.ts`
```ts
export type Creator = {
  id: string;
  handle: string;       // '@Ven_lew'
  category: string;     // 'Digital Creator' | 'Beauty' | ...
  image: string;        // remote placeholder
  avatar: string;       // remote placeholder
  reachLabel: string;   // '850K Reach'
  budget?: string;      // '$800+'  (trending)
  er?: string;          // '8.4% ER' (featured)
  followers?: string;   // '850K'    (featured)
  avgViews?: string;    // '180K'    (featured)
};
export const TRENDING_CREATORS: Creator[]; // ~5 items
export const FEATURED_CREATORS: Creator[]; // ~6 items
```
Placeholder images via `picsum.photos`; avatars via `pravatar.cc`.

### Create Campaign placeholder — `src/app/create-campaign.tsx`
Dark full-screen with a back chevron (reuse `ScreenHeader`) and centered "Create Campaign"
+ "Coming soon" (reuse `ComingSoon` body or inline). `router.back()` returns to Explore.

## Data flow
1. Discover tab renders `discover.tsx` → reads `TRENDING_CREATORS` / `FEATURED_CREATORS`.
2. FAB → `router.push('/create-campaign')`; back returns.
3. Toggle/search/Collab/View All update only local press state (no real effect this pass).

## Error handling
Minimal — presentational. Remote images may be blank while loading/offline; no crash.

## Testing
Manual: open the Discover tab → see Explore Creators (no category chips); Trending scrolls
horizontally; Featured grid shows 2 columns; FAB floats bottom-right above the tab bar and
opens the Create Campaign placeholder; back returns. No automated tests.

## Build order
1. Mock data (`creators.ts`).
2. Leaf components: `section-header`, `trending-card`, `talent-card`, `post-campaign-fab`,
   `explore-header`.
3. `create-campaign.tsx` placeholder.
4. Rewrite `discover.tsx` to compose the screen (scroll + sections + FAB).
