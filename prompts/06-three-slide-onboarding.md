# 06 · Three-slide onboarding

Status: complete

## Goal
Rebuild the home onboarding as a real three-slide experience, with slide one closely matching the supplied phone design and all three slides polished for small screens. Let guests move through the slides before continuing to the existing auth-entry screen.

## Decisions
- Treat the supplied image as the visual source of truth for slide one: large full-bleed travel photo, prominent lowercase Roam wordmark, skip pill, Whistler location badge, floating white lower panel, three-step progress, large Outfit heading, muted copy, yellow primary action, and outlined Google action.
- Retain the existing brand tokens, `RoamWordmark`, `AppText`, `Button`, safe-area support, and Expo Image.
- Create two complementary slides with concise travel-focused copy and distinct Unsplash photos:
  - Slide 2: “Make space for a little escape” — “Slow mornings, fresh sea air, and room to wander—find a stay that makes every escape feel like yours.”
  - Slide 3: “Feel at home, wherever you go” — “Thoughtful stays bring the comfort and character that make every trip unforgettable.”
- Use native horizontal paging with three accessible progress indicators; no custom gesture or animation dependency.
- Proposed primary action: “Next” on slides 1–2 and “Get started” on slide 3. Skip and the Google action continue to the existing `/auth` route. The auth-entry UI remains unchanged; no provider integration or sign-in behavior is added.
- Use locally bundled Unsplash images with descriptive accessibility labels and eager loading so every slide is ready when shown.

## Out of scope
- Clerk setup, provider authentication, credentials, or other backend work.
- New post-auth routes, property search, or booking.
- Changing the approved brand palette, wordmark, or design system beyond tokens needed by the supplied layout.

## Steps
### 1. Rebuild the onboarding composition
Update `src/app/index.tsx` to match the supplied first-slide proportions and hierarchy, including image crop, safe-area header, location badge, lower sheet, copy, and actions. Use the existing design-system classes and add only necessary reusable tokens.

### 2. Add the three-slide experience
Add a typed slide data set with the supplied first-slide copy and the proposed two complementary slides. Select and verify high-quality Unsplash imagery for all three. Implement native horizontal paging, synchronized accessible progress, previous/next behavior, skip, and final navigation to `/auth`.

### 3. Verify
Run lint and TypeScript checks. Inspect the web preview at a mobile viewport against the supplied reference, verify all three image crops and text layouts, and test Next, Skip, Google, and final Get started navigation.

## Verification
Run `npx expo lint` and `npx tsc --noEmit`. At a 390 × 844 viewport, verify slide one against the reference, swipe or advance through slides 2 and 3, confirm the active indicator follows the page, and confirm Skip, Google, and final Get started reach `/auth`.

## Result
- Replaced the starter screen with a full-bleed, three-slide onboarding carousel using the existing Roam design system.
- Bundled the three Unsplash photos locally; all loaded at 390 × 844 in the web preview.
- Verified both Next actions, final Get started, Skip, and Continue with Google route to the existing `/auth` entry. No provider or Clerk integration was added.
- `npx expo lint`, `npx tsc --noEmit`, and `git diff --check` pass.

## AGENTS.md updates
None.
