// src/app/settings/privacy-policy.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { Colors } from '@/constants/colors';

const BODY =
  'Lorem ipsum dolor sit amet consectetur. Vitae lacus massa at dolor vitae urna odio. Quam amet sit elementum placerat. Convallis fames adipiscing ultrices lectus. Diam massa adipiscing faucibus parturient magna aliquet orci cursus. Ornare accumsan sit volutpat lectus eget volutpat consequat pulvinar. Id egestas nisl sodales';

export default function PrivacyPolicy() {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Privacy Policy" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.updated}>
          Last Updated:<Text style={styles.updatedStrong}> 14 June 2026</Text>
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Information We Collect</Text>
          <Text style={styles.body}>{BODY}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How We Use Data</Text>
          <Text style={styles.body}>{BODY}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.inquiriesLabel}>INQUIRIES</Text>
          <Text style={styles.inquiriesQuestion}>Questions regarding your data privacy?</Text>
          <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Contact Privacy Officer</Text>
            <Ionicons name="open-outline" size={16} color="#fff" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },
  updated: { color: Colors.textMuted, fontSize: 14 },
  updatedStrong: { color: '#fff', fontWeight: '700' },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  cardTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  body: { color: Colors.textMuted, fontSize: 14, lineHeight: 22 },
  inquiriesLabel: { color: Colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  inquiriesQuestion: { color: '#fff', fontSize: 14 },
  button: {
    flexDirection: 'row',
    gap: 8,
    height: 48,
    borderRadius: 999,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
