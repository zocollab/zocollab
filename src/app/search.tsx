// src/app/search.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { FEATURED_CREATORS } from '@/data/creators';

export default function Search() {
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FEATURED_CREATORS;
    return FEATURED_CREATORS.filter((c) => c.handle.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
  }, [query]);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.back} hitSlop={8} onPress={() => router.back()} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </Pressable>
        <View style={styles.field}>
          <Ionicons name="search" size={16} color="#fff" />
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Search by niches or name...."
            placeholderTextColor="#8A8A8A"
            autoFocus
            returnKeyType="search"
          />
        </View>
      </View>

      <FlatList
        data={data}
        keyExtractor={(c) => c.id}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <View style={styles.person}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} contentFit="cover" />
              <View>
                <Text style={styles.name}>{item.handle}</Text>
                <Text style={styles.niche}>{item.category}</Text>
              </View>
            </View>
            <Pressable style={({ pressed }) => [styles.btn, index % 2 === 0 ? styles.collab : styles.message, pressed && styles.pressed]}>
              <Text style={styles.btnText}>{index % 2 === 0 ? 'Collab' : 'Message'}</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },

  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  back: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)' },
  field: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, height: 36, borderRadius: 80, borderWidth: 1, borderColor: '#fff', paddingHorizontal: 12 },
  input: { flex: 1, color: '#fff', fontSize: 13, padding: 0 },

  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#5C5C5C' },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 1 },
  avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: Colors.card },
  name: { color: '#fff', fontSize: 14, fontWeight: '700' },
  niche: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },

  btn: { height: 38, minWidth: 130, borderRadius: 24, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.primary },
  collab: { backgroundColor: Colors.primary },
  message: { backgroundColor: 'transparent' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
