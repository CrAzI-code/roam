import { StyleSheet } from "react-native";
import { View } from "react-native-css/components";

import {
  getSearchQuickFilterLabel,
  type SearchQuickFilter,
  type StayCategoryFilter,
} from "@/data/demo-properties";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

export function StaySearchFilters({
  filters,
  onToggle,
  query,
  selectedCategory,
}: {
  filters: readonly SearchQuickFilter[];
  onToggle: (filter: SearchQuickFilter) => void;
  query: string;
  selectedCategory: StayCategoryFilter;
}) {
  const activeFilters = new Set(filters);

  const options: readonly SearchQuickFilter[] = [
    "category",
    "budget",
    "pets",
    "hotTub",
    "wifi",
    "quiet",
  ];

  return (
    <View style={styles.container}>
      {options.map((filter) => {
        const selected = activeFilters.has(filter);
        const label = getSearchQuickFilterLabel(
          filter,
          query,
          selectedCategory,
        );

        return (
          <PressableScale
            key={filter}
            accessibilityLabel={`${selected ? "Remove" : "Add"} ${label} filter`}
            onPress={() => onToggle(filter)}
            selected={selected}
            style={styles.pressable}
          >
            <View
              className={`min-h-11 items-center justify-center rounded-pill px-4 ${
                selected ? "bg-brand-yellow" : "bg-surface-gray"
              }`}
            >
              <AppText variant="caption" tone="onBrand">
                {label}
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
    gap: 8,
  },
  pressable: {
    minHeight: 44,
  },
});
