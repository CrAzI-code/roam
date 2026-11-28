import { useCallback, useEffect, useState } from "react";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ScrollView,
  Platform,
  StyleSheet,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  useWindowDimensions,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { Pressable, Text, View } from "react-native-css/components";

import { RoamWordmark } from "@/components/brand/roam-wordmark";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { designClasses } from "@/components/ui/design-classes";

const onboardingSlides = [
  {
    id: "whistler",
    title: "Find a stay that\nfits your story",
    description:
      "Tell Roam what you’re looking for in one sentence and get stays ranked to fit.",
    location: "Whistler, BC",
    image: require("../../assets/images/onboarding-whistler.jpg"),
    imageLabel: "Warm cabin beside a quiet alpine lake in winter",
  },
  {
    id: "lake",
    title: "Describe it,\nwe’ll find it",
    description:
      "Say what you want—quiet, pet friendly, or near the water—and roam ranks the stays that fit.",
    location: "Lago di Braies, Italy",
    image: require("../../assets/images/onboarding-lake.jpg"),
    imageLabel: "Boats on the turquoise waters of an alpine lake beneath the Dolomites",
  },
  {
    id: "pool",
    title: "Answers straight\nfrom the source",
    description:
      "Ask about check-in, pets or cancellations and see the exact policy text, never a guess.",
    location: "Townsville, Australia",
    image: require("../../assets/images/onboarding-pool.jpg"),
    imageLabel: "A turquoise swimming pool surrounded by leafy garden greenery",
  },
] as const;

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  const [activeSlide, setActiveSlide] = useState(0);
  const [webViewportHeight, setWebViewportHeight] = useState<number | null>(null);

  const openAuthentication = () => router.push("/auth");
  const openSignIn = () => router.push("/sign-in");
  useEffect(() => {
    if (Platform.OS !== "web") {
      return;
    }

    const updateViewportHeight = () => setWebViewportHeight(window.innerHeight);
    updateViewportHeight();
    window.addEventListener("resize", updateViewportHeight);

    return () => window.removeEventListener("resize", updateViewportHeight);
  }, []);

  const getPageWidth = useCallback(
    () =>
      Platform.OS === "web" && typeof window !== "undefined"
        ? window.innerWidth
        : width,
    [width],
  );

  const responsiveHeight =
    Platform.OS === "web" ? webViewportHeight ?? 820 : height;
  const panelHeight =
    responsiveHeight < 740
      ? "50%"
      : responsiveHeight < 820
        ? "48%"
        : "40%";
  const locationBottom =
    responsiveHeight < 740
      ? "56%"
      : responsiveHeight < 820
        ? "50%"
        : responsiveHeight >= 900
          ? "43%"
          : "45%";

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const pageWidth = getPageWidth();
    if (!pageWidth) {
      return;
    }

    const page = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
    setActiveSlide(Math.min(Math.max(page, 0), onboardingSlides.length - 1));
  };

  return (
    <View className="flex-1 bg-surface-white">
      <ScrollView
        horizontal
        pagingEnabled
        decelerationRate="normal"
        bounces={false}
        directionalLockEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        contentContainerStyle={styles.carouselContent}
        style={styles.carousel}
      >
        {onboardingSlides.map((slide, slideIndex) => {
          const isActive = slideIndex === activeSlide;

          return (
            <View
              key={slide.id}
              className="bg-surface-white"
              importantForAccessibility={
                isActive ? "auto" : "no-hide-descendants"
              }
              accessibilityElementsHidden={!isActive}
              style={[
                styles.page,
                {
                  width: Platform.OS === "web" ? "100vw" : getPageWidth(),
                },
              ]}
            >
              <Image
                accessibilityLabel={slide.imageLabel}
                contentFit="cover"
                loading="eager"
                source={slide.image}
                style={styles.heroImage}
              />

              <View
                pointerEvents="box-none"
                style={[
                  styles.header,
                  { paddingTop: insets.top + 10 },
                ]}
              >
                <RoamWordmark />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Skip onboarding"
                  className={designClasses.skipButton}
                  hitSlop={8}
                  onPress={openAuthentication}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.75 : 1,
                  })}
                >
                  <AppText variant="caption" tone="onBrand">
                    Skip
                  </AppText>
                </Pressable>
              </View>

              <View
                className={designClasses.locationBadge}
                style={[styles.location, { bottom: locationBottom }]}
              >
                <View accessibilityElementsHidden style={styles.mapPin}>
                  <View className="bg-surface-white" style={styles.mapPinHead} />
                  <View className="bg-text-primary" style={styles.mapPinCenter} />
                  <View className="bg-surface-white" style={styles.mapPinTail} />
                </View>
                <AppText variant="caption" tone="onImage">
                  {slide.location}
                </AppText>
              </View>

              <View
                style={[
                  styles.panel,
                  {
                    height: panelHeight,
                    paddingBottom: Math.max(insets.bottom, 14) + 10,
                  },
                ]}
              >
                <View
                  className={designClasses.onboardingPanel}
                  pointerEvents="none"
                />
                <Svg
                  height={80}
                  pointerEvents="none"
                  preserveAspectRatio="none"
                  style={styles.panelCurve}
                  viewBox="0 0 1000 200"
                  width="100%"
                >
                  <Path
                    d="M 0 90 C 0 42 32 0 90 0 H 820 C 900 0 1000 38 1000 90 V 200 H 0 Z"
                    fill="#FFFFFF"
                  />
                </Svg>
                <ScrollView
                  bounces={false}
                  contentContainerStyle={styles.panelContent}
                  showsVerticalScrollIndicator={false}
                  style={styles.panelScroll}
                >
                  <View
                    accessible
                    accessibilityLabel={`Page ${slideIndex + 1} of ${onboardingSlides.length}`}
                    style={styles.pagination}
                  >
                    {onboardingSlides.map((step, index) => (
                      <View
                        key={step.id}
                        className={`h-1.5 w-9 rounded-pill ${
                          index === slideIndex
                            ? "bg-lavender"
                            : "bg-onboarding-dot"
                        }`}
                      />
                    ))}
                  </View>

                  <AppText
                    className={designClasses.onboardingTitle}
                    tone="onBrand"
                  >
                    {slide.title}
                  </AppText>
                  <AppText
                    className={designClasses.onboardingDescription}
                    tone="onBrand"
                  >
                    {slide.description}
                  </AppText>

                  <Button
                    accessibilityLabel="Get started"
                    onPress={openAuthentication}
                    style={styles.primaryButton}
                  >
                    <AppText variant="button" tone="onBrand">
                      Get started
                    </AppText>
                    <Text
                      accessibilityElementsHidden
                      className="absolute right-6 font-heading text-2xl text-text-primary"
                      style={styles.arrow}
                    >
                      →
                    </Text>
                  </Button>

                  <Button
                    accessibilityLabel="Sign in with email"
                    onPress={openSignIn}
                    style={styles.signInButton}
                    variant="secondaryLight"
                  >
                    <AppText variant="button" tone="onBrand">
                      Sign in with email
                    </AppText>
                  </Button>
                </ScrollView>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  carousel: { flex: 1 },
  carouselContent: { alignItems: "stretch" },
  page: { height: "100%", position: "relative" },
  heroImage: StyleSheet.absoluteFill,
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    left: 24,
    position: "absolute",
    right: 24,
    zIndex: 3,
  },
  location: {
    left: 24,
    position: "absolute",
    zIndex: 2,
  },
  mapPin: {
    height: 18,
    justifyContent: "center",
    width: 14,
  },
  mapPinHead: {
    borderRadius: 7,
    height: 13,
    left: 1,
    position: "absolute",
    top: 0,
    width: 13,
  },
  mapPinCenter: {
    borderRadius: 3,
    height: 5,
    left: 5,
    position: "absolute",
    top: 4,
    width: 5,
  },
  mapPinTail: {
    bottom: 1,
    height: 7,
    left: 4,
    position: "absolute",
    transform: [{ rotate: "45deg" }],
    width: 7,
  },
  panel: {
    bottom: 0,
    left: 0,
    overflow: "hidden",
    position: "absolute",
    right: 0,
    zIndex: 4,
  },
  panelCurve: {
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 0,
  },
  panelScroll: { flex: 1, zIndex: 1 },
  panelContent: {
    flexGrow: 1,
    gap: 12,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  pagination: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 4,
  },
  primaryButton: {
    minHeight: 56,
    position: "relative",
    width: "100%",
  },
  arrow: {
    position: "absolute",
    top: 11,
  },
  signInButton: {
    minHeight: 56,
    width: "100%",
  },
});
