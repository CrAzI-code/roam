import type { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { SymbolView } from "expo-symbols";
import { View } from "react-native-css/components";

import type { StayCategoryFilter } from "@/data/demo-properties";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

const categories = [
  {
    id: "all",
    label: "All Stays",
    icon: { ios: "house.fill", android: "home", web: "home" },
  },
  {
    id: "cabin",
    label: "Cabins",
    icon: { ios: "tree.fill", android: "forest", web: "forest" },
  },
  {
    id: "beach",
    label: "Beach",
    icon: { ios: "water.waves", android: "beach_access", web: "beach_access" },
  },
  {
    id: "city",
    label: "City",
    icon: { ios: "building.2.fill", android: "apartment", web: "apartment" },
  },
  {
    id: "villa",
    label: "Villas",
    icon: { ios: "sun.max.fill", android: "pool", web: "pool" },
  },
] satisfies {
  id: StayCategoryFilter;
  label: string;
  icon: ComponentProps<typeof SymbolView>["name"];
}[];

export function StayCategoryChips({
  onSelect,
  selected,
}: {
  onSelect: (category: StayCategoryFilter) => void;
  selected: StayCategoryFilter;
}) {
  return (
    <View style={styles.container}>
      {categories.map((category) => {
        const isSelected = category.id === selected;

        return (
          <PressableScale
            key={category.id}
            accessibilityLabel={`Show ${category.label}`}
            onPress={() => onSelect(category.id)}
            style={styles.pressable}
          >
            <View
              className={`min-h-11 flex-row items-center justify-center gap-2 rounded-pill px-4 ${
                isSelected ? "bg-brand-yellow" : "bg-surface-gray"
              }`}
            >
              <SymbolView
                accessibilityElementsHidden
                name={category.icon}
                size={21}
                tintColor="#0B0B1A"
              />
              <AppText variant="body" tone="onBrand">
                {category.label}
              </AppText>
            </View>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pressable: {
    minHeight: 44,
  },
});
