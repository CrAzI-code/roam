# 05 · Roam brand system

Status: done

## Goal
Create durable NativeWind and design-system guidance from the supplied Roam design board, and establish a reusable Roam wordmark in the app. Keep the documentation faithful to the current Expo/NativeWind setup and clearly distinguish implemented components from future design guidance.

## Decisions
- Use the supplied design board as the visual source of truth: primary yellow `#FFC629`, lavender `#C9B4FF`, primary text `#0B0B1A`, secondary text `#6B7280`, white `#FFFFFF`, gray surface `#F4F5F7`, border `#E5E7EB`, and glass white at 70% opacity.
- Document, rather than reinstall, the existing Expo SDK 58, NativeWind 5 RC, React Native CSS, Tailwind 4, PostCSS, and Metro configuration.
- Create the tutorial-aligned files `prompts/03-nativewind.md` and `prompts/04-design-system.md`; preserve the completed onboarding plan as history.
- Wordmark route is source-only editable SVG, approved by the user; no ChatCut image generation will be used. The live ChatCut quote was 0.58 credits, but the account does not include the feature (`FEATURE_NOT_INCLUDED`), and nothing was generated.
- The dedicated local ChatCut project `Roam Brand System` was created before the user selected the source-only route; it will remain unused, and no existing unrelated project was used.
- Do not build the full component catalog shown in the board in this task; document its patterns and implement only the reusable wordmark needed by the current screens.
- No dependencies or authentication services are added.

## Out of scope
- Implementing the full filter, listing, policy, profile, navigation, and form component catalog.
- Authentication provider setup, real sign-in, or any secret configuration.
- Editing unrelated workspace changes or other ChatCut projects.

## Steps
### 1. Document NativeWind and the design system
Create `prompts/03-nativewind.md` from the repository's actual configuration: package versions, Metro wrapper, PostCSS plugin, CSS entry import, token location, component conventions, and lint/type-check commands. Create `prompts/04-design-system.md` from the supplied board with the brand specification, wordmark rules, color and type scales, spacing/radius guidance, component patterns, accessibility requirements, and a clear implemented-versus-planned inventory.

### 2. Create and use the Roam wordmark
Use the wordmark route selected by the user. For ChatCut, wait for the user to confirm image-generation access is included, then obtain a fresh quote and explicit price approval before submitting. For a source-only alternative, create an original editable vector from the supplied brand brief without calling an image generator. Save the approved source under `assets/images/` and use it through a reusable component on onboarding and auth screens.

### 3. Align app tokens and project guidance
Align the existing primary and secondary text colors with the supplied palette, and update the onboarding/auth screens to use the reusable wordmark. Add a concise pointer in `AGENTS.md` so future work consults the NativeWind and design-system guides.

### 4. Verify
Check the documentation against the actual config, run lint and TypeScript checks, and render the wordmark in the Expo app to verify its proportions and legibility at mobile-header size.

## Verification
Run `npx expo lint` and `npx tsc --noEmit`. Confirm the generated or authored SVG has the exact lowercase spelling `roam`, transparent background, near-black fill, and no extra marks. Open onboarding and auth on a mobile-sized preview and check the wordmark at both sizes. Do not submit a ChatCut job unless access is confirmed and the exact live quote is explicitly approved.

## Result
- Added `prompts/03-nativewind.md` and `prompts/04-design-system.md`, documenting the repository's actual styling setup and the supplied brand board.
- Added the editable `assets/images/roam-wordmark.svg` and reusable `RoamWordmark` component; onboarding and auth now share the mark and aligned brand tokens.
- Updated `AGENTS.md` with pointers to the new guidance.
- `npx expo lint`, `npx tsc --noEmit`, SVG XML parsing, and `git diff --check` passed.
- At a 390 x 844 mobile viewport, the onboarding route rendered with the wordmark and primary actions. The Get started action navigated to `/auth`, where the wordmark and authentication choices were present. The Unsplash image loaded successfully in the browser. ChatCut generation was not used.

## AGENTS.md updates
Add a short design-system reference under the existing design/building-from-designs guidance; keep the rest of the project ownership and architecture rules unchanged.
