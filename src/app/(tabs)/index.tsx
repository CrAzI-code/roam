import { useState } from "react";
import { useUser } from "@clerk/expo";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native-css/components";

import { UserAvatar } from "@/components/home/user-avatar";
import { RoamWordmark } from "@/components/brand/roam-wordmark";
import { StayCard } from "@/components/stays/stay-card";
import { StayCategoryChips } from "@/components/stays/stay-category-chips";
import { StaySearchField } from "@/components/stays/stay-search-field";
import type { StayCategoryFilter } from "@/data/demo-properties";
import { searchDemoProperties } from "@/data/demo-properties";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user, isLoaded } = useUser();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<StayCategoryFilter>("all");
  const properties = searchDemoProperties("", selectedCategory);

  const openSearch = (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim();
    router.navigate({
      pathname: "/(tabs)/search",
      params: { category: "all", query: trimmedQuery },
    });
  };

  if (!isLoaded || !user) {
    return (
      <View className="flex-1 items-center justify-center bg-surface-white">
        <ActivityIndicator accessibilityLabel="Loading your account" />
      </View>
    );
  }

  const name = user.firstName ?? user.fullName?.split(/\s+/)[0] ?? "there";

  return (
    <ScrollView
      className="flex-1 bg-surface-white"
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom: Math.max(insets.bottom, 24) + 12,
          paddingTop: Platform.OS === "web" ? 96 : insets.top + 12,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <RoamWordmark />
        <PressableScale
          accessibilityLabel="Open profile"
          onPress={() => router.navigate("/(tabs)/profile")}
        >
          <UserAvatar imageUrl={user.imageUrl} name={name} />
        </PressableScale>
      </View>

      <View style={styles.heroRow}>
        <View style={styles.heroCopy}>
          <AppText variant="body" tone="muted">
            Hey, {name} 👋
          </AppText>
          <AppText
            className="font-heading"
            style={styles.heroTitle}
            tone="onBrand"
            variant="heading"
          >
            Find your{"\n"}next stay
          </AppText>
        </View>
        <PressableScale
          accessibilityLabel="Open search"
          onPress={() => openSearch(query)}
          style={styles.searchShortcut}
        >
          <View className="h-full w-full items-center justify-center rounded-panel bg-surface-gray">
            <SymbolView
              accessibilityElementsHidden
              name={{
                ios: "magnifyingglass",
                android: "search",
                web: "search",
              }}
              size={28}
              tintColor="#0B0B1A"
            />
          </View>
        </PressableScale>
      </View>

      <StaySearchField
        onChangeText={setQuery}
        onSubmit={() => openSearch(query)}
        value={query}
      />

      <StayCategoryChips
        onSelect={setSelectedCategory}
        selected={selectedCategory}
      />

      <View style={styles.propertyList}>
        {properties.length ? (
          properties.map((property) => (
            <StayCard
              key={property.id}
              onPress={() => openSearch(property.name)}
              property={property}
            />
          ))
        ) : (
          <AppText tone="muted">
            No stays in this category just yet. Try another stay type.
          </AppText>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 56,
  },
  heroRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
  heroCopy: {
    flex: 1,
    gap: 6,
  },
  heroTitle: {
    lineHeight: 34,
  },
  searchShortcut: {
    height: 64,
    width: 64,
  },
  propertyList: {
    gap: 18,
  },
});
