# 08 · Correcting the onboarding card and swipe

Status: approved

## Goal
Match the newly attached onboarding screenshot's curved, asymmetric sheet edge and make slide-to-slide swiping feel as quick and fluid as the supplied recording.

## Decisions
- Treat the newly attached `onboarding.png` as the card-shape source of truth. The sheet has a broad, nearly level crest across the upper middle, a short rounded rise at the left, and a longer curved fall toward the right. Replace the previous rotated capsule; it creates a diagonal edge that is not in this design.
- Use a responsive SVG path for the sheet's upper contour, sized to the screen width and filled with the existing surface-white color. Estimate the path from the screenshot at a normalized 1000 × 200 viewBox: start around y=110 at the left edge, curve to y=0 by x≈120, stay near y=0 through x≈650, then curve down to around y=110 at the right edge. Continue the path to the bottom to form the white sheet.
- Add `react-native-svg` with `npx expo install react-native-svg` so the contour is the same on iOS, Android, and web. This is a native dependency; after installation, use an Expo Go-compatible module if available or a development build as required. No other dependency is proposed.
- Match the recording's motion: keep native horizontal `ScrollView` paging and a single-page horizontal slide, without added fade, zoom, or JS-driven snap. Tune the native settle with `decelerationRate="fast"` and `disableIntervalMomentum`; do not update React state on every scroll frame.
- Keep “Get started” routing to `/auth` on every slide, along with Skip, Continue with Google, the existing copy, locations, and photos.

## Out of scope
- Authentication, providers, search, or backend changes.
- Changing slide content, image selection, or the brand palette.
- Adding a custom pan gesture or a second animation library.

## Steps
### 1. Draw the reference sheet contour
Install the SDK-compatible `react-native-svg` package after this plan is approved. Update `src/app/index.tsx` to render a responsive SVG path over a white sheet body. Remove the rotated-capsule sweep, preserve safe-area padding and content scrolling, and match the attached image's rounded left rise, broad top crest, and curved right descent.

### 2. Tune the horizontal transition
Keep the native paged horizontal scroll and the existing authentication behavior. Set fast native deceleration and one-page interval momentum so a swipe settles promptly without JS-driven repositioning. Verify that horizontal gestures over the image and sheet both advance pages.

### 3. Verify
Run lint, TypeScript, and diff checks. Compare the web preview at 390 × 844 and 390 × 700 with the attached design, checking the card contour, content fit, and image alignment. Swipe forward and backward through all slides, and verify Get started on every slide plus Skip and Continue with Google still open `/auth`.

## Verification
Run `npx expo lint`, `npx tsc --noEmit`, and `git diff --check`. Inspect the result at mobile sizes and test the native swipe in both directions. Report separately if a real iOS/Android device or simulator is unavailable.

## AGENTS.md updates
None.
