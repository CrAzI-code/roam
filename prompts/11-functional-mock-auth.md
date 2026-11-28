# 11 · Functional mocked authentication

Status: done

## Goal
Make the mocked auth flow behave consistently: prevent duplicate sign-ups during the current app run, allow registered demo emails to sign in, and make Google/Apple buttons navigate to a signed-in placeholder home.

## Decisions
- Keep authentication mocked, as selected by the user. Do not connect a backend or OAuth provider.
- Store registered email addresses and the current mock session in React context for the current app run only. A reload clears both.
- Normalize email addresses by trimming whitespace and comparing case-insensitively.
- Before sending a sign-up to verification, reject an already-registered email with a clear inline message and a sign-in link.
- Register the email and create a mock session after the existing six-digit demo code `123456` is verified; navigate to `/home`.
- Sign-in accepts only an email registered in the current app run and a non-empty password. Do not store or validate passwords; clearly identify the flow as a demo.
- Google and Apple buttons simulate a provider sign-in and navigate to `/home`; do not imply that OAuth is connected.
- The signed-in placeholder shows the email or demo provider identity and a sign-out button. Sign-out clears the session and returns to onboarding.
- No dependencies or persistent storage are added. Clerk remains the future source of truth for real authentication.

## Out of scope
- Real account creation, durable duplicate-account checks, password authentication, email delivery, OAuth, and Clerk setup.

## Steps
### 1. Add an in-memory mock auth context
Create a typed provider under `src/components/auth/` for the registered-email set and mock session. Expose focused methods for duplicate checks, registration, password-form sign-in, provider demo sign-in, and sign-out. Wrap the root Expo Router stack with the provider. Keep all data in memory and never store passwords.

### 2. Wire the auth screens
Update sign-up to check for a registered email before routing to verification and show an actionable duplicate-email error. On valid code, register the email, establish the mock session, and replace the route with `/home`. Update sign-in to reject unregistered emails, accept only a non-empty password for a registered demo email, and navigate to `/home` with explicit mock-only copy. Keep the existing code `123456`.

### 3. Add the signed-in home and mock provider flows
Add a minimal `/home` screen using existing Roam components and tokens. Show the email or provider demo identity and a sign-out action that clears the session and returns to onboarding. Update Google and Apple actions on sign-up, sign-in, and onboarding to create a mock provider session and navigate to `/home`; keep the UI explicit that this does not authenticate with Google or Apple.

### 4. Verify and document
Run lint, TypeScript, and diff checks. Browser-test duplicate sign-up feedback, case-insensitive email matching, successful verification, registered and unregistered sign-in, mock Google/Apple navigation, sign-out, and reset after reload.

## Result
Implemented in-memory demo accounts with case-insensitive duplicate detection, registered-email sign-in, simulated Google/Apple sign-in, and a signed-in home with sign-out. The UI now states that demo accounts reset on reload and that passwords and provider credentials are not authenticated.

## Verification
- `npx expo lint` — passed.
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.
- Browser-tested sign-up and verification, duplicate registration, case-insensitive email matching, unregistered and registered sign-in, Google and Apple demo sign-in, sign-out, and session/account reset on reload.
- Inspected screens at 390 × 844 and 390 × 700; duplicate-email feedback and the signed-in home fit the viewport.
- Native-device testing was unavailable in this environment.

## AGENTS.md updates
None. This remains a temporary local mock; Clerk continues to own real authentication.
