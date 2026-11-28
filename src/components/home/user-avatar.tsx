import { useState } from "react";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { View } from "react-native-css/components";

import { AppText } from "@/components/ui/app-text";

export function UserAvatar({
  imageUrl,
  name,
  size = 56,
}: {
  imageUrl?: string | null;
  name: string;
  size?: number;
}) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const imageFailed = imageUrl !== undefined && imageUrl === failedImageUrl;

  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <View
      accessibilityLabel={`${name} profile photo`}
      accessibilityRole="image"
      className="overflow-hidden rounded-pill bg-brand-yellow"
      style={{ height: size, width: size }}
    >
      {imageUrl && !imageFailed ? (
        <Image
          accessibilityLabel={`${name} profile photo`}
          contentFit="cover"
          onError={() => setFailedImageUrl(imageUrl)}
          source={{ uri: imageUrl }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <AppText variant="heading" tone="onBrand">
            {initial}
          </AppText>
        </View>
      )}
    </View>
  );
}
