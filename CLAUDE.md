# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Expo SDK 56 — read the versioned docs first

This is an Expo SDK 56 app. APIs differ from older SDKs and from training data. Before writing any Expo/React Native code, consult the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ (this instruction comes from AGENTS.md).

## Commands

```bash
npm start            # expo start (dev server; choose iOS/Android/web from the menu)
npm run ios          # expo start --ios
npm run android      # expo start --android
npm run web          # expo start --web
npm run lint         # expo lint (ESLint)
npx tsc --noEmit     # typecheck — the project's de facto "test" gate (exit 0)
npm run reset-project # archives starter code to app-example/, blanks app/ (rarely needed)
```

There is **no automated test framework**. The verification gate for every change is `npx tsc --noEmit` passing plus a visual check in the running app (`expo start` hot-reloads). Keep the dev server open while working.

## Environment setup

Copy `.env.example` to `.env` and fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. Both **must** keep the `EXPO_PUBLIC_` prefix or Expo won't expose them. `src/lib/supabase.ts` throws on startup if either is missing.

## Architecture

**Stack:** Expo SDK 56, expo-router (file-based routing), React 19 + React Native 0.85, TypeScript strict. `app.json` enables `typedRoutes` (route strings are type-checked) and `reactCompiler` (the React Compiler auto-memoizes — be mindful before adding manual `useMemo`/`useCallback`).

**Path aliases** (`tsconfig.json`): `@/*` → `src/*`, `@/assets/*` → `assets/*`. Always import via these, e.g. `import { supabase } from '@/lib/supabase'`.

**Routing — `src/app/`** is the router. Two route groups:
- `src/app/index.tsx` redirects to `/(onboarding)/welcome` on launch.
- `(onboarding)/` — a `Stack` wrapped in `OnboardingProvider`, forced dark (`#04070D`). Flow: welcome → role → phone → otp → (creators) instagram / (brands) brand-signin. On completion the OTP screen routes brands to `/home` and creators to Instagram linking.
- `(app)/` — a 5-screen bottom `Tabs` navigator (home, discover, connections, messages, profile) with a floating dark tab bar. `home.tsx` is a TikTok-style vertical paging feed.
- Top-level modals/screens: `create-campaign.tsx`, `select-creator.tsx`.

**Auth is currently mocked.** The Supabase client is wired up, but the onboarding OTP flow just navigates (no real verification). There is no auth guard on `(app)` — routes are reached by imperative `router.replace`/`router.push`. Treat real auth as not-yet-implemented.

**Data is mock/static.** `src/data/*.ts` (e.g. `feed.ts`, `creators.ts`) export hardcoded arrays using picsum.photos / pravatar.cc placeholder URLs. There are no backend reads yet despite the Supabase client existing.

**State:** local component state + React Context for cross-screen flow (`src/context/onboarding.tsx` holds role/phone during onboarding). No global store library.

### Two separate color palettes — don't confuse them

- `src/constants/theme.ts` → `Colors.light` / `Colors.dark`, consumed via `useTheme()` (`src/hooks/use-theme.ts`) for the light/dark themed components (`themed-text`, `themed-view`).
- `src/constants/colors.ts` → a **flat** dark palette sampled from Figma for the onboarding/auth and feature screens (`Colors.primary`, `Colors.bgBase`, `Colors.card`, etc.).

Both are named `Colors`. Pick by import path: onboarding/feature screens use `@/constants/colors`; light/dark themed primitives use `@/constants/theme`.

**Typography:** Playfair Display (serif) for the ZoCollab wordmark/titles — loaded in `src/app/_layout.tsx` and referenced via `src/constants/fonts.ts`. Splash is held until fonts load.

**Components** live in `src/components/`, grouped by feature (`feed/`, `explore/`, `campaign/`) plus shared primitives (`screen-background.tsx`, `screen-header.tsx`, `primary-button.tsx`, etc.). Backgrounds/gradients are reconstructed natively with `expo-linear-gradient` (not raster images) to stay band-free.

## Design-driven workflow

Features are built from paired docs in `docs/superpowers/`:
- `specs/<date>-<feature>-design.md` — the design spec (sampled from specific Figma file/node IDs).
- `plans/<date>-<feature>.md` — the task-by-task implementation plan with `- [ ]` checkboxes.

When implementing a feature that has these docs, follow the plan and honor the cited Figma source. Colors and gradients in the code are sampled from Figma — match that fidelity (native gradients, exact hex) rather than approximating.
