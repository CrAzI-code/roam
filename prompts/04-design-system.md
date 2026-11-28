# Roam Design System

This document is the visual source of truth for Roam. The supplied design board
defines the brand direction; `src/global.css` stores the tokens and
`src/components/ui/design-classes.ts` maps them to reusable classes.

## Brand

- **Wordmark:** lowercase `roam`, set in the Outfit bold geometric sans, near
  black. Use the source asset at `assets/images/roam-wordmark.svg` for design
  and export workflows. In the app, use `RoamWordmark` so the registered Outfit
  font renders consistently on iOS, Android, and web.
- **Tagline:** “Find unforgettable stays for every kind of trip.” Keep it
  separate from the wordmark so the mark can be used at small sizes.
- **Voice:** warm, confident, clear, and travel-focused. Keep interface copy
  short and specific.

## Color palette

| Token | Value | Use |
| --- | --- | --- |
| Primary yellow | `#FFC629` | Primary actions and selected states |
| Lavender | `#C9B4FF` | Secondary emphasis and highlights |
| Text primary | `#0B0B1A` | Headings and primary content |
| Text secondary | `#6B7280` | Supporting and secondary content |
| Surface white | `#FFFFFF` | Cards, sheets, and modals |
| Surface gray | `#F4F5F7` | App backgrounds and input surfaces |
| Border gray | `#E5E7EB` | Dividers, outlines, and borders |
| Glass white | `rgba(255, 255, 255, 0.7)` | Translucent navigation and overlays |

Keep status colors and image-overlay colors semantic and separate from the core
brand palette. Preserve accessible contrast; do not put secondary-gray text on a
yellow surface without checking contrast.

Location badges over photography use a dark translucent surface with fixed-white
icon and text (`onImage`) for legibility.

## Typography

The app uses Outfit, a geometric sans-serif, with these registered weights:

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Display | `text-display` | 56 px / 1.0 | Bold |
| Heading | `text-heading` | 30 px / 1.2 | Bold |
| Body | `text-body` | 16 px / 1.5 | Regular |
| Caption | `text-caption` | 14 px / 1.4 | Medium |
| Button | `text-button` | 17 px / 1.2 | SemiBold |
| Wordmark | `text-wordmark` | 40 px | Bold |

Use `AppText` variants for interface text. Preserve system text scaling; allow
labels and controls to grow rather than clipping them.

## Layout, radii, and elevation

- Use a 4-point spacing scale (`--spacing: 0.25rem`). Prefer the closest named
  utility over scattering custom spacing values.
- Standard screen gutters are 16 px; the design may call for larger padding on
  hero sheets or image-led panels.
- Existing radii are 14 px for controls, 16 px for cards, 24 px for panels,
  56 px for the onboarding sheet, and a full capsule for pills.
- The onboarding sheet has a broad curved crest: a short rise near the left
  edge, a nearly level upper middle through most of the width, and a curved fall
  concentrated near the right edge. Keep the crest about 35 px above the sheet
  at its left and right ends. Render it as a screen-specific SVG contour over
  the white sheet; do not approximate it with a rotated capsule.
- Prefer grouped surfaces and clear spacing over wrapping every row in a card.
- Use restrained elevation. A border or surface contrast is usually enough.

## Component patterns

The board shows the following patterns. `AppText`, `Button`, and `RoamWordmark`
are shared app components; the other patterns are guidance for screens that
need them, not claims that a full component library already exists.

| Pattern | Roam behavior |
| --- | --- |
| Primary button | Yellow capsule, high-contrast label, clear pressed/disabled feedback |
| Secondary button | White surface, subtle gray border, same control height as primary |
| Icon button | Circular hit target of at least 44 × 44 px with an accessible label |
| Text fields | Gray surface by default, visible focus border, explicit label and value |
| Authentication forms | White screen, back/wordmark header, labeled gray fields, yellow primary action, outlined provider actions, and a concise account-switch link |
| Filter chips | Selected state uses primary yellow or lavender; unselected stays quiet |
| Listing card | Property image, readable title, location, key attributes, and price |
| Policy card | Short policy topic, supporting detail, clear disclosure affordance |
| Profile row | Familiar leading icon, concise label, trailing navigation affordance |
| Bottom navigation | Four primary destinations; glass treatment must retain contrast |
| Segmented control | A small set of mutually exclusive choices with selected state |
| Toggles and steppers | Native-feeling controls with clear value and state announcements |
| Alerts and badges | Semantic success/error colors; tags remain distinct from actions |

All interactive components need pressed and disabled states, accessibility roles
and labels, and touch targets appropriate for mobile. Use platform-native icons
from the app's chosen icon source; do not substitute emoji for interface
iconography.

## Light and dark appearance

The design board is a light palette. Brand colors remain stable; surface and
text roles should use paired light/dark tokens when a screen supports both.
Screens that intentionally match a fixed light reference must opt into the
light design classes explicitly instead of inheriting dark-mode text or button
surfaces accidentally.

## Source of truth and change process

- Store color, font, spacing, and radius tokens in `src/global.css`.
- Store shared class compositions in `src/components/ui/design-classes.ts`.
- Promote a screen-specific view to `src/components/` only when it has a clear,
  reusable role and is used by multiple screens.
- Update this document and the relevant token/component when the brand system
  changes; do not document a token as implemented until it exists in code.
- The board's component catalog is a direction for future screens. Implement
  only the pieces a requested screen needs.
