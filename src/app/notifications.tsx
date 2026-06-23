// src/app/notifications.tsx
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { NotificationItem } from '@/components/notifications/notification-item';
import { Colors } from '@/constants/colors';
import { NOTIFICATIONS } from '@/data/notifications';

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [read, setRead] = useState(false);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Notification" />
      <View style={styles.markRow}>
        <Pressable hitSlop={8} onPress={() => setRead(true)}>
          <Text style={styles.markText}>Mark all read</Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingTop: 6, paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {NOTIFICATIONS.map((item) => (
          <NotificationItem key={item.id} item={item} highlight={Boolean(item.highlight) && !read} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  markRow: { alignItems: 'flex-end', paddingHorizontal: 16, paddingVertical: 4 },
  markText: { color: Colors.primary, fontSize: 14, fontWeight: '600' },
});
