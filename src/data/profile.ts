// src/data/profile.ts
// Profile screen content — Figma nodes 1:6625 (Profile) and 1:6952 (Saved Collab).
export type SocialPlatform = 'instagram' | 'facebook' | 'youtube';

export type SocialStat = {
  id: string;
  platform: SocialPlatform;
  count: string;
  growth: string; // e.g. '+12% this month'
};

export const PROFILE = {
  name: 'Lilly Leo',
  role: 'Tech & Lifestyle Creator',
  location: 'SF, California',
  avatar: 'https://i.pravatar.cc/300?img=47',
  stats: [
    { id: 'activity', label: 'Activity', value: '1.2M' },
    { id: 'brand', label: 'Brand', value: '23' },
    { id: 'creator', label: 'Creator', value: '23' },
  ],
  wallet: {
    total: '$12,840.50',
    pending: '$3,200.00',
    available: '$9,640.50',
  },
};

export const SOCIAL_STATS: SocialStat[] = [
  { id: 'ig', platform: 'instagram', count: '842k', growth: '+12% this month' },
  { id: 'fb', platform: 'facebook', count: '842k', growth: '+2% this month' },
  { id: 'yt', platform: 'youtube', count: '842k', growth: '+12% this month' },
];

const img = (seed: string) => `https://picsum.photos/seed/${seed}/300/380`;

// Creators set — also used for the preview grid on the profile.
export const SAVED_COLLAB: string[] = [
  img('zoco-sc1'),
  img('zoco-sc2'),
  img('zoco-sc3'),
  img('zoco-sc4'),
  img('zoco-sc5'),
  img('zoco-sc6'),
];

export const SAVED_COLLAB_BRANDS: string[] = [
  img('zoco-sb1'),
  img('zoco-sb2'),
  img('zoco-sb3'),
  img('zoco-sb4'),
  img('zoco-sb5'),
  img('zoco-sb6'),
];
