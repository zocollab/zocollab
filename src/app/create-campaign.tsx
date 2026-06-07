// src/app/create-campaign.tsx
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChipGroup, type ChipOption } from '@/components/campaign/chip-group';
import { FormInput } from '@/components/campaign/form-input';
import { UploadBox } from '@/components/campaign/upload-box';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';

const CAMPAIGN_TYPES: ChipOption[] = [
  { key: 'brand', label: 'Brand Post' },
  { key: 'creator', label: 'Creator Post' },
  { key: 'collab', label: 'Collaboration' },
];
const CONTENT_TYPES: ChipOption[] = [
  { key: 'reel', label: 'Reel' },
  { key: 'post', label: 'Post' },
  { key: 'story', label: 'Story' },
  { key: 'yt-short', label: 'YouTube Short' },
];
const PLATFORMS: ChipOption[] = [
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram' },
  { key: 'youtube', label: 'YouTube', icon: 'logo-youtube' },
  { key: 'facebook', label: 'Facebook', icon: 'logo-facebook' },
];
const DAYS: ChipOption[] = [
  { key: 'permanent', label: 'Permanente' },
  { key: 'fixed', label: 'Fixed' },
  { key: 'days', label: 'Days' },
];

export default function CreateCampaign() {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [creatorCount, setCreatorCount] = useState('');
  const [campaignType, setCampaignType] = useState<string[]>(['brand']);
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [expiry, setExpiry] = useState('');
  const [contentType, setContentType] = useState<string[]>(['post']);
  const [platforms, setPlatforms] = useState<string[]>(['instagram']);
  const [days, setDays] = useState<string[]>(['fixed']);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);

  const canPublish = title.trim().length > 0;

  async function pickImage() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!res.canceled && res.assets[0]) {
      const asset = res.assets[0];
      setImageUri(asset.uri);
      setImageName(asset.fileName ?? asset.uri.split('/').pop() ?? 'image.jpg');
    }
  }

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      <ScreenHeader />
      <Text style={styles.screenTitle}>Post Campaign</Text>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 110 }]}
        >
          <FormInput label="Campaign Title" value={title} onChangeText={setTitle} placeholder="e.g. Summer Tech Showcase 2024" />
          <FormInput label="How many Creators" value={creatorCount} onChangeText={setCreatorCount} placeholder="e.g. 56" keyboardType="number-pad" />
          <ChipGroup label="Campaign Type" options={CAMPAIGN_TYPES} selected={campaignType} onChange={setCampaignType} />
          <FormInput
            label="Campaign Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Briefly describe the campaign goals and aesthetic requirements…"
            multiline
          />
          <View style={styles.row}>
            <View style={styles.col}>
              <FormInput label="Budget" value={budget} onChangeText={setBudget} placeholder="5000" keyboardType="number-pad" />
            </View>
            <View style={styles.col}>
              <FormInput label="Expiry Date" value={expiry} onChangeText={setExpiry} placeholder="dd/mm/yyyy" />
            </View>
          </View>
          <ChipGroup label="Content Type" options={CONTENT_TYPES} selected={contentType} onChange={setContentType} />
          <ChipGroup label="Platform" options={PLATFORMS} selected={platforms} onChange={setPlatforms} multiple />
          <ChipGroup label="Days" options={DAYS} selected={days} onChange={setDays} />
          <View style={styles.uploadWrap}>
            <Text style={styles.label}>Upload Image</Text>
            <UploadBox
              uri={imageUri}
              fileName={imageName}
              onPick={pickImage}
              onRemove={() => {
                setImageUri(null);
                setImageName(null);
              }}
            />
          </View>
          <Pressable style={({ pressed }) => [styles.draft, pressed && styles.pressed]}>
            <Text style={styles.draftText}>Save as Draft</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          disabled={!canPublish}
          onPress={() => router.push('/select-creator')}
          style={({ pressed }) => [styles.publish, !canPublish && styles.disabled, pressed && canPublish && styles.pressed]}
        >
          <Text style={styles.publishText}>Publish</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.ai, pressed && styles.pressed]}>
          <Text style={styles.aiText}>Find With AI</Text>
          <Ionicons name="sparkles" size={16} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },
  flex: { flex: 1 },
  screenTitle: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  content: { paddingHorizontal: 20, paddingTop: 4, gap: 18 },
  row: { flexDirection: 'row', gap: 12 },
  col: { flex: 1 },
  label: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700' },
  uploadWrap: { gap: 8 },
  draft: { height: 50, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  draftText: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: Colors.bgBase,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  publish: { flex: 1, height: 50, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  publishText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  disabled: { opacity: 0.4 },
  ai: { flex: 1, height: 50, borderRadius: 999, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  aiText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.9 },
});
