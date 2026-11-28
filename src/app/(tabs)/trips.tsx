import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Platform, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native-css/components";

import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

export default function TripsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-surface-white"
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom: Math.max(insets.bottom, 24) + 12,
          paddingTop: Platform.OS === "web" ? 96 : insets.top + 20,
        },
      ]}
    >
      <AppText className="font-heading" tone="onBrand" variant="heading">
        Your trips
      </AppText>
      <View style={styles.emptyState}>
        <View className="h-20 w-20 items-center justify-center rounded-pill bg-surface-gray">
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "calendar", android: "calendar_month", web: "calendar_month" }}
            size={38}
            tintColor="#0B0B1A"
          />
        </View>
        <AppText className="font-heading" tone="onBrand" variant="body">
          Your next getaway starts here
        </AppText>
        <AppText style={styles.description} tone="muted">
          When you book a stay, you&apos;ll find your trip details here.
        </AppText>
        <PressableScale
          accessibilityLabel="Explore stays"
          onPress={() => router.navigate("/(tabs)")}
          style={styles.exploreButton}
        >
          <View className="min-h-12 items-center justify-center rounded-pill bg-brand-yellow px-6">
            <AppText className="font-button" tone="onBrand" variant="button">
              Explore stays
            </AppText>
          </View>
        </PressableScale>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: "center",
    flex: 1,
    gap: 12,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  description: {
    textAlign: "center",
  },
  exploreButton: {
    marginTop: 8,
  },
});
