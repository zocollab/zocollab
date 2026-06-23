// src/app/chat/[id].tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChatBubble } from '@/components/messages/chat-bubble';
import { Colors } from '@/constants/colors';
import { CONVERSATIONS, SAMPLE_THREAD, type ChatMessage } from '@/data/messages';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const convo = CONVERSATIONS.find((c) => c.id === id);
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_THREAD);
  const [draft, setDraft] = useState('');

  function send() {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `local-${prev.length}`, text, time: 'now', mine: true, read: false }]);
    setDraft('');
  }

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.back} hitSlop={8} onPress={() => router.back()} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </Pressable>
        {convo ? <Image source={{ uri: convo.avatar }} style={styles.headerAvatar} contentFit="cover" /> : null}
        <View style={styles.headerText}>
          <Text style={styles.headerName} numberOfLines={1}>{convo?.name ?? 'Chat'}</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
        <Pressable style={styles.menu} hitSlop={8}>
          <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={insets.top + 56}
      >
        <ScrollView contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Text style={styles.date}>8/20/2020</Text>
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} avatar={convo?.avatar} />
          ))}
        </ScrollView>

        <View style={[styles.footer, { marginBottom: insets.bottom + 12 }]}>
          <Pressable hitSlop={8}>
            <Ionicons name="add" size={24} color="#fff" />
          </Pressable>
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={setDraft}
            placeholder="Start Typing"
            placeholderTextColor="#909090"
            multiline
            onSubmitEditing={send}
          />
          <Pressable hitSlop={8} onPress={send}>
            <Ionicons name="paper-plane-outline" size={20} color={draft.trim() ? Colors.primary : '#909090'} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  flex: { flex: 1 },

  header: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 16, height: 56 },
  back: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)' },
  headerAvatar: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#222' },
  headerText: { flex: 1, gap: 2 },
  headerName: { color: '#fff', fontSize: 16, fontWeight: '500', letterSpacing: -0.33 },
  headerStatus: { color: '#81E299', fontSize: 12 },
  menu: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },

  messages: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16, flexGrow: 1 },
  date: { color: '#fff', fontSize: 12, textAlign: 'center', marginBottom: 16 },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#5C5C5C',
    backgroundColor: '#0A0A0A',
  },
  input: { flex: 1, color: '#fff', fontSize: 14, maxHeight: 100, padding: 0 },
});
