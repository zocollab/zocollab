// src/data/collabs.ts
// Collaboration Hub — Figma nodes 1:2878 (Requested), 1:2812 (Active), 1:2969 (Completed).
export type CollabStatus = 'requested' | 'declined' | 'active' | 'completed';

export type Collab = {
  id: string;
  handle: string;
  reach: string;
  avatar: string;
  campaign: string;
  amount: string; // offer ($1,200) or payment ($3,500)
  status: CollabStatus;
  sentAgo?: string; // 'Sent: 2hr ago'
  progress?: number; // 0..1, for active collabs
  progressLabel?: string; // 'Under Review'
  completedDate?: string; // 'Feb 12 2026'
};

const ava = 'https://i.pravatar.cc/150?img=45';

export const COLLAB_STATS = [
  { label: 'Requests Sent', value: '24' },
  { label: 'Active Collabs', value: '24' },
  { label: 'Completed', value: '24' },
];

export const COLLABS: Collab[] = [
  { id: 'rq1', handle: '@Sasha Vane', reach: '850K Reach', avatar: ava, campaign: 'Glow Essentials', amount: '$1,200', status: 'requested', sentAgo: 'Sent: 2hr ago' },
  { id: 'rq2', handle: '@Sasha Vane', reach: '850K Reach', avatar: ava, campaign: 'Glow Essentials', amount: '$1,200', status: 'declined' },
  { id: 'ac1', handle: '@Sasha Vane', reach: '850K Reach', avatar: ava, campaign: 'Glow Essentials', amount: '$3,500', status: 'active', progress: 0.6, progressLabel: 'Under Review' },
  { id: 'cp1', handle: '@Sasha Vane', reach: '850K Reach', avatar: ava, campaign: 'Glow Essentials', amount: '$3,500', status: 'completed', completedDate: 'Feb 12 2026' },
];

/** Which statuses appear under each top tab. */
export const COLLAB_TABS = ['Requested', 'Active', 'Completed'] as const;
export const TAB_STATUSES: CollabStatus[][] = [['requested', 'declined'], ['active'], ['completed']];
