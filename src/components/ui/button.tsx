import type { PropsWithChildren } from "react";
import { Pressable } from "react-native-css/components";
import type { PressableProps, StyleProp, ViewStyle } from "react-native";

import { designClasses } from "@/components/ui/design-classes";

type ButtonProps = PropsWithChildren<{
  accessibilityLabel: string;
  variant?: keyof typeof designClasses.button;
  size?: keyof typeof designClasses.buttonSize;
  disabled?: boolean;
  onPress?: PressableProps["onPress"];
  style?: StyleProp<ViewStyle>;
}>;

export function Button({
  accessibilityLabel,
  children,
  disabled = false,
  onPress,
  size = "regular",
  style,
  variant = "primary",
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      className={`${designClasses.button[variant]} ${designClasses.buttonSize[size]}`}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        { opacity: disabled ? 0.5 : pressed ? 0.78 : 1 },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}
