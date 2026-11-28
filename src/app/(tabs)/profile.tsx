import { useState } from "react";
import { useClerk, useUser } from "@clerk/expo";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native-css/components";

import { UserAvatar } from "@/components/home/user-avatar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [error, setError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setError("");
    setIsSigningOut(true);
    try {
      await signOut();
      router.replace("/");
    } catch (signOutError) {
      setError(
        signOutError instanceof Error
          ? signOutError.message
          : "We couldn't sign you out. Please try again.",
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  if (!isLoaded || !user) {
    return (
      <View className="flex-1 items-center justify-center bg-surface-white">
        <ActivityIndicator accessibilityLabel="Loading your account" />
      </View>
    );
  }

  const name = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Roam guest";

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
        Profile
      </AppText>
      <View style={styles.profile}>
        <UserAvatar imageUrl={user.imageUrl} name={name} size={88} />
        <AppText className="font-heading" tone="onBrand" variant="body">
          {name}
        </AppText>
        {user.primaryEmailAddress?.emailAddress ? (
          <AppText tone="muted">
            {user.primaryEmailAddress.emailAddress}
          </AppText>
        ) : null}
      </View>
      {error ? (
        <AppText accessibilityLiveRegion="polite" tone="error" variant="caption">
          {error}
        </AppText>
      ) : null}
      <Button
        accessibilityLabel="Sign out"
        disabled={isSigningOut}
        onPress={handleSignOut}
        style={styles.signOutButton}
        variant="secondaryLight"
      >
        <AppText variant="button" tone="onBrand">
          {isSigningOut ? "Signing out..." : "Sign out"}
        </AppText>
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 20,
  },
  profile: {
    alignItems: "center",
    flex: 1,
    gap: 10,
    justifyContent: "center",
  },
  signOutButton: {
    minHeight: 56,
    width: "100%",
  },
});
