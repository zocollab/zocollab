# ZoCollab Onboarding & Auth Flow — Design

**Date:** 2026-06-06
**Status:** Approved (architecture)
**Source designs:** Figma file `ldj0ZBAEj5JMTmbmc6i5nK` ("zocollab"), nodes `1:3642`, `1:3598`, `1:3311`, `1:3484`, `1:3264`

## Goal

Build the 5-screen onboarding/auth flow from Figma as native screens in the Expo app.
This pass is **UI + navigation only** — screens are pixel-close to Figma and navigate
forward/back. Real authentication (Supabase phone OTP) is layered in a later pass.

## Scope

**In scope (this pass):**
- 5 screens built from Figma screenshots, pixel-close.
- Forward/back navigation wiring the whole flow.
- Reusable component set + theme tokens shared across screens.
- A lightweight onboarding context to carry `role` and `phone` between steps.

**Out of scope (later passes):**
- Real Supabase phone OTP (requires an SMS provider — not yet configured).
- Instagram OAuth integration.
- The post-onboarding "logged-in" app.

## The 5 screens

| # | Figma node | Screen | Primary action | Notes |
|---|-----------|--------|----------------|-------|
| 1 | `1:3642` | Welcome / Splash | **Get Started** → role | "ZoCollab" serif wordmark, dark gradient |
| 2 | `1:3598` | Role Select | tap **Creator** or **Brand** → phone | sets `role`; footer trust line |
| 3 | `1:3311` | Phone Number | **Send OTP** → otp | sets `phone`; phone input |
| 4 | `1:3484` | Verify OTP | **Continue Onboarding** → instagram | 4-digit PIN boxes |
| 5 | `1:3264` | Link Instagram | **Authorize Meta Access** / **SKIP** → (end of pass) | see security note |

### Security note — Screen 5 (Link Instagram)
The Figma design shows raw Instagram **username + password** fields. Collecting a
third party's password directly is a credential-harvesting pattern that violates
Meta's terms and is unsafe. **Decision deferred to when we build screen 5:** build the
screen to match the design visually but replace the password field with an OAuth
("Continue with Instagram/Facebook") button in the real integration pass. For this
UI-only pass, the fields are inert and the button just navigates/ends the flow.

## Architecture

### Routing (expo-router, typed routes already enabled)
```
src/app/
  index.tsx                  redirects to /(onboarding)/welcome
  (onboarding)/
    _layout.tsx              Stack: headerShown false, gesture back enabled,
                             wrapped in <OnboardingProvider>
    welcome.tsx              Screen 1
    role.tsx                 Screen 2
    phone.tsx                Screen 3
    otp.tsx                  Screen 4
    instagram.tsx            Screen 5
```
Navigation is a linear stack; each screen's primary button calls `router.push` to the
next route, back chevron calls `router.back`.

### State — Onboarding Context (chosen over URL params)
`src/context/onboarding.tsx` exports `OnboardingProvider` + `useOnboarding()` holding:
```ts
{ role: 'creator' | 'brand' | null; phone: string;
  setRole(r): void; setPhone(p): void }
```
Provider lives in `(onboarding)/_layout.tsx` so all steps can read/write it. This is the
natural home for the Supabase session state added in the next pass.

### Reusable components — `src/components/`
- `gradient-background.tsx` — dark-blue gradient fill behind every screen.
- `primary-button.tsx` — blue gradient pill button (label, onPress, disabled).
- `screen-header.tsx` — back chevron, optional right-side "SKIP" action.
- `text-field.tsx` — leading icon + label + text input row.
- `otp-input.tsx` — 4 single-digit boxes with auto-advance.
- `role-card.tsx` — selectable Creator/Brand card (icon, title, subtitle, accent color).

### Theme — `src/constants/theme.ts`
Extend with a `Colors` palette from the designs:
- `primary: '#0065ff'` (confirmed from Figma variable).
- Dark gradient background stops, card surfaces, creator accent (purple),
  brand accent (pink/red), muted text — sampled from screenshots.

### Dependencies
- Add **`expo-linear-gradient`** (SDK 56 compatible) for gradient background + button.
  Installed via `npx expo install expo-linear-gradient`.

### Fonts
Wordmark is a serif; exact font not yet identified (Figma MCP rate limit). Start with a
system serif (Georgia/serif). Swap in the precise font in a later refinement once
confirmed.

## Data flow
1. Welcome → `router.push('/role')`.
2. Role: tap card → `setRole(...)` → `router.push('/phone')`.
3. Phone: type number → `setPhone(...)` → `router.push('/otp')`.
4. OTP: enter 4 digits → `router.push('/instagram')`.
5. Instagram: Authorize/SKIP → end of this pass (placeholder target).

No real network calls this pass. Buttons are enabled/disabled based on local field state
(e.g. Send OTP disabled until a phone number is entered) to make the UI feel real.

## Error handling (this pass)
Minimal — local validation only (empty phone disables Send OTP; OTP requires 4 digits).
No async/auth errors yet since there are no network calls.

## Testing
Manual verification by running the app (`npx expo start`) and walking the flow on
web/device, comparing each screen against its Figma screenshot. No automated tests this
pass (pure presentational UI + navigation).

## Build order
1. Add `expo-linear-gradient`; extend theme `Colors`.
2. Build shared components (gradient background, primary button, header, text field,
   otp input, role card).
3. Onboarding context + `(onboarding)/_layout.tsx` + `index.tsx` redirect.
4. Screen 1 (welcome) → review → screens 2–5 in order, each reviewed against Figma.
