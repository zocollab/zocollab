# Post Campaign Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the brand Post Campaign flow — campaign form → Select Creator → success modal — with local state, light validation, and a real device image picker.

**Architecture:** Reusable form components under `src/components/campaign/`. `create-campaign.tsx` (already the Explore FAB target) becomes the form; `select-creator.tsx` is a new top-level screen; a success modal closes the flow with `router.dismissAll()`.

**Tech Stack:** Expo SDK 56, React Native 0.85, expo-router, expo-image, expo-image-picker, expo-linear-gradient, @expo/vector-icons (Ionicons), react-native-safe-area-context.

**Source design:** Post Campaign (empty/filled), Select Creator, success modal. Inputs are white-filled; chips are dark pills (blue when active); the description is a dark textarea.

**Verification model:** No automated test framework; each task's gate is `npx tsc --noEmit` (exit 0) plus a visual check. Keep `npx expo start` open.

---

## File Structure

**Create:**
- `src/components/campaign/form-input.tsx`
- `src/components/campaign/chip-group.tsx`
- `src/components/campaign/upload-box.tsx`
- `src/components/campaign/creator-select-row.tsx`
- `src/components/campaign/campaign-success-modal.tsx`
- `src/app/select-creator.tsx`

**Modify:**
- `package.json` / `app.json` — add `expo-image-picker` (+ config plugin)
- `src/data/creators.ts` — add `SelectCreator` + `SELECT_CREATORS`
- `src/app/create-campaign.tsx` — rewrite placeholder into the form

---

### Task 1: Dependency, plugin, and SELECT_CREATORS data

**Files:**
- Modify: `package.json`, `app.json`, `src/data/creators.ts`

- [ ] **Step 1: Install expo-image-picker**

Run:
```bash
npx expo install expo-image-picker
```

- [ ] **Step 2: Add the config plugin to `app.json`**

In `app.json`, add the picker plugin to the `expo.plugins` array (after `"expo-font"`):
```json
      "expo-font",
      [
        "expo-image-picker",
        { "photosPermission": "Allow ZoCollab to access your photos to attach campaign images." }
      ]
```

- [ ] **Step 3: Append select-creator data to `src/data/creators.ts`**

Append to the end of the file:
```ts

export type SelectCreator = {
  id: string;
  name: string;
  category: string;
  reach: string;
  avatar: string;
};

export const SELECT_CREATORS: SelectCreator[] = [
  { id: 's1', name: 'Lisa', category: 'Skincare', reach: '3M', avatar: ava(47) },
  { id: 's2', name: 'Sneha', category: 'Skincare', reach: '1.2M', avatar: ava(31) },
  { id: 's3', name: 'shredded', category: 'Skincare', reach: '25K', avatar: ava(11) },
  { id: 's4', name: 'twisha', category: 'Skincare', reach: '1.6M', avatar: ava(44) },
];
```
(`ava` is the existing helper already defined at the top of the file.)

- [ ] **Step 4: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 5: Commit**
```bash
git add package.json package-lock.json app.json src/data/creators.ts
git commit -m "Add expo-image-picker and select-creator data"
```

---

### Task 2: FormInput

**Files:**
- Create: `src/components/campaign/form-input.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/campaign/form-input.tsx
import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
};

export function FormInput({ label, value, onChangeText, placeholder, multiline, keyboardType }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={multiline ? Colors.textMuted : '#9CA3AF'}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[styles.base, multiline ? styles.multiline : styles.single]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700' },
  base: { borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, minHeight: 50 },
  single: { backgroundColor: '#FFFFFF', color: '#111827' },
  multiline: {
    backgroundColor: Colors.inputBg,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    minHeight: 110,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/campaign/form-input.tsx
git commit -m "Add campaign FormInput (white inputs, dark textarea)"
```

---

### Task 3: ChipGroup

**Files:**
- Create: `src/components/campaign/chip-group.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/campaign/chip-group.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

export type ChipOption = { key: string; label: string; icon?: keyof typeof Ionicons.glyphMap };

type Props = {
  label?: string;
  options: ChipOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  multiple?: boolean;
};

export function ChipGroup({ label, options, selected, onChange, multiple }: Props) {
  function toggle(key: string) {
    if (multiple) {
      onChange(selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]);
    } else {
      onChange([key]);
    }
  }

  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.chips}>
        {options.map((o) => {
          const active = selected.includes(o.key);
          return (
            <Pressable key={o.key} onPress={() => toggle(o.key)} style={[styles.chip, active && styles.chipActive]}>
              {o.icon ? (
                <Ionicons name={o.icon} size={16} color={active ? '#fff' : Colors.textMuted} style={styles.icon} />
              ) : null}
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: Colors.textPrimary, fontSize: 13, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  icon: { marginRight: 6 },
  chipText: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: '#fff' },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/campaign/chip-group.tsx
git commit -m "Add campaign ChipGroup (single/multi select chips)"
```

---

### Task 4: UploadBox

**Files:**
- Create: `src/components/campaign/upload-box.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/campaign/upload-box.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  uri: string | null;
  fileName: string | null;
  onPick: () => void;
  onRemove: () => void;
};

export function UploadBox({ uri, fileName, onPick, onRemove }: Props) {
  if (uri) {
    return (
      <View style={styles.fileRow}>
        <View style={styles.thumb}>
          <Ionicons name="image" size={20} color={Colors.textMuted} />
        </View>
        <View style={styles.fileInfo}>
          <Text style={styles.fileName} numberOfLines={1}>{fileName ?? 'image'}</Text>
          <Text style={styles.fileMeta}>Completed</Text>
        </View>
        <Pressable onPress={onRemove} hitSlop={10}>
          <Ionicons name="close" size={20} color={Colors.textMuted} />
        </Pressable>
      </View>
    );
  }
  return (
    <Pressable onPress={onPick} style={styles.drop}>
      <View style={styles.cloud}>
        <Ionicons name="cloud-upload-outline" size={22} color={Colors.textMuted} />
      </View>
      <Text style={styles.dropTitle}>Drop images here</Text>
      <Text style={styles.dropSub}>Support JPG, PNG up to 10MB</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  drop: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    paddingVertical: 28,
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  cloud: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.card },
  dropTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '600' },
  dropSub: { color: Colors.textMuted, fontSize: 12 },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  thumb: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.inputBg },
  fileInfo: { flex: 1 },
  fileName: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  fileMeta: { color: Colors.textMuted, fontSize: 11 },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/campaign/upload-box.tsx
git commit -m "Add campaign UploadBox (drop zone + selected-file state)"
```

---

### Task 5: CreatorSelectRow

**Files:**
- Create: `src/components/campaign/creator-select-row.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/campaign/creator-select-row.tsx
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { SelectCreator } from '@/data/creators';

type Props = { creator: SelectCreator; checked: boolean; onToggle: () => void };

export function CreatorSelectRow({ creator, checked, onToggle }: Props) {
  return (
    <Pressable onPress={onToggle} style={styles.row}>
      <Image source={{ uri: creator.avatar }} style={styles.avatar} contentFit="cover" />
      <View style={styles.info}>
        <Text style={styles.name}>{creator.name}</Text>
        <Text style={styles.meta}>
          {creator.category}  |  {creator.reach}
        </Text>
      </View>
      <Ionicons
        name={checked ? 'checkbox' : 'square-outline'}
        size={24}
        color={checked ? Colors.primary : Colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  info: { flex: 1 },
  name: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  meta: { color: Colors.textMuted, fontSize: 13, marginTop: 2 },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/campaign/creator-select-row.tsx
git commit -m "Add CreatorSelectRow (checkbox list row)"
```

---

### Task 6: CampaignSuccessModal

**Files:**
- Create: `src/components/campaign/campaign-success-modal.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/campaign/campaign-success-modal.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = { visible: boolean; onClose: () => void };

export function CampaignSuccessModal({ visible, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Pressable onPress={onClose} hitSlop={10} style={styles.close}>
            <Ionicons name="close" size={20} color={Colors.textMuted} />
          </Pressable>
          <LinearGradient colors={['#36D1DC', '#1E5BFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
            <Ionicons name="checkmark" size={34} color="#fff" />
          </LinearGradient>
          <Text style={styles.title}>Campaign Published{'\n'}Successfully</Text>
          <Text style={styles.body}>
            Your campaign is now visible to eligible creators. Sit back as high-quality
            proposals start rolling into your dashboard.
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)', padding: 24 },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#15181E',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  close: { position: 'absolute', top: 14, right: 14 },
  badge: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginTop: 8, marginBottom: 16 },
  title: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  body: { color: Colors.textMuted, fontSize: 13, textAlign: 'center', marginTop: 10, lineHeight: 20 },
});
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0.
- [ ] **Step 3: Commit**
```bash
git add src/components/campaign/campaign-success-modal.tsx
git commit -m "Add CampaignSuccessModal"
```

---

### Task 7: Select Creator screen

**Files:**
- Create: `src/app/select-creator.tsx`

- [ ] **Step 1: Write the screen**

```tsx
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
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0. (If `router.dismissAll` reports a type error on this expo-router version, replace that line with `router.replace('/discover');`.)
- [ ] **Step 3: Commit**
```bash
git add src/app/select-creator.tsx
git commit -m "Add Select Creator screen with success modal"
```

---

### Task 8: Post Campaign form (rewrite create-campaign.tsx)

Compare against the Figma Post Campaign form: white inputs, dark chips (blue active),
dark description textarea, two-column Budget/Expiry, platform chips with icons, dashed
upload zone, Save as Draft, and a fixed bottom bar (Publish + Find With AI).

**Files:**
- Modify: `src/app/create-campaign.tsx` (overwrite the placeholder entirely)

- [ ] **Step 1: Overwrite the file**

```tsx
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
```

- [ ] **Step 2: Verify** — `npx tsc --noEmit`; exit 0. Visual: Explore → Post Campaign FAB
  opens the form; chips toggle (Platform multi, others single); the textarea is dark and
  grows; Budget/Expiry sit side-by-side; Upload opens the device picker and shows the file
  row with remove; Publish is dim until a title is typed, then → Select Creator → Send
  Request → success modal → close returns to Explore.
- [ ] **Step 3: Commit**
```bash
git add "src/app/create-campaign.tsx"
git commit -m "Build Post Campaign form (replaces placeholder)"
```

---

## Self-Review (completed during planning)

**Spec coverage:**
- Rewrite create-campaign into the form → Task 8. ✅
- All fields incl. selector semantics (Campaign Type/Content Type/Days single; Platform multi) → Tasks 3, 8. ✅
- White inputs + dark textarea → Task 2. ✅
- Budget/Expiry two columns → Task 8. ✅
- Upload Image via real picker + file state + remove → Tasks 1, 4, 8. ✅
- Save as Draft + Publish + Find With AI bottom bar → Task 8 (Draft/AI visual). ✅
- Light validation (Publish needs title) → Task 8. ✅
- Select Creator (checkbox list + Send Request) → Tasks 5, 7. ✅
- Success modal + dismissAll to Explore → Tasks 6, 7. ✅
- Flow Publish→Select→Send→success → Tasks 7, 8. ✅
- SELECT_CREATORS data → Task 1. ✅
- expo-image-picker dep + plugin → Task 1. ✅

**Type consistency:** `ChipOption` defined in Task 3, imported in Task 8; `ChipGroup` props
(`label/options/selected/onChange/multiple`) match call sites. `SelectCreator` (Task 1)
consumed by `CreatorSelectRow` (Task 5) and `select-creator.tsx` (Task 7). `UploadBox`
props (`uri/fileName/onPick/onRemove`) match Task 8. `FormInput` props match all call
sites. ✅

**Placeholder scan:** No TBDs; every code step is complete. `router.dismissAll` has a
documented fallback. Remote avatars are intentional placeholders. ✅
