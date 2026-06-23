// src/data/notifications.ts
// Notifications / activity feed — Figma node 1:4245.
export type NotifAction = 'accept' | 'reject' | 'negotiate';
export type NotifTag = { label: string; variant: 'blue' | 'green' };

export type Notification = {
  id: string;
  avatar: string;
  name: string;
  tag?: NotifTag;
  body: string;
  italic?: boolean;
  time: string;
  details?: string[];
  actions?: NotifAction[];
  highlight?: boolean; // unread emphasis (blue left border + tinted background)
};

const ava = (n: number) => `https://i.pravatar.cc/150?img=${n}`;
const logo = (name: string, bg: string, color: string) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=${color}&bold=true&size=128`;

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    avatar: logo('MAC', 'ffffff', '111111'),
    name: 'MAC Creative',
    tag: { label: 'Brand Proposal', variant: 'blue' },
    body: 'invited you to collaborate on their Summer HyperCharge Launch.',
    time: '3m ago',
    details: ['Budget: ₹20k', 'Platforms: IG, Youtube', 'Deliverables: 2 Reels + 1 Story', 'Product: Included'],
    actions: ['accept', 'reject', 'negotiate'],
    highlight: true,
  },
  {
    id: 'n2',
    avatar: logo('Hyhen', 'c0ca33', '1a1a1a'),
    name: 'Hyhen Payout',
    tag: { label: 'Account Credited', variant: 'green' },
    body: 'Successfully processed and credited $2,700.00 USD to your bank account.',
    time: '2h ago',
  },
  {
    id: 'n3',
    avatar: ava(14),
    name: 'clara_travels',
    body: 'and 142 others liked your recent brand preview reel.',
    time: '4h ago',
  },
  {
    id: 'n4',
    avatar: ava(24),
    name: 'fit_lifestyle_guru',
    body: 'commented: "That energy pre workout color is incredible! Direct link?"',
    italic: true,
    time: '1d ago',
  },
  {
    id: 'n5',
    avatar: ava(33),
    name: 'jack_shredded',
    body: 'sent collab request',
    time: '2d ago',
    actions: ['accept', 'reject'],
  },
];
