// src/data/messages.ts
// Conversation list shown on the Messages tab (Figma node 1:3034).
export type Conversation = {
  id: string;
  name: string;
  avatar: string; // remote placeholder
  preview: string;
  time: string; // short date label, e.g. '11/16/19'
  kind: 'text' | 'photo'; // 'photo' shows a camera glyph instead of a read receipt
  read: boolean; // show the blue double-check read receipt on the last sent message
};

const ava = (n: number) => `https://i.pravatar.cc/150?img=${n}`;

export type ChatMessage = {
  id: string;
  text: string;
  time: string;
  mine: boolean; // true = sent by the current user (right, blue)
  read?: boolean; // show the read receipt on a sent message
};

// Sample thread shown inside a conversation (Figma node 1:8773).
export const SAMPLE_THREAD: ChatMessage[] = [
  { id: 'm1', text: 'Hi  👋', time: '11:31 AM', mine: true, read: true },
  { id: 'm2', text: 'Lorem ipsum dolor sit', time: '11:31 AM', mine: true, read: true },
  { id: 'm3', text: 'Lorem ipsum', time: '11:31 AM', mine: false },
];

export const CONVERSATIONS: Conversation[] = [
  { id: 'c1', name: 'Andrew Parker', avatar: ava(12), preview: 'What kind of strategy is better?', time: '11/16/19', kind: 'text', read: true },
  { id: 'c2', name: 'Maximillian Jacobson', avatar: ava(33), preview: 'Bro, I have a good idea!', time: '10/30/19', kind: 'text', read: true },
  { id: 'c3', name: 'Martha Craig', avatar: ava(45), preview: 'Photo', time: '10/28/19', kind: 'photo', read: false },
  { id: 'c4', name: 'Andrew Parker', avatar: ava(12), preview: 'What kind of strategy is better?', time: '10/28/19', kind: 'text', read: true },
];
