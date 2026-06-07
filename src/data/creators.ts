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

export type SelectCreator = {
  id: string;
  name: string;
  category: string;
  reach: string;
  avatar: string;
};

export const SELECT_CREATORS: SelectCreator[] = [
  { id: 's1', name: 'Lisa', category: 'Skincare', reach: '3M', avatar: ava(47) },
  { id: 's2', name: 'Sneha', category: 'Skincare', reach: '1.2M', avatar: ava(31) },
  { id: 's3', name: 'shredded', category: 'Skincare', reach: '25K', avatar: ava(11) },
  { id: 's4', name: 'twisha', category: 'Skincare', reach: '1.6M', avatar: ava(44) },
];
