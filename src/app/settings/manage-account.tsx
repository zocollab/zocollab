// src/app/settings/manage-account.tsx
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { Colors } from '@/constants/colors';

const DANGER = '#FF453A';

export default function ManageAccount() {
  function confirmDelete() {
    Alert.alert(
      'Delete Account',
      'This permanently deletes your account and cannot be undone. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {} },
      ],
    );
  }

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Manage Account" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.title}>Delete Account</Text>
          <Text style={styles.desc}>
            Permanently deleting the creator identity de-allocates campaign balances and historical ledger credentials.
          </Text>
          <Pressable style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]} onPress={confirmDelete}>
            <Text style={styles.deleteText}>Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8 },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '700' },
  desc: { color: Colors.textMuted, fontSize: 14, lineHeight: 20 },
  deleteBtn: {
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: DANGER,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  deleteText: { color: DANGER, fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
