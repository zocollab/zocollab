# Onboarding & Auth Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build ZoCollab's 5-screen onboarding flow (welcome → role → phone → OTP → Instagram) as pixel-close native screens with forward/back navigation. UI + navigation only; Supabase auth is a later pass.

**Architecture:** An expo-router `(onboarding)` route group holds five screens in a headerless Stack. A small `OnboardingProvider` carries `role` + `phone` across steps. Six reusable presentational components and a shared `Colors` palette keep the screens consistent. Backgrounds and the primary button use `expo-linear-gradient`.

**Tech Stack:** Expo SDK 56, React Native 0.85, expo-router (typed routes), TypeScript, expo-linear-gradient, @expo/vector-icons (Ionicons).

**Source designs:** Figma `ldj0ZBAEj5JMTmbmc6i5nK` — welcome `1:3642`, role `1:3598`, phone `1:3311`, otp `1:3484`, instagram `1:3264`. Local screenshots cached in `.figma-tmp/` (gitignored).

**Verification model:** No automated test framework is installed and these screens are pure presentational UI, so each task's gate is: `npx tsc --noEmit` passes (no type errors) **and** a visual check of the running app against the matching Figma screenshot. Run the app once with `npx expo start --web` (press `w`) and keep it open; it hot-reloads as files change.

---

## File Structure

**Create:**
- `src/constants/colors.ts` — onboarding color palette (single source of truth)
- `src/components/gradient-background.tsx` — full-screen dark gradient wrapper
- `src/components/primary-button.tsx` — blue gradient pill button
- `src/components/screen-header.tsx` — back chevron + optional SKIP action
- `src/components/text-field.tsx` — leading-icon input row with label
- `src/components/otp-input.tsx` — 4-box auto-advancing code entry
- `src/components/role-card.tsx` — selectable Creator/Brand card
- `src/context/onboarding.tsx` — `OnboardingProvider` + `useOnboarding()`
- `src/app/(onboarding)/_layout.tsx` — headerless Stack wrapped in the provider
- `src/app/(onboarding)/welcome.tsx` — screen 1
- `src/app/(onboarding)/role.tsx` — screen 2
- `src/app/(onboarding)/phone.tsx` — screen 3
- `src/app/(onboarding)/otp.tsx` — screen 4
- `src/app/(onboarding)/instagram.tsx` — screen 5

**Modify:**
- `src/app/index.tsx` — replace starter content with a redirect to the flow
- `package.json` — add `expo-linear-gradient` (+ `@expo/vector-icons` if missing)

---

### Task 1: Add dependencies

**Files:**
- Modify: `package.json` (via expo install)

- [ ] **Step 1: Install the gradient + icon libraries**

Run:
```bash
npx expo install expo-linear-gradient @expo/vector-icons
```
Expected: both resolve to SDK-56-compatible versions and appear in `package.json` dependencies. `@expo/vector-icons` may already be present (it ships transitively with Expo) — installing is idempotent.

- [ ] **Step 2: Verify the project still typechecks and starts**

Run:
```bash
npx tsc --noEmit
```
Expected: exits 0, no errors.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "Add expo-linear-gradient and vector-icons for onboarding UI"
```

---

### Task 2: Color palette

**Files:**
- Create: `src/constants/colors.ts`

- [ ] **Step 1: Write the palette**

Values sampled from the Figma screenshots; `primary` confirmed from the Figma variable `#0065ff`.

```ts
// src/constants/colors.ts
// Onboarding/auth palette sampled from Figma (file ldj0ZBAEj5JMTmbmc6i5nK).
export const Colors = {
  primary: '#0065FF',

  // Full-screen background gradient: faint blue glow at top fading to near-black.
  bgGradient: ['#0B1A2E', '#070D18', '#04070D'] as const,
  // Blue pill button gradient.
  buttonGradient: ['#2A86FF', '#0065FF'] as const,

  // Surfaces.
  card: '#10151E',
  cardBorder: 'rgba(255,255,255,0.08)',
  inputBg: '#0E141D',
  inputBorder: 'rgba(255,255,255,0.10)',

  // Role card accents.
  creatorAccent: '#7C5CFF',
  brandAccent: '#FF4D6D',

  // Text.
  textPrimary: '#FFFFFF',
  textMuted: '#8A94A6',
  textFaint: '#5A6577',
} as const;
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/constants/colors.ts
git commit -m "Add onboarding color palette"
```

---

### Task 3: GradientBackground component

**Files:**
- Create: `src/components/gradient-background.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/gradient-background.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  /** Set false to let content reach the very edges (e.g. full-bleed buttons). */
  safe?: boolean;
};

export function GradientBackground({ children, safe = true }: Props) {
  const Inner = safe ? SafeAreaView : View;
  return (
    <LinearGradient
      colors={Colors.bgGradient}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.fill}
    >
      <Inner style={styles.fill}>{children}</Inner>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
```

> The `@/` alias maps to `src/` — confirm `tsconfig.json` has `"paths": { "@/*": ["./src/*"] }`. If not, add it before continuing (the starter app already imports via `@/`, so it is expected to exist).

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/gradient-background.tsx
git commit -m "Add GradientBackground component"
```

---

### Task 4: PrimaryButton component

**Files:**
- Create: `src/components/primary-button.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/primary-button.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export function PrimaryButton({ label, onPress, disabled, loading }: Props) {
  const off = disabled || loading;
  return (
    <Pressable onPress={onPress} disabled={off} style={({ pressed }) => [pressed && !off && styles.pressed, off && styles.dim]}>
      <LinearGradient
        colors={Colors.buttonGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.label}>{label}</Text>
        )}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#fff', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.85 },
  dim: { opacity: 0.45 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/primary-button.tsx
git commit -m "Add PrimaryButton component"
```

---

### Task 5: ScreenHeader component

**Files:**
- Create: `src/components/screen-header.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/screen-header.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  /** Optional right-side action, e.g. { label: 'SKIP', onPress }. */
  action?: { label: string; onPress: () => void };
};

export function ScreenHeader({ action }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={12}
        style={styles.backBtn}
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
      </Pressable>
      {action ? (
        <Pressable onPress={action.onPress} hitSlop={12} style={styles.actionBtn}>
          <Text style={styles.actionText}>{action.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 44,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  actionBtn: {
    paddingHorizontal: 14,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  actionText: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/screen-header.tsx
git commit -m "Add ScreenHeader component"
```

---

### Task 6: TextField component

**Files:**
- Create: `src/components/text-field.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/text-field.tsx
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = TextInputProps & {
  /** Small uppercase label above the field, e.g. "PHONE NUMBER". */
  label?: string;
  /** Ionicons name shown at the leading edge. */
  icon: keyof typeof Ionicons.glyphMap;
};

export function TextField({ label, icon, style, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.field}>
        <Ionicons name={icon} size={18} color={Colors.textMuted} style={styles.icon} />
        <TextInput
          placeholderTextColor={Colors.textMuted}
          style={[styles.input, style]}
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: 14,
    paddingHorizontal: 14,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, color: Colors.textPrimary, fontSize: 15 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/text-field.tsx
git commit -m "Add TextField component"
```

---

### Task 7: OtpInput component

**Files:**
- Create: `src/components/otp-input.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/otp-input.tsx
import { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  /** Number of digits. Defaults to 4. */
  length?: number;
  value: string;
  onChange: (next: string) => void;
};

export function OtpInput({ length = 4, value, onChange }: Props) {
  const refs = useRef<Array<TextInput | null>>([]);

  function setDigit(index: number, digit: string) {
    const clean = digit.replace(/\D/g, '').slice(-1);
    const chars = value.split('');
    chars[index] = clean;
    const next = chars.join('').slice(0, length);
    onChange(next);
    if (clean && index < length - 1) refs.current[index + 1]?.focus();
  }

  function onKeyPress(index: number, key: string) {
    if (key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  }

  return (
    <View style={styles.row}>
      {Array.from({ length }).map((_, i) => (
        <TextInput
          key={i}
          ref={(r) => {
            refs.current[i] = r;
          }}
          value={value[i] ?? ''}
          onChangeText={(t) => setDigit(i, t)}
          onKeyPress={(e) => onKeyPress(i, e.nativeEvent.key)}
          keyboardType="number-pad"
          maxLength={1}
          style={styles.box}
          selectionColor={Colors.primary}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  box: {
    flex: 1,
    height: 60,
    borderRadius: 14,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/otp-input.tsx
git commit -m "Add OtpInput component"
```

---

### Task 8: RoleCard component

**Files:**
- Create: `src/components/role-card.tsx`

- [ ] **Step 1: Write the component**

```tsx
// src/components/role-card.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  accent: string;
  onPress: () => void;
};

export function RoleCard({ icon, title, subtitle, accent, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, { borderColor: accent }, pressed && styles.pressed]}
    >
      <View style={[styles.iconWrap, { backgroundColor: accent + '22' }]}>
        <Ionicons name={icon} size={22} color={accent} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: Colors.card,
  },
  pressed: { opacity: 0.85 },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: 4 },
  title: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700' },
  subtitle: { color: Colors.textMuted, fontSize: 13, lineHeight: 18 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/role-card.tsx
git commit -m "Add RoleCard component"
```

---

### Task 9: Onboarding context

**Files:**
- Create: `src/context/onboarding.tsx`

- [ ] **Step 1: Write the provider + hook**

```tsx
// src/context/onboarding.tsx
import { createContext, useContext, useMemo, useState } from 'react';

export type Role = 'creator' | 'brand';

type OnboardingState = {
  role: Role | null;
  phone: string;
  setRole: (role: Role) => void;
  setPhone: (phone: string) => void;
};

const OnboardingContext = createContext<OnboardingState | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role | null>(null);
  const [phone, setPhone] = useState('');
  const value = useMemo(() => ({ role, phone, setRole, setPhone }), [role, phone]);
  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding(): OnboardingState {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/context/onboarding.tsx
git commit -m "Add onboarding context (role + phone)"
```

---

### Task 10: Onboarding layout + index redirect

**Files:**
- Create: `src/app/(onboarding)/_layout.tsx`
- Modify: `src/app/index.tsx`

- [ ] **Step 1: Write the layout**

```tsx
// src/app/(onboarding)/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { OnboardingProvider } from '@/context/onboarding';

export default function OnboardingLayout() {
  return (
    <OnboardingProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#04070D' } }} />
    </OnboardingProvider>
  );
}
```

- [ ] **Step 2: Replace index with a redirect**

Overwrite `src/app/index.tsx` entirely:

```tsx
// src/app/index.tsx
import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(onboarding)/welcome" />;
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0. (The `welcome` route does not exist yet, so typed-routes may warn; it is created in Task 11. If `tsc` errors specifically on the href string, proceed — Task 11 resolves it. Re-run typecheck at the end of Task 11.)

- [ ] **Step 4: Commit**

```bash
git add "src/app/(onboarding)/_layout.tsx" src/app/index.tsx
git commit -m "Add onboarding stack layout and redirect entry to welcome"
```

---

### Task 11: Screen 1 — Welcome

Compare against `.figma-tmp/s1_3642.png`: centered serif "ZoCollab" wordmark on the dark gradient, full-width "Get Started" button pinned near the bottom.

**Files:**
- Create: `src/app/(onboarding)/welcome.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/(onboarding)/welcome.tsx
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/colors';

export default function Welcome() {
  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.wordmark}>ZoCollab</Text>
        </View>
        <PrimaryButton label="Get Started" onPress={() => router.push('/(onboarding)/role')} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingBottom: 24 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wordmark: {
    color: Colors.textPrimary,
    fontSize: 44,
    fontWeight: '500',
    // System serif approximation of the Figma wordmark; refine font later.
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  },
});
```

- [ ] **Step 2: Verify type + visual**

Run: `npx tsc --noEmit`
Expected: exits 0 (the `/(onboarding)/role` href resolves once Task 12 adds it; if typed-routes flags it now, continue and re-run after Task 12).
Visual: in the running app the welcome screen matches `.figma-tmp/s1_3642.png`; tapping "Get Started" navigates (will 404 until Task 12).

- [ ] **Step 3: Commit**

```bash
git add "src/app/(onboarding)/welcome.tsx"
git commit -m "Add welcome screen"
```

**>>> REVIEW CHECKPOINT: stop here and show the welcome screen to the user before continuing.**

---

### Task 12: Screen 2 — Role Select

Compare against `.figma-tmp/s2_3598.png`: back chevron, title "Where Creators Meet Brands" with "meaningful partnerships" accented blue, subtitle, "Choose how you want to get started", two cards (Creator = purple, Brand = pink), bottom trust line "Secure • Built for Collaboration • Trusted".

**Files:**
- Create: `src/app/(onboarding)/role.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/(onboarding)/role.tsx
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { RoleCard } from '@/components/role-card';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';
import { useOnboarding, type Role } from '@/context/onboarding';

export default function RoleSelect() {
  const { setRole } = useOnboarding();

  function choose(role: Role) {
    setRole(role);
    router.push('/(onboarding)/phone');
  }

  return (
    <GradientBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <Text style={styles.title}>
          Where Creators{'\n'}Meet Brands
        </Text>
        <Text style={styles.subtitle}>
          Collaborate, grow, and build{' '}
          <Text style={styles.accent}>meaningful partnerships.</Text>
        </Text>

        <Text style={styles.choose}>Choose how you want to get started</Text>

        <View style={styles.cards}>
          <RoleCard
            icon="sparkles"
            title="Creator"
            subtitle="Showcase your influence and connect with amazing brands."
            accent={Colors.creatorAccent}
            onPress={() => choose('creator')}
          />
          <RoleCard
            icon="business"
            title="Brand"
            subtitle="Discover creators and launch impactful campaigns."
            accent={Colors.brandAccent}
            onPress={() => choose('brand')}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Secure  •  Built for Collaboration  •  Trusted</Text>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 8 },
  title: { color: Colors.textPrimary, fontSize: 30, fontWeight: '800', lineHeight: 36 },
  subtitle: { color: Colors.textMuted, fontSize: 15, marginTop: 10, lineHeight: 22 },
  accent: { color: Colors.primary, fontWeight: '600' },
  choose: { color: Colors.textMuted, fontSize: 13, marginTop: 24, marginBottom: 14 },
  cards: { gap: 14 },
  footer: { marginTop: 'auto', alignItems: 'center', paddingBottom: 12 },
  footerText: { color: Colors.textFaint, fontSize: 12 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.
Visual: matches `.figma-tmp/s2_3598.png`; both cards navigate to phone; back chevron returns to welcome.

- [ ] **Step 3: Commit**

```bash
git add "src/app/(onboarding)/role.tsx"
git commit -m "Add role select screen"
```

---

### Task 13: Screen 3 — Phone Number

Compare against `.figma-tmp/s3_3311.png`: back chevron, blue phone icon badge, eyebrow "CREATOR VERIFICATION", heading "Enter Phone Number", paragraph, "PHONE NUMBER" labelled input, "Send OTP" button pinned at bottom (disabled until a number is typed).

**Files:**
- Create: `src/app/(onboarding)/phone.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/(onboarding)/phone.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenHeader } from '@/components/screen-header';
import { TextField } from '@/components/text-field';
import { Colors } from '@/constants/colors';
import { useOnboarding } from '@/context/onboarding';

export default function Phone() {
  const { phone, setPhone, role } = useOnboarding();
  const eyebrow = (role === 'brand' ? 'BRAND' : 'CREATOR') + ' VERIFICATION';
  const valid = phone.trim().length >= 6;

  return (
    <GradientBackground>
      <ScreenHeader />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.badge}>
            <Ionicons name="call" size={18} color={Colors.primary} />
          </View>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.heading}>Enter Phone Number</Text>
          <Text style={styles.paragraph}>
            Receive a verification SMS code to securely lock and register your profile to
            our network database
          </Text>

          <View style={styles.fieldWrap}>
            <TextField
              label="PHONE NUMBER"
              icon="call-outline"
              placeholder="Enter Phone Number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.footer}>
            <PrimaryButton
              label="Send OTP"
              disabled={!valid}
              onPress={() => router.push('/(onboarding)/otp')}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 8 },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '22',
    marginBottom: 14,
  },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heading: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 4 },
  paragraph: { color: Colors.textMuted, fontSize: 14, marginTop: 10, lineHeight: 20 },
  fieldWrap: { marginTop: 28 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.
Visual: matches `.figma-tmp/s3_3311.png`; "Send OTP" is dimmed until ≥6 chars typed, then navigates to otp.

- [ ] **Step 3: Commit**

```bash
git add "src/app/(onboarding)/phone.tsx"
git commit -m "Add phone number screen"
```

---

### Task 14: Screen 4 — Verify OTP

Compare against `.figma-tmp/s4_3484.png`: back chevron, blue badge, eyebrow "VERIFICATION CHECK", heading "Verify Identity Code", paragraph, "4-DIGIT SECURITY PIN" label, 4 OTP boxes, "Continue Onboarding" button (disabled until 4 digits entered).

**Files:**
- Create: `src/app/(onboarding)/otp.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/(onboarding)/otp.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { OtpInput } from '@/components/otp-input';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/colors';

export default function Otp() {
  const [code, setCode] = useState('');
  const complete = code.length === 4;

  return (
    <GradientBackground>
      <ScreenHeader />
      <View style={styles.container}>
        <View style={styles.badge}>
          <Ionicons name="shield-checkmark" size={18} color={Colors.primary} />
        </View>
        <Text style={styles.eyebrow}>VERIFICATION CHECK</Text>
        <Text style={styles.heading}>Verify Identity Code</Text>
        <Text style={styles.paragraph}>
          We sent a 4-digit code to your workspace inbox. Enter code to securely configure
          profiles.
        </Text>

        <Text style={styles.label}>4-DIGIT SECURITY PIN</Text>
        <OtpInput value={code} onChange={setCode} />

        <View style={styles.footer}>
          <PrimaryButton
            label="Continue Onboarding"
            disabled={!complete}
            onPress={() => router.push('/(onboarding)/instagram')}
          />
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 8 },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '22',
    marginBottom: 14,
  },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heading: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 4 },
  paragraph: { color: Colors.textMuted, fontSize: 14, marginTop: 10, lineHeight: 20 },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 28,
    marginBottom: 12,
  },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.
Visual: matches `.figma-tmp/s4_3484.png`; typing auto-advances boxes; backspace moves back; button enables at 4 digits and navigates to instagram.

- [ ] **Step 3: Commit**

```bash
git add "src/app/(onboarding)/otp.tsx"
git commit -m "Add OTP verification screen"
```

---

### Task 15: Screen 5 — Link Instagram

Compare against `.figma-tmp/s5_3264.png`: back chevron + "SKIP" action, Instagram badge, eyebrow "SECURITY SANDBOX API", heading "Link Instagram Profile", paragraph, "USER ID" field, "PASSWORD" field, "Authorize Meta Access" button.

> **Security decision (from spec):** the username/password fields are **inert/decorative** in this UI-only pass. We do NOT send credentials anywhere. The real integration will replace the password field with Instagram/Facebook OAuth. Both "SKIP" and "Authorize Meta Access" simply end the onboarding pass by navigating back to the app root (`/`). A short inline code comment must state this.

**Files:**
- Create: `src/app/(onboarding)/instagram.tsx`

- [ ] **Step 1: Write the screen**

```tsx
// src/app/(onboarding)/instagram.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '@/components/gradient-background';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenHeader } from '@/components/screen-header';
import { TextField } from '@/components/text-field';
import { Colors } from '@/constants/colors';

export default function Instagram() {
  // UI-only pass: these fields are intentionally inert. The real integration will
  // replace the password field with Instagram/Facebook OAuth — credentials are never
  // collected or transmitted from here. See spec 2026-06-06-onboarding-auth-flow-design.
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  // End of this onboarding pass — return to app root.
  const finish = () => router.replace('/');

  return (
    <GradientBackground>
      <ScreenHeader action={{ label: 'SKIP', onPress: finish }} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.badge}>
            <Ionicons name="logo-instagram" size={20} color="#fff" />
          </View>
          <Text style={styles.eyebrow}>SECURITY SANDBOX API</Text>
          <Text style={styles.heading}>Link Instagram Profile</Text>
          <Text style={styles.paragraph}>
            Our system calls Meta APIs to fetch your active reach stats, audience hubs, and
            niche classifications.
          </Text>

          <View style={styles.fields}>
            <TextField
              label="USER ID"
              icon="person-outline"
              placeholder="Enter User ID"
              autoCapitalize="none"
              value={userId}
              onChangeText={setUserId}
            />
            <TextField
              label="PASSWORD"
              icon="lock-closed-outline"
              placeholder="Enter Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.footer}>
            <PrimaryButton label="Authorize Meta Access" onPress={finish} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 8 },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C13584',
    marginBottom: 14,
  },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heading: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 4 },
  paragraph: { color: Colors.textMuted, fontSize: 14, marginTop: 10, lineHeight: 20 },
  fields: { marginTop: 28, gap: 18 },
  footer: { marginTop: 'auto', paddingBottom: 24 },
});
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0.
Visual: matches `.figma-tmp/s5_3264.png`; SKIP and Authorize both return to root; back chevron returns to otp.

- [ ] **Step 3: Final full-flow check + commit**

Walk the entire flow in the running app: welcome → role → phone → otp → instagram → (root). Confirm back navigation works at each step and each screen matches its screenshot.

```bash
git add "src/app/(onboarding)/instagram.tsx"
git commit -m "Add link Instagram screen (inert fields; OAuth deferred)"
```

---

## Self-Review (completed during planning)

**Spec coverage:**
- 5 screens → Tasks 11–15. ✅
- Navigation stack + back → Task 10 + per-screen `router` calls. ✅
- Onboarding context (role/phone) → Task 9, consumed in Tasks 12–13. ✅
- Reusable components (gradient bg, primary button, header, text field, otp, role card) → Tasks 3–8. ✅
- Theme tokens incl. `primary #0065ff` → Task 2. ✅
- `expo-linear-gradient` dependency → Task 1. ✅
- System serif wordmark → Task 11. ✅
- Index redirect → Task 10. ✅
- Screen-5 security decision (inert fields, OAuth deferred) → Task 15 note + code comment. ✅
- Local-validation-only error handling (disabled buttons) → Tasks 13 (phone) & 14 (otp). ✅

**Type consistency:** `useOnboarding()` exposes `role`/`phone`/`setRole`/`setPhone` (Task 9); consumers in Tasks 12–13 use exactly these. `Role` type imported from context in Task 12. Component prop names match call sites across tasks. ✅

**Placeholder scan:** No "TBD"/"TODO"/"add error handling here" placeholders; every code step contains the complete file/snippet to write. ✅
