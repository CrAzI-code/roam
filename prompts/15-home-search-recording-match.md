# 15 · Home and Search matched to recording

Status: done

## Goal
Bring the existing Home/Search experience in line with the supplied Home design and 88-second recording. Keep the four Expo NativeTabs destinations and the existing Home-to-Search query handoff, while making Search results, filters, sorting, and local demo inventory match the recorded flow.

## Decisions
- Preserve the existing Clerk-protected routes, Home layout, NativeTabs, and reduced-motion-aware `PressableScale`; do not recreate screen transitions or animate tab switches.
- Use Expo Router's generated canonical `/(tabs)` group path for Home navigation and post-auth redirects, updating existing call sites that use the non-generated `/(tabs)/index` path so route typing passes.
- Keep Home's category chips and image-led property cards. Keep the large image card on Home; use compact image-and-details rows on Search as shown in the recording.
- Expand the local demo inventory to 18 distinct realistic stays across the existing cabin, beach, city, and villa categories. Keep Sanity as the production inventory source and use existing remote photo placeholders; do not add dependencies or services.
- Ensure `quiet pet friendly cabin with hot tub under $300 a night` returns exactly two demo cabins, including the Lake Arrowhead and Big Bear examples shown in the recording.
- Search results show a matching count, a default “Best match” sort control, interactive filter chips for category, budget, pet-friendly, hot tub, and quiet, and a heart control on each result. Search by price is the additional sort option.
- Search query and selected filter state remain URL-backed. Chips reflect the parsed query constraints; toggling a chip changes the applied constraint and results without losing unrelated intent terms.
- Favorites are in-memory demo state only. Do not add a Saved tab, persistence, detail pages, booking, or backend behavior.
- Treat the blue settings gear in the recording as a preview overlay, not app UI. Do not reproduce the phone frame or status bar.
- Use the current design system without adding tokens: `surface-white`/`surface-gray`, `brand-yellow` for selected chips, existing text colors and `AppText` variants, 4-point spacing utilities, `rounded-control` for row photos, and `rounded-pill` for chips/icon controls. No new colors, font sizes, spacing steps, radii, or dependencies.

## Out of scope
- Sanity, live inventory, semantic/AI ranking, booking, saved-stay persistence, account/profile changes, auth/provider changes, and new dependencies.
- Reproducing preview tooling, the device frame, or the recording's status bar.

## Steps
### 1. Extend local demo inventory and query/filter logic
Update `src/data/demo-properties.ts` with 18 typed records, including review counts and attributes used by result rows and filters. Keep query parsing local and deterministic. Add filter state/helpers for category, maximum nightly price, pets, requested amenities, and quiet intent; retain the exact query behavior and make the recorded example return the two intended cabin fixtures. Provide stable best-match and price-low-to-high sorting without adding an AI or network request.

### 2. Build the recorded Search results presentation
Keep Home's current large-card presentation. Add a compact result-row component with property image, title, location, rating/review count, relevant amenities, nightly price, and an accessible toggle heart. Update `src/app/(tabs)/search.tsx` to show the recorded back/search/filter header, active filter chips, result count, sort control, and rows. Keep query and filters synchronized in route params; allow edits, chip toggles, clearing filters, and a helpful empty state. The filter icon reveals or focuses the filter controls; no custom sheet or new library.

### 3. Preserve Home and native navigation
Keep `src/app/(tabs)/index.tsx`'s greeting, profile avatar, heading, prompt search field, category chips, and large image-led cards, now backed by the expanded inventory. A Home submission opens the Search tab with its exact query and initializes the corresponding filter chips. Keep Trips and Profile, including Clerk sign-out, unchanged. Use the existing press feedback for new tappable controls; no extra animation system.

### 4. Verify against the recording and reference
Run lint, TypeScript, Expo config, web export, and diff checks. Exercise Home categories, the recorded natural-language query, every filter toggle, both sort choices, favorites, a no-result query, and navigation/sign-out. Capture a mobile-sized Home and Search screenshot and compare hierarchy, card shapes, and bottom NativeTabs with the supplied image/recording. Report that native iOS feel cannot be verified on this Windows host if no simulator is available.

## Verification
- Lint and TypeScript pass; Expo config and web export succeed.
- Exactly 18 demo properties render for an unconstrained Search; the recorded query returns exactly the two intended cabin results.
- Every filter chip changes the result set and can be cleared; Home category selection remains functional.
- Best match is the initial sort; price-low-to-high orders by nightly rate; favorite hearts toggle independently per row.
- Home query submission opens Search with the same text and relevant filters; edits update results and the URL; empty results are accessible and useful.
- All four NativeTabs remain usable; Profile sign-out returns to onboarding.
- Compare mobile-sized Home and Search screenshots against the supplied reference and sampled recording frames; record native simulator limitations.

## AGENTS.md updates
None. The project already records that local fixtures are demo-only, Sanity owns production inventory, and signed-in navigation uses NativeTabs.

## Result
Implemented 18 local stays, query-derived and toggleable Search filters, best-match and price sorting, compact result rows with rating/review/amenity details, and in-memory favorite hearts. Kept the Home cards and Clerk/NativeTabs flow; corrected existing Home redirects to Expo Router's generated `/(tabs)` route so TypeScript passes. Expo lint, TypeScript, Expo config, web export, diff checks, and direct search-data smoke tests passed. The recorded query returns exactly the Lake Arrowhead and Big Bear cabins, and toggling each of the five filters changes the result count. Browser screenshot/interaction comparison was blocked because the development page timed out while Clerk's remote browser script failed to load; native iOS simulator verification is unavailable on Windows.
