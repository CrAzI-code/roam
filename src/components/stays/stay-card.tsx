import { useState } from "react";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { SymbolView } from "expo-symbols";
import { View } from "react-native-css/components";

import type { DemoProperty } from "@/data/demo-properties";
import { AppText } from "@/components/ui/app-text";
import { PressableScale } from "@/components/ui/pressable-scale";

export function StayCard({
  onPress,
  property,
  showRate = false,
}: {
  onPress: () => void;
  property: DemoProperty;
  showRate?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <PressableScale
      accessibilityLabel={`${property.name}, ${property.location}, rated ${property.rating} stars`}
      onPress={onPress}
      style={styles.pressable}
    >
      <View className="overflow-hidden rounded-panel bg-surface-gray" style={styles.card}>
        {!imageFailed ? (
          <Image
            accessibilityLabel={`${property.name} in ${property.location}`}
            contentFit="cover"
            onError={() => setImageFailed(true)}
            source={property.image}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        {imageFailed ? (
          <View
            accessibilityElementsHidden
            className="absolute inset-0 items-center justify-center bg-surface-gray"
          >
            <SymbolView
              name={{ ios: "house.fill", android: "home", web: "home" }}
              size={42}
              tintColor="#6B7280"
            />
          </View>
        ) : null}

        <View
          accessibilityElementsHidden
          className="absolute inset-x-0 bottom-0 bg-location-badge"
          style={styles.imageScrim}
        />
        <View
          className="absolute right-3 top-3 flex-row items-center gap-1 rounded-pill bg-surface-white px-3 py-2"
          style={styles.ratingBadge}
        >
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "star.fill", android: "star", web: "star" }}
            size={16}
            tintColor="#0B0B1A"
          />
          <AppText variant="button" tone="onBrand">
            {property.rating.toFixed(1)}
          </AppText>
        </View>

        <View style={styles.location}>
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "mappin.and.ellipse", android: "location_on", web: "location_on" }}
            size={18}
            tintColor="#FFFFFF"
          />
          <AppText className="flex-1" variant="caption" tone="onImage">
            {property.location}
          </AppText>
        </View>
        <View style={styles.title}>
          <View style={styles.titleCopy}>
            <AppText
              className="font-heading text-lg"
              numberOfLines={2}
              tone="onImage"
              variant="body"
            >
              {property.name}
            </AppText>
            {showRate ? (
              <AppText variant="caption" tone="onImage">
                ${property.nightlyRate} / night · {property.maxGuests} guests
              </AppText>
            ) : null}
          </View>
          <View className="h-11 w-11 items-center justify-center rounded-pill bg-surface-white">
            <SymbolView
              accessibilityElementsHidden
              name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }}
              size={22}
              tintColor="#0B0B1A"
            />
          </View>
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: "100%",
  },
  card: {
    aspectRatio: 1.32,
    position: "relative",
    width: "100%",
  },
  imageScrim: {
    height: "48%",
  },
  ratingBadge: {
    minHeight: 42,
  },
  location: {
    alignItems: "center",
    bottom: 66,
    flexDirection: "row",
    gap: 6,
    left: 16,
    position: "absolute",
    right: 16,
  },
  title: {
    alignItems: "flex-end",
    bottom: 14,
    flexDirection: "row",
    gap: 10,
    left: 16,
    position: "absolute",
    right: 14,
  },
  titleCopy: {
    flex: 1,
    gap: 4,
  },
});
