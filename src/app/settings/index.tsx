// src/app/settings/index.tsx
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { SettingRow } from '@/components/settings/setting-row';
import { Colors } from '@/constants/colors';

function Divider() {
  return <View style={styles.divider} />;
}

export default function Settings() {
  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Settings" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SettingRow icon="notifications-outline" label="Notifications" onPress={() => router.push('/settings/notifications')} />
        <Divider />
        <SettingRow icon="person-outline" label="Manage Account" onPress={() => router.push('/settings/manage-account')} />
        <Divider />
        <SettingRow icon="document-text-outline" label="Privacy Policy" onPress={() => router.push('/settings/privacy-policy')} />
        <Divider />
        <SettingRow icon="chatbubble-outline" label="Contact Us" onPress={() => router.push('/settings/contact-us')} />
        <Divider />
        <SettingRow icon="time-outline" label="Posted Campaign" />
        <Divider />
        <SettingRow icon="heart-outline" label="Write a Review" onPress={() => router.push('/settings/review')} />
        <Divider />
        <SettingRow icon="log-out-outline" label="Logout" onPress={() => router.replace('/welcome')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 8 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.14)' },
});
