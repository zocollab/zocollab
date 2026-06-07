// src/app/create-campaign.tsx
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';

export default function CreateCampaign() {
  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScreenHeader />
      <View style={styles.center}>
        <Text style={styles.title}>Create Campaign</Text>
        <Text style={styles.sub}>Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: Colors.textPrimary, fontSize: 22, fontWeight: '700' },
  sub: { color: Colors.textMuted, fontSize: 14, marginTop: 6 },
});
