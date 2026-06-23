// src/app/settings/review.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/app-header';
import { Colors } from '@/constants/colors';

export default function Review() {
  const insets = useSafeAreaInsets();
  const [rating, setRating] = useState(0);
  const [thoughts, setThoughts] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <AppHeader title="Review" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.intro}>Help us improve Luminous Fintech for everyone by sharing your experience.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How was your experience?</Text>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable key={n} onPress={() => setRating(n)} hitSlop={6}>
                <Ionicons name={n <= rating ? 'star' : 'star-outline'} size={36} color={n <= rating ? '#FFD600' : '#fff'} />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Write your thoughts</Text>
          <TextInput
            style={styles.textarea}
            value={thoughts}
            onChangeText={setThoughts}
            placeholder="Tell us about the features you loved or what we could do better..."
            placeholderTextColor={Colors.textMuted}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={[styles.card, styles.anonRow]}>
          <Ionicons name="eye-off-outline" size={22} color="#fff" />
          <View style={styles.anonText}>
            <Text style={styles.anonTitle}>Post Anonymously</Text>
            <Text style={styles.anonSub}>Your profile name won&apos;t be visible</Text>
          </View>
          <Switch
            value={anonymous}
            onValueChange={setAnonymous}
            trackColor={{ false: 'rgba(255,255,255,0.2)', true: Colors.primary }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.disclaimer}>
          <Ionicons name="information-circle-outline" size={16} color={Colors.textMuted} />
          <Text style={styles.disclaimerText}>
            By submitting this review, you agree to Luminous Fintech&apos;s community guidelines and privacy policy regarding user-generated content.
          </Text>
        </View>

        <Pressable style={({ pressed }) => [styles.submit, pressed && styles.pressed]}>
          <Text style={styles.submitText}>Submit Review</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },
  intro: { color: '#fff', fontSize: 15, lineHeight: 21 },

  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  stars: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },

  block: { gap: 10 },
  label: { color: '#fff', fontSize: 15, fontWeight: '600' },
  textarea: {
    minHeight: 140,
    borderRadius: 16,
    padding: 16,
    color: '#fff',
    fontSize: 15,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },

  anonRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  anonText: { flex: 1 },
  anonTitle: { color: '#fff', fontSize: 16 },
  anonSub: { color: Colors.textMuted, fontSize: 12, marginTop: 2 },

  disclaimer: { flexDirection: 'row', gap: 8 },
  disclaimerText: { flex: 1, color: Colors.textMuted, fontSize: 13, lineHeight: 19 },

  submit: { height: 52, borderRadius: 999, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
