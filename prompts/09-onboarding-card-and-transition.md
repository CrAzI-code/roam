# 09 · Refining the onboarding card and transition

Status: done

## Goal
Bring the onboarding sheet closer to the newly attached reference and make horizontal page changes feel fluid without replacing native paging.

## Decisions
- Use the attached `onboarding.png` as the visual source of truth. Keep the white card's shallow organic edge, with a rounded rise near the left, a long almost-level crest, and a fall concentrated near the right edge.
- Refine the responsive SVG contour: at a normalized 1000 × 200 viewBox, rise from about y=110 to the crest near x=90, hold the crest through about x=820, then curve down to y=110 at the right edge. Use a contour height near 68 screen points to match the reference's roughly 35-point rise.
- Align the card content with the reference: progress marks start close below the crest, while the two actions sit near the bottom edge. Let the content fill the available sheet height, retaining internal vertical scroll for short viewports and text scaling.
- Keep horizontal native `ScrollView` paging and existing slide content. Remove the extra momentum restriction and use native normal deceleration so the page snap can settle more naturally; do not add a JS-driven transition, custom gesture, or animation dependency.
- Preserve the current routes, copy, photos, controls, safe-area handling, and accessibility behavior.

## Out of scope
- Authentication, providers, search, or backend changes.
- Changing slide content, image selection, or the brand palette.
- Replacing native paging or introducing a carousel/gesture dependency.

## Steps
### 1. Match the white sheet
Update `src/app/index.tsx` to tune the SVG contour's rise, crest length, fall, and rendered height to the reference. Top-align the panel content with a small inset below the crest while keeping it scrollable. Update the onboarding-sheet guidance in `prompts/04-design-system.md` to reflect the measured contour proportions.

### 2. Smooth native paging
Keep horizontal `ScrollView` paging and update the settled-page indicator only at momentum end. Use the platform's normal deceleration without the extra interval-momentum cap. Preserve horizontal swipes from both the photo and card.

### 3. Verify
Run lint, TypeScript, and diff checks. Compare the web preview at 390 × 844 and 390 × 700 with the attached design, checking the card contour, content position and fit. Swipe forward and backward through all slides and verify the primary action, Skip, and Continue with Google still open `/auth`.

## Verification
Run `npx expo lint`, `npx tsc --noEmit`, and `git diff --check`. Inspect the web preview at both specified sizes. Report separately if native-device or release-build testing is unavailable.

## AGENTS.md updates
None.

## Result
- Refined the sheet contour to rise near the left, hold a broad crest through most of the width, and fall only near the right edge. Positioned the progress, copy, and actions to match the reference while keeping the actions visible at shorter heights.
- Changed the native page settle to normal deceleration and removed the extra momentum cap.
- `npx expo lint`, `npx tsc --noEmit`, and `git diff --check` pass. The web preview was checked at 390 × 844 and 390 × 700; forward and reverse paging worked from both the photo and card, and onboarding actions routed to `/auth`.
- Native release-device motion was not checked because an iOS/Android device or simulator was unavailable.
