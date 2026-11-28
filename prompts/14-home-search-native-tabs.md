# 14 · Home, local search, and native tabs

Status: done

## Goal
Replace the signed-in placeholder with the Home screen shown in the supplied reference. Let guests type a natural-language stay request, open Search with that query, and browse matching stays from realistic local demo data.

## Decisions
- Treat the attached `home.png` as the visual source of truth for screen hierarchy, copy, colors, spacing, category chips, property cards, and four destinations. Rebuild the screen; do not use the screenshot itself as an app image.
- Use Expo SDK 58's stable `NativeTabs` from `expo-router/native-tabs` with Home, Search, Trips, and Profile destinations. Native system tabs are an explicit requirement; their platform appearance replaces the reference's custom yellow selection pill, while using the closest available brand tint and native glass treatment.
- Use the signed-in Clerk user's first name and profile image when present; use a simple initial avatar fallback.
- Store realistic, clearly demo-only stay fixtures locally in `src/data/demo-properties.ts`. Keep property attributes structured so the example request `quiet pet friendly cabin with hot tub under $300 a night` returns matching data. Search parses budget, pet preference, property category, and amenities in code; remaining intent matches searchable local text/tags. No Jev, Sanity, API, or new dependency is part of this demo.
- Use representative local/remote property-photo placeholders that fit the reference's stay types; listing copy and metadata remain local. The supplied screenshot is not a separate source photo asset.
- Keep Trips lightweight with an empty/upcoming-trips state. Profile shows the signed-in Clerk account and retains sign out.
- Use Reanimated CSS press feedback for property cards and search actions: 120 ms, at most 3% scale, ease-out; respect reduced motion. Do not animate tab switches or re-create navigation transitions.
- Keep existing design-system tokens and Outfit typography. Reuse the current yellow, lavender, white, and text tokens; use existing radius and spacing utilities unless the rendered comparison shows a missing design token.

## Out of scope
- Live inventory, Sanity changes, embeddings/AI ranking, booking, saved stays, trip creation, profile editing, and provider/auth changes.
- Reproducing the reference's device frame or using the screenshot as a background.

## Steps
### 1. Add local demo stay data and search
Create `src/data/demo-properties.ts` with typed property records, local attributes (type, location, price, rating, guests, pet allowance, amenities, searchable tags), and image sources. Add a pure local filter that extracts supported hard constraints such as `under $300`, pet-friendly, and categories/amenities, while matching remaining terms against local text and tags. Include a deterministic empty result state. No network request or new dependency.

### 2. Build the Home and Search screens to the reference
Move the signed-in Home UI into the tabs group. Build the greeting/profile avatar, oversized “Find your next stay” heading, editable lavender prompt field with submit action, wrapping category chips, and image-led stay cards. Home cards and Search results use the same local dataset and card presentation. Submitting from Home navigates to the Search tab with the exact query prefilled; Search supports editing and category filtering. Use accessible controls and the existing design tokens.

### 3. Add native tabs and preserve signed-in flows
Add the SDK 58 `NativeTabs` layout and Home, Search, Trips, and Profile routes under `src/app/(tabs)/`. Keep Trips as a helpful empty state and put current Clerk account details/sign-out in Profile. Update the protected root layout and all post-auth redirects from `/home` to the tab-group route. Remove the obsolete standalone Home route only after all route references are updated.

### 4. Add restrained interaction feedback and verify
Use Reanimated CSS press feedback on card/search actions with the values above and honor reduced-motion preferences. Leave native tab and screen transitions to Expo Router/platforms. Run lint, type check, Expo config, web export, and diff checks; test the example query, a category filter, empty results, query handoff from Home to Search, and sign out. Compare the rendered mobile-sized screen with the supplied reference; use browser screenshot validation where possible and report if native iOS simulator verification is unavailable.

## Verification
- Lint and TypeScript pass; Expo config resolves all four tab routes and web export bundles.
- Example query `quiet pet friendly cabin with hot tub under $300 a night` returns the matching cabin; a higher/lower budget and an unmatched phrase update results correctly.
- Home query entry opens Search with the same query and visible matching results; editing/searching and category chips update the list; empty matches show a helpful empty state.
- All four tabs open, Profile sign-out returns to onboarding, and signed-in route protection remains intact.
- Compare a mobile viewport screenshot to the reference and document platform-native tab-bar differences and any unavailable iOS-device checks.

## AGENTS.md updates
In `Who owns what` → `Content`, record that local property fixtures are demo-only and Sanity remains the production property source. In `Expo`, record Expo Router NativeTabs as the signed-in primary navigation.

## Result
Implemented the Home, Search, Trips, and Profile NativeTabs routes, local demo listings and filters, URL-backed search state, Clerk profile/sign-out, and reduced-motion-aware press feedback. The browser test confirmed the reference-style Home, query handoff, category filters, empty results, and sign-out back to onboarding. Lint, TypeScript, Expo config, web export, and local search checks passed. The browser's native-tabs web treatment differs from the native screenshot; content is offset below it on web. A separate signed-out deep-link check was blocked by a Metro dev-server module error; iOS simulator verification is unavailable on Windows.
