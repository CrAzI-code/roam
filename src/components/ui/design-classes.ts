export const designClasses = {
  screen: "flex-1 bg-surface-gray px-4 dark:bg-surface-app-dark",
  text: {
    display: "font-display text-display",
    heading: "font-heading text-heading",
    body: "font-body text-body",
    caption: "font-caption text-caption",
    button: "font-button text-button",
  },
  tone: {
    primary: "text-text-primary dark:text-text-primary-dark",
    secondary: "text-text-secondary dark:text-text-secondary-dark",
    onBrand: "text-text-primary",
    onImage: "text-surface-white",
    muted: "text-onboarding-muted",
    google: "text-google-blue",
    error: "text-status-error",
    success: "text-status-success",
  },
  surface: "rounded-card bg-surface-white dark:bg-surface-dark",
  glassSurface: "rounded-panel bg-glass-blur dark:bg-glass-blur-dark",
  onboardingTitle:
    "font-heading text-onboarding-title text-text-primary",
  wordmark: "font-heading text-wordmark text-text-primary",
  onboardingDescription:
    "font-body text-onboarding-body text-onboarding-muted",
  onboardingPanel:
    "absolute inset-x-0 bottom-0 top-20 bg-surface-white",
  locationBadge: "flex-row items-center gap-2 rounded-pill bg-location-badge px-3 py-2",
  skipButton: "items-center justify-center rounded-pill bg-skip-surface px-5 py-3",
  button: {
    primary: "flex-row items-center justify-center gap-2 rounded-pill bg-brand-yellow",
    secondary:
      "flex-row items-center justify-center gap-2 rounded-pill border border-border-gray bg-surface-white dark:border-border-dark dark:bg-surface-dark",
    secondaryLight:
      "flex-row items-center justify-center gap-2 rounded-pill border border-border-gray bg-surface-white",
  },
  buttonSize: {
    compact: "min-h-11 px-4",
    regular: "min-h-12 px-6",
  },
  field:
    "min-h-12 rounded-control border border-border-gray bg-surface-white px-4 font-body text-body text-text-primary placeholder:text-text-secondary focus:border-lavender dark:border-border-dark dark:bg-surface-dark dark:text-text-primary-dark dark:placeholder:text-text-secondary-dark",
  authField:
    "min-h-16 flex-row items-center gap-3 rounded-control border px-4 py-2 bg-surface-gray",
  authFieldInput:
    "flex-1 bg-transparent p-0 font-body text-body text-text-primary placeholder:text-text-secondary",
  chip: {
    active: "min-h-10 items-center justify-center rounded-pill bg-lavender px-4",
    inactive:
      "min-h-10 items-center justify-center rounded-pill bg-surface-white px-4 dark:bg-surface-dark",
  },
  badge: "items-center justify-center rounded-pill px-3 py-1",
} as const;
