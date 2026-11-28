# 03 · Onboarding and auth entry

Status: done

## Goal
Replace the placeholder home route with an onboarding screen closely matching the supplied Roam design, then let a guest continue into authentication from Get started or Skip.

## Decisions
- Keep the existing Outfit font setup and NativeWind theme; extend its tokens only for values required by the design.
- Use a remote Unsplash mountain-cabin photo, with `expo-image` for loading and cover cropping.
- Make the image-led onboarding the initial route, with the supplied copy, location badge, progress marks, and yellow primary action.
- Add a dedicated auth-entry route and connect both onboarding actions to it.
- Authentication scope is UI navigation only; expose the auth-entry step without implying that sign-in succeeds without a configured provider.
- Do not add a package or authentication service without approval.

## Out of scope
- Property search, booking, and post-authenticated destinations.
- Supplying or storing provider credentials in the client.
- Replacing or cleaning up unrelated workspace changes.

## Steps
### 1. Build the onboarding screen
Implement the supplied visual in `src/app/index.tsx`, preserving the existing theme/font conventions and making the image, safe-area layout, overlay controls, and bottom action adapt to mobile screen sizes. Use Unsplash imagery and accessible labels.

### 2. Add and connect auth entry
Add a dedicated auth-entry route with clear email and Google options for the next step, without claiming provider sign-in is implemented. Wire Get started and Skip to it. Keep route headers consistent with the design.

### 3. Verify
Run lint and TypeScript checks, validate the route targets and screen layout, and test the onboarding-to-auth navigation on the available platform.

## Verification
Run `npx expo lint` and `npx tsc --noEmit`. Open the app from a fresh start, verify the onboarding layout and Unsplash image load, tap Get started and Skip independently, and confirm each reaches the approved authentication entry without claiming an unconfigured provider authenticated the user.

## AGENTS.md updates
None.

## Result
Implemented the image-led onboarding and auth-entry route. Get started, Skip, and Continue with Google all reach the auth entry; email and Google actions clearly report that Clerk is not configured instead of implying successful authentication. Lint and TypeScript checks passed, and browser checks confirmed the Unsplash image and route transitions. The cabin photo, crop, and fine spacing were estimated from the supplied screenshot.
