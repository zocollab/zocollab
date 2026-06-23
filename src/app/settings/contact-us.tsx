// src/app/settings/contact-us.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { Colors } from '@/constants/colors';

type SupportRowProps = { icon: keyof typeof Ionicons.glyphMap; title: string; subtitle: string };
function SupportRow({ icon, title, subtitle }: SupportRowProps) {
  return (
    <Pressable style={({ pressed }) => [styles.supportRow, pressed && styles.pressed]}>
      <View style={styles.supportIcon}>
        <Ionicons name={icon} size={20} color="#fff" />
      </View>
      <View style={styles.supportText}>
        <Text style={styles.supportTitle}>{title}</Text>
        <Text style={styles.supportSub}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
    </Pressable>
  );
}

const AVATARS = ['https://i.pravatar.cc/100?img=11', 'https://i.pravatar.cc/100?img=12', 'https://i.pravatar.cc/100?img=13'];

export default function ContactUs() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Contact Us" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.intro}>
          Our premium support team is available, 24/7 to assist with your financial, journey and account security.
        </Text>

        <SupportRow icon="chatbubble-ellipses-outline" title="Live Chat" subtitle="Response time: ~2 mins" />
        <SupportRow icon="mail-outline" title="Email Support" subtitle="support@luminous.fin" />
        <SupportRow icon="call-outline" title="Call Support" subtitle="+1 (800) LUMI-FIN" />

        <View style={styles.card}>
          <Text style={styles.selfTitle}>Self-Service</Text>
          <Text style={styles.selfDesc}>Find instant answers in our knowledge base covering security, crypto, and transfers.</Text>
          <Pressable style={styles.helpLink}>
            <Text style={styles.helpLinkText}>Visit Help Center</Text>
            <Ionicons name="open-outline" size={14} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Send us a message</Text>

          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput style={styles.lightInput} value={name} onChangeText={setName} placeholder="John Doe" placeholderTextColor="#9A9A9A" />

          <Text style={styles.fieldLabel}>Email Address</Text>
          <TextInput
            style={styles.lightInput}
            value={email}
            onChangeText={setEmail}
            placeholder="john@example.com"
            placeholderTextColor="#9A9A9A"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>Subject</Text>
          <TextInput style={styles.darkInput} value={subject} onChangeText={setSubject} placeholder="Account Issues" placeholderTextColor={Colors.textMuted} />

          <Text style={styles.fieldLabel}>Message</Text>
          <TextInput
            style={[styles.darkInput, styles.textarea]}
            value={message}
            onChangeText={setMessage}
            placeholder="Describe your inquiry in detail..."
            placeholderTextColor={Colors.textMuted}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.secured}>
            <Ionicons name="lock-closed" size={14} color={Colors.textMuted} />
            <Text style={styles.securedText}>Secured end-to-end encryption</Text>
          </View>

          <Pressable style={({ pressed }) => [styles.sendBtn, pressed && styles.pressed]}>
            <Text style={styles.sendText}>Send Message</Text>
          </Pressable>

          <View style={styles.proof}>
            <View style={styles.avatars}>
              {AVATARS.map((uri, i) => (
                <Image key={uri} source={{ uri }} style={[styles.avatar, { marginLeft: i === 0 ? 0 : -10 }]} contentFit="cover" />
              ))}
              <View style={[styles.avatar, styles.more]}>
                <Text style={styles.moreText}>+24</Text>
              </View>
            </View>
            <Text style={styles.proofText}>
              Join <Text style={styles.proofStrong}>1.2M+</Text> users who trust Zucollab
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 12 },
  intro: { color: Colors.textMuted, fontSize: 13, lineHeight: 19, textAlign: 'center', marginBottom: 4 },

  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  supportIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)' },
  supportText: { flex: 1 },
  supportTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  supportSub: { color: Colors.textMuted, fontSize: 13, marginTop: 2 },

  card: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    marginTop: 4,
  },
  selfTitle: { color: Colors.primary, fontSize: 18, fontWeight: '700' },
  selfDesc: { color: Colors.textMuted, fontSize: 14, lineHeight: 20 },
  helpLink: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  helpLinkText: { color: '#fff', fontSize: 14, fontWeight: '600' },

  formCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    marginTop: 4,
  },
  formTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  fieldLabel: { color: '#fff', fontSize: 13, marginTop: 12, marginBottom: 6 },
  lightInput: { height: 46, borderRadius: 10, paddingHorizontal: 12, backgroundColor: '#fff', color: '#161A20', fontSize: 14 },
  darkInput: {
    minHeight: 46,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    color: '#fff',
    fontSize: 14,
  },
  textarea: { minHeight: 110 },

  secured: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14 },
  securedText: { color: Colors.textMuted, fontSize: 13 },

  sendBtn: { height: 48, borderRadius: 999, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  proof: { alignItems: 'center', gap: 6, marginTop: 16 },
  avatars: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.bgBase, backgroundColor: Colors.card },
  more: { marginLeft: -10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2A2A2E' },
  moreText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  proofText: { color: Colors.textMuted, fontSize: 12 },
  proofStrong: { color: Colors.primary, fontWeight: '700' },

  pressed: { opacity: 0.85 },
});
