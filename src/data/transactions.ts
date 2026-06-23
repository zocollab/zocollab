// src/data/transactions.ts
// Transaction history — Figma node 1:6456. Grouped by date in the screen.
export type TxnIcon = 'cart' | 'bank' | 'membership';
export type TxnStatus = 'COMPLETED' | 'ADDED';

export type Transaction = {
  id: string;
  date: string; // group label, e.g. 'Mar 17, 2026'
  icon?: TxnIcon; // omitted for milestone rows (which show a person instead)
  title: string;
  subtitle?: string;
  amount: string; // '-$10.62' or '+$88.10'
  positive?: boolean;
  status?: TxnStatus;
  person?: { initials: string; name: string };
};

export const TRANSACTIONS: Transaction[] = [
  { id: 't1', date: 'Mar 17, 2026', icon: 'cart', title: '60 Connects', amount: '-$10.62' },
  { id: 't2', date: 'Nov 2, 2025', icon: 'bank', title: 'Bank Transfer 6204', amount: '-$88.10', status: 'COMPLETED' },
  {
    id: 't3',
    date: 'Oct 30, 2025',
    title: 'Build a Human-Centered',
    subtitle: 'Milestone 4 - Frontend',
    amount: '+$88.10',
    positive: true,
    status: 'ADDED',
    person: { initials: 'IA', name: 'Ishan Acharya' },
  },
  { id: 't4', date: 'Jul 10, 2025', icon: 'bank', title: 'Bank Transfer 8329', amount: '-$176.20', status: 'COMPLETED' },
  { id: 't5', date: 'Jul 5, 2025', icon: 'membership', title: 'Freelancer Plus membership', amount: '-$23.59' },
  { id: 't6', date: 'Jun 17, 2025', icon: 'bank', title: 'Bank Transfer 8329', amount: '-$132.15', status: 'COMPLETED' },
  { id: 't7', date: 'May 11, 2025', icon: 'bank', title: 'Bank Transfer 8329', amount: '-$414.07', status: 'COMPLETED' },
];
