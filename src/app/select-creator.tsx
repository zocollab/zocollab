// src/app/select-creator.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { CampaignSuccessModal } from '@/components/campaign/campaign-success-modal';
import { CreatorSelectRow } from '@/components/campaign/creator-select-row';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';
import { SELECT_CREATORS } from '@/data/creators';

export default function SelectCreator() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [success, setSuccess] = useState(false);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScreenHeader />
      <Text style={styles.title}>Select Creator</Text>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 100 }]}
      >
        {SELECT_CREATORS.map((c) => (
          <CreatorSelectRow key={c.id} creator={c} checked={selected.has(c.id)} onToggle={() => toggle(c.id)} />
        ))}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <PrimaryButton label="Send Request" disabled={selected.size === 0} onPress={() => setSuccess(true)} />
      </View>
      <CampaignSuccessModal
        visible={success}
        onClose={() => {
          setSuccess(false);
          router.dismissAll();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  title: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  list: { paddingHorizontal: 20 },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: Colors.bgBase,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
});
