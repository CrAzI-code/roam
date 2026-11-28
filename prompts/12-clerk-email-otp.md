# 12 · Clerk email-code authentication

Status: done

## Goal
Replace Roam's in-memory mock authentication with Clerk email-code sign-up and sign-in while retaining the existing custom auth screens. Keep sessions across restarts, protect the signed-in route, and sign out through Clerk.

## Decisions
- Reuse the installed `@clerk/expo` SDK, root `ClerkProvider`, publishable-key variable, and Clerk `tokenCache`; do not create or link another Clerk application or add dependencies.
- Use passwordless email codes for both sign-up and sign-in. Keep the existing custom screen layout and full-name field; remove password inputs and simulated Google/Apple actions rather than leaving mock authentication paths.
- Use Expo Router protected routes driven by Clerk's loaded/signed-in state. The onboarding and auth screens remain public; `/home` is available only to a signed-in user.
- Keep account, verification, session, and sign-out state in Clerk. Do not retain the mock context or mock verification code.
- Do not change Clerk Dashboard settings as part of this implementation. The user must confirm the existing development instance has Native API and email-code sign-up/sign-in enabled, with password auth disabled.
- Keep current app styling and copy conventions. Surface Clerk errors in the existing inline error areas and disable requests while Clerk is fetching.

## Out of scope
- Google/Apple SSO, password sign-in, MFA/session-task UI, Clerk Dashboard configuration changes, backend authorization, and production deployment.

## Steps
### 1. Replace mock sign-up and sign-in with Clerk email-code flows
Update `src/app/auth.tsx`, `src/app/sign-in.tsx`, and `src/app/verify.tsx` to use the installed SDK's current `useSignUp` and `useSignIn` APIs. Create an email-code sign-up attempt and send a code; start email-code sign-in and send a code; verify the corresponding attempt, finalize the Clerk session, and provide resend and start-over actions. Retain the full-name input and pass the name to Clerk. Mount Clerk's CAPTCHA target on sign-up. Use the existing form components and display provider errors without silently swallowing them.

### 2. Protect the signed-in route and remove mock state
Update `src/app/_layout.tsx` to wait for Clerk to load and apply Expo Router protected-route guards. Update `src/app/home.tsx` to show the Clerk user and call Clerk sign-out. Remove mock provider actions from onboarding and auth screens, then delete `src/components/auth/mock-auth-context.tsx` and `src/components/auth/mock-auth.ts` if no callers remain. Keep the existing Clerk provider and token cache. Add Clerk's Expo config plugin to `app.json`, as required by the current Expo setup guide; a native rebuild may be needed to apply this config.

### 3. Record the lasting auth decision
Update the Auth ownership rule in `AGENTS.md` to specify passwordless email-code auth through Clerk and persistent Clerk-managed sessions.

### 4. Verify
Run `npx expo lint`, `npx tsc --noEmit`, Expo config validation, and `git diff --check`. Confirm compile-time compatibility with the installed SDK declarations. If the environment and test account allow, exercise new-user code verification, existing-user code sign-in, invalid-code/error feedback, session persistence after restart, route protection, and sign-out. Do not inspect or print `.env.local` or alter Clerk instance settings.

## Verification
- Lint and TypeScript checks pass.
- Diff check passes and no mock auth references remain.
- End-to-end email-code sign-up/sign-in and session persistence are tested with the configured Clerk development instance; record any unavailable native/device checks.

## AGENTS.md updates
In `Who owns what` → `Auth`, replace the generic Clerk ownership bullet with the chosen passwordless email-code flow and Clerk-managed persistent sessions.

## Result
Replaced mock auth with Clerk email-code sign-up/sign-in, verification resend and reset, persistent token-cache sessions, protected home navigation, and Clerk sign-out. Removed simulated provider auth and documented the durable auth choice.

## Verification
- `npx expo lint` — passed.
- `npx tsc --noEmit` — passed.
- `npx expo config --type public --json` — passed.
- `npx expo export --platform web --output-dir <temporary directory>` — passed.
- `git diff --check` — passed.
- Live email delivery, native-device sign-in, and session restoration after app restart were not exercised in this environment.
- Clerk MCP initialization failed with a transport error; the user confirmed the existing development configuration and approved proceeding with the installed SDK. No Clerk settings were changed.
