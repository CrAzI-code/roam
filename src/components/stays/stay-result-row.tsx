import { useState } from "react";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { SymbolView } from "expo-symbols";
import { View } from "react-native-css/components";

import type { DemoProperty } from "@/data/demo-properties";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

export function StayResultRow({
  isFavorite,
  onToggleFavorite,
  property,
}: {
  isFavorite: boolean;
  onToggleFavorite: () => void;
  property: DemoProperty;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View className="flex-row items-center gap-3 border-b border-border-gray py-3">
      <View
        accessibilityElementsHidden
        className="h-32 w-28 overflow-hidden rounded-control bg-surface-gray"
        style={styles.photo}
      >
        {!imageFailed ? (
          <Image
            contentFit="cover"
            onError={() => setImageFailed(true)}
            source={property.image}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <SymbolView
              name={{ ios: "house.fill", android: "home", web: "home" }}
              size={28}
              tintColor="#6B7280"
            />
          </View>
        )}
        <View style={styles.favoritePosition}>
          <PressableScale
            accessibilityLabel={
              isFavorite
                ? `Remove ${property.name} from favorites`
                : `Save ${property.name} to favorites`
            }
            onPress={onToggleFavorite}
            selected={isFavorite}
            style={styles.favoriteButton}
          >
            <View className="h-11 w-11 items-center justify-center rounded-pill bg-surface-white">
              <SymbolView
                accessibilityElementsHidden
                name={
                  isFavorite
                    ? {
                        ios: "heart.fill",
                        android: "favorite",
                        web: "favorite",
                      }
                    : {
                        ios: "heart",
                        android: "favorite_border",
                        web: "favorite_border",
                      }
                }
                size={20}
                tintColor="#0B0B1A"
              />
            </View>
          </PressableScale>
        </View>
      </View>

      <View className="min-w-0 flex-1 gap-1">
        <View className="flex-row items-center gap-1">
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "star.fill", android: "star", web: "star" }}
            size={14}
            tintColor="#0B0B1A"
          />
          <AppText variant="caption" tone="onBrand">
            {property.rating.toFixed(1)} ({property.reviewCount})
          </AppText>
        </View>
        <AppText
          className="font-heading"
          numberOfLines={2}
          tone="onBrand"
          variant="body"
        >
          {property.name}
        </AppText>
        <AppText numberOfLines={1} tone="muted" variant="caption">
          {property.location}
        </AppText>
        <AppText numberOfLines={1} tone="muted" variant="caption">
          {property.amenities.slice(0, 2).join(" · ")}
        </AppText>
        <View className="flex-row items-baseline gap-1 pt-1">
          <AppText className="font-heading" tone="onBrand" variant="button">
            ${property.nightlyRate}
          </AppText>
          <AppText tone="muted" variant="caption">
            / night
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: {
    position: "relative",
  },
  favoritePosition: {
    position: "absolute",
    right: 4,
    top: 4,
  },
  favoriteButton: {
    height: 44,
    width: 44,
  },
});
