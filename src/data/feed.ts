// src/data/feed.ts
export type FeedPost = {
  id: string;
  type: 'creator' | 'brand';
  handle: string;
  category: string;
  avatar: string; // remote placeholder URL
  image: string; // remote placeholder URL
  likes: number;
  deals: number;
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/1600`;
const ava = (n: number) => `https://i.pravatar.cc/150?img=${n}`;

export const FEED: FeedPost[] = [
  { id: 'c1', type: 'creator', handle: '@Ven_lew', category: 'Digital Creator', avatar: ava(12), image: img('zoco-c1'), likes: 1_200_000, deals: 24 },
  { id: 'c2', type: 'creator', handle: '@A_lisha_D', category: 'Beauty', avatar: ava(45), image: img('zoco-c2'), likes: 845_000, deals: 18 },
  { id: 'c3', type: 'creator', handle: '@max.travels', category: 'Travel & Lifestyle', avatar: ava(33), image: img('zoco-c3'), likes: 327_000, deals: 9 },
  { id: 'b1', type: 'brand', handle: '@Nova_Athletics', category: 'Sportswear Brand', avatar: ava(5), image: img('zoco-b1'), likes: 2_100_000, deals: 41 },
  { id: 'b2', type: 'brand', handle: '@Aura_Skincare', category: 'Beauty Brand', avatar: ava(20), image: img('zoco-b2'), likes: 1_540_000, deals: 33 },
  { id: 'b3', type: 'brand', handle: '@Drift_Motors', category: 'Automotive Brand', avatar: ava(60), image: img('zoco-b3'), likes: 980_000, deals: 27 },
];

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}
