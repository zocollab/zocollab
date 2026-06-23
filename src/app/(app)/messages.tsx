// src/app/(app)/messages.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ConversationRow } from '@/components/messages/conversation-row';
import { MessagesSearchBar } from '@/components/messages/messages-search-bar';
import { Colors } from '@/constants/colors';
import { CONVERSATIONS } from '@/data/messages';

export default function Messages() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CONVERSATIONS;
    return CONVERSATIONS.filter(
      (c) => c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConversationRow item={item} onPress={() => router.push(`/chat/${item.id}`)} />}
        ItemSeparatorComponent={Separator}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
        ListHeaderComponent={
          <View style={styles.header}>
            <MessagesSearchBar value={query} onChangeText={setQuery} />
            <View style={styles.titleRow}>
              <Text style={styles.title}>Messages</Text>
              <Pressable style={styles.sortBtn}>
                <Ionicons name="swap-vertical" size={16} color="#000" />
                <Text style={styles.sortText}>Sort</Text>
              </Pressable>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24, marginBottom: 8 },
  title: { color: Colors.textPrimary, fontSize: 24, fontWeight: '700' },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  sortText: { color: '#000', fontSize: 14, fontWeight: '500', letterSpacing: -0.1 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.2)' },
});
