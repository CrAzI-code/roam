import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import { Pressable, View } from "react-native-css/components";

import { AppText } from "@/components/ui/app-text";

export function AuthFooterLink({
  prompt,
  label,
  href,
}: {
  prompt: string;
  label: string;
  href: "/auth" | "/sign-in";
}) {
  return (
    <View style={styles.footerLink}>
      <AppText tone="muted" variant="caption">
        {prompt}
      </AppText>
      <Link href={href} asChild>
        <Pressable
          accessibilityRole="link"
          style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
        >
          <AppText
            className="font-caption text-text-primary underline"
            tone="onBrand"
            variant="caption"
          >
            {label}
          </AppText>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  footerLink: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
});
