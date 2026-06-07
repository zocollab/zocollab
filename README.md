# ZoCollab 📱

A mobile app (iOS + Android, single codebase) that connects **Instagram creators** with
**brands** for collaborations — a two-sided marketplace.

Built with **Expo SDK 56**, React Native, TypeScript, **Expo Router** (file-based routing),
and **Supabase** for auth + database.

---

## ⚠️ Expo Go does NOT work for this project

This app runs on **Expo SDK 56** (React 19 / RN 0.85). The public **Expo Go** app does not
include this SDK's runtime, so it will say **"Project is incompatible / not compatible —
update Expo Go"** — and updating Expo Go will **not** fix it. This is expected.

**Run it one of these ways instead** (all explained below): **web browser**, the
**prebuilt APK**, or a **development build**.

---

## Getting started

### 1. Clone & install
```bash
git clone https://github.com/zocollab/zocollab.git
cd zocollab
npm install
```

### 2. Add your environment file
The real Supabase keys are **not** committed (they're secret). Create `.env` from the
template and fill it in:
```bash
cp .env.example .env
```
Then edit `.env`:
```
EXPO_PUBLIC_SUPABASE_URL=your-project-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
(Find these in your Supabase project → Settings → API. The app's current screens are
UI-only and don't call Supabase yet, so it will still run with placeholder values.)

### 3. Run it

**Option A — Web (easiest; works on any laptop, no account, no Expo Go):**
```bash
npx expo start
```
Then press **`w`** to open in your browser, or open the printed `http://localhost:8081`
(the port may differ). Every screen works in the browser.

**Option B — Phone via the prebuilt APK (standalone, no Expo Go):**
Open this link on an Android phone and install it:
<https://expo.dev/accounts/ganeshpalli54/projects/zocollab-app/builds/3cfa98ec-32c7-4ef8-b059-a174ebfd0b09>
(Allow "install from unknown sources" if prompted.)

**Option C — Development build (hot-reload on a real phone — the Expo Go replacement):**
Install a one-time custom dev client, then connect to it:
```bash
# build the dev client (cloud) — needs an Expo account (eas login)
npx eas-cli build --platform android --profile development
# install the resulting APK on your phone, then:
npx expo start --dev-client
```

---

## Project structure

```
src/
  app/                 # Expo Router routes (file-based)
    index.tsx          # entry → redirects to onboarding
    (onboarding)/      # welcome, role, phone, otp, brand-signin, instagram
    (app)/             # the logged-in app: tab bar + home feed, explore, etc.
    create-campaign.tsx, select-creator.tsx
  components/          # reusable UI (feed/, explore/, campaign/, shared)
  constants/           # colors, fonts
  context/             # onboarding context
  data/                # mock data (feed, creators)
  lib/                 # supabase client
docs/superpowers/      # design specs + implementation plans
assets/                # icons, splash, images
```

## Notes for contributors

- **Don't commit** `node_modules/`, `.expo/`, `.env`, or the generated `/ios` & `/android`
  folders — they're gitignored and regenerated automatically.
- The app uses typed routes; run `npx tsc --noEmit` to type-check.
- Builds use **EAS** (`eas.json`): `preview` → installable APK, `production` → app bundle,
  `development` → dev client. EAS commands require `eas login` to the project's Expo account.
