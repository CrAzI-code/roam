import { AppText } from "@/components/ui/app-text";
import { designClasses } from "@/components/ui/design-classes";

export function RoamWordmark() {
  return (
    <AppText
      accessibilityLabel="Roam wordmark"
      accessible
      className={designClasses.wordmark}
      tone="onBrand"
    >
      roam
    </AppText>
  );
}
