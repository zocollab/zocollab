# ZoCollab Post Campaign Flow — Design

**Date:** 2026-06-07
**Status:** Approved (architecture)
**Source design:** Figma screens — Post Campaign form (empty/filled), Select Creator, and
the "Campaign Published Successfully" modal.

## Goal

Build the brand "Post Campaign" flow: a campaign form → Select Creator → success modal.
Local state + light validation, real device image picker (no upload/backend), reachable
from the Explore "Post Campaign" FAB.

## Scope

**In scope:**
- Rewrite `create-campaign.tsx` placeholder into the Post Campaign form.
- New `select-creator.tsx` screen (checkbox creator list + Send Request).
- A success modal ("Campaign Published Successfully").
- Flow: Publish → Select Creator → Send Request → success → dismiss to Explore.
- Real device image selection via expo-image-picker (local only, no upload).
- Reusable form components; light validation.

**Out of scope (later passes):**
- Real publishing / backend / persistence.
- Working "Find With AI" and "Save as Draft" (visual placeholders).
- A real native date picker (plain `dd/mm/yyyy` text field this pass).

## Selector semantics
- **Campaign Type** (Brand Post / Creator Post / Collaboration): single-select.
- **Content Type** (Reel / Post / Story / YouTube Short): single-select.
- **Days** (Permanente / Fixed / Days): single-select.
- **Platform** (Instagram / YouTube / Facebook): multi-select, each chip has an icon.

## Architecture

### Routing (expo-router)
- `src/app/create-campaign.tsx` — Post Campaign form (top-level stack screen over the
  tabs; already reached from the Explore FAB via `router.push('/create-campaign')`).
  Publish → `router.push('/select-creator')`.
- `src/app/select-creator.tsx` — NEW top-level stack screen. Send Request → opens the
  success modal (local `visible` state).
- Success modal close → `router.dismissAll()` (pops both stack screens back to the
  `(app)` tabs / Explore).

### Post Campaign form — `create-campaign.tsx`
`SafeAreaView` (edges top) with a `ScreenHeader` ("Post Campaign" centered title), a
`KeyboardAvoidingView` + `ScrollView` of fields, and a fixed bottom action bar.
Local state object holds every field. Validation: Publish disabled until
`title.trim()` is non-empty.

Fields in order: Campaign Title (`FormInput`), How many Creators (`FormInput` numeric),
Campaign Type (`ChipGroup` single), Campaign Description (`FormInput` multiline), a row
with Budget (`FormInput` numeric) + Expiry Date (`FormInput` text `dd/mm/yyyy`), Content
Type (`ChipGroup` single), Platform (`ChipGroup` multi, with icons), Days (`ChipGroup`
single), Upload Image (`UploadBox`), Save as Draft (outline button, visual).

Bottom bar (absolute/fixed): **Publish** (outline pill, disabled until valid) +
**Find With AI ✦** (filled blue pill, visual placeholder).

### Select Creator — `select-creator.tsx`
`SafeAreaView` + `ScreenHeader` ("Select Creator"). A `FlatList`/mapped list of
`CreatorSelectRow` (avatar, name, "`{category}` | `{reach}`", right checkbox). Local
`Set<string>` of selected ids. Fixed bottom **Send Request** button (disabled until ≥1
selected) → set success modal visible. Renders `CampaignSuccessModal`.

### Components — `src/components/campaign/`
- **`form-input.tsx`**: props `{ label, value, onChangeText, placeholder?, multiline?,
  keyboardType?, style? }`. Label above a bordered input; `multiline` makes a textarea
  (taller, top-aligned).
- **`chip-group.tsx`**: props `{ label?, options, selected, onChange, multiple? }` where
  `options: { key: string; label: string; icon?: keyof typeof Ionicons.glyphMap }[]` and
  `selected: string[]`. Renders wrapping pill chips; active chip = blue fill; single mode
  replaces selection, multi toggles.
- **`upload-box.tsx`**: props `{ uri, fileName, onPick, onRemove }`. When no `uri`: dashed
  drop zone (cloud icon, "Drop images here", "Support JPG, PNG up to 10MB") that calls
  `onPick`. When a `uri` is set: a row with a thumbnail/icon, file name + "Completed", and
  an ✕ calling `onRemove`. The screen owns the picker call (expo-image-picker).
- **`creator-select-row.tsx`**: props `{ creator, checked, onToggle }`. Avatar + name +
  meta line + a right checkbox (Ionicons `checkbox`/`square-outline`).
- **`campaign-success-modal.tsx`**: props `{ visible, onClose }`. Centered dark card with
  an ✕ (top-right), a gradient circle with a check icon, "Campaign Published Successfully",
  and the body message.

### Data — `src/data/creators.ts` (extend)
Add:
```ts
export type SelectCreator = { id: string; name: string; category: string; reach: string; avatar: string };
export const SELECT_CREATORS: SelectCreator[]; // ~4 entries, e.g. Lisa / Skincare / 3M
```

### Dependency
Add **`expo-image-picker`** (`npx expo install expo-image-picker`). Used only to pick a
local image (`launchImageLibraryAsync`); no upload.

## Data flow
1. Explore FAB → `/create-campaign` (form).
2. User fills fields (local state); Upload Image → device picker sets `{uri, fileName}`.
3. Publish (valid) → `/select-creator`.
4. Select creators (local Set) → Send Request → success modal visible.
5. Modal close → `router.dismissAll()` → Explore tab.

## Error handling
- Image picker: if permission denied or cancelled, do nothing (no crash); keep prior state.
- Light validation only (disabled buttons). No network errors this pass.

## Testing
Manual: Explore → Post Campaign FAB → fill form (chips toggle, multiline works, picker
adds/removes an image, Publish enables after a title) → Publish → Select Creator (checkboxes
toggle, Send Request enables with ≥1) → Send Request → success modal → close returns to
Explore. No automated tests (presentational + local state).

## Build order
1. `expo-image-picker` dep + `SELECT_CREATORS` data.
2. Components: `form-input`, `chip-group`, `upload-box`, `creator-select-row`,
   `campaign-success-modal`.
3. `select-creator.tsx` (list + Send Request + success modal).
4. Rewrite `create-campaign.tsx` (form + bottom bar + picker + Publish nav).
