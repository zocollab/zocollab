// src/app/saved-collab.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { SAVED_COLLAB, SAVED_COLLAB_BRANDS } from '@/data/profile';

const TABS = ['Brands', 'Creators'];

export default function SavedCollab() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState(1); // 0 = Brands, 1 = Creators
  const images = tab === 0 ? SAVED_COLLAB_BRANDS : SAVED_COLLAB;

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.back} hitSlop={8} onPress={() => router.back()} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Saved Collab</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
      >
        {/* Audience toggle */}
        <View style={styles.toggle}>
          {TABS.map((label, i) => {
            const active = i === tab;
            return (
              <Pressable key={label} style={[styles.seg, active && styles.segActive]} onPress={() => setTab(i)}>
                <Text style={[styles.segText, active && styles.segTextActive]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {images.map((uri) => (
            <Image key={uri} source={{ uri }} style={styles.image} contentFit="cover" transition={150} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },

  header: { height: 56, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  back: { position: 'absolute', left: 16, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)' },

  content: { paddingHorizontal: 16, paddingTop: 8 },

  toggle: { flexDirection: 'row', height: 34, padding: 3, borderRadius: 122, backgroundColor: 'rgba(255,255,255,0.18)' },
  seg: { flex: 1, borderRadius: 234, alignItems: 'center', justifyContent: 'center' },
  segActive: { backgroundColor: '#000' },
  segText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  segTextActive: { color: '#fff' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8, marginTop: 24 },
  image: { width: '31.5%', height: 122, backgroundColor: Colors.card },
});
