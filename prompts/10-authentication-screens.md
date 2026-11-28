# 10 · Building the mocked authentication flow

Status: done

## Goal
Build sign-up, email verification, and sign-in screens in Roam's existing visual system, with working local form validation and navigation but no real authentication, email delivery, or provider integration.

## Decisions
- Treat the attached sign-up design as the visual source of truth for `/auth`; extend its white background, Outfit typography, back/wordmark header, gray rounded fields, yellow primary action, outlined provider actions, and footer link to the sign-in and verification screens because no separate designs were attached.
- Keep the flow on the existing Expo Router stack: `/auth` is sign-up, `/verify` is email verification, and `/sign-in` is sign-in. Use the existing native stack transition.
- Sign-up validates full name, email format, and a password of at least eight characters. A valid submission navigates to `/verify` with only the email in route params; never pass or retain the password outside the sign-up screen.
- Mock verification with a fixed, visible demo code `123456`; no email is sent. Require exactly that six-digit value. Invalid codes show an inline error; a valid code replaces the verification route with `/sign-in` and pre-fills the email.
- Sign-in validates email and password locally, then shows an inline mock-success notice without creating a session, storing credentials, or redirecting.
- Google and Apple actions remain visible but show an explicit “not connected” notice. Update onboarding's Google action to show the same mock feedback instead of navigating to sign-up.
- Keep the implementation dependency-free, use installed `expo-symbols` for platform-appropriate field/provider symbols, and reuse Roam's existing `AppText`, `Button`, and design tokens. Keep shared auth shell/field/provider pieces outside `src/app/`.

## Out of scope
- Clerk setup, real email sending, account creation, session storage, password reset, and social provider configuration.
- Changes to the onboarding design or unrelated authentication/backend work.

## Steps
### 1. Add shared auth UI and local validation
Create reusable auth screen-shell, labeled-field, and provider-action components under `src/components/auth/`. Reuse the current safe-area, typography, color, surface, and button patterns; add only any directly needed auth-field class to `src/components/ui/design-classes.ts`. Implement inline field/form errors and password visibility without disabling text scaling or clipping content on short screens.

### 2. Build the route flow
Replace `src/app/auth.tsx` with the sign-up screen. Add `src/app/verify.tsx` and `src/app/sign-in.tsx`, then register their titles in `src/app/_layout.tsx`. Wire sign-up → verification → sign-in, email prefill, sign-in/sign-up links, back navigation, the fixed demo-code check, resend feedback, and explicit mock provider/sign-in feedback. Update the onboarding Google action to show the mock-provider notice rather than opening sign-up.

### 3. Document and verify
Update `prompts/04-design-system.md` with the auth form treatment. Run `npx expo lint`, `npx tsc --noEmit`, and `git diff --check`. Inspect web previews at 390 × 844 and 390 × 700. Test validation, password visibility, incorrect and correct demo codes, email prefill, all route links, provider mock feedback, and back navigation.

## Result
Implemented sign-up, six-digit demo verification, and mocked sign-in with local validation, navigation, password visibility, and explicit provider notices. The resend action now sits beside the verification form.

## Verification
- `npx expo lint` — passed.
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.
- Browser-tested at 390 × 844 and 390 × 700. Validated field errors, password visibility, incorrect and correct codes, resend feedback, email prefill, mocked sign-in, back navigation, and footer navigation on the shorter viewport. Google and Apple actions displayed their demo-only alerts.
- Native-device testing was unavailable in this environment.

## AGENTS.md updates
None.
