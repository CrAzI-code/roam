import { useState } from "react";
import {
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TextInput, View } from "react-native-css/components";

import { StayResultRow } from "@/components/stays/stay-result-row";
import { StaySearchFilters } from "@/components/stays/stay-search-filters";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";
import {
  getSearchQuickFilters,
  searchDemoProperties,
  sortDemoProperties,
  type SearchQuickFilter,
  type SearchSortOrder,
  type StayCategoryFilter,
} from "@/data/demo-properties";

const categoryFilters: readonly StayCategoryFilter[] = [
  "all",
  "cabin",
  "beach",
  "city",
  "villa",
];

const quickFilters: readonly SearchQuickFilter[] = [
  "category",
  "budget",
  "pets",
  "hotTub",
  "wifi",
  "quiet",
];

function parseQuickFilters(value: string): SearchQuickFilter[] {
  return value
    .split(",")
    .filter((filter): filter is SearchQuickFilter =>
      quickFilters.includes(filter as SearchQuickFilter),
    );
}

export default function SearchScreen() {
  const {
    category: categoryParam,
    filters: filtersParam,
    query: queryParam,
  } = useLocalSearchParams<{
    category?: string | string[];
    filters?: string | string[];
    query?: string | string[];
  }>();
  const query = Array.isArray(queryParam)
    ? queryParam[0] ?? ""
    : queryParam ?? "";
  const rawFilters = Array.isArray(filtersParam)
    ? filtersParam[0]
    : filtersParam;
  const insets = useSafeAreaInsets();
  const [showFilters, setShowFilters] = useState(true);
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [sortOrder, setSortOrder] =
    useState<SearchSortOrder>("best-match");
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const rawCategory = Array.isArray(categoryParam)
    ? categoryParam[0]
    : categoryParam;
  const selectedCategory =
    categoryFilters.find((category) => category === rawCategory) ?? "all";
  const activeFilters =
    rawFilters === undefined
      ? getSearchQuickFilters(query, selectedCategory)
      : parseQuickFilters(rawFilters);
  const results = sortDemoProperties(
    searchDemoProperties(query, selectedCategory, activeFilters),
    query,
    sortOrder,
  );

  const updateQuery = (value: string) => {
    router.setParams({
      category: "all",
      filters: undefined,
      query: value,
    });
  };

  const toggleFilter = (filter: SearchQuickFilter) => {
    const updatedFilters = new Set(activeFilters);
    if (updatedFilters.has(filter)) {
      updatedFilters.delete(filter);
    } else {
      updatedFilters.add(filter);
    }

    router.setParams({
      filters: quickFilters
        .filter((availableFilter) => updatedFilters.has(availableFilter))
        .join(","),
    });
  };

  const toggleFavorite = (propertyId: string) => {
    setFavorites((current) => {
      const updated = new Set(current);
      if (updated.has(propertyId)) {
        updated.delete(propertyId);
      } else {
        updated.add(propertyId);
      }
      return updated;
    });
  };

  const clearFilters = () => {
    router.setParams({ category: "all", filters: "" });
  };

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
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.searchHeader}>
        <PressableScale
          accessibilityLabel="Return to Home"
          onPress={() => router.navigate("/(tabs)")}
          style={styles.headerButton}
        >
          <View className="h-11 w-11 items-center justify-center rounded-pill bg-surface-gray">
            <SymbolView
              accessibilityElementsHidden
              name={{ ios: "chevron.left", android: "arrow_back", web: "arrow_back" }}
              size={22}
              tintColor="#0B0B1A"
            />
          </View>
        </PressableScale>

        <View className="min-h-12 flex-1 flex-row items-center gap-2 rounded-control bg-surface-gray px-3">
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "magnifyingglass", android: "search", web: "search" }}
            size={18}
            tintColor="#6B7280"
          />
          <TextInput
            accessibilityLabel="Search stays"
            autoCapitalize="sentences"
            autoCorrect={false}
            className="min-h-11 min-w-0 flex-1 bg-transparent p-0 font-body text-body text-text-primary"
            onChangeText={updateQuery}
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Describe the stay you want"
            placeholderTextColor="#6B7280"
            returnKeyType="search"
            value={query}
          />
          {query ? (
            <PressableScale
              accessibilityLabel="Clear search text"
              onPress={() => updateQuery("")}
              style={styles.clearSearchButton}
            >
              <View className="h-11 w-11 items-center justify-center">
                <SymbolView
                  accessibilityElementsHidden
                  name={{ ios: "xmark.circle.fill", android: "cancel", web: "cancel" }}
                  size={18}
                  tintColor="#6B7280"
                />
              </View>
            </PressableScale>
          ) : null}
        </View>

        <PressableScale
          accessibilityLabel={`${showFilters ? "Hide" : "Show"} search filters`}
          onPress={() => setShowFilters((visible) => !visible)}
          selected={showFilters}
          style={styles.headerButton}
        >
          <View
            className={`h-11 w-11 items-center justify-center rounded-pill ${
              showFilters ? "bg-brand-yellow" : "bg-surface-gray"
            }`}
          >
            <SymbolView
              accessibilityElementsHidden
              name={{ ios: "slider.horizontal.3", android: "tune", web: "tune" }}
              size={21}
              tintColor="#0B0B1A"
            />
          </View>
        </PressableScale>
      </View>

      {showFilters ? (
        <ScrollView
          horizontal
          contentContainerStyle={styles.filterContent}
          showsHorizontalScrollIndicator={false}
        >
          <StaySearchFilters
            filters={activeFilters}
            onToggle={toggleFilter}
            query={query}
            selectedCategory={selectedCategory}
          />
        </ScrollView>
      ) : null}

      <View style={styles.resultsHeading}>
        <AppText
          accessibilityLiveRegion="polite"
          className="font-heading"
          tone="onBrand"
          variant="body"
        >
          {results.length} {results.length === 1 ? "stay" : "stays"}
        </AppText>
        <PressableScale
          accessibilityLabel={`Sort results. Current order: ${
            sortOrder === "best-match" ? "Best match" : "Price low to high"
          }`}
          onPress={() => setShowSortOptions((visible) => !visible)}
          selected={showSortOptions}
          style={styles.sortButton}
        >
          <View className="min-h-11 flex-row items-center gap-1 rounded-pill bg-surface-gray px-3">
            <AppText variant="caption" tone="onBrand">
              {sortOrder === "best-match" ? "Best match" : "Price: low to high"}
            </AppText>
            <SymbolView
              accessibilityElementsHidden
              name={{
                ios: showSortOptions ? "chevron.up" : "chevron.down",
                android: showSortOptions ? "expand_less" : "expand_more",
                web: showSortOptions ? "expand_less" : "expand_more",
              }}
              size={16}
              tintColor="#0B0B1A"
            />
          </View>
        </PressableScale>
      </View>

      {showSortOptions ? (
        <View
          className="rounded-control border border-border-gray bg-surface-white p-2"
          style={styles.sortOptions}
        >
          {(
            [
              ["best-match", "Best match"],
              ["price-low-to-high", "Price: low to high"],
            ] as const
          ).map(([option, label]) => {
            const selected = sortOrder === option;
            return (
              <PressableScale
                key={option}
                accessibilityLabel={`Sort by ${label}`}
                onPress={() => {
                  setSortOrder(option);
                  setShowSortOptions(false);
                }}
                selected={selected}
              >
                <View
                  className={`min-h-11 flex-row items-center justify-between rounded-control px-3 ${
                    selected ? "bg-surface-gray" : ""
                  }`}
                >
                  <AppText variant="body" tone="onBrand">
                    {label}
                  </AppText>
                  {selected ? (
                    <SymbolView
                      accessibilityElementsHidden
                      name={{
                        ios: "checkmark",
                        android: "check",
                        web: "check",
                      }}
                      size={18}
                      tintColor="#0B0B1A"
                    />
                  ) : null}
                </View>
              </PressableScale>
            );
          })}
        </View>
      ) : null}

      {results.length ? (
        <View style={styles.results}>
          {results.map((property) => (
            <StayResultRow
              key={property.id}
              isFavorite={favorites.has(property.id)}
              onToggleFavorite={() => toggleFavorite(property.id)}
              property={property}
            />
          ))}
        </View>
      ) : (
        <View accessibilityLiveRegion="polite" style={styles.emptyState}>
          <AppText className="font-heading" tone="onBrand" variant="body">
            No stays match that search
          </AppText>
          <AppText style={styles.emptyDescription} tone="muted">
            Try changing your search or removing a filter.
          </AppText>
          <PressableScale
            accessibilityLabel="Clear search filters"
            onPress={clearFilters}
            style={styles.clearFilters}
          >
            <View className="min-h-11 items-center justify-center rounded-pill bg-brand-yellow px-4">
              <AppText className="font-button" variant="body" tone="onBrand">
                Clear filters
              </AppText>
            </View>
          </PressableScale>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingHorizontal: 20,
  },
  searchHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  headerButton: {
    height: 44,
    width: 44,
  },
  clearSearchButton: {
    height: 44,
    width: 44,
  },
  filterContent: {
    paddingRight: 20,
  },
  resultsHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sortButton: {
    minHeight: 44,
  },
  sortOptions: {
    gap: 4,
  },
  results: {
    gap: 4,
  },
  emptyState: {
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 56,
  },
  emptyDescription: {
    textAlign: "center",
  },
  clearFilters: {
    marginTop: 4,
  },
});
