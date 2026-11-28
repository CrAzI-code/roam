import { useState, type PropsWithChildren } from "react";
import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import { Pressable } from "react-native";
import Animated, {
  cubicBezier,
  useReducedMotion,
} from "react-native-reanimated";

type PressableScaleProps = PropsWithChildren<{
  accessibilityLabel: string;
  disabled?: boolean;
  onPress: PressableProps["onPress"];
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export function PressableScale({
  accessibilityLabel,
  children,
  disabled = false,
  onPress,
  selected,
  style,
}: PressableScaleProps) {
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      pressRetentionOffset={16}
      style={({ pressed: isPressed }) => ({
        opacity: disabled ? 0.5 : reducedMotion && isPressed ? 0.78 : 1,
      })}
    >
      <Animated.View
        style={[
          style,
          {
            transform: [{ scale: !reducedMotion && pressed ? 0.97 : 1 }],
            transitionProperty: "transform",
            transitionDuration: reducedMotion ? "0ms" : "120ms",
            transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}
