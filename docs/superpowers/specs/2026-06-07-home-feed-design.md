# ZoCollab Home Feed & App Tab Bar — Design

**Date:** 2026-06-07
**Status:** Approved (architecture)
**Source design:** Figma `PCAQOGUpH8Emr1Ljg5Ft3J`, node `1:1799` (Home).

## Goal

Build the post-signup home: a TikTok/Reels-style vertical paging feed of creator/brand
posts, inside a new `(app)` route group with a 5-tab bottom bar. UI + local state only;
no backend. Placeholder images.

## Scope

**In scope:**
- New `(app)` route group with a dark 5-tab navigator (Home + 4 placeholder tabs).
- Home = vertical paging feed of full-screen cards with overlays.
- Fixed top bar: `Brands | Creators` toggle + search + notifications buttons.
- Per-card: right action rail (likes / deals / more), bottom creator info + Collab pill.
- Local interactivity: vertical swipe, toggle filters the list, like + Collab have local
  pressed/active state.
- Route the end of onboarding (creator Instagram step, brand OTP step) to `/(app)`.

**Out of scope (later passes):**
- Real backend/data, real auth/session-based launch routing.
- Contents of the Discover / Connections / Messages / Profile tabs (placeholders only).
- Working search, notifications, More menu, and the real Collab flow.

## Architecture

### Routing (expo-router)
```
src/app/
  index.tsx          (unchanged) redirects to /(onboarding)/welcome
  (app)/
    _layout.tsx      Tabs navigator: 5 screens, headerShown false, dark tab bar
    home.tsx         Home feed (vertical paging FlatList) -> route /home
    discover.tsx     placeholder ("Coming soon")
    connections.tsx  placeholder
    messages.tsx     placeholder
    profile.tsx      placeholder
```
- NOTE: route groups are URL-transparent, so the home tab is `home.tsx` (route `/home`),
  NOT `index.tsx` — an `(app)/index.tsx` would collide with the root `src/app/index.tsx`
  (both map to `/`).
- Tab bar order: Home, Discover, Connections, Messages, Profile.
- Icons (`@expo/vector-icons` Ionicons): home/home-outline, scan-outline, people-outline,
  chatbubble-outline, person-outline. Active tint white, inactive muted; tab bar
  background near-black (`#0A0E16`), top hairline border.
- App still launches at `(onboarding)/welcome` via `src/app/index.tsx` (unchanged this
  pass). Session-based launch routing is deferred to the auth pass.

### Home feed — `(app)/home.tsx`
- A vertical paging `FlatList`:
  - `pagingEnabled`, `snapToInterval = screenHeight`, `decelerationRate="fast"`,
    `showsVerticalScrollIndicator={false}`, `getItemLayout` for the fixed height.
  - Each item is a `FeedCard` sized to the full screen height.
- Local state: `audience: 'brand' | 'creator'` (from the toggle) filters `FEED` by `type`.
- A fixed `FeedTopBar` overlays the list (absolute, top, safe-area aware).

### Components — `src/components/feed/`
- **`FeedCard`** (`feed-card.tsx`): props `{ post, height, liked, onToggleLike }`.
  Renders the placeholder image (`expo-image`, `contentFit="cover"`) filling `height`,
  a top + bottom dark gradient scrim (`expo-linear-gradient`) for legibility, then
  `FeedActionRail` and `CreatorInfo` overlays.
- **`FeedActionRail`** (`feed-action-rail.tsx`): props `{ likes, deals, liked, onToggleLike }`.
  Right column: heart (filled red when liked) + formatted like count, handshake +
  `"{deals} Deal"`, ellipsis + `"More"`.
- **`CreatorInfo`** (`creator-info.tsx`): props `{ post }`. Bottom-left: gradient-ring
  avatar, `@handle`, category text, and a white `Collab` pill (`Pressable`, local press
  opacity only this pass).
- **`SegmentedToggle`** (`segmented-toggle.tsx`): props
  `{ options: [string, string], value, onChange }`. Pill with two segments; active
  segment has a light background, inactive is transparent.
- **`FeedTopBar`** (`feed-top-bar.tsx`): props `{ audience, onAudienceChange }`. Houses
  `SegmentedToggle` (Brands/Creators) on the left and two circular icon buttons (search,
  notifications) on the right. Absolutely positioned, padded for the safe-area top.

### Data — `src/data/feed.ts`
```ts
export type FeedPost = {
  id: string;
  type: 'creator' | 'brand';
  handle: string;     // e.g. '@Ven_lew'
  category: string;   // e.g. 'Digital Creator'
  avatar: string;     // remote URL (placeholder)
  image: string;      // remote URL (placeholder)
  likes: number;      // e.g. 1_200_000
  deals: number;      // e.g. 24
};
export const FEED: FeedPost[] = [ /* ~6 mock posts, mixed types */ ];
```
- Placeholder images via `https://picsum.photos/seed/<id>/...` (needs internet; trivially
  swapped for real assets/URLs later).
- A `formatCount` helper renders `1_200_000 -> "1.2M"`.

## Data flow
1. Onboarding finishes → `router.replace('/home')` → Tabs → Home.
2. Home reads `FEED`, filters by the toggle's `audience`, renders the paging list.
3. Like taps update a local `Set<string>` of liked post ids (no persistence).
4. Other tabs render their placeholder; tab bar switches routes.

## Error handling
Minimal — presentational. `expo-image` shows nothing/placeholder while remote images
load or if offline; no crash. No async/network error states this pass.

## Testing
Manual: run the app, finish onboarding (both creator and brand) → confirm landing on
Home; swipe through cards; toggle Brands/Creators filters the list; like toggles; tab bar
switches between Home and the 4 placeholders. No automated tests (presentational UI).

## Build order
1. Mock data + `formatCount`.
2. Leaf components: `SegmentedToggle`, `FeedActionRail`, `CreatorInfo`.
3. `FeedTopBar`, `FeedCard`.
4. `(app)/_layout.tsx` tabs + 4 placeholder screens.
5. `(app)/home.tsx` feed wiring (paging + toggle filter + like state).
6. Route onboarding endings (instagram, brand otp) to `/home`.
