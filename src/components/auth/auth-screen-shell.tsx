import type { PropsWithChildren, ReactNode } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Pressable, View } from "react-native-css/components";

import { AppText } from "@/components/ui/app-text";
import { RoamWordmark } from "@/components/brand/roam-wordmark";
import { designClasses } from "@/components/ui/design-classes";
import { AuthSymbol, authSymbols } from "@/components/auth/auth-symbol";

type AuthScreenShellProps = PropsWithChildren<{
  title: string;
  description: string;
  footer?: ReactNode;
}>;

export function AuthScreenShell({
  children,
  description,
  footer,
  title,
}: AuthScreenShellProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-white">
      <ScrollView
        bounces={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: Math.max(insets.bottom, 20) + 12,
            paddingTop: insets.top + 8,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityLabel="Go back"
            accessibilityRole="button"
            className="rounded-pill border border-border-gray"
            hitSlop={4}
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              { opacity: pressed ? 0.65 : 1 },
            ]}
          >
            <AuthSymbol name={authSymbols.back} size={22} />
          </Pressable>
          <RoamWordmark />
        </View>

        <View style={styles.intro}>
          <AppText
            className={designClasses.text.heading}
            style={styles.title}
            tone="onBrand"
            variant="heading"
          >
            {title}
          </AppText>
          <AppText
            className={designClasses.onboardingDescription}
            tone="onBrand"
          >
            {description}
          </AppText>
        </View>

        <View style={styles.body}>{children}</View>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 24,
    justifyContent: "flex-start",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 44,
  },
  backButton: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  intro: {
    gap: 10,
  },
  title: {
    lineHeight: 36,
  },
  body: {
    gap: 16,
  },
  footer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "auto",
  },
});
