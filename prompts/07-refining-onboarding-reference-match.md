# 07 · Refining the onboarding reference match

Status: done

## Goal
Refine the three-slide onboarding to match the supplied ScreenSketch recording, align the slide copy with Roam's natural-language stay search and exact policy answers, and keep the path into authentication consistent.

## Decisions
- Use the supplied recording at `C:\Users\Windows\AppData\Local\Packages\Microsoft.ScreenSketch_8wekyb3d8bbwe\TempState\Recordings\20261123-2042-51.0005001.mp4` as the visual reference: a full-bleed photo, a dark translucent location pill with white icon and text, and a white sheet whose top edge sweeps down from left to right with softly rounded ends.
- Build the swept edge from layered native views, using the existing surface-white, onboarding-sheet, card-radius, and spacing tokens. Estimate a 4–5° slope from the recording; add no animation or drawing dependency.
- Keep the existing wordmark, skip pill, progress indicators, yellow primary action, and outlined Google action. The primary action reads “Get started” on every slide and opens `/auth` from any slide. Swiping remains the way to browse slides; native horizontal paging should not be overridden by a state-driven snap.
- Keep slide one’s Whistler setting and concise “Find a stay that fits your story” headline, with supporting copy explaining one-sentence search. Use “Describe it, we’ll find it” for slide two and “Answers straight from the source” with the recording’s exact policy-answer description for slide three.
- Use local Unsplash photos: the existing Whistler cabin, `photo-1501785888041-af3ef285b470` for the alpine lake, and `photo-1576013551627-0cc20b96c2a7` for a garden pool. Label each image accurately and use locations Whistler, BC; Lago di Braies, Italy; and Townsville, Australia.
- Add a dedicated fixed-white `onImage` text tone for image overlays; leave the existing `onBrand` tone unchanged. Document the location-badge treatment in the Roam design system.
- Do not change auth behavior beyond making the same primary action route to the existing `/auth` entry on every slide. No provider, Clerk, search, or backend work.

## Out of scope
- Authentication UI or provider integration.
- New carousel dependencies, custom gesture handlers, or backend behavior.
- Changes to the Roam palette, wordmark, or design system outside the image-overlay text tone and location-badge guidance.

## Steps
### 1. Refine the carousel and card
Update `src/app/index.tsx` to remove the active-slide effect that immediately scrolls to the current page. Keep native horizontal paging and update the progress state when a swipe settles. Use the same “Get started” action on all pages and route it to `/auth`. Rebuild the sheet silhouette with a white lower body and a softly rounded, shallow diagonal top sweep, preserving safe-area spacing and all existing controls.

### 2. Align the slides and overlay treatment
Update the slide copy, locations, and image labels to reflect Roam’s natural-language stay search and exact policy answers. Bundle the selected Unsplash lake and pool images locally, retaining the current cabin image. Add an `onImage` tone without changing `onBrand`, and document the white-on-dark location-badge treatment in `prompts/04-design-system.md`.

### 3. Verify
Run lint, TypeScript, and diff checks. Inspect the mobile preview at 390 × 844 against the supplied recording; verify the swept edge, white location labels, image crops, button consistency, native swipe paging, and `/auth` routing from every slide. Also check a shorter viewport for content clipping.

## Verification
Run `npx expo lint`, `npx tsc --noEmit`, and `git diff --check`. At mobile viewports, swipe through all three pages in both directions and confirm the progress indicator tracks the settled page. Confirm every “Get started” button, Skip, and Continue with Google opens `/auth`.

## AGENTS.md updates
None.

## Result
- Replaced the flat onboarding sheet edge with a softly rounded 5° sweep and made all location labels fixed white.
- Updated the three slides to explain one-sentence stay search and exact policy answers, with locally bundled Unsplash cabin, alpine lake, and garden-pool photos.
- Kept the same “Get started” action on every slide, routing to `/auth`; native horizontal paging remains the browsing path, without the state-driven snap.
- `npx expo lint`, `npx tsc --noEmit`, and `git diff --check` pass. The web preview was checked at 390 × 844 and 390 × 700; image assets loaded, and the short viewport keeps both actions visible.
- Verified the primary action on all three slides, Skip, and Continue with Google route to `/auth`. A native release-device swipe test was not available in this Windows environment.
- Expo’s versioned documentation host was unreachable during this work; no new Expo or React Native APIs were introduced.
