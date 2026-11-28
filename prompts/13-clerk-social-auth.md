# 13 · Clerk Google and Apple auth

Status: done

## Goal
Add working Google and Apple sign-in to Roam's custom email-code auth screens using the already enabled Clerk social connections.

## Decisions
- Use Clerk's browser-based OAuth flow through the installed SDK's `useSSO` hook from `@clerk/expo/experimental`. The installed `@clerk/expo` 4.17.5 declarations distinguish this Core 3 hook from the legacy root `useSSO`; use the hook that matches the app's current future-resource auth APIs.
- Use browser SSO for Google and Apple across iOS, Android, web, and Expo Go. Keep the existing `roam` scheme, `expo-web-browser`, Clerk provider, and token cache.
- Add the Expo SDK-compatible `expo-auth-session` and its `expo-crypto` peer with `npx expo install`; do not add native provider SDKs or require a development build.
- Add shared Google and Apple buttons to both custom sign-up and sign-in screens. Preserve email-code auth and the onboarding email sign-in entry point.
- Activate successful SSO sessions through the current experimental hook, navigate to the protected `/home`, treat cancellation as a no-op, and surface provider/configuration errors and incomplete sign-ups clearly.
- Do not change Clerk Dashboard settings. The user confirmed both social connections are enabled and configured in the development instance.

## Out of scope
- Native Google/Apple SDK flows, provider credential changes, account linking policy, MFA/session-task UI, and production deployment.

## Steps
### 1. Add Expo's browser-auth dependencies
Use `npx expo install expo-auth-session expo-crypto` so versions match SDK 58. Reuse the existing `expo-web-browser` dependency and `roam` deep-link scheme.

### 2. Add reusable Clerk social-auth controls
Create `src/components/auth/auth-social-buttons.tsx` with the app's existing button and symbol styles. Use the installed SDK's experimental `useSSO` flow for `oauth_google` and `oauth_apple`; prevent duplicate requests, activate/navigate successful sessions using the hook's Core 3 behavior, ignore user cancellation, and show actionable errors or incomplete-sign-up requirements.

### 3. Wire the custom screens and record the choice
Add the shared social-auth controls to `src/app/auth.tsx` and `src/app/sign-in.tsx` without removing the email-code flows. Update `AGENTS.md` to record browser SSO as Roam's Google/Apple approach.

### 4. Verify
Run `npx expo lint`, `npx tsc --noEmit`, Expo config validation, `npx expo export --platform web`, and `git diff --check`. Confirm the installed SDK hook declarations type-check and no legacy `useOAuth` API is introduced. Test a real provider round-trip only if a suitable device/browser and account are available.

## Verification
- Lint, TypeScript, Expo config, web export, and diff checks pass.
- Confirm each button selects the matching Clerk OAuth strategy and cancellation does not show an error.
- Record whether live Google and Apple sign-in and native-device testing were available.

## AGENTS.md updates
In `Who owns what` → `Auth`, record that Google and Apple use Clerk browser SSO alongside the existing email-code flow.

## Result
Implemented reusable Google and Apple browser SSO buttons on both custom auth screens. The installed Clerk Core 3 hook finalizes sessions; successful flows route to `/home`, cancellation stays quiet, and incomplete or failed flows show an error. Lint, TypeScript, Expo config, web export, and diff checks passed. Live provider sign-in was not run; the Clerk development instance must allowlist the Expo-generated `sso-callback` URI.
