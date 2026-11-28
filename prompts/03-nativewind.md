# NativeWind in Roam

This guide documents the styling pipeline already used by the Roam app. It is
for changes to this repository, not a generic NativeWind installation recipe.

## Installed stack

| Package | Version in this repository |
| --- | --- |
| Expo | `~58.0.26` |
| React Native | `0.88.1` |
| NativeWind | `5.0.0-rc.0` |
| `react-native-css` | `3.1.0-rc.0` |
| Tailwind CSS | `4.1.12` |
| `@tailwindcss/postcss` | `4.1.12` |

These are prerelease NativeWind/CSS versions. Check their matching documentation
before changing the setup; do not copy NativeWind v4 Babel or Tailwind v3
configuration into this project.

## How styles reach a screen

1. `src/app/_layout.tsx` imports `src/global.css`.
2. `metro.config.js` wraps Expo's Metro config with `withNativewind` from
   `nativewind/metro`.
3. `postcss.config.mjs` runs `@tailwindcss/postcss`.
4. `src/global.css` imports Tailwind's theme, preflight, and utilities, then
   `nativewind/theme`. Its `@theme` block is the runtime token source.
5. `nativewind-env.d.ts` supplies the `react-native-css` component typings.
6. `tsconfig.json` provides the `@/*` alias for `src/*`.

Keep these pieces in sync. A style change that only updates a class name, without
adding or reusing its token, is not a design-system change.

## Screen and component conventions

- Use `View`, `Text`, and `Pressable` from `react-native-css/components` when a
  component needs `className`.
- Use `AppText` for app text and `Button` for branded actions. Their variants
  live in `src/components/ui/design-classes.ts`.
- Prefer named theme utilities for colors, typography, spacing, and radii. Add a
  token to `src/global.css` when the design introduces a value that does not
  exist.
- Keep class strings static so the CSS pipeline can discover them.
- Use React Native `StyleSheet` for dynamic values such as safe-area insets,
  measured layout, percentages, and one-off geometry; keep repeated visual
  values in theme tokens.
- Use normal React Native or Expo components with `style` when they already
  provide the required platform behavior. Do not force a `className` onto
  components that do not support it.
- Put routes in `src/app/`; keep reusable components outside that directory.

## Validation

After changing styling configuration or reusable primitives, run:

```sh
npx expo lint
npx tsc --noEmit
npx expo start
```

Check the screen on a mobile-sized viewport and on native when available. Verify
pressed, disabled, focus, and accessibility states in addition to the static
appearance.
